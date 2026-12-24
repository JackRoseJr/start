var sd=Object.defineProperty;var rd=(s,e,t)=>e in s?sd(s,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[e]=t;var A=(s,e,t)=>rd(s,typeof e!="symbol"?e+"":e,t);var $h=1,tc=2;var ad=0,ic=1,qi=2;var _n=2;var un=100,od=101,ld=102;var cd=200,hd=201,ud=202,dd=203,Ao=204,Co=205,pd=206,fd=207,md=208,gd=209,xd=210,vd=211,yd=212,_d=213,bd=214,Md=0,Ed=1,Td=2,Sd=3,wd=4,Rd=5,Ad=6,Cd=7;var Jh=300,$n=301,Jn=302,Io=303,Po=304,xa=306,fn=1e3,Ds=1001,Lo=1002,_t=1003,Id=1004;var nr=1005;var Ut=1006,ja=1007;var gi=1008;var _i=1009,Kh=1010,Qh=1011,Ns=1012,nc=1013,mn=1014,xi=1015,bn=1016,sc=1017,rc=1018,Kn=1020,eu=35902,tu=1021,iu=1022,vi=1023,nu=1024,su=1025,Hs=1026,Qn=1027,ac=1028,oc=1029,ru=1030,lc=1031;var cc=1033,Or=33776,zr=33777,Br=33778,kr=33779,Uo=35840,Do=35841,No=35842,Ho=35843,Oo=36196,zo=37492,Bo=37496,ko=37808,Fo=37809,Go=37810,Vo=37811,Wo=37812,jo=37813,Xo=37814,qo=37815,Yo=37816,Zo=37817,$o=37818,Jo=37819,Ko=37820,Qo=37821,Fr=36492,el=36494,tl=36495,au=36283,il=36284,nl=36285,sl=36286;var Gr=2300,rl=2301,Xa=2302,kc=2400,Fc=2401,Gc=2402;var jn="",ft="srgb",os="srgb-linear",va="linear",tt="srgb";var Rn=7680;var Pd=512,Ld=513,Ud=514,Dd=515,Nd=516,Hd=517,Od=518,zd=519,al=35044;var Vc="300 es",es=2e3,Vr=2001,ji=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let n=i.indexOf(t);n!==-1&&i.splice(n,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let i=t.slice(0);for(let n=0,r=i.length;n<r;n++)i[n].call(this,e);e.target=null}}},It=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Wc=1234567,qn=Math.PI/180,Os=180/Math.PI;function yi(){let s=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,i=4294967295*Math.random()|0;return(It[255&s]+It[s>>8&255]+It[s>>16&255]+It[s>>24&255]+"-"+It[255&e]+It[e>>8&255]+"-"+It[e>>16&15|64]+It[e>>24&255]+"-"+It[63&t|128]+It[t>>8&255]+"-"+It[t>>16&255]+It[t>>24&255]+It[255&i]+It[i>>8&255]+It[i>>16&255]+It[i>>24&255]).toLowerCase()}function Rt(s,e,t){return Math.max(e,Math.min(t,s))}function ol(s,e){return(s%e+e)%e}function Is(s,e,t){return(1-t)*s+t*e}function li(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function et(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(4294967295*s);case Uint16Array:return Math.round(65535*s);case Uint8Array:return Math.round(255*s);case Int32Array:return Math.round(2147483647*s);case Int16Array:return Math.round(32767*s);case Int8Array:return Math.round(127*s);default:throw new Error("Invalid component type.")}}var dt={DEG2RAD:qn,RAD2DEG:Os,generateUUID:yi,clamp:Rt,euclideanModulo:ol,mapLinear:function(s,e,t,i,n){return i+(s-e)*(n-i)/(t-e)},inverseLerp:function(s,e,t){return s!==e?(t-s)/(e-s):0},lerp:Is,damp:function(s,e,t,i){return Is(s,e,1-Math.exp(-t*i))},pingpong:function(s,e=1){return e-Math.abs(ol(s,2*e)-e)},smoothstep:function(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e))*s*(3-2*s)},smootherstep:function(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e))*s*s*(s*(6*s-15)+10)},randInt:function(s,e){return s+Math.floor(Math.random()*(e-s+1))},randFloat:function(s,e){return s+Math.random()*(e-s)},randFloatSpread:function(s){return s*(.5-Math.random())},seededRandom:function(s){s!==void 0&&(Wc=s);let e=Wc+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(s){return s*qn},radToDeg:function(s){return s*Os},isPowerOfTwo:function(s){return!(s&s-1)&&s!==0},ceilPowerOfTwo:function(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))},floorPowerOfTwo:function(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))},setQuaternionFromProperEuler:function(s,e,t,i,n){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),h=a((e+i)/2),u=r((e-i)/2),d=a((e-i)/2),p=r((i-e)/2),f=a((i-e)/2);switch(n){case"XYX":s.set(o*h,l*u,l*d,o*c);break;case"YZY":s.set(l*d,o*h,l*u,o*c);break;case"ZXZ":s.set(l*u,l*d,o*h,o*c);break;case"XZX":s.set(o*h,l*f,l*p,o*c);break;case"YXY":s.set(l*p,o*h,l*f,o*c);break;case"ZYZ":s.set(l*f,l*p,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}},normalize:et,denormalize:li},re=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6],this.y=n[1]*t+n[4]*i+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Rt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),n=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*n+e.x,this.y=r*n+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},He=class s{constructor(e,t,i,n,r,a,o,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,n,r,a,o,l,c)}set(e,t,i,n,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=n,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],p=i[5],f=i[8],x=n[0],m=n[3],g=n[6],v=n[1],_=n[4],y=n[7],E=n[2],M=n[5],C=n[8];return r[0]=a*x+o*v+l*E,r[3]=a*m+o*_+l*M,r[6]=a*g+o*y+l*C,r[1]=c*x+h*v+u*E,r[4]=c*m+h*_+u*M,r[7]=c*g+h*y+u*C,r[2]=d*x+p*v+f*E,r[5]=d*m+p*_+f*M,r[8]=d*g+p*y+f*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*r*h+i*o*l+n*r*c-n*a*l}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,p=c*r-a*l,f=t*u+i*d+n*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/f;return e[0]=u*x,e[1]=(n*c-h*i)*x,e[2]=(o*i-n*a)*x,e[3]=d*x,e[4]=(h*t-n*l)*x,e[5]=(n*r-o*t)*x,e[6]=p*x,e[7]=(i*l-c*t)*x,e[8]=(a*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,n,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-n*c,n*l,-n*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(qa.makeScale(e,t)),this}rotate(e){return this.premultiply(qa.makeRotation(-e)),this}translate(e,t){return this.premultiply(qa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<9;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},qa=new He;function ou(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Wr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Bd(){let s=Wr("canvas");return s.style.display="block",s}var jc={};function Cs(s){s in jc||(jc[s]=!0,console.warn(s))}var $e={enabled:!0,workingColorSpace:os,spaces:{},convert:function(s,e,t){return this.enabled!==!1&&e!==t&&e&&t&&(this.spaces[e].transfer===tt&&(s.r=Ui(s.r),s.g=Ui(s.g),s.b=Ui(s.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(s.applyMatrix3(this.spaces[e].toXYZ),s.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===tt&&(s.r=Yn(s.r),s.g=Yn(s.g),s.b=Yn(s.b))),s},fromWorkingColorSpace:function(s,e){return this.convert(s,this.workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===jn?va:this.spaces[s].transfer},getLuminanceCoefficients:function(s,e=this.workingColorSpace){return s.fromArray(this.spaces[e].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,e,t){return s.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function Ui(s){return s<.04045?.0773993808*s:Math.pow(.9478672986*s+.0521327014,2.4)}function Yn(s){return s<.0031308?12.92*s:1.055*Math.pow(s,.41666)-.055}var Xc=[.64,.33,.3,.6,.15,.06],qc=[.2126,.7152,.0722],Yc=[.3127,.329],Zc=new He().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$c=new He().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),An;$e.define({[os]:{primaries:Xc,whitePoint:Yc,transfer:va,toXYZ:Zc,fromXYZ:$c,luminanceCoefficients:qc,workingColorSpaceConfig:{unpackColorSpace:ft},outputColorSpaceConfig:{drawingBufferColorSpace:ft}},[ft]:{primaries:Xc,whitePoint:Yc,transfer:tt,toXYZ:Zc,fromXYZ:$c,luminanceCoefficients:qc,outputColorSpaceConfig:{drawingBufferColorSpace:ft}}});var ll=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{An===void 0&&(An=Wr("canvas")),An.width=e.width,An.height=e.height;let i=An.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=An}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Wr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let n=i.getImageData(0,0,e.width,e.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=255*Ui(r[a]/255);return i.putImageData(n,0,0),t}if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(255*Ui(t[i]/255)):t[i]=Ui(t[i]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},kd=0,jr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:kd++}),this.uuid=yi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(Ya(n[a].image)):r.push(Ya(n[a]))}else r=Ya(n);i.url=r}return t||(e.images[this.uuid]=i),i}};function Ya(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?ll.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Fd=0,kt=class s extends ji{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,i=1001,n=1001,r=1006,a=1008,o=1023,l=1009,c=s.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fd++}),this.uuid=yi(),this.name="",this.source=new jr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new re(0,0),this.repeat=new re(1,1),this.center=new re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new He,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Jh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case fn:e.x=e.x-Math.floor(e.x);break;case Ds:e.x=e.x<0?0:1;break;case Lo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case fn:e.y=e.y-Math.floor(e.y);break;case Ds:e.y=e.y<0?0:1;break;case Lo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};kt.DEFAULT_IMAGE=null,kt.DEFAULT_MAPPING=Jh,kt.DEFAULT_ANISOTROPY=1;var Qe=class s{constructor(e=0,t=0,i=0,n=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,n){return this.x=e,this.y=t,this.z=i,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*n+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,n,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],f=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(f-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(f+m)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,y=(p+1)/2,E=(g+1)/2,M=(h+d)/4,C=(u+x)/4,L=(f+m)/4;return _>y&&_>E?_<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(_),n=M/i,r=C/i):y>E?y<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(y),i=M/n,r=L/n):E<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(E),i=C/r,n=L/r),this.set(i,n,r,t),this}let v=Math.sqrt((m-f)*(m-f)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(m-f)/v,this.y=(u-x)/v,this.z=(d-h)/v,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},cl=class extends ji{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Qe(0,0,e,t),this.scissorTest=!1,this.viewport=new Qe(0,0,e,t);let n={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ut,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new kt(n,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let n=0,r=this.textures.length;n<r;n++)this.textures[n].image.width=e,this.textures[n].image.height=t,this.textures[n].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,n=e.textures.length;i<n;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new jr(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},hi=class extends cl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Xr=class extends kt{constructor(e=null,t=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=_t,this.minFilter=_t,this.wrapR=Ds,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var hl=class extends kt{constructor(e=null,t=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=_t,this.minFilter=_t,this.wrapR=Ds,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Yt=class{constructor(e=0,t=0,i=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=n}static slerpFlat(e,t,i,n,r,a,o){let l=i[n+0],c=i[n+1],h=i[n+2],u=i[n+3],d=r[a+0],p=r[a+1],f=r[a+2],x=r[a+3];if(o===0)return e[t+0]=l,e[t+1]=c,e[t+2]=h,void(e[t+3]=u);if(o===1)return e[t+0]=d,e[t+1]=p,e[t+2]=f,void(e[t+3]=x);if(u!==x||l!==d||c!==p||h!==f){let m=1-o,g=l*d+c*p+h*f+u*x,v=g>=0?1:-1,_=1-g*g;if(_>Number.EPSILON){let E=Math.sqrt(_),M=Math.atan2(E,g*v);m=Math.sin(m*M)/E,o=Math.sin(o*M)/E}let y=o*v;if(l=l*m+d*y,c=c*m+p*y,h=h*m+f*y,u=u*m+x*y,m===1-o){let E=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=E,c*=E,h*=E,u*=E}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,n,r,a){let o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],u=r[a],d=r[a+1],p=r[a+2],f=r[a+3];return e[t]=o*f+h*u+l*p-c*d,e[t+1]=l*f+h*d+c*u-o*p,e[t+2]=c*f+h*p+o*d-l*u,e[t+3]=h*f-o*u-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,n){return this._x=e,this._y=t,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,n=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),u=o(r/2),d=l(i/2),p=l(n/2),f=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u-d*p*f;break;case"YXZ":this._x=d*h*u+c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u+d*p*f;break;case"ZXY":this._x=d*h*u-c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u-d*p*f;break;case"ZYX":this._x=d*h*u-c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u+d*p*f;break;case"YZX":this._x=d*h*u+c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u-d*p*f;break;case"XZY":this._x=d*h*u-c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u+d*p*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,n=Math.sin(i);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],n=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=i+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-n)*p}else if(i>o&&i>u){let p=2*Math.sqrt(1+i-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(n+a)/p,this._z=(r+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-i-u);this._w=(r-c)/p,this._x=(n+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-i-o);this._w=(a-n)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Rt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let n=Math.min(1,t/i);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,n=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+n*c-r*l,this._y=n*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-n*o,this._w=a*h-i*o-n*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,n=this._y,r=this._z,a=this._w,o=a*e._w+i*e._x+n*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=n,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*i+t*this._x,this._y=p*n+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=a*u+this._w*d,this._x=i*u+this._x*d,this._y=n*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(e),n*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},b=class s{constructor(e=0,t=0,i=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Jc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Jc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,n=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*n,this.y=r[1]*t+r[4]*i+r[7]*n,this.z=r[2]*t+r[5]*i+r[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,n=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*n-o*i),h=2*(o*t-r*n),u=2*(r*i-a*t);return this.x=t+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=n+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,n=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*n,this.y=r[1]*t+r[5]*i+r[9]*n,this.z=r[2]*t+r[6]*i+r[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,n=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=n*l-r*o,this.y=r*a-i*l,this.z=i*o-n*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Za.copy(this).projectOnVector(e),this.sub(Za)}reflect(e){return this.sub(Za.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Rt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,n=this.z-e.z;return t*t+i*i+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let n=Math.sin(t)*e;return this.x=n*Math.sin(i),this.y=Math.cos(t)*e,this.z=n*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Za=new b,Jc=new Yt,ui=class{constructor(e=new b(1/0,1/0,1/0),t=new b(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ri.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ri.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ri.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ri):ri.fromBufferAttribute(r,a),ri.applyMatrix4(e.matrixWorld),this.expandByPoint(ri);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),sr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),sr.copy(i.boundingBox)),sr.applyMatrix4(e.matrixWorld),this.union(sr)}let n=e.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ri),ri.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(xs),rr.subVectors(this.max,xs),Cn.subVectors(e.a,xs),In.subVectors(e.b,xs),Pn.subVectors(e.c,xs),zi.subVectors(In,Cn),Bi.subVectors(Pn,In),sn.subVectors(Cn,Pn);let t=[0,-zi.z,zi.y,0,-Bi.z,Bi.y,0,-sn.z,sn.y,zi.z,0,-zi.x,Bi.z,0,-Bi.x,sn.z,0,-sn.x,-zi.y,zi.x,0,-Bi.y,Bi.x,0,-sn.y,sn.x,0];return!!$a(t,Cn,In,Pn,rr)&&(t=[1,0,0,0,1,0,0,0,1],!!$a(t,Cn,In,Pn,rr)&&(ar.crossVectors(zi,Bi),t=[ar.x,ar.y,ar.z],$a(t,Cn,In,Pn,rr)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ri).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(ri).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(wi)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},wi=[new b,new b,new b,new b,new b,new b,new b,new b],ri=new b,sr=new ui,Cn=new b,In=new b,Pn=new b,zi=new b,Bi=new b,sn=new b,xs=new b,rr=new b,ar=new b,rn=new b;function $a(s,e,t,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){rn.fromArray(s,r);let o=n.x*Math.abs(rn.x)+n.y*Math.abs(rn.y)+n.z*Math.abs(rn.z),l=e.dot(rn),c=t.dot(rn),h=i.dot(rn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Gd=new ui,vs=new b,Ja=new b,di=class{constructor(e=new b,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Gd.setFromPoints(e).getCenter(i);let n=0;for(let r=0,a=e.length;r<a;r++)n=Math.max(n,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;vs.subVectors(e,this.center);let t=vs.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),n=.5*(i-this.radius);this.center.addScaledVector(vs,n/i),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ja.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(vs.copy(e.center).add(Ja)),this.expandByPoint(vs.copy(e.center).sub(Ja))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ri=new b,Ka=new b,or=new b,ki=new b,Qa=new b,lr=new b,eo=new b,ts=class{constructor(e=new b,t=new b(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ri)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ri.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ri.copy(this.origin).addScaledVector(this.direction,t),Ri.distanceToSquared(e))}distanceSqToSegment(e,t,i,n){Ka.copy(e).add(t).multiplyScalar(.5),or.copy(t).sub(e).normalize(),ki.copy(this.origin).sub(Ka);let r=.5*e.distanceTo(t),a=-this.direction.dot(or),o=ki.dot(this.direction),l=-ki.dot(or),c=ki.lengthSq(),h=Math.abs(1-a*a),u,d,p,f;if(h>0)if(u=a*l-o,d=a*o-l,f=r*h,u>=0)if(d>=-f)if(d<=f){let x=1/h;u*=x,d*=x,p=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-f?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=f?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(Ka).addScaledVector(or,d),p}intersectSphere(e,t){Ri.subVectors(e.center,this.origin);let i=Ri.dot(this.direction),n=Ri.dot(Ri)-i*i,r=e.radius*e.radius;if(n>r)return null;let a=Math.sqrt(r-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,n,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,n=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,n=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),i>a||r>n?null:((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||o>n?null:((o>i||i!=i)&&(i=o),(l<n||n!=n)&&(n=l),n<0?null:this.at(i>=0?i:n,t)))}intersectsBox(e){return this.intersectBox(e,Ri)!==null}intersectTriangle(e,t,i,n,r){Qa.subVectors(t,e),lr.subVectors(i,e),eo.crossVectors(Qa,lr);let a,o=this.direction.dot(eo);if(o>0){if(n)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}ki.subVectors(this.origin,e);let l=a*this.direction.dot(lr.crossVectors(ki,lr));if(l<0)return null;let c=a*this.direction.dot(Qa.cross(ki));if(c<0||l+c>o)return null;let h=-a*ki.dot(eo);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},De=class s{constructor(e,t,i,n,r,a,o,l,c,h,u,d,p,f,x,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,n,r,a,o,l,c,h,u,d,p,f,x,m)}set(e,t,i,n,r,a,o,l,c,h,u,d,p,f,x,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=n,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=p,g[7]=f,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,n=1/Ln.setFromMatrixColumn(e,0).length(),r=1/Ln.setFromMatrixColumn(e,1).length(),a=1/Ln.setFromMatrixColumn(e,2).length();return t[0]=i[0]*n,t[1]=i[1]*n,t[2]=i[2]*n,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,n=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,p=a*u,f=o*h,x=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+f*c,t[5]=d-x*c,t[9]=-o*l,t[2]=x-d*c,t[6]=f+p*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,p=l*u,f=c*h,x=c*u;t[0]=d+x*o,t[4]=f*o-p,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=p*o-f,t[6]=x+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,p=l*u,f=c*h,x=c*u;t[0]=d-x*o,t[4]=-a*u,t[8]=f+p*o,t[1]=p+f*o,t[5]=a*h,t[9]=x-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,p=a*u,f=o*h,x=o*u;t[0]=l*h,t[4]=f*c-p,t[8]=d*c+x,t[1]=l*u,t[5]=x*c+d,t[9]=p*c-f,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,p=a*c,f=o*l,x=o*c;t[0]=l*h,t[4]=x-d*u,t[8]=f*u+p,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*u+f,t[10]=d-x*u}else if(e.order==="XZY"){let d=a*l,p=a*c,f=o*l,x=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+x,t[5]=a*h,t[9]=p*u-f,t[2]=f*u-p,t[6]=o*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Vd,e,Wd)}lookAt(e,t,i){let n=this.elements;return Gt.subVectors(e,t),Gt.lengthSq()===0&&(Gt.z=1),Gt.normalize(),Fi.crossVectors(i,Gt),Fi.lengthSq()===0&&(Math.abs(i.z)===1?Gt.x+=1e-4:Gt.z+=1e-4,Gt.normalize(),Fi.crossVectors(i,Gt)),Fi.normalize(),cr.crossVectors(Gt,Fi),n[0]=Fi.x,n[4]=cr.x,n[8]=Gt.x,n[1]=Fi.y,n[5]=cr.y,n[9]=Gt.y,n[2]=Fi.z,n[6]=cr.z,n[10]=Gt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],p=i[13],f=i[2],x=i[6],m=i[10],g=i[14],v=i[3],_=i[7],y=i[11],E=i[15],M=n[0],C=n[4],L=n[8],H=n[12],F=n[1],z=n[5],G=n[9],q=n[13],W=n[2],Z=n[6],$=n[10],ae=n[14],se=n[3],Me=n[7],we=n[11],ie=n[15];return r[0]=a*M+o*F+l*W+c*se,r[4]=a*C+o*z+l*Z+c*Me,r[8]=a*L+o*G+l*$+c*we,r[12]=a*H+o*q+l*ae+c*ie,r[1]=h*M+u*F+d*W+p*se,r[5]=h*C+u*z+d*Z+p*Me,r[9]=h*L+u*G+d*$+p*we,r[13]=h*H+u*q+d*ae+p*ie,r[2]=f*M+x*F+m*W+g*se,r[6]=f*C+x*z+m*Z+g*Me,r[10]=f*L+x*G+m*$+g*we,r[14]=f*H+x*q+m*ae+g*ie,r[3]=v*M+_*F+y*W+E*se,r[7]=v*C+_*z+y*Z+E*Me,r[11]=v*L+_*G+y*$+E*we,r[15]=v*H+_*q+y*ae+E*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],n=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],p=e[14];return e[3]*(+r*l*u-n*c*u-r*o*d+i*c*d+n*o*p-i*l*p)+e[7]*(+t*l*p-t*c*d+r*a*d-n*a*p+n*c*h-r*l*h)+e[11]*(+t*c*u-t*o*p-r*a*u+i*a*p+r*o*h-i*c*h)+e[15]*(-n*o*h-t*l*u+t*o*d+n*a*u-i*a*d+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=t,n[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],p=e[11],f=e[12],x=e[13],m=e[14],g=e[15],v=u*m*c-x*d*c+x*l*p-o*m*p-u*l*g+o*d*g,_=f*d*c-h*m*c-f*l*p+a*m*p+h*l*g-a*d*g,y=h*x*c-f*u*c+f*o*p-a*x*p-h*o*g+a*u*g,E=f*u*l-h*x*l-f*o*d+a*x*d+h*o*m-a*u*m,M=t*v+i*_+n*y+r*E;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/M;return e[0]=v*C,e[1]=(x*d*r-u*m*r-x*n*p+i*m*p+u*n*g-i*d*g)*C,e[2]=(o*m*r-x*l*r+x*n*c-i*m*c-o*n*g+i*l*g)*C,e[3]=(u*l*r-o*d*r-u*n*c+i*d*c+o*n*p-i*l*p)*C,e[4]=_*C,e[5]=(h*m*r-f*d*r+f*n*p-t*m*p-h*n*g+t*d*g)*C,e[6]=(f*l*r-a*m*r-f*n*c+t*m*c+a*n*g-t*l*g)*C,e[7]=(a*d*r-h*l*r+h*n*c-t*d*c-a*n*p+t*l*p)*C,e[8]=y*C,e[9]=(f*u*r-h*x*r-f*i*p+t*x*p+h*i*g-t*u*g)*C,e[10]=(a*x*r-f*o*r+f*i*c-t*x*c-a*i*g+t*o*g)*C,e[11]=(h*o*r-a*u*r-h*i*c+t*u*c+a*i*p-t*o*p)*C,e[12]=E*C,e[13]=(h*x*n-f*u*n+f*i*d-t*x*d-h*i*m+t*u*m)*C,e[14]=(f*o*n-a*x*n-f*i*l+t*x*l+a*i*m-t*o*m)*C,e[15]=(a*u*n-h*o*n+h*i*l-t*u*l-a*i*d+t*o*d)*C,this}scale(e){let t=this.elements,i=e.x,n=e.y,r=e.z;return t[0]*=i,t[4]*=n,t[8]*=r,t[1]*=i,t[5]*=n,t[9]*=r,t[2]*=i,t[6]*=n,t[10]*=r,t[3]*=i,t[7]*=n,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,n))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),n=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*a,0,c*l-n*o,h*l+n*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,n,r,a){return this.set(1,i,r,0,e,1,a,0,t,n,1,0,0,0,0,1),this}compose(e,t,i){let n=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,p=r*h,f=r*u,x=a*h,m=a*u,g=o*u,v=l*c,_=l*h,y=l*u,E=i.x,M=i.y,C=i.z;return n[0]=(1-(x+g))*E,n[1]=(p+y)*E,n[2]=(f-_)*E,n[3]=0,n[4]=(p-y)*M,n[5]=(1-(d+g))*M,n[6]=(m+v)*M,n[7]=0,n[8]=(f+_)*C,n[9]=(m-v)*C,n[10]=(1-(d+x))*C,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,t,i){let n=this.elements,r=Ln.set(n[0],n[1],n[2]).length(),a=Ln.set(n[4],n[5],n[6]).length(),o=Ln.set(n[8],n[9],n[10]).length();this.determinant()<0&&(r=-r),e.x=n[12],e.y=n[13],e.z=n[14],ai.copy(this);let l=1/r,c=1/a,h=1/o;return ai.elements[0]*=l,ai.elements[1]*=l,ai.elements[2]*=l,ai.elements[4]*=c,ai.elements[5]*=c,ai.elements[6]*=c,ai.elements[8]*=h,ai.elements[9]*=h,ai.elements[10]*=h,t.setFromRotationMatrix(ai),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,n,r,a,o=2e3){let l=this.elements,c=2*r/(t-e),h=2*r/(i-n),u=(t+e)/(t-e),d=(i+n)/(i-n),p,f;if(o===es)p=-(a+r)/(a-r),f=-2*a*r/(a-r);else{if(o!==Vr)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);p=-a/(a-r),f=-a*r/(a-r)}return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=f,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,n,r,a,o=2e3){let l=this.elements,c=1/(t-e),h=1/(i-n),u=1/(a-r),d=(t+e)*c,p=(i+n)*h,f,x;if(o===es)f=(a+r)*u,x=-2*u;else{if(o!==Vr)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);f=r*u,x=-1*u}return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=x,l[14]=-f,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<16;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Ln=new b,ai=new De,Vd=new b(0,0,0),Wd=new b(1,1,1),Fi=new b,cr=new b,Gt=new b,Kc=new De,Qc=new Yt,Wt=class s{constructor(e=0,t=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,n=this._order){return this._x=e,this._y=t,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let n=e.elements,r=n[0],a=n[4],o=n[8],l=n[1],c=n[5],h=n[9],u=n[2],d=n[6],p=n[10];switch(t){case"XYZ":this._y=Math.asin(Rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Rt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Rt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Rt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Rt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Kc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Kc,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Qc.setFromEuler(this),this.setFromQuaternion(Qc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Wt.DEFAULT_ORDER="XYZ";var qr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return!!(this.mask&e.mask)}isEnabled(e){return!!(this.mask&1<<e)}},jd=0,eh=new b,Un=new Yt,Ai=new De,hr=new b,ys=new b,Xd=new b,qd=new Yt,th=new b(1,0,0),ih=new b(0,1,0),nh=new b(0,0,1),sh={type:"added"},Yd={type:"removed"},Dn={type:"childadded",child:null},to={type:"childremoved",child:null},bt=class s extends ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:jd++}),this.uuid=yi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new b,t=new Wt,i=new Yt,n=new b(1,1,1);t._onChange((function(){i.setFromEuler(t,!1)})),i._onChange((function(){t.setFromQuaternion(i,void 0,!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new De},normalMatrix:{value:new He}}),this.matrix=new De,this.matrixWorld=new De,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Un.setFromAxisAngle(e,t),this.quaternion.multiply(Un),this}rotateOnWorldAxis(e,t){return Un.setFromAxisAngle(e,t),this.quaternion.premultiply(Un),this}rotateX(e){return this.rotateOnAxis(th,e)}rotateY(e){return this.rotateOnAxis(ih,e)}rotateZ(e){return this.rotateOnAxis(nh,e)}translateOnAxis(e,t){return eh.copy(e).applyQuaternion(this.quaternion),this.position.add(eh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(th,e)}translateY(e){return this.translateOnAxis(ih,e)}translateZ(e){return this.translateOnAxis(nh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ai.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?hr.copy(e):hr.set(e,t,i);let n=this.parent;this.updateWorldMatrix(!0,!1),ys.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ai.lookAt(ys,hr,this.up):Ai.lookAt(hr,ys,this.up),this.quaternion.setFromRotationMatrix(Ai),n&&(Ai.extractRotation(n.matrixWorld),Un.setFromRotationMatrix(Ai),this.quaternion.premultiply(Un.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(sh),Dn.child=e,this.dispatchEvent(Dn),Dn.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Yd),to.child=e,this.dispatchEvent(to),to.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ai.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ai.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ai),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(sh),Dn.child=e,this.dispatchEvent(Dn),Dn.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,n=this.children.length;i<n;i++){let r=this.children[i].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ys,e,Xd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ys,qd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let n={};function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map((o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()}))),n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));n.material=o}else n.material=r(e.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),p=a(e.animations),f=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),f.length>0&&(i.nodes=f)}return i.object=n,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let n=e.children[i];this.add(n.clone())}return this}};bt.DEFAULT_UP=new b(0,1,0),bt.DEFAULT_MATRIX_AUTO_UPDATE=!0,bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var oi=new b,Ci=new b,io=new b,Ii=new b,Nn=new b,Hn=new b,rh=new b,no=new b,so=new b,ro=new b,ao=new Qe,oo=new Qe,lo=new Qe,Li=class s{constructor(e=new b,t=new b,i=new b){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,n){n.subVectors(i,t),oi.subVectors(e,t),n.cross(oi);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(e,t,i,n,r){oi.subVectors(n,t),Ci.subVectors(i,t),io.subVectors(e,t);let a=oi.dot(oi),o=oi.dot(Ci),l=oi.dot(io),c=Ci.dot(Ci),h=Ci.dot(io),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(c*l-o*h)*d,f=(a*h-o*l)*d;return r.set(1-p-f,f,p)}static containsPoint(e,t,i,n){return this.getBarycoord(e,t,i,n,Ii)!==null&&Ii.x>=0&&Ii.y>=0&&Ii.x+Ii.y<=1}static getInterpolation(e,t,i,n,r,a,o,l){return this.getBarycoord(e,t,i,n,Ii)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ii.x),l.addScaledVector(a,Ii.y),l.addScaledVector(o,Ii.z),l)}static getInterpolatedAttribute(e,t,i,n,r,a){return ao.setScalar(0),oo.setScalar(0),lo.setScalar(0),ao.fromBufferAttribute(e,t),oo.fromBufferAttribute(e,i),lo.fromBufferAttribute(e,n),a.setScalar(0),a.addScaledVector(ao,r.x),a.addScaledVector(oo,r.y),a.addScaledVector(lo,r.z),a}static isFrontFacing(e,t,i,n){return oi.subVectors(i,t),Ci.subVectors(e,t),oi.cross(Ci).dot(n)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,n){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,i,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return oi.subVectors(this.c,this.b),Ci.subVectors(this.a,this.b),.5*oi.cross(Ci).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,n,r){return s.getInterpolation(e,this.a,this.b,this.c,t,i,n,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,n=this.b,r=this.c,a,o;Nn.subVectors(n,i),Hn.subVectors(r,i),no.subVectors(e,i);let l=Nn.dot(no),c=Hn.dot(no);if(l<=0&&c<=0)return t.copy(i);so.subVectors(e,n);let h=Nn.dot(so),u=Hn.dot(so);if(h>=0&&u<=h)return t.copy(n);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(i).addScaledVector(Nn,a);ro.subVectors(e,r);let p=Nn.dot(ro),f=Hn.dot(ro);if(f>=0&&p<=f)return t.copy(r);let x=p*c-l*f;if(x<=0&&c>=0&&f<=0)return o=c/(c-f),t.copy(i).addScaledVector(Hn,o);let m=h*f-p*u;if(m<=0&&u-h>=0&&p-f>=0)return rh.subVectors(r,n),o=(u-h)/(u-h+(p-f)),t.copy(n).addScaledVector(rh,o);let g=1/(m+x+d);return a=x*g,o=d*g,t.copy(i).addScaledVector(Nn,a).addScaledVector(Hn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},lu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gi={h:0,s:0,l:0},ur={h:0,s:0,l:0};function co(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+6*(e-s)*t:t<.5?e:t<2/3?s+6*(e-s)*(2/3-t):s}var ye=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ft){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,$e.toWorkingColorSpace(this,t),this}setRGB(e,t,i,n=$e.workingColorSpace){return this.r=e,this.g=t,this.b=i,$e.toWorkingColorSpace(this,n),this}setHSL(e,t,i,n=$e.workingColorSpace){if(e=ol(e,1),t=Rt(t,0,1),i=Rt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=co(a,r,e+1/3),this.g=co(a,r,e),this.b=co(a,r,e-1/3)}return $e.toWorkingColorSpace(this,n),this}setStyle(e,t=ft){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ft){let i=lu[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ui(e.r),this.g=Ui(e.g),this.b=Ui(e.b),this}copyLinearToSRGB(e){return this.r=Yn(e.r),this.g=Yn(e.g),this.b=Yn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ft){return $e.fromWorkingColorSpace(Pt.copy(this),e),65536*Math.round(Rt(255*Pt.r,0,255))+256*Math.round(Rt(255*Pt.g,0,255))+Math.round(Rt(255*Pt.b,0,255))}getHexString(e=ft){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=$e.workingColorSpace){$e.fromWorkingColorSpace(Pt.copy(this),t);let i=Pt.r,n=Pt.g,r=Pt.b,a=Math.max(i,n,r),o=Math.min(i,n,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(n-r)/u+(n<r?6:0);break;case n:l=(r-i)/u+2;break;case r:l=(i-n)/u+4}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=$e.workingColorSpace){return $e.fromWorkingColorSpace(Pt.copy(this),t),e.r=Pt.r,e.g=Pt.g,e.b=Pt.b,e}getStyle(e=ft){$e.fromWorkingColorSpace(Pt.copy(this),e);let t=Pt.r,i=Pt.g,n=Pt.b;return e!==ft?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*i)},${Math.round(255*n)})`}offsetHSL(e,t,i){return this.getHSL(Gi),this.setHSL(Gi.h+e,Gi.s+t,Gi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Gi),e.getHSL(ur);let i=Is(Gi.h,ur.h,t),n=Is(Gi.s,ur.s,t),r=Is(Gi.l,ur.l,t);return this.setHSL(i,n,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,n=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*n,this.g=r[1]*t+r[4]*i+r[7]*n,this.b=r[2]*t+r[5]*i+r[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Pt=new ye;ye.NAMES=lu;var Zd=0,bi=class extends ji{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zd++}),this.uuid=yi(),this.name="",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ao,this.blendDst=Co,this.blendEquation=un,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ye(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Rn,this.stencilZFail=Rn,this.stencilZPass=Rn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let n=this[t];n!==void 0?n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[t]=i:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function n(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(i.blending=this.blending),this.side!==0&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ao&&(i.blendSrc=this.blendSrc),this.blendDst!==Co&&(i.blendDst=this.blendDst),this.blendEquation!==un&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Rn&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Rn&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Rn&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData),t){let r=n(e.textures),a=n(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let n=t.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ct=class extends bi{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wt,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},xm=$d();function $d(){let s=new ArrayBuffer(4),e=new Float32Array(s),t=new Uint32Array(s),i=new Uint32Array(512),n=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[256|l]=32768,n[l]=24,n[256|l]=24):c<-14?(i[l]=1024>>-c-14,i[256|l]=1024>>-c-14|32768,n[l]=-c-1,n[256|l]=-c-1):c<=15?(i[l]=c+15<<10,i[256|l]=c+15<<10|32768,n[l]=13,n[256|l]=13):c<128?(i[l]=31744,i[256|l]=64512,n[l]=24,n[256|l]=24):(i[l]=31744,i[256|l]=64512,n[l]=13,n[256|l]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(8388608&c);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:n,mantissaTable:r,exponentTable:a,offsetTable:o}}var xt=new b,dr=new re,vt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=al,this.updateRanges=[],this.gpuType=xi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[e+n]=t.array[i+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)dr.fromBufferAttribute(this,t),dr.applyMatrix3(e),this.setXY(t,dr.x,dr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)xt.fromBufferAttribute(this,t),xt.applyMatrix3(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)xt.fromBufferAttribute(this,t),xt.applyMatrix4(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)xt.fromBufferAttribute(this,t),xt.applyNormalMatrix(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)xt.fromBufferAttribute(this,t),xt.transformDirection(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=li(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=et(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=li(t,this.array)),t}setX(e,t){return this.normalized&&(t=et(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=li(t,this.array)),t}setY(e,t){return this.normalized&&(t=et(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=li(t,this.array)),t}setZ(e,t){return this.normalized&&(t=et(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=li(t,this.array)),t}setW(e,t){return this.normalized&&(t=et(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=et(t,this.array),i=et(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,n){return e*=this.itemSize,this.normalized&&(t=et(t,this.array),i=et(i,this.array),n=et(n,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this}setXYZW(e,t,i,n,r){return e*=this.itemSize,this.normalized&&(t=et(t,this.array),i=et(i,this.array),n=et(n,this.array),r=et(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==al&&(e.usage=this.usage),e}};var Yr=class extends vt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Zr=class extends vt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Re=class extends vt{constructor(e,t,i){super(new Float32Array(e),t,i)}},Jd=0,qt=new De,ho=new bt,On=new b,Vt=new ui,_s=new ui,wt=new b,Ke=class s extends ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Jd++}),this.uuid=yi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ou(e)?Zr:Yr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new He().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return qt.makeRotationFromQuaternion(e),this.applyMatrix4(qt),this}rotateX(e){return qt.makeRotationX(e),this.applyMatrix4(qt),this}rotateY(e){return qt.makeRotationY(e),this.applyMatrix4(qt),this}rotateZ(e){return qt.makeRotationZ(e),this.applyMatrix4(qt),this}translate(e,t,i){return qt.makeTranslation(e,t,i),this.applyMatrix4(qt),this}scale(e,t,i){return qt.makeScale(e,t,i),this.applyMatrix4(qt),this}lookAt(e){return ho.lookAt(e),ho.updateMatrix(),this.applyMatrix4(ho.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(On).negate(),this.translate(On.x,On.y,On.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let n=0,r=e.length;n<r;n++){let a=e[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Re(i,3))}else{for(let i=0,n=t.count;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ui);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new b(-1/0,-1/0,-1/0),new b(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,n=t.length;i<n;i++){let r=t[i];Vt.setFromBufferAttribute(r),this.morphTargetsRelative?(wt.addVectors(this.boundingBox.min,Vt.min),this.boundingBox.expandByPoint(wt),wt.addVectors(this.boundingBox.max,Vt.max),this.boundingBox.expandByPoint(wt)):(this.boundingBox.expandByPoint(Vt.min),this.boundingBox.expandByPoint(Vt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new di);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new b,1/0);if(e){let i=this.boundingSphere.center;if(Vt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];_s.setFromBufferAttribute(o),this.morphTargetsRelative?(wt.addVectors(Vt.min,_s.min),Vt.expandByPoint(wt),wt.addVectors(Vt.max,_s.max),Vt.expandByPoint(wt)):(Vt.expandByPoint(_s.min),Vt.expandByPoint(_s.max))}Vt.getCenter(i);let n=0;for(let r=0,a=e.count;r<a;r++)wt.fromBufferAttribute(e,r),n=Math.max(n,i.distanceToSquared(wt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)wt.fromBufferAttribute(o,c),l&&(On.fromBufferAttribute(e,c),wt.add(On)),n=Math.max(n,i.distanceToSquared(wt))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let i=t.position,n=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new vt(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let L=0;L<i.count;L++)o[L]=new b,l[L]=new b;let c=new b,h=new b,u=new b,d=new re,p=new re,f=new re,x=new b,m=new b;function g(L,H,F){c.fromBufferAttribute(i,L),h.fromBufferAttribute(i,H),u.fromBufferAttribute(i,F),d.fromBufferAttribute(r,L),p.fromBufferAttribute(r,H),f.fromBufferAttribute(r,F),h.sub(c),u.sub(c),p.sub(d),f.sub(d);let z=1/(p.x*f.y-f.x*p.y);isFinite(z)&&(x.copy(h).multiplyScalar(f.y).addScaledVector(u,-p.y).multiplyScalar(z),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-f.x).multiplyScalar(z),o[L].add(x),o[H].add(x),o[F].add(x),l[L].add(m),l[H].add(m),l[F].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let L=0,H=v.length;L<H;++L){let F=v[L],z=F.start;for(let G=z,q=z+F.count;G<q;G+=3)g(e.getX(G+0),e.getX(G+1),e.getX(G+2))}let _=new b,y=new b,E=new b,M=new b;function C(L){E.fromBufferAttribute(n,L),M.copy(E);let H=o[L];_.copy(H),_.sub(E.multiplyScalar(E.dot(H))).normalize(),y.crossVectors(M,H);let F=y.dot(l[L])<0?-1:1;a.setXYZW(L,_.x,_.y,_.z,F)}for(let L=0,H=v.length;L<H;++L){let F=v[L],z=F.start;for(let G=z,q=z+F.count;G<q;G+=3)C(e.getX(G+0)),C(e.getX(G+1)),C(e.getX(G+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new vt(new Float32Array(3*t.count),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let n=new b,r=new b,a=new b,o=new b,l=new b,c=new b,h=new b,u=new b;if(e)for(let d=0,p=e.count;d<p;d+=3){let f=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);n.fromBufferAttribute(t,f),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(n,r),h.cross(u),o.fromBufferAttribute(i,f),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(f,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)n.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(n,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)wt.fromBufferAttribute(e,t),wt.normalize(),e.setXYZ(t,wt.x,wt.y,wt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),p=0,f=0;for(let x=0,m=l.length;x<m;x++){p=o.isInterleavedBufferAttribute?l[x]*o.data.stride+o.offset:l[x]*h;for(let g=0;g<h;g++)d[f++]=c[p++]}return new vt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,i=this.index.array,n=this.attributes;for(let o in n){let l=e(n[o],i);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=e(c[h],i);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let n={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(n[l]=h,r=!0)}r&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let n=e.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ah=new De,an=new ts,pr=new di,oh=new b,fr=new b,mr=new b,gr=new b,uo=new b,xr=new b,lh=new b,vr=new b,P=class extends bt{constructor(e=new Ke,t=new Ct){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,r=i.length;n<r;n++){let a=i[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=n}}}}getVertexPosition(e,t){let i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(n,e);let o=this.morphTargetInfluences;if(r&&o){xr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(uo.fromBufferAttribute(u,e),a?xr.addScaledVector(uo,h):xr.addScaledVector(uo.sub(t),h))}t.add(xr)}return t}raycast(e,t){let i=this.geometry,n=this.material,r=this.matrixWorld;if(n!==void 0){if(i.boundingSphere===null&&i.computeBoundingSphere(),pr.copy(i.boundingSphere),pr.applyMatrix4(r),an.copy(e.ray).recast(e.near),pr.containsPoint(an.origin)===!1&&(an.intersectSphere(pr,oh)===null||an.origin.distanceToSquared(oh)>(e.far-e.near)**2))return;ah.copy(r).invert(),an.copy(e.ray).applyMatrix4(ah),i.boundingBox!==null&&an.intersectsBox(i.boundingBox)===!1||this._computeIntersections(e,t,an)}}_computeIntersections(e,t,i){let n,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let f=0,x=d.length;f<x;f++){let m=d[f],g=a[m.materialIndex];for(let v=Math.max(m.start,p.start),_=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));v<_;v+=3)n=yr(this,g,e,i,c,h,u,o.getX(v),o.getX(v+1),o.getX(v+2)),n&&(n.faceIndex=Math.floor(v/3),n.face.materialIndex=m.materialIndex,t.push(n))}else for(let f=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);f<x;f+=3)n=yr(this,a,e,i,c,h,u,o.getX(f),o.getX(f+1),o.getX(f+2)),n&&(n.faceIndex=Math.floor(f/3),t.push(n));else if(l!==void 0)if(Array.isArray(a))for(let f=0,x=d.length;f<x;f++){let m=d[f],g=a[m.materialIndex];for(let v=Math.max(m.start,p.start),_=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));v<_;v+=3)n=yr(this,g,e,i,c,h,u,v,v+1,v+2),n&&(n.faceIndex=Math.floor(v/3),n.face.materialIndex=m.materialIndex,t.push(n))}else for(let f=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);f<x;f+=3)n=yr(this,a,e,i,c,h,u,f,f+1,f+2),n&&(n.faceIndex=Math.floor(f/3),t.push(n))}};function yr(s,e,t,i,n,r,a,o,l,c){s.getVertexPosition(o,fr),s.getVertexPosition(l,mr),s.getVertexPosition(c,gr);let h=(function(u,d,p,f,x,m,g,v){let _;if(_=d.side===1?f.intersectTriangle(g,m,x,!0,v):f.intersectTriangle(x,m,g,d.side===0,v),_===null)return null;vr.copy(v),vr.applyMatrix4(u.matrixWorld);let y=p.ray.origin.distanceTo(vr);return y<p.near||y>p.far?null:{distance:y,point:vr.clone(),object:u}})(s,e,t,i,fr,mr,gr,lh);if(h){let u=new b;Li.getBarycoord(lh,fr,mr,gr,u),n&&(h.uv=Li.getInterpolatedAttribute(n,o,l,c,u,new re)),r&&(h.uv1=Li.getInterpolatedAttribute(r,o,l,c,u,new re)),a&&(h.normal=Li.getInterpolatedAttribute(a,o,l,c,u,new b),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new b,materialIndex:0};Li.getNormal(fr,mr,gr,d.normal),h.face=d,h.barycoord=u}return h}var he=class s extends Ke{constructor(e=1,t=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};let o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,p=0;function f(x,m,g,v,_,y,E,M,C,L,H){let F=y/C,z=E/L,G=y/2,q=E/2,W=M/2,Z=C+1,$=L+1,ae=0,se=0,Me=new b;for(let we=0;we<$;we++){let ie=we*z-q;for(let le=0;le<Z;le++){let ve=le*F-G;Me[x]=ve*v,Me[m]=ie*_,Me[g]=W,c.push(Me.x,Me.y,Me.z),Me[x]=0,Me[m]=0,Me[g]=M>0?1:-1,h.push(Me.x,Me.y,Me.z),u.push(le/C),u.push(1-we/L),ae+=1}}for(let we=0;we<L;we++)for(let ie=0;ie<C;ie++){let le=d+ie+Z*we,ve=d+ie+Z*(we+1),_e=d+(ie+1)+Z*(we+1),de=d+(ie+1)+Z*we;l.push(le,ve,de),l.push(ve,_e,de),se+=6}o.addGroup(p,se,H),p+=se,d+=ae}f("z","y","x",-1,-1,i,t,e,a,r,0),f("z","y","x",1,-1,i,t,-e,a,r,1),f("x","z","y",1,1,e,i,t,n,a,2),f("x","z","y",1,-1,e,i,-t,n,a,3),f("x","y","z",1,-1,e,t,i,n,r,4),f("x","y","z",-1,-1,e,t,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new Re(c,3)),this.setAttribute("normal",new Re(h,3)),this.setAttribute("uv",new Re(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function is(s){let e={};for(let t in s){e[t]={};for(let i in s[t]){let n=s[t][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=n.clone():Array.isArray(n)?e[t][i]=n.slice():e[t][i]=n}}return e}function zt(s){let e={};for(let t=0;t<s.length;t++){let i=is(s[t]);for(let n in i)e[n]=i[n]}return e}function cu(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:$e.workingColorSpace}var Kd={clone:is,merge:zt},Zt=class extends bi{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=is(e.uniforms),this.uniformsGroups=(function(t){let i=[];for(let n=0;n<t.length;n++)i.push(t[n].clone());return i})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:"m4",value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},zs=class extends bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new De,this.projectionMatrix=new De,this.projectionMatrixInverse=new De,this.coordinateSystem=es}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Vi=new b,ch=new re,hh=new re,Lt=class extends zs{constructor(e=50,t=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*Os*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*qn*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*Os*Math.atan(Math.tan(.5*qn*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Vi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Vi.x,Vi.y).multiplyScalar(-e/Vi.z),Vi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Vi.x,Vi.y).multiplyScalar(-e/Vi.z)}getViewSize(e,t){return this.getViewBounds(e,ch,hh),t.subVectors(hh,ch)}setViewOffset(e,t,i,n,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*qn*this.fov)/this.zoom,i=2*t,n=this.aspect*i,r=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*n/l,t-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},zn=-90,ul=class extends bt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new Lt(zn,1,e,t);n.layers=this.layers,this.add(n);let r=new Lt(zn,1,e,t);r.layers=this.layers,this.add(r);let a=new Lt(zn,1,e,t);a.layers=this.layers,this.add(a);let o=new Lt(zn,1,e,t);o.layers=this.layers,this.add(o);let l=new Lt(zn,1,e,t);l.layers=this.layers,this.add(l);let c=new Lt(zn,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,n,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===es)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==Vr)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,n),e.render(t,r),e.setRenderTarget(i,1,n),e.render(t,a),e.setRenderTarget(i,2,n),e.render(t,o),e.setRenderTarget(i,3,n),e.render(t,l),e.setRenderTarget(i,4,n),e.render(t,c),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,n),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=f,i.texture.needsPMREMUpdate=!0}},$r=class extends kt{constructor(e,t,i,n,r,a,o,l,c,h){super(e=e!==void 0?e:[],t=t!==void 0?t:$n,i,n,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},dl=class extends hi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},n=[i,i,i,i,i,i];this.texture=new $r(n,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Ut}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new he(5,5,5),r=new Zt({name:"CubemapFromEquirect",uniforms:is(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:1,blending:0});r.uniforms.tEquirect.value=t;let a=new P(n,r),o=t.minFilter;return t.minFilter===gi&&(t.minFilter=Ut),new ul(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,n){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,n);e.setRenderTarget(r)}},po=new b,Qd=new b,ep=new He,Pi=class{constructor(e=new b(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,n){return this.normal.set(e,t,i),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let n=po.subVectors(i,t).cross(Qd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(po),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/n;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||ep.getNormalMatrix(e),n=this.coplanarPoint(po).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},on=new di,_r=new b,ns=class{constructor(e=new Pi,t=new Pi,i=new Pi,n=new Pi,r=new Pi,a=new Pi){this.planes=[e,t,i,n,r,a]}set(e,t,i,n,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=2e3){let i=this.planes,n=e.elements,r=n[0],a=n[1],o=n[2],l=n[3],c=n[4],h=n[5],u=n[6],d=n[7],p=n[8],f=n[9],x=n[10],m=n[11],g=n[12],v=n[13],_=n[14],y=n[15];if(i[0].setComponents(l-r,d-c,m-p,y-g).normalize(),i[1].setComponents(l+r,d+c,m+p,y+g).normalize(),i[2].setComponents(l+a,d+h,m+f,y+v).normalize(),i[3].setComponents(l-a,d-h,m-f,y-v).normalize(),i[4].setComponents(l-o,d-u,m-x,y-_).normalize(),t===es)i[5].setComponents(l+o,d+u,m+x,y+_).normalize();else{if(t!==Vr)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);i[5].setComponents(o,u,x,_).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),on.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),on.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(on)}intersectsSprite(e){return on.center.set(0,0,0),on.radius=.7071067811865476,on.applyMatrix4(e.matrixWorld),this.intersectsSphere(on)}intersectsSphere(e){let t=this.planes,i=e.center,n=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let n=t[i];if(_r.x=n.normal.x>0?e.max.x:e.min.x,_r.y=n.normal.y>0?e.max.y:e.min.y,_r.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(_r)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function hu(){let s=null,e=!1,t=null,i=null;function n(r,a){t(r,a),i=s.requestAnimationFrame(n)}return{start:function(){e!==!0&&t!==null&&(i=s.requestAnimationFrame(n),e=!0)},stop:function(){s.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function tp(s){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let i=e.get(t);i&&(s.deleteBuffer(i.buffer),e.delete(t))},update:function(t,i){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let r=e.get(t);return void((!r||r.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let n=e.get(t);if(n===void 0)e.set(t,(function(r,a){let o=r.array,l=r.usage,c=o.byteLength,h=s.createBuffer(),u;if(s.bindBuffer(a,h),s.bufferData(a,o,l),r.onUploadCallback(),o instanceof Float32Array)u=s.FLOAT;else if(o instanceof Uint16Array)u=r.isFloat16BufferAttribute?s.HALF_FLOAT:s.UNSIGNED_SHORT;else if(o instanceof Int16Array)u=s.SHORT;else if(o instanceof Uint32Array)u=s.UNSIGNED_INT;else if(o instanceof Int32Array)u=s.INT;else if(o instanceof Int8Array)u=s.BYTE;else if(o instanceof Uint8Array)u=s.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);u=s.UNSIGNED_BYTE}return{buffer:h,type:u,bytesPerElement:o.BYTES_PER_ELEMENT,version:r.version,size:c}})(t,i));else if(n.version<t.version){if(n.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(r,a,o){let l=a.array,c=a.updateRanges;if(s.bindBuffer(o,r),c.length===0)s.bufferSubData(o,0,l);else{c.sort(((u,d)=>u.start-d.start));let h=0;for(let u=1;u<c.length;u++){let d=c[h],p=c[u];p.start<=d.start+d.count+1?d.count=Math.max(d.count,p.start+p.count-d.start):(++h,c[h]=p)}c.length=h+1;for(let u=0,d=c.length;u<d;u++){let p=c[u];s.bufferSubData(o,p.start*l.BYTES_PER_ELEMENT,l,p.start,p.count)}a.clearUpdateRanges()}a.onUploadCallback()})(n.buffer,t,i),n.version=t.version}}}}var $t=class s extends Ke{constructor(e=1,t=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:n};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,u=e/o,d=t/l,p=[],f=[],x=[],m=[];for(let g=0;g<h;g++){let v=g*d-a;for(let _=0;_<c;_++){let y=_*u-r;f.push(y,-v,0),x.push(0,0,1),m.push(_/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<o;v++){let _=v+c*g,y=v+c*(g+1),E=v+1+c*(g+1),M=v+1+c*g;p.push(_,y,M),p.push(y,E,M)}this.setIndex(p),this.setAttribute("position",new Re(f,3)),this.setAttribute("normal",new Re(x,3)),this.setAttribute("uv",new Re(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},Be={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,common:`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:"gl_FragColor = linearToOutputTexel( gl_FragColor );",colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,lights_physical_pars_fragment:`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distanceRGBA_vert:`#define DISTANCE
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
}`,distanceRGBA_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},ue={common:{diffuse:{value:new ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new He}},envmap:{envMap:{value:null},envMapRotation:{value:new He},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new He}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new He}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new He},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new He},normalScale:{value:new re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new He},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new He}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new He}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new He}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0},uvTransform:{value:new He}},sprite:{diffuse:{value:new ye(16777215)},opacity:{value:1},center:{value:new re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}}},mi={basic:{uniforms:zt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.fog]),vertexShader:Be.meshbasic_vert,fragmentShader:Be.meshbasic_frag},lambert:{uniforms:zt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new ye(0)}}]),vertexShader:Be.meshlambert_vert,fragmentShader:Be.meshlambert_frag},phong:{uniforms:zt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new ye(0)},specular:{value:new ye(1118481)},shininess:{value:30}}]),vertexShader:Be.meshphong_vert,fragmentShader:Be.meshphong_frag},standard:{uniforms:zt([ue.common,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.roughnessmap,ue.metalnessmap,ue.fog,ue.lights,{emissive:{value:new ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Be.meshphysical_vert,fragmentShader:Be.meshphysical_frag},toon:{uniforms:zt([ue.common,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.gradientmap,ue.fog,ue.lights,{emissive:{value:new ye(0)}}]),vertexShader:Be.meshtoon_vert,fragmentShader:Be.meshtoon_frag},matcap:{uniforms:zt([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,{matcap:{value:null}}]),vertexShader:Be.meshmatcap_vert,fragmentShader:Be.meshmatcap_frag},points:{uniforms:zt([ue.points,ue.fog]),vertexShader:Be.points_vert,fragmentShader:Be.points_frag},dashed:{uniforms:zt([ue.common,ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Be.linedashed_vert,fragmentShader:Be.linedashed_frag},depth:{uniforms:zt([ue.common,ue.displacementmap]),vertexShader:Be.depth_vert,fragmentShader:Be.depth_frag},normal:{uniforms:zt([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,{opacity:{value:1}}]),vertexShader:Be.meshnormal_vert,fragmentShader:Be.meshnormal_frag},sprite:{uniforms:zt([ue.sprite,ue.fog]),vertexShader:Be.sprite_vert,fragmentShader:Be.sprite_frag},background:{uniforms:{uvTransform:{value:new He},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Be.background_vert,fragmentShader:Be.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new He}},vertexShader:Be.backgroundCube_vert,fragmentShader:Be.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Be.cube_vert,fragmentShader:Be.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Be.equirect_vert,fragmentShader:Be.equirect_frag},distanceRGBA:{uniforms:zt([ue.common,ue.displacementmap,{referencePosition:{value:new b},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Be.distanceRGBA_vert,fragmentShader:Be.distanceRGBA_frag},shadow:{uniforms:zt([ue.lights,ue.fog,{color:{value:new ye(0)},opacity:{value:1}}]),vertexShader:Be.shadow_vert,fragmentShader:Be.shadow_frag}};mi.physical={uniforms:zt([mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new He},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new He},clearcoatNormalScale:{value:new re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new He},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new He},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new He},sheen:{value:0},sheenColor:{value:new ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new He},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new He},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new He},transmissionSamplerSize:{value:new re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new He},attenuationDistance:{value:0},attenuationColor:{value:new ye(0)},specularColor:{value:new ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new He},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new He},anisotropyVector:{value:new re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new He}}]),vertexShader:Be.meshphysical_vert,fragmentShader:Be.meshphysical_frag};var br={r:0,b:0,g:0},ln=new Wt,ip=new De;function np(s,e,t,i,n,r,a){let o=new ye(0),l,c,h=r===!0?0:1,u=null,d=0,p=null;function f(m){let g=m.isScene===!0?m.background:null;return g&&g.isTexture&&(g=(m.backgroundBlurriness>0?t:e).get(g)),g}function x(m,g){m.getRGB(br,cu(s)),i.buffers.color.setClear(br.r,br.g,br.b,g,a)}return{getClearColor:function(){return o},setClearColor:function(m,g=1){o.set(m),h=g,x(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(m){h=m,x(o,h)},render:function(m){let g=!1,v=f(m);v===null?x(o,h):v&&v.isColor&&(x(v,1),g=!0);let _=s.xr.getEnvironmentBlendMode();_==="additive"?i.buffers.color.setClear(0,0,0,1,a):_==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(s.autoClear||g)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))},addToRenderList:function(m,g){let v=f(g);v&&(v.isCubeTexture||v.mapping===xa)?(c===void 0&&(c=new P(new he(1,1,1),new Zt({name:"BackgroundCubeMaterial",uniforms:is(mi.backgroundCube.uniforms),vertexShader:mi.backgroundCube.vertexShader,fragmentShader:mi.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(_,y,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),ln.copy(g.backgroundRotation),ln.x*=-1,ln.y*=-1,ln.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(ln.y*=-1,ln.z*=-1),c.material.uniforms.envMap.value=v,c.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ip.makeRotationFromEuler(ln)),c.material.toneMapped=$e.getTransfer(v.colorSpace)!==tt,u===v&&d===v.version&&p===s.toneMapping||(c.material.needsUpdate=!0,u=v,d=v.version,p=s.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new P(new $t(2,2),new Zt({name:"BackgroundMaterial",uniforms:is(mi.background.uniforms),vertexShader:mi.background.vertexShader,fragmentShader:mi.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,l.material.toneMapped=$e.getTransfer(v.colorSpace)!==tt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),u===v&&d===v.version&&p===s.toneMapping||(l.material.needsUpdate=!0,u=v,d=v.version,p=s.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}}}function sp(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=c(null),r=n,a=!1;function o(g){return s.bindVertexArray(g)}function l(g){return s.deleteVertexArray(g)}function c(g){let v=[],_=[],y=[];for(let E=0;E<t;E++)v[E]=0,_[E]=0,y[E]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:v,enabledAttributes:_,attributeDivisors:y,object:g,attributes:{},index:null}}function h(){let g=r.newAttributes;for(let v=0,_=g.length;v<_;v++)g[v]=0}function u(g){d(g,0)}function d(g,v){let _=r.newAttributes,y=r.enabledAttributes,E=r.attributeDivisors;_[g]=1,y[g]===0&&(s.enableVertexAttribArray(g),y[g]=1),E[g]!==v&&(s.vertexAttribDivisor(g,v),E[g]=v)}function p(){let g=r.newAttributes,v=r.enabledAttributes;for(let _=0,y=v.length;_<y;_++)v[_]!==g[_]&&(s.disableVertexAttribArray(_),v[_]=0)}function f(g,v,_,y,E,M,C){C===!0?s.vertexAttribIPointer(g,v,_,E,M):s.vertexAttribPointer(g,v,_,y,E,M)}function x(){m(),a=!0,r!==n&&(r=n,o(r.object))}function m(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:function(g,v,_,y,E){let M=!1,C=(function(L,H,F){let z=F.wireframe===!0,G=i[L.id];G===void 0&&(G={},i[L.id]=G);let q=G[H.id];q===void 0&&(q={},G[H.id]=q);let W=q[z];return W===void 0&&(W=c(s.createVertexArray()),q[z]=W),W})(y,_,v);r!==C&&(r=C,o(r.object)),M=(function(L,H,F,z){let G=r.attributes,q=H.attributes,W=0,Z=F.getAttributes();for(let $ in Z)if(Z[$].location>=0){let ae=G[$],se=q[$];if(se===void 0&&($==="instanceMatrix"&&L.instanceMatrix&&(se=L.instanceMatrix),$==="instanceColor"&&L.instanceColor&&(se=L.instanceColor)),ae===void 0||ae.attribute!==se||se&&ae.data!==se.data)return!0;W++}return r.attributesNum!==W||r.index!==z})(g,y,_,E),M&&(function(L,H,F,z){let G={},q=H.attributes,W=0,Z=F.getAttributes();for(let $ in Z)if(Z[$].location>=0){let ae=q[$];ae===void 0&&($==="instanceMatrix"&&L.instanceMatrix&&(ae=L.instanceMatrix),$==="instanceColor"&&L.instanceColor&&(ae=L.instanceColor));let se={};se.attribute=ae,ae&&ae.data&&(se.data=ae.data),G[$]=se,W++}r.attributes=G,r.attributesNum=W,r.index=z})(g,y,_,E),E!==null&&e.update(E,s.ELEMENT_ARRAY_BUFFER),(M||a)&&(a=!1,(function(L,H,F,z){h();let G=z.attributes,q=F.getAttributes(),W=H.defaultAttributeValues;for(let Z in q){let $=q[Z];if($.location>=0){let ae=G[Z];if(ae===void 0&&(Z==="instanceMatrix"&&L.instanceMatrix&&(ae=L.instanceMatrix),Z==="instanceColor"&&L.instanceColor&&(ae=L.instanceColor)),ae!==void 0){let se=ae.normalized,Me=ae.itemSize,we=e.get(ae);if(we===void 0)continue;let ie=we.buffer,le=we.type,ve=we.bytesPerElement,_e=le===s.INT||le===s.UNSIGNED_INT||ae.gpuType===nc;if(ae.isInterleavedBufferAttribute){let de=ae.data,R=de.stride,w=ae.offset;if(de.isInstancedInterleavedBuffer){for(let O=0;O<$.locationSize;O++)d($.location+O,de.meshPerAttribute);L.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let O=0;O<$.locationSize;O++)u($.location+O);s.bindBuffer(s.ARRAY_BUFFER,ie);for(let O=0;O<$.locationSize;O++)f($.location+O,Me/$.locationSize,le,se,R*ve,(w+Me/$.locationSize*O)*ve,_e)}else{if(ae.isInstancedBufferAttribute){for(let de=0;de<$.locationSize;de++)d($.location+de,ae.meshPerAttribute);L.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let de=0;de<$.locationSize;de++)u($.location+de);s.bindBuffer(s.ARRAY_BUFFER,ie);for(let de=0;de<$.locationSize;de++)f($.location+de,Me/$.locationSize,le,se,Me*ve,Me/$.locationSize*de*ve,_e)}}else if(W!==void 0){let se=W[Z];if(se!==void 0)switch(se.length){case 2:s.vertexAttrib2fv($.location,se);break;case 3:s.vertexAttrib3fv($.location,se);break;case 4:s.vertexAttrib4fv($.location,se);break;default:s.vertexAttrib1fv($.location,se)}}}}p()})(g,v,_,y),E!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(E).buffer))},reset:x,resetDefaultState:m,dispose:function(){x();for(let g in i){let v=i[g];for(let _ in v){let y=v[_];for(let E in y)l(y[E].object),delete y[E];delete v[_]}delete i[g]}},releaseStatesOfGeometry:function(g){if(i[g.id]===void 0)return;let v=i[g.id];for(let _ in v){let y=v[_];for(let E in y)l(y[E].object),delete y[E];delete v[_]}delete i[g.id]},releaseStatesOfProgram:function(g){for(let v in i){let _=i[v];if(_[g.id]===void 0)continue;let y=_[g.id];for(let E in y)l(y[E].object),delete y[E];delete _[g.id]}},initAttributes:h,enableAttribute:u,disableUnusedAttributes:p}}function rp(s,e,t){let i;function n(r,a,o){o!==0&&(s.drawArraysInstanced(i,r,a,o),t.update(a,i,o))}this.setMode=function(r){i=r},this.render=function(r,a){s.drawArrays(i,r,a),t.update(a,i,1)},this.renderInstances=n,this.renderMultiDraw=function(r,a,o){if(o===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,r,0,a,0,o);let l=0;for(let c=0;c<o;c++)l+=a[c];t.update(l,i,1)},this.renderMultiDrawInstances=function(r,a,o,l){if(o===0)return;let c=e.get("WEBGL_multi_draw");if(c===null)for(let h=0;h<r.length;h++)n(r[h],a[h],l[h]);else{c.multiDrawArraysInstancedWEBGL(i,r,0,a,0,l,0,o);let h=0;for(let u=0;u<o;u++)h+=a[u]*l[u];t.update(h,i,1)}}}function ap(s,e,t,i){let n;function r(d){if(d==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=t.precision!==void 0?t.precision:"highp",o=r(a);o!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);let l=t.logarithmicDepthBuffer===!0,c=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),h=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),u=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let d=e.get("EXT_texture_filter_anisotropic");n=s.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n},getMaxPrecision:r,textureFormatReadable:function(d){return d===vi||i.convert(d)===s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(d){let p=d===bn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(d!==_i&&i.convert(d)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&d!==xi&&!p)},precision:a,logarithmicDepthBuffer:l,reverseDepthBuffer:c,maxTextures:h,maxVertexTextures:u,maxTextureSize:s.getParameter(s.MAX_TEXTURE_SIZE),maxCubemapSize:s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:s.getParameter(s.MAX_VERTEX_ATTRIBS),maxVertexUniforms:s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:s.getParameter(s.MAX_VARYING_VECTORS),maxFragmentUniforms:s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:u>0,maxSamples:s.getParameter(s.MAX_SAMPLES)}}function op(s){let e=this,t=null,i=0,n=!1,r=!1,a=new Pi,o=new He,l={value:null,needsUpdate:!1};function c(h,u,d,p){let f=h!==null?h.length:0,x=null;if(f!==0){if(x=l.value,p!==!0||x===null){let m=d+4*f,g=u.matrixWorldInverse;o.getNormalMatrix(g),(x===null||x.length<m)&&(x=new Float32Array(m));for(let v=0,_=d;v!==f;++v,_+=4)a.copy(h[v]).applyMatrix4(g,o),a.normal.toArray(x,_),x[_+3]=a.constant}l.value=x,l.needsUpdate=!0}return e.numPlanes=f,e.numIntersection=0,x}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||i!==0||n;return n=u,i=h.length,d},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){t=c(h,u,0)},this.setState=function(h,u,d){let p=h.clippingPlanes,f=h.clipIntersection,x=h.clipShadows,m=s.get(h);if(!n||p===null||p.length===0||r&&!x)r?c(null):(function(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0})();else{let g=r?0:i,v=4*g,_=m.clippingState||null;l.value=_,_=c(p,u,v,d);for(let y=0;y!==v;++y)_[y]=t[y];m.clippingState=_,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=g}}}function lp(s){let e=new WeakMap;function t(n,r){return r===Io?n.mapping=$n:r===Po&&(n.mapping=Jn),n}function i(n){let r=n.target;r.removeEventListener("dispose",i);let a=e.get(r);a!==void 0&&(e.delete(r),a.dispose())}return{get:function(n){if(n&&n.isTexture){let r=n.mapping;if(r===Io||r===Po){if(e.has(n))return t(e.get(n).texture,n.mapping);{let a=n.image;if(a&&a.height>0){let o=new dl(a.height);return o.fromEquirectangularTexture(s,n),e.set(n,o),n.addEventListener("dispose",i),t(o.texture,n.mapping)}return null}}}return n},dispose:function(){e=new WeakMap}}}var ss=class extends zs{constructor(e=-1,t=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-e,a=i+e,o=n+t,l=n-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},uh=[.125,.215,.35,.446,.526,.582],bs=20,fo=new ss,dh=new ye,mo=null,go=0,xo=0,vo=!1,hn=(1+Math.sqrt(5))/2,Bn=1/hn,ph=[new b(-hn,Bn,0),new b(hn,Bn,0),new b(-Bn,0,hn),new b(Bn,0,hn),new b(0,hn,-Bn),new b(0,hn,Bn),new b(-1,1,-1),new b(1,1,-1),new b(-1,1,1),new b(1,1,1)],Jr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,n=100){mo=this._renderer.getRenderTarget(),go=this._renderer.getActiveCubeFace(),xo=this._renderer.getActiveMipmapLevel(),vo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,n,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(mo,go,xo),this._renderer.xr.enabled=vo,e.scissorTest=!1,Mr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===$n||e.mapping===Jn?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),mo=this._renderer.getRenderTarget(),go=this._renderer.getActiveCubeFace(),xo=this._renderer.getActiveMipmapLevel(),vo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Ut,minFilter:Ut,generateMipmaps:!1,type:bn,format:vi,colorSpace:os,depthBuffer:!1},n=fh(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=fh(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(a){let o=[],l=[],c=[],h=a,u=a-4+1+uh.length;for(let d=0;d<u;d++){let p=Math.pow(2,h);l.push(p);let f=1/p;d>a-4?f=uh[d-a+4-1]:d===0&&(f=0),c.push(f);let x=1/(p-2),m=-x,g=1+x,v=[m,m,g,m,g,g,m,m,g,g,m,g],_=6,y=6,E=3,M=2,C=1,L=new Float32Array(E*y*_),H=new Float32Array(M*y*_),F=new Float32Array(C*y*_);for(let G=0;G<_;G++){let q=G%3*2/3-1,W=G>2?0:-1,Z=[q,W,0,q+2/3,W,0,q+2/3,W+1,0,q,W,0,q+2/3,W+1,0,q,W+1,0];L.set(Z,E*y*G),H.set(v,M*y*G);let $=[G,G,G,G,G,G];F.set($,C*y*G)}let z=new Ke;z.setAttribute("position",new vt(L,E)),z.setAttribute("uv",new vt(H,M)),z.setAttribute("faceIndex",new vt(F,C)),o.push(z),h>4&&h--}return{lodPlanes:o,sizeLods:l,sigmas:c}})(r)),this._blurMaterial=(function(a,o,l){let c=new Float32Array(bs),h=new b(0,1,0);return new Zt({name:"SphericalGaussianBlur",defines:{n:bs,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:hc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:0,depthTest:!1,depthWrite:!1})})(r,e,t)}return n}_compileMaterial(e){let t=new P(this._lodPlanes[0],e);this._renderer.compile(t,fo)}_sceneToCubeUV(e,t,i,n){let r=new Lt(90,1,t,i),a=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,h=l.toneMapping;l.getClearColor(dh),l.toneMapping=0,l.autoClear=!1;let u=new Ct({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),d=new P(new he,u),p=!1,f=e.background;f?f.isColor&&(u.color.copy(f),e.background=null,p=!0):(u.color.copy(dh),p=!0);for(let x=0;x<6;x++){let m=x%3;m===0?(r.up.set(0,a[x],0),r.lookAt(o[x],0,0)):m===1?(r.up.set(0,0,a[x]),r.lookAt(0,o[x],0)):(r.up.set(0,a[x],0),r.lookAt(0,0,o[x]));let g=this._cubeSize;Mr(n,m*g,x>2?g:0,g,g),l.setRenderTarget(n),p&&l.render(d,r),l.render(e,r)}d.geometry.dispose(),d.material.dispose(),l.toneMapping=h,l.autoClear=c,e.background=f}_textureToCubeUV(e,t){let i=this._renderer,n=e.mapping===$n||e.mapping===Jn;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=gh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=mh());let r=n?this._cubemapMaterial:this._equirectMaterial,a=new P(this._lodPlanes[0],r);r.uniforms.envMap.value=e;let o=this._cubeSize;Mr(t,0,0,3*o,2*o),i.setRenderTarget(t),i.render(a,fo)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let n=this._lodPlanes.length;for(let r=1;r<n;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=ph[(n-r-1)%ph.length];this._blur(e,r-1,r,a,o)}t.autoClear=i}_blur(e,t,i,n,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,n,"latitudinal",r),this._halfBlur(a,e,i,i,n,"longitudinal",r)}_halfBlur(e,t,i,n,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new P(this._lodPlanes[n],c),u=c.uniforms,d=this._sizeLods[i]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/39,f=r/p,x=isFinite(r)?1+Math.floor(3*f):bs;x>bs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to 20`);let m=[],g=0;for(let y=0;y<bs;++y){let E=y/f,M=Math.exp(-E*E/2);m.push(M),y===0?g+=M:y<x&&(g+=2*M)}for(let y=0;y<m.length;y++)m[y]=m[y]/g;u.envMap.value=e.texture,u.samples.value=x,u.weights.value=m,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:v}=this;u.dTheta.value=p,u.mipInt.value=v-i;let _=this._sizeLods[n];Mr(t,3*_*(n>v-4?n-v+4:0),4*(this._cubeSize-_),3*_,2*_),l.setRenderTarget(t),l.render(h,fo)}};function fh(s,e,t){let i=new hi(s,e,t);return i.texture.mapping=xa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Mr(s,e,t,i,n){s.viewport.set(e,t,i,n),s.scissor.set(e,t,i,n)}function mh(){return new Zt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:hc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function gh(){return new Zt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:hc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function hc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function cp(s){let e=new WeakMap,t=null;function i(n){let r=n.target;r.removeEventListener("dispose",i);let a=e.get(r);a!==void 0&&(e.delete(r),a.dispose())}return{get:function(n){if(n&&n.isTexture){let r=n.mapping,a=r===Io||r===Po,o=r===$n||r===Jn;if(a||o){let l=e.get(n),c=l!==void 0?l.texture.pmremVersion:0;if(n.isRenderTargetTexture&&n.pmremVersion!==c)return t===null&&(t=new Jr(s)),l=a?t.fromEquirectangular(n,l):t.fromCubemap(n,l),l.texture.pmremVersion=n.pmremVersion,e.set(n,l),l.texture;if(l!==void 0)return l.texture;{let h=n.image;return a&&h&&h.height>0||o&&h&&(function(u){let d=0,p=6;for(let f=0;f<p;f++)u[f]!==void 0&&d++;return d===p})(h)?(t===null&&(t=new Jr(s)),l=a?t.fromEquirectangular(n):t.fromCubemap(n),l.texture.pmremVersion=n.pmremVersion,e.set(n,l),n.addEventListener("dispose",i),l.texture):null}}}return n},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function hp(s){let e={};function t(i){if(e[i]!==void 0)return e[i];let n;switch(i){case"WEBGL_depth_texture":n=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=s.getExtension(i)}return e[i]=n,n}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let n=t(i);return n===null&&Cs("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function up(s,e,t,i){let n={},r=new WeakMap;function a(l){let c=l.target;c.index!==null&&e.remove(c.index);for(let u in c.attributes)e.remove(c.attributes[u]);for(let u in c.morphAttributes){let d=c.morphAttributes[u];for(let p=0,f=d.length;p<f;p++)e.remove(d[p])}c.removeEventListener("dispose",a),delete n[c.id];let h=r.get(c);h&&(e.remove(h),r.delete(c)),i.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,t.memory.geometries--}function o(l){let c=[],h=l.index,u=l.attributes.position,d=0;if(h!==null){let x=h.array;d=h.version;for(let m=0,g=x.length;m<g;m+=3){let v=x[m+0],_=x[m+1],y=x[m+2];c.push(v,_,_,y,y,v)}}else{if(u===void 0)return;{let x=u.array;d=u.version;for(let m=0,g=x.length/3-1;m<g;m+=3){let v=m+0,_=m+1,y=m+2;c.push(v,_,_,y,y,v)}}}let p=new(ou(c)?Zr:Yr)(c,1);p.version=d;let f=r.get(l);f&&e.remove(f),r.set(l,p)}return{get:function(l,c){return n[c.id]===!0||(c.addEventListener("dispose",a),n[c.id]=!0,t.memory.geometries++),c},update:function(l){let c=l.attributes;for(let u in c)e.update(c[u],s.ARRAY_BUFFER);let h=l.morphAttributes;for(let u in h){let d=h[u];for(let p=0,f=d.length;p<f;p++)e.update(d[p],s.ARRAY_BUFFER)}},getWireframeAttribute:function(l){let c=r.get(l);if(c){let h=l.index;h!==null&&c.version<h.version&&o(l)}else o(l);return r.get(l)}}}function dp(s,e,t){let i,n,r;function a(o,l,c){c!==0&&(s.drawElementsInstanced(i,l,n,o*r,c),t.update(l,i,c))}this.setMode=function(o){i=o},this.setIndex=function(o){n=o.type,r=o.bytesPerElement},this.render=function(o,l){s.drawElements(i,l,n,o*r),t.update(l,i,1)},this.renderInstances=a,this.renderMultiDraw=function(o,l,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,l,0,n,o,0,c);let h=0;for(let u=0;u<c;u++)h+=l[u];t.update(h,i,1)},this.renderMultiDrawInstances=function(o,l,c,h){if(c===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let d=0;d<o.length;d++)a(o[d]/r,l[d],h[d]);else{u.multiDrawElementsInstancedWEBGL(i,l,0,n,o,0,h,0,c);let d=0;for(let p=0;p<c;p++)d+=l[p]*h[p];t.update(d,i,1)}}}function pp(s){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,i,n){switch(e.calls++,i){case s.TRIANGLES:e.triangles+=n*(t/3);break;case s.LINES:e.lines+=n*(t/2);break;case s.LINE_STRIP:e.lines+=n*(t-1);break;case s.LINE_LOOP:e.lines+=n*t;break;case s.POINTS:e.points+=n*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",i)}}}}function fp(s,e,t){let i=new WeakMap,n=new Qe;return{update:function(r,a,o){let l=r.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=c!==void 0?c.length:0,u=i.get(a);if(u===void 0||u.count!==h){let L=function(){M.dispose(),i.delete(a),a.removeEventListener("dispose",L)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,f=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],g=a.morphAttributes.color||[],v=0;d===!0&&(v=1),p===!0&&(v=2),f===!0&&(v=3);let _=a.attributes.position.count*v,y=1;_>e.maxTextureSize&&(y=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let E=new Float32Array(_*y*4*h),M=new Xr(E,_,y,h);M.type=xi,M.needsUpdate=!0;let C=4*v;for(let H=0;H<h;H++){let F=x[H],z=m[H],G=g[H],q=_*y*4*H;for(let W=0;W<F.count;W++){let Z=W*C;d===!0&&(n.fromBufferAttribute(F,W),E[q+Z+0]=n.x,E[q+Z+1]=n.y,E[q+Z+2]=n.z,E[q+Z+3]=0),p===!0&&(n.fromBufferAttribute(z,W),E[q+Z+4]=n.x,E[q+Z+5]=n.y,E[q+Z+6]=n.z,E[q+Z+7]=0),f===!0&&(n.fromBufferAttribute(G,W),E[q+Z+8]=n.x,E[q+Z+9]=n.y,E[q+Z+10]=n.z,E[q+Z+11]=G.itemSize===4?n.w:1)}}u={count:h,texture:M,size:new re(_,y)},i.set(a,u),a.addEventListener("dispose",L)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)o.getUniforms().setValue(s,"morphTexture",r.morphTexture,t);else{let d=0;for(let f=0;f<l.length;f++)d+=l[f];let p=a.morphTargetsRelative?1:1-d;o.getUniforms().setValue(s,"morphTargetBaseInfluence",p),o.getUniforms().setValue(s,"morphTargetInfluences",l)}o.getUniforms().setValue(s,"morphTargetsTexture",u.texture,t),o.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}}}function mp(s,e,t,i){let n=new WeakMap;function r(a){let o=a.target;o.removeEventListener("dispose",r),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(a){let o=i.render.frame,l=a.geometry,c=e.get(a,l);if(n.get(c)!==o&&(e.update(c),n.set(c,o)),a.isInstancedMesh&&(a.hasEventListener("dispose",r)===!1&&a.addEventListener("dispose",r),n.get(a)!==o&&(t.update(a.instanceMatrix,s.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,s.ARRAY_BUFFER),n.set(a,o))),a.isSkinnedMesh){let h=a.skeleton;n.get(h)!==o&&(h.update(),n.set(h,o))}return c},dispose:function(){n=new WeakMap}}}var Kr=class extends kt{constructor(e,t,i,n,r,a,o,l,c,h=1026){if(h!==Hs&&h!==Qn)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Hs&&(i=mn),i===void 0&&h===Qn&&(i=Kn),super(null,n,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:_t,this.minFilter=l!==void 0?l:_t,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},uu=new kt,xh=new Kr(1,1),du=new Xr,pu=new hl,fu=new $r,vh=[],yh=[],_h=new Float32Array(16),bh=new Float32Array(9),Mh=new Float32Array(4);function ls(s,e,t){let i=s[0];if(i<=0||i>0)return s;let n=e*t,r=vh[n];if(r===void 0&&(r=new Float32Array(n),vh[n]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function Mt(s,e){if(s.length!==e.length)return!1;for(let t=0,i=s.length;t<i;t++)if(s[t]!==e[t])return!1;return!0}function Et(s,e){for(let t=0,i=e.length;t<i;t++)s[t]=e[t]}function ya(s,e){let t=yh[e];t===void 0&&(t=new Int32Array(e),yh[e]=t);for(let i=0;i!==e;++i)t[i]=s.allocateTextureUnit();return t}function gp(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function xp(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mt(t,e))return;s.uniform2fv(this.addr,e),Et(t,e)}}function vp(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Mt(t,e))return;s.uniform3fv(this.addr,e),Et(t,e)}}function yp(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mt(t,e))return;s.uniform4fv(this.addr,e),Et(t,e)}}function _p(s,e){let t=this.cache,i=e.elements;if(i===void 0){if(Mt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Et(t,e)}else{if(Mt(t,i))return;Mh.set(i),s.uniformMatrix2fv(this.addr,!1,Mh),Et(t,i)}}function bp(s,e){let t=this.cache,i=e.elements;if(i===void 0){if(Mt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Et(t,e)}else{if(Mt(t,i))return;bh.set(i),s.uniformMatrix3fv(this.addr,!1,bh),Et(t,i)}}function Mp(s,e){let t=this.cache,i=e.elements;if(i===void 0){if(Mt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Et(t,e)}else{if(Mt(t,i))return;_h.set(i),s.uniformMatrix4fv(this.addr,!1,_h),Et(t,i)}}function Ep(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Tp(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mt(t,e))return;s.uniform2iv(this.addr,e),Et(t,e)}}function Sp(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mt(t,e))return;s.uniform3iv(this.addr,e),Et(t,e)}}function wp(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mt(t,e))return;s.uniform4iv(this.addr,e),Et(t,e)}}function Rp(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Ap(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mt(t,e))return;s.uniform2uiv(this.addr,e),Et(t,e)}}function Cp(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mt(t,e))return;s.uniform3uiv(this.addr,e),Et(t,e)}}function Ip(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mt(t,e))return;s.uniform4uiv(this.addr,e),Et(t,e)}}function Pp(s,e,t){let i=this.cache,n=t.allocateTextureUnit(),r;i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),this.type===s.SAMPLER_2D_SHADOW?(xh.compareFunction=515,r=xh):r=uu,t.setTexture2D(e||r,n)}function Lp(s,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),t.setTexture3D(e||pu,n)}function Up(s,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),t.setTextureCube(e||fu,n)}function Dp(s,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),t.setTexture2DArray(e||du,n)}function Np(s,e){s.uniform1fv(this.addr,e)}function Hp(s,e){let t=ls(e,this.size,2);s.uniform2fv(this.addr,t)}function Op(s,e){let t=ls(e,this.size,3);s.uniform3fv(this.addr,t)}function zp(s,e){let t=ls(e,this.size,4);s.uniform4fv(this.addr,t)}function Bp(s,e){let t=ls(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function kp(s,e){let t=ls(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Fp(s,e){let t=ls(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Gp(s,e){s.uniform1iv(this.addr,e)}function Vp(s,e){s.uniform2iv(this.addr,e)}function Wp(s,e){s.uniform3iv(this.addr,e)}function jp(s,e){s.uniform4iv(this.addr,e)}function Xp(s,e){s.uniform1uiv(this.addr,e)}function qp(s,e){s.uniform2uiv(this.addr,e)}function Yp(s,e){s.uniform3uiv(this.addr,e)}function Zp(s,e){s.uniform4uiv(this.addr,e)}function $p(s,e,t){let i=this.cache,n=e.length,r=ya(t,n);Mt(i,r)||(s.uniform1iv(this.addr,r),Et(i,r));for(let a=0;a!==n;++a)t.setTexture2D(e[a]||uu,r[a])}function Jp(s,e,t){let i=this.cache,n=e.length,r=ya(t,n);Mt(i,r)||(s.uniform1iv(this.addr,r),Et(i,r));for(let a=0;a!==n;++a)t.setTexture3D(e[a]||pu,r[a])}function Kp(s,e,t){let i=this.cache,n=e.length,r=ya(t,n);Mt(i,r)||(s.uniform1iv(this.addr,r),Et(i,r));for(let a=0;a!==n;++a)t.setTextureCube(e[a]||fu,r[a])}function Qp(s,e,t){let i=this.cache,n=e.length,r=ya(t,n);Mt(i,r)||(s.uniform1iv(this.addr,r),Et(i,r));for(let a=0;a!==n;++a)t.setTexture2DArray(e[a]||du,r[a])}var pl=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=(function(n){switch(n){case 5126:return gp;case 35664:return xp;case 35665:return vp;case 35666:return yp;case 35674:return _p;case 35675:return bp;case 35676:return Mp;case 5124:case 35670:return Ep;case 35667:case 35671:return Tp;case 35668:case 35672:return Sp;case 35669:case 35673:return wp;case 5125:return Rp;case 36294:return Ap;case 36295:return Cp;case 36296:return Ip;case 35678:case 36198:case 36298:case 36306:case 35682:return Pp;case 35679:case 36299:case 36307:return Lp;case 35680:case 36300:case 36308:case 36293:return Up;case 36289:case 36303:case 36311:case 36292:return Dp}})(t.type)}},fl=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(n){switch(n){case 5126:return Np;case 35664:return Hp;case 35665:return Op;case 35666:return zp;case 35674:return Bp;case 35675:return kp;case 35676:return Fp;case 5124:case 35670:return Gp;case 35667:case 35671:return Vp;case 35668:case 35672:return Wp;case 35669:case 35673:return jp;case 5125:return Xp;case 36294:return qp;case 36295:return Yp;case 36296:return Zp;case 35678:case 36198:case 36298:case 36306:case 35682:return $p;case 35679:case 36299:case 36307:return Jp;case 35680:case 36300:case 36308:case 36293:return Kp;case 36289:case 36303:case 36311:case 36292:return Qp}})(t.type)}},ml=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let n=this.seq;for(let r=0,a=n.length;r!==a;++r){let o=n[r];o.setValue(e,t[o.id],i)}}},yo=/(\w+)(\])?(\[|\.)?/g;function Eh(s,e){s.seq.push(e),s.map[e.id]=e}function ef(s,e,t){let i=s.name,n=i.length;for(yo.lastIndex=0;;){let r=yo.exec(i),a=yo.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o|=0),c===void 0||c==="["&&a+2===n){Eh(t,c===void 0?new pl(o,s,e):new fl(o,s,e));break}{let h=t.map[o];h===void 0&&(h=new ml(o),Eh(t,h)),t=h}}}var Zn=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let r=e.getActiveUniform(t,n);ef(r,e.getUniformLocation(t,r.name),this)}}setValue(e,t,i,n){let r=this.map[t];r!==void 0&&r.setValue(e,i,n)}setOptional(e,t,i){let n=t[i];n!==void 0&&this.setValue(e,i,n)}static upload(e,t,i,n){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,n)}}static seqWithValue(e,t){let i=[];for(let n=0,r=e.length;n!==r;++n){let a=e[n];a.id in t&&i.push(a)}return i}};function Th(s,e,t){let i=s.createShader(e);return s.shaderSource(i,t),s.compileShader(i),i}var tf=0,Sh=new He;function wh(s,e,t){let i=s.getShaderParameter(e,s.COMPILE_STATUS),n=s.getShaderInfoLog(e).trim();if(i&&n==="")return"";let r=/ERROR: 0:(\d+)/.exec(n);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+n+`

`+(function(o,l){let c=o.split(`
`),h=[],u=Math.max(l-6,0),d=Math.min(l+6,c.length);for(let p=u;p<d;p++){let f=p+1;h.push(`${f===l?">":" "} ${f}: ${c[p]}`)}return h.join(`
`)})(s.getShaderSource(e),a)}return n}function nf(s,e){let t=(function(i){$e._getMatrix(Sh,$e.workingColorSpace,i);let n=`mat3( ${Sh.elements.map((r=>r.toFixed(4)))} )`;switch($e.getTransfer(i)){case va:return[n,"LinearTransferOETF"];case tt:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[n,"LinearTransferOETF"]}})(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function sf(s,e){let t;switch(e){case 1:t="Linear";break;case 2:t="Reinhard";break;case 3:t="Cineon";break;case 4:t="ACESFilmic";break;case 6:t="AgX";break;case 7:t="Neutral";break;case 5:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Er=new b;function rf(){return $e.getLuminanceCoefficients(Er),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${Er.x.toFixed(4)}, ${Er.y.toFixed(4)}, ${Er.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ms(s){return s!==""}function Rh(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ah(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var af=/^[ \t]*#include +<([\w\d./]+)>/gm;function gl(s){return s.replace(af,lf)}var of=new Map;function lf(s,e){let t=Be[e];if(t===void 0){let i=of.get(e);if(i===void 0)throw new Error("Can not resolve #include <"+e+">");t=Be[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i)}return gl(t)}var cf=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ch(s){return s.replace(cf,hf)}function hf(s,e,t,i){let n="";for(let r=parseInt(e);r<parseInt(t);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function Ih(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function uf(s,e,t,i){let n=s.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=(function(z){let G="SHADOWMAP_TYPE_BASIC";return z.shadowMapType===1?G="SHADOWMAP_TYPE_PCF":z.shadowMapType===2?G="SHADOWMAP_TYPE_PCF_SOFT":z.shadowMapType===3&&(G="SHADOWMAP_TYPE_VSM"),G})(t),c=(function(z){let G="ENVMAP_TYPE_CUBE";if(z.envMap)switch(z.envMapMode){case $n:case Jn:G="ENVMAP_TYPE_CUBE";break;case xa:G="ENVMAP_TYPE_CUBE_UV"}return G})(t),h=(function(z){let G="ENVMAP_MODE_REFLECTION";return z.envMap&&z.envMapMode===Jn&&(G="ENVMAP_MODE_REFRACTION"),G})(t),u=(function(z){let G="ENVMAP_BLENDING_NONE";if(z.envMap)switch(z.combine){case 0:G="ENVMAP_BLENDING_MULTIPLY";break;case 1:G="ENVMAP_BLENDING_MIX";break;case 2:G="ENVMAP_BLENDING_ADD"}return G})(t),d=(function(z){let G=z.envMapCubeUVHeight;if(G===null)return null;let q=Math.log2(G)-2,W=1/G;return{texelWidth:1/(3*Math.max(Math.pow(2,q),112)),texelHeight:W,maxMip:q}})(t),p=(function(z){return[z.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",z.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ms).join(`
`)})(t),f=(function(z){let G=[];for(let q in z){let W=z[q];W!==!1&&G.push("#define "+q+" "+W)}return G.join(`
`)})(r),x=n.createProgram(),m,g,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ms).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ms).join(`
`),g.length>0&&(g+=`
`)):(m=[Ih(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ms).join(`
`),g=[Ih(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==0?"#define TONE_MAPPING":"",t.toneMapping!==0?Be.tonemapping_pars_fragment:"",t.toneMapping!==0?sf("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Be.colorspace_pars_fragment,nf("linearToOutputTexel",t.outputColorSpace),rf(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ms).join(`
`)),a=gl(a),a=Rh(a,t),a=Ah(a,t),o=gl(o),o=Rh(o,t),o=Ah(o,t),a=Ch(a),o=Ch(o),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",t.glslVersion===Vc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Vc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=v+m+a,y=v+g+o,E=Th(n,n.VERTEX_SHADER,_),M=Th(n,n.FRAGMENT_SHADER,y);function C(z){if(s.debug.checkShaderErrors){let G=n.getProgramInfoLog(x).trim(),q=n.getShaderInfoLog(E).trim(),W=n.getShaderInfoLog(M).trim(),Z=!0,$=!0;if(n.getProgramParameter(x,n.LINK_STATUS)===!1)if(Z=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,x,E,M);else{let ae=wh(n,E,"vertex"),se=wh(n,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(x,n.VALIDATE_STATUS)+`

Material Name: `+z.name+`
Material Type: `+z.type+`

Program Info Log: `+G+`
`+ae+`
`+se)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):q!==""&&W!==""||($=!1);$&&(z.diagnostics={runnable:Z,programLog:G,vertexShader:{log:q,prefix:m},fragmentShader:{log:W,prefix:g}})}n.deleteShader(E),n.deleteShader(M),L=new Zn(n,x),H=(function(G,q){let W={},Z=G.getProgramParameter(q,G.ACTIVE_ATTRIBUTES);for(let $=0;$<Z;$++){let ae=G.getActiveAttrib(q,$),se=ae.name,Me=1;ae.type===G.FLOAT_MAT2&&(Me=2),ae.type===G.FLOAT_MAT3&&(Me=3),ae.type===G.FLOAT_MAT4&&(Me=4),W[se]={type:ae.type,location:G.getAttribLocation(q,se),locationSize:Me}}return W})(n,x)}let L,H;n.attachShader(x,E),n.attachShader(x,M),t.index0AttributeName!==void 0?n.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&n.bindAttribLocation(x,0,"position"),n.linkProgram(x),this.getUniforms=function(){return L===void 0&&C(this),L},this.getAttributes=function(){return H===void 0&&C(this),H};let F=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=n.getProgramParameter(x,37297)),F},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=tf++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=E,this.fragmentShader=M,this}var df=0,xl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,n=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(n)===!1&&(a.add(n),n.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new vl(e),t.set(e,i)),i}},vl=class{constructor(e){this.id=df++,this.code=e,this.usedTimes=0}};function pf(s,e,t,i,n,r,a){let o=new qr,l=new xl,c=new Set,h=[],u=n.logarithmicDepthBuffer,d=n.vertexTextures,p=n.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(m){return c.add(m),m===0?"uv":`uv${m}`}return{getParameters:function(m,g,v,_,y){let E=_.fog,M=y.geometry,C=m.isMeshStandardMaterial?_.environment:null,L=(m.isMeshStandardMaterial?t:e).get(m.envMap||C),H=L&&L.mapping===xa?L.image.height:null,F=f[m.type];m.precision!==null&&(p=n.getMaxPrecision(m.precision),p!==m.precision&&console.warn("THREE.WebGLProgram.getParameters:",m.precision,"not supported, using",p,"instead."));let z=M.morphAttributes.position||M.morphAttributes.normal||M.morphAttributes.color,G=z!==void 0?z.length:0,q,W,Z,$,ae=0;if(M.morphAttributes.position!==void 0&&(ae=1),M.morphAttributes.normal!==void 0&&(ae=2),M.morphAttributes.color!==void 0&&(ae=3),F){let fs=mi[F];q=fs.vertexShader,W=fs.fragmentShader}else q=m.vertexShader,W=m.fragmentShader,l.update(m),Z=l.getVertexShaderID(m),$=l.getFragmentShaderID(m);let se=s.getRenderTarget(),Me=s.state.buffers.depth.getReversed(),we=y.isInstancedMesh===!0,ie=y.isBatchedMesh===!0,le=!!m.map,ve=!!m.matcap,_e=!!L,de=!!m.aoMap,R=!!m.lightMap,w=!!m.bumpMap,O=!!m.normalMap,N=!!m.displacementMap,I=!!m.emissiveMap,D=!!m.metalnessMap,T=!!m.roughnessMap,U=m.anisotropy>0,k=m.clearcoat>0,ee=m.dispersion>0,B=m.iridescence>0,K=m.sheen>0,J=m.transmission>0,te=U&&!!m.anisotropyMap,ge=k&&!!m.clearcoatMap,pe=k&&!!m.clearcoatNormalMap,Te=k&&!!m.clearcoatRoughnessMap,Le=B&&!!m.iridescenceMap,Ze=B&&!!m.iridescenceThicknessMap,We=K&&!!m.sheenColorMap,Se=K&&!!m.sheenRoughnessMap,Je=!!m.specularMap,st=!!m.specularColorMap,ht=!!m.specularIntensityMap,be=J&&!!m.transmissionMap,Xe=J&&!!m.thicknessMap,it=!!m.gradientMap,Sn=!!m.alphaMap,er=m.alphaTest>0,ti=!!m.alphaHash,pi=!!m.extensions,Qi=0;m.toneMapped&&(se!==null&&se.isXRRenderTarget!==!0||(Qi=s.toneMapping));let V={shaderID:F,shaderType:m.type,shaderName:m.name,vertexShader:q,fragmentShader:W,defines:m.defines,customVertexShaderID:Z,customFragmentShaderID:$,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:p,batching:ie,batchingColor:ie&&y._colorsTexture!==null,instancing:we,instancingColor:we&&y.instanceColor!==null,instancingMorph:we&&y.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:se===null?s.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:os,alphaToCoverage:!!m.alphaToCoverage,map:le,matcap:ve,envMap:_e,envMapMode:_e&&L.mapping,envMapCubeUVHeight:H,aoMap:de,lightMap:R,bumpMap:w,normalMap:O,displacementMap:d&&N,emissiveMap:I,normalMapObjectSpace:O&&m.normalMapType===1,normalMapTangentSpace:O&&m.normalMapType===0,metalnessMap:D,roughnessMap:T,anisotropy:U,anisotropyMap:te,clearcoat:k,clearcoatMap:ge,clearcoatNormalMap:pe,clearcoatRoughnessMap:Te,dispersion:ee,iridescence:B,iridescenceMap:Le,iridescenceThicknessMap:Ze,sheen:K,sheenColorMap:We,sheenRoughnessMap:Se,specularMap:Je,specularColorMap:st,specularIntensityMap:ht,transmission:J,transmissionMap:be,thicknessMap:Xe,gradientMap:it,opaque:m.transparent===!1&&m.blending===1&&m.alphaToCoverage===!1,alphaMap:Sn,alphaTest:er,alphaHash:ti,combine:m.combine,mapUv:le&&x(m.map.channel),aoMapUv:de&&x(m.aoMap.channel),lightMapUv:R&&x(m.lightMap.channel),bumpMapUv:w&&x(m.bumpMap.channel),normalMapUv:O&&x(m.normalMap.channel),displacementMapUv:N&&x(m.displacementMap.channel),emissiveMapUv:I&&x(m.emissiveMap.channel),metalnessMapUv:D&&x(m.metalnessMap.channel),roughnessMapUv:T&&x(m.roughnessMap.channel),anisotropyMapUv:te&&x(m.anisotropyMap.channel),clearcoatMapUv:ge&&x(m.clearcoatMap.channel),clearcoatNormalMapUv:pe&&x(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Te&&x(m.clearcoatRoughnessMap.channel),iridescenceMapUv:Le&&x(m.iridescenceMap.channel),iridescenceThicknessMapUv:Ze&&x(m.iridescenceThicknessMap.channel),sheenColorMapUv:We&&x(m.sheenColorMap.channel),sheenRoughnessMapUv:Se&&x(m.sheenRoughnessMap.channel),specularMapUv:Je&&x(m.specularMap.channel),specularColorMapUv:st&&x(m.specularColorMap.channel),specularIntensityMapUv:ht&&x(m.specularIntensityMap.channel),transmissionMapUv:be&&x(m.transmissionMap.channel),thicknessMapUv:Xe&&x(m.thicknessMap.channel),alphaMapUv:Sn&&x(m.alphaMap.channel),vertexTangents:!!M.attributes.tangent&&(O||U),vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!M.attributes.color&&M.attributes.color.itemSize===4,pointsUvs:y.isPoints===!0&&!!M.attributes.uv&&(le||Sn),fog:!!E,useFog:m.fog===!0,fogExp2:!!E&&E.isFogExp2,flatShading:m.flatShading===!0,sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Me,skinning:y.isSkinnedMesh===!0,morphTargets:M.morphAttributes.position!==void 0,morphNormals:M.morphAttributes.normal!==void 0,morphColors:M.morphAttributes.color!==void 0,morphTargetsCount:G,morphTextureStride:ae,numDirLights:g.directional.length,numPointLights:g.point.length,numSpotLights:g.spot.length,numSpotLightMaps:g.spotLightMap.length,numRectAreaLights:g.rectArea.length,numHemiLights:g.hemi.length,numDirLightShadows:g.directionalShadowMap.length,numPointLightShadows:g.pointShadowMap.length,numSpotLightShadows:g.spotShadowMap.length,numSpotLightShadowsWithMaps:g.numSpotLightShadowsWithMaps,numLightProbes:g.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:m.dithering,shadowMapEnabled:s.shadowMap.enabled&&v.length>0,shadowMapType:s.shadowMap.type,toneMapping:Qi,decodeVideoTexture:le&&m.map.isVideoTexture===!0&&$e.getTransfer(m.map.colorSpace)===tt,decodeVideoTextureEmissive:I&&m.emissiveMap.isVideoTexture===!0&&$e.getTransfer(m.emissiveMap.colorSpace)===tt,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===2,flipSided:m.side===1,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:pi&&m.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(pi&&m.extensions.multiDraw===!0||ie)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return V.vertexUv1s=c.has(1),V.vertexUv2s=c.has(2),V.vertexUv3s=c.has(3),c.clear(),V},getProgramCacheKey:function(m){let g=[];if(m.shaderID?g.push(m.shaderID):(g.push(m.customVertexShaderID),g.push(m.customFragmentShaderID)),m.defines!==void 0)for(let v in m.defines)g.push(v),g.push(m.defines[v]);return m.isRawShaderMaterial===!1&&((function(v,_){v.push(_.precision),v.push(_.outputColorSpace),v.push(_.envMapMode),v.push(_.envMapCubeUVHeight),v.push(_.mapUv),v.push(_.alphaMapUv),v.push(_.lightMapUv),v.push(_.aoMapUv),v.push(_.bumpMapUv),v.push(_.normalMapUv),v.push(_.displacementMapUv),v.push(_.emissiveMapUv),v.push(_.metalnessMapUv),v.push(_.roughnessMapUv),v.push(_.anisotropyMapUv),v.push(_.clearcoatMapUv),v.push(_.clearcoatNormalMapUv),v.push(_.clearcoatRoughnessMapUv),v.push(_.iridescenceMapUv),v.push(_.iridescenceThicknessMapUv),v.push(_.sheenColorMapUv),v.push(_.sheenRoughnessMapUv),v.push(_.specularMapUv),v.push(_.specularColorMapUv),v.push(_.specularIntensityMapUv),v.push(_.transmissionMapUv),v.push(_.thicknessMapUv),v.push(_.combine),v.push(_.fogExp2),v.push(_.sizeAttenuation),v.push(_.morphTargetsCount),v.push(_.morphAttributeCount),v.push(_.numDirLights),v.push(_.numPointLights),v.push(_.numSpotLights),v.push(_.numSpotLightMaps),v.push(_.numHemiLights),v.push(_.numRectAreaLights),v.push(_.numDirLightShadows),v.push(_.numPointLightShadows),v.push(_.numSpotLightShadows),v.push(_.numSpotLightShadowsWithMaps),v.push(_.numLightProbes),v.push(_.shadowMapType),v.push(_.toneMapping),v.push(_.numClippingPlanes),v.push(_.numClipIntersection),v.push(_.depthPacking)})(g,m),(function(v,_){o.disableAll(),_.supportsVertexTextures&&o.enable(0),_.instancing&&o.enable(1),_.instancingColor&&o.enable(2),_.instancingMorph&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),_.dispersion&&o.enable(20),_.batchingColor&&o.enable(21),v.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reverseDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),v.push(o.mask)})(g,m),g.push(s.outputColorSpace)),g.push(m.customProgramCacheKey),g.join()},getUniforms:function(m){let g=f[m.type],v;if(g){let _=mi[g];v=Kd.clone(_.uniforms)}else v=m.uniforms;return v},acquireProgram:function(m,g){let v;for(let _=0,y=h.length;_<y;_++){let E=h[_];if(E.cacheKey===g){v=E,++v.usedTimes;break}}return v===void 0&&(v=new uf(s,g,m,r),h.push(v)),v},releaseProgram:function(m){if(--m.usedTimes==0){let g=h.indexOf(m);h[g]=h[h.length-1],h.pop(),m.destroy()}},releaseShaderCache:function(m){l.remove(m)},programs:h,dispose:function(){l.dispose()}}}function ff(){let s=new WeakMap;return{has:function(e){return s.has(e)},get:function(e){let t=s.get(e);return t===void 0&&(t={},s.set(e,t)),t},remove:function(e){s.delete(e)},update:function(e,t,i){s.get(e)[t]=i},dispose:function(){s=new WeakMap}}}function mf(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Ph(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Lh(){let s=[],e=0,t=[],i=[],n=[];function r(a,o,l,c,h,u){let d=s[e];return d===void 0?(d={id:a.id,object:a,geometry:o,material:l,groupOrder:c,renderOrder:a.renderOrder,z:h,group:u},s[e]=d):(d.id=a.id,d.object=a,d.geometry=o,d.material=l,d.groupOrder=c,d.renderOrder=a.renderOrder,d.z=h,d.group=u),e++,d}return{opaque:t,transmissive:i,transparent:n,init:function(){e=0,t.length=0,i.length=0,n.length=0},push:function(a,o,l,c,h,u){let d=r(a,o,l,c,h,u);l.transmission>0?i.push(d):l.transparent===!0?n.push(d):t.push(d)},unshift:function(a,o,l,c,h,u){let d=r(a,o,l,c,h,u);l.transmission>0?i.unshift(d):l.transparent===!0?n.unshift(d):t.unshift(d)},finish:function(){for(let a=e,o=s.length;a<o;a++){let l=s[a];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(a,o){t.length>1&&t.sort(a||mf),i.length>1&&i.sort(o||Ph),n.length>1&&n.sort(o||Ph)}}}function gf(){let s=new WeakMap;return{get:function(e,t){let i=s.get(e),n;return i===void 0?(n=new Lh,s.set(e,[n])):t>=i.length?(n=new Lh,i.push(n)):n=i[t],n},dispose:function(){s=new WeakMap}}}function xf(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new b,color:new ye};break;case"SpotLight":t={position:new b,direction:new b,color:new ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new b,color:new ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new b,skyColor:new ye,groundColor:new ye};break;case"RectAreaLight":t={color:new ye,position:new b,halfWidth:new b,halfHeight:new b}}return s[e.id]=t,t}}}var vf=0;function yf(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function _f(s){let e=new xf,t=(function(){let o={};return{get:function(l){if(o[l.id]!==void 0)return o[l.id];let c;switch(l.type){case"DirectionalLight":case"SpotLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"PointLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re,shadowCameraNear:1,shadowCameraFar:1e3}}return o[l.id]=c,c}}})(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)i.probe.push(new b);let n=new b,r=new De,a=new De;return{setup:function(o){let l=0,c=0,h=0;for(let C=0;C<9;C++)i.probe[C].set(0,0,0);let u=0,d=0,p=0,f=0,x=0,m=0,g=0,v=0,_=0,y=0,E=0;o.sort(yf);for(let C=0,L=o.length;C<L;C++){let H=o[C],F=H.color,z=H.intensity,G=H.distance,q=H.shadow&&H.shadow.map?H.shadow.map.texture:null;if(H.isAmbientLight)l+=F.r*z,c+=F.g*z,h+=F.b*z;else if(H.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(H.sh.coefficients[W],z);E++}else if(H.isDirectionalLight){let W=e.get(H);if(W.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){let Z=H.shadow,$=t.get(H);$.shadowIntensity=Z.intensity,$.shadowBias=Z.bias,$.shadowNormalBias=Z.normalBias,$.shadowRadius=Z.radius,$.shadowMapSize=Z.mapSize,i.directionalShadow[u]=$,i.directionalShadowMap[u]=q,i.directionalShadowMatrix[u]=H.shadow.matrix,m++}i.directional[u]=W,u++}else if(H.isSpotLight){let W=e.get(H);W.position.setFromMatrixPosition(H.matrixWorld),W.color.copy(F).multiplyScalar(z),W.distance=G,W.coneCos=Math.cos(H.angle),W.penumbraCos=Math.cos(H.angle*(1-H.penumbra)),W.decay=H.decay,i.spot[p]=W;let Z=H.shadow;if(H.map&&(i.spotLightMap[_]=H.map,_++,Z.updateMatrices(H),H.castShadow&&y++),i.spotLightMatrix[p]=Z.matrix,H.castShadow){let $=t.get(H);$.shadowIntensity=Z.intensity,$.shadowBias=Z.bias,$.shadowNormalBias=Z.normalBias,$.shadowRadius=Z.radius,$.shadowMapSize=Z.mapSize,i.spotShadow[p]=$,i.spotShadowMap[p]=q,v++}p++}else if(H.isRectAreaLight){let W=e.get(H);W.color.copy(F).multiplyScalar(z),W.halfWidth.set(.5*H.width,0,0),W.halfHeight.set(0,.5*H.height,0),i.rectArea[f]=W,f++}else if(H.isPointLight){let W=e.get(H);if(W.color.copy(H.color).multiplyScalar(H.intensity),W.distance=H.distance,W.decay=H.decay,H.castShadow){let Z=H.shadow,$=t.get(H);$.shadowIntensity=Z.intensity,$.shadowBias=Z.bias,$.shadowNormalBias=Z.normalBias,$.shadowRadius=Z.radius,$.shadowMapSize=Z.mapSize,$.shadowCameraNear=Z.camera.near,$.shadowCameraFar=Z.camera.far,i.pointShadow[d]=$,i.pointShadowMap[d]=q,i.pointShadowMatrix[d]=H.shadow.matrix,g++}i.point[d]=W,d++}else if(H.isHemisphereLight){let W=e.get(H);W.skyColor.copy(H.color).multiplyScalar(z),W.groundColor.copy(H.groundColor).multiplyScalar(z),i.hemi[x]=W,x++}}f>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ue.LTC_FLOAT_1,i.rectAreaLTC2=ue.LTC_FLOAT_2):(i.rectAreaLTC1=ue.LTC_HALF_1,i.rectAreaLTC2=ue.LTC_HALF_2)),i.ambient[0]=l,i.ambient[1]=c,i.ambient[2]=h;let M=i.hash;M.directionalLength===u&&M.pointLength===d&&M.spotLength===p&&M.rectAreaLength===f&&M.hemiLength===x&&M.numDirectionalShadows===m&&M.numPointShadows===g&&M.numSpotShadows===v&&M.numSpotMaps===_&&M.numLightProbes===E||(i.directional.length=u,i.spot.length=p,i.rectArea.length=f,i.point.length=d,i.hemi.length=x,i.directionalShadow.length=m,i.directionalShadowMap.length=m,i.pointShadow.length=g,i.pointShadowMap.length=g,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=m,i.pointShadowMatrix.length=g,i.spotLightMatrix.length=v+_-y,i.spotLightMap.length=_,i.numSpotLightShadowsWithMaps=y,i.numLightProbes=E,M.directionalLength=u,M.pointLength=d,M.spotLength=p,M.rectAreaLength=f,M.hemiLength=x,M.numDirectionalShadows=m,M.numPointShadows=g,M.numSpotShadows=v,M.numSpotMaps=_,M.numLightProbes=E,i.version=vf++)},setupView:function(o,l){let c=0,h=0,u=0,d=0,p=0,f=l.matrixWorldInverse;for(let x=0,m=o.length;x<m;x++){let g=o[x];if(g.isDirectionalLight){let v=i.directional[c];v.direction.setFromMatrixPosition(g.matrixWorld),n.setFromMatrixPosition(g.target.matrixWorld),v.direction.sub(n),v.direction.transformDirection(f),c++}else if(g.isSpotLight){let v=i.spot[u];v.position.setFromMatrixPosition(g.matrixWorld),v.position.applyMatrix4(f),v.direction.setFromMatrixPosition(g.matrixWorld),n.setFromMatrixPosition(g.target.matrixWorld),v.direction.sub(n),v.direction.transformDirection(f),u++}else if(g.isRectAreaLight){let v=i.rectArea[d];v.position.setFromMatrixPosition(g.matrixWorld),v.position.applyMatrix4(f),a.identity(),r.copy(g.matrixWorld),r.premultiply(f),a.extractRotation(r),v.halfWidth.set(.5*g.width,0,0),v.halfHeight.set(0,.5*g.height,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),d++}else if(g.isPointLight){let v=i.point[h];v.position.setFromMatrixPosition(g.matrixWorld),v.position.applyMatrix4(f),h++}else if(g.isHemisphereLight){let v=i.hemi[p];v.direction.setFromMatrixPosition(g.matrixWorld),v.direction.transformDirection(f),p++}}},state:i}}function Uh(s){let e=new _f(s),t=[],i=[],n={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:function(r){n.camera=r,t.length=0,i.length=0},state:n,setupLights:function(){e.setup(t)},setupLightsView:function(r){e.setupView(t,r)},pushLight:function(r){t.push(r)},pushShadow:function(r){i.push(r)}}}function bf(s){let e=new WeakMap;return{get:function(t,i=0){let n=e.get(t),r;return n===void 0?(r=new Uh(s),e.set(t,[r])):i>=n.length?(r=new Uh(s),n.push(r)):r=n[i],r},dispose:function(){e=new WeakMap}}}var yl=class extends bi{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},_l=class extends bi{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Mf(s,e,t){let i=new ns,n=new re,r=new re,a=new Qe,o=new yl({depthPacking:3201}),l=new _l,c={},h=t.maxTextureSize,u={[ad]:1,[ic]:0,[qi]:2},d=new Zt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new re},radius:{value:4}},vertexShader:`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fragmentShader:`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let f=new Ke;f.setAttribute("position",new vt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new P(f,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let g=this.type;function v(M,C){let L=e.update(x);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new hi(n.x,n.y)),d.uniforms.shadow_pass.value=M.map.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,s.setRenderTarget(M.mapPass),s.clear(),s.renderBufferDirect(C,null,L,d,x,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value=M.mapSize,p.uniforms.radius.value=M.radius,s.setRenderTarget(M.map),s.clear(),s.renderBufferDirect(C,null,L,p,x,null)}function _(M,C,L,H){let F=null,z=L.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(z!==void 0)F=z;else if(F=L.isPointLight===!0?l:o,s.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let G=F.uuid,q=C.uuid,W=c[G];W===void 0&&(W={},c[G]=W);let Z=W[q];Z===void 0&&(Z=F.clone(),W[q]=Z,C.addEventListener("dispose",E)),F=Z}return F.visible=C.visible,F.wireframe=C.wireframe,F.side=H===3?C.shadowSide!==null?C.shadowSide:C.side:C.shadowSide!==null?C.shadowSide:u[C.side],F.alphaMap=C.alphaMap,F.alphaTest=C.alphaTest,F.map=C.map,F.clipShadows=C.clipShadows,F.clippingPlanes=C.clippingPlanes,F.clipIntersection=C.clipIntersection,F.displacementMap=C.displacementMap,F.displacementScale=C.displacementScale,F.displacementBias=C.displacementBias,F.wireframeLinewidth=C.wireframeLinewidth,F.linewidth=C.linewidth,L.isPointLight===!0&&F.isMeshDistanceMaterial===!0&&(s.properties.get(F).light=L),F}function y(M,C,L,H,F){if(M.visible===!1)return;if(M.layers.test(C.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&F===3)&&(!M.frustumCulled||i.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,M.matrixWorld);let G=e.update(M),q=M.material;if(Array.isArray(q)){let W=G.groups;for(let Z=0,$=W.length;Z<$;Z++){let ae=W[Z],se=q[ae.materialIndex];if(se&&se.visible){let Me=_(M,se,H,F);M.onBeforeShadow(s,M,C,L,G,Me,ae),s.renderBufferDirect(L,null,G,Me,M,ae),M.onAfterShadow(s,M,C,L,G,Me,ae)}}}else if(q.visible){let W=_(M,q,H,F);M.onBeforeShadow(s,M,C,L,G,W,null),s.renderBufferDirect(L,null,G,W,M,null),M.onAfterShadow(s,M,C,L,G,W,null)}}let z=M.children;for(let G=0,q=z.length;G<q;G++)y(z[G],C,L,H,F)}function E(M){M.target.removeEventListener("dispose",E);for(let C in c){let L=c[C],H=M.target.uuid;H in L&&(L[H].dispose(),delete L[H])}}this.render=function(M,C,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;let H=s.getRenderTarget(),F=s.getActiveCubeFace(),z=s.getActiveMipmapLevel(),G=s.state;G.setBlending(0),G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let q=g!==3&&this.type===3,W=g===3&&this.type!==3;for(let Z=0,$=M.length;Z<$;Z++){let ae=M[Z],se=ae.shadow;if(se===void 0){console.warn("THREE.WebGLShadowMap:",ae,"has no shadow.");continue}if(se.autoUpdate===!1&&se.needsUpdate===!1)continue;n.copy(se.mapSize);let Me=se.getFrameExtents();if(n.multiply(Me),r.copy(se.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/Me.x),n.x=r.x*Me.x,se.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/Me.y),n.y=r.y*Me.y,se.mapSize.y=r.y)),se.map===null||q===!0||W===!0){let ie=this.type!==3?{minFilter:_t,magFilter:_t}:{};se.map!==null&&se.map.dispose(),se.map=new hi(n.x,n.y,ie),se.map.texture.name=ae.name+".shadowMap",se.camera.updateProjectionMatrix()}s.setRenderTarget(se.map),s.clear();let we=se.getViewportCount();for(let ie=0;ie<we;ie++){let le=se.getViewport(ie);a.set(r.x*le.x,r.y*le.y,r.x*le.z,r.y*le.w),G.viewport(a),se.updateMatrices(ae,ie),i=se.getFrustum(),y(C,L,se.camera,ae,this.type)}se.isPointLightShadow!==!0&&this.type===3&&v(se,L),se.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(H,F,z)}}var Ef={[Md]:1,[Td]:6,[wd]:7,[Sd]:5,[Ed]:0,[Ad]:2,[Cd]:4,[Rd]:3};function Tf(s,e){let t=new function(){let T=!1,U=new Qe,k=null,ee=new Qe(0,0,0,0);return{setMask:function(B){k===B||T||(s.colorMask(B,B,B,B),k=B)},setLocked:function(B){T=B},setClear:function(B,K,J,te,ge){ge===!0&&(B*=te,K*=te,J*=te),U.set(B,K,J,te),ee.equals(U)===!1&&(s.clearColor(B,K,J,te),ee.copy(U))},reset:function(){T=!1,k=null,ee.set(-1,0,0,0)}}},i=new function(){let T=!1,U=!1,k=null,ee=null,B=null;return{setReversed:function(K){if(U!==K){let J=e.get("EXT_clip_control");U?J.clipControlEXT(J.LOWER_LEFT_EXT,J.ZERO_TO_ONE_EXT):J.clipControlEXT(J.LOWER_LEFT_EXT,J.NEGATIVE_ONE_TO_ONE_EXT);let te=B;B=null,this.setClear(te)}U=K},getReversed:function(){return U},setTest:function(K){K?_e(s.DEPTH_TEST):de(s.DEPTH_TEST)},setMask:function(K){k===K||T||(s.depthMask(K),k=K)},setFunc:function(K){if(U&&(K=Ef[K]),ee!==K){switch(K){case 0:s.depthFunc(s.NEVER);break;case 1:s.depthFunc(s.ALWAYS);break;case 2:s.depthFunc(s.LESS);break;case 3:default:s.depthFunc(s.LEQUAL);break;case 4:s.depthFunc(s.EQUAL);break;case 5:s.depthFunc(s.GEQUAL);break;case 6:s.depthFunc(s.GREATER);break;case 7:s.depthFunc(s.NOTEQUAL)}ee=K}},setLocked:function(K){T=K},setClear:function(K){B!==K&&(U&&(K=1-K),s.clearDepth(K),B=K)},reset:function(){T=!1,k=null,ee=null,B=null,U=!1}}},n=new function(){let T=!1,U=null,k=null,ee=null,B=null,K=null,J=null,te=null,ge=null;return{setTest:function(pe){T||(pe?_e(s.STENCIL_TEST):de(s.STENCIL_TEST))},setMask:function(pe){U===pe||T||(s.stencilMask(pe),U=pe)},setFunc:function(pe,Te,Le){k===pe&&ee===Te&&B===Le||(s.stencilFunc(pe,Te,Le),k=pe,ee=Te,B=Le)},setOp:function(pe,Te,Le){K===pe&&J===Te&&te===Le||(s.stencilOp(pe,Te,Le),K=pe,J=Te,te=Le)},setLocked:function(pe){T=pe},setClear:function(pe){ge!==pe&&(s.clearStencil(pe),ge=pe)},reset:function(){T=!1,U=null,k=null,ee=null,B=null,K=null,J=null,te=null,ge=null}}},r=new WeakMap,a=new WeakMap,o={},l={},c=new WeakMap,h=[],u=null,d=!1,p=null,f=null,x=null,m=null,g=null,v=null,_=null,y=new ye(0,0,0),E=0,M=!1,C=null,L=null,H=null,F=null,z=null,G=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,W=0,Z=s.getParameter(s.VERSION);Z.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(Z)[1]),q=W>=1):Z.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),q=W>=2);let $=null,ae={},se=s.getParameter(s.SCISSOR_BOX),Me=s.getParameter(s.VIEWPORT),we=new Qe().fromArray(se),ie=new Qe().fromArray(Me);function le(T,U,k,ee){let B=new Uint8Array(4),K=s.createTexture();s.bindTexture(T,K),s.texParameteri(T,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(T,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let J=0;J<k;J++)T===s.TEXTURE_3D||T===s.TEXTURE_2D_ARRAY?s.texImage3D(U,0,s.RGBA,1,1,ee,0,s.RGBA,s.UNSIGNED_BYTE,B):s.texImage2D(U+J,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,B);return K}let ve={};function _e(T){o[T]!==!0&&(s.enable(T),o[T]=!0)}function de(T){o[T]!==!1&&(s.disable(T),o[T]=!1)}ve[s.TEXTURE_2D]=le(s.TEXTURE_2D,s.TEXTURE_2D,1),ve[s.TEXTURE_CUBE_MAP]=le(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ve[s.TEXTURE_2D_ARRAY]=le(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ve[s.TEXTURE_3D]=le(s.TEXTURE_3D,s.TEXTURE_3D,1,1),t.setClear(0,0,0,1),i.setClear(1),n.setClear(0),_e(s.DEPTH_TEST),i.setFunc(3),N(!1),I(1),_e(s.CULL_FACE),O(0);let R={[un]:s.FUNC_ADD,[od]:s.FUNC_SUBTRACT,[ld]:s.FUNC_REVERSE_SUBTRACT};R[103]=s.MIN,R[104]=s.MAX;let w={[cd]:s.ZERO,[hd]:s.ONE,[ud]:s.SRC_COLOR,[Ao]:s.SRC_ALPHA,[xd]:s.SRC_ALPHA_SATURATE,[md]:s.DST_COLOR,[pd]:s.DST_ALPHA,[dd]:s.ONE_MINUS_SRC_COLOR,[Co]:s.ONE_MINUS_SRC_ALPHA,[gd]:s.ONE_MINUS_DST_COLOR,[fd]:s.ONE_MINUS_DST_ALPHA,[vd]:s.CONSTANT_COLOR,[yd]:s.ONE_MINUS_CONSTANT_COLOR,[_d]:s.CONSTANT_ALPHA,[bd]:s.ONE_MINUS_CONSTANT_ALPHA};function O(T,U,k,ee,B,K,J,te,ge,pe){if(T!==0){if(d===!1&&(_e(s.BLEND),d=!0),T===5)B=B||U,K=K||k,J=J||ee,U===f&&B===g||(s.blendEquationSeparate(R[U],R[B]),f=U,g=B),k===x&&ee===m&&K===v&&J===_||(s.blendFuncSeparate(w[k],w[ee],w[K],w[J]),x=k,m=ee,v=K,_=J),te.equals(y)!==!1&&ge===E||(s.blendColor(te.r,te.g,te.b,ge),y.copy(te),E=ge),p=T,M=!1;else if(T!==p||pe!==M){if(f===un&&g===un||(s.blendEquation(s.FUNC_ADD),f=un,g=un),pe)switch(T){case 1:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case 2:s.blendFunc(s.ONE,s.ONE);break;case 3:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case 4:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",T)}else switch(T){case 1:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case 2:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case 3:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case 4:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",T)}x=null,m=null,v=null,_=null,y.set(0,0,0),E=0,p=T,M=pe}}else d===!0&&(de(s.BLEND),d=!1)}function N(T){C!==T&&(T?s.frontFace(s.CW):s.frontFace(s.CCW),C=T)}function I(T){T!==0?(_e(s.CULL_FACE),T!==L&&(T===1?s.cullFace(s.BACK):T===2?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):de(s.CULL_FACE),L=T}function D(T,U,k){T?(_e(s.POLYGON_OFFSET_FILL),F===U&&z===k||(s.polygonOffset(U,k),F=U,z=k)):de(s.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:i,stencil:n},enable:_e,disable:de,bindFramebuffer:function(T,U){return l[T]!==U&&(s.bindFramebuffer(T,U),l[T]=U,T===s.DRAW_FRAMEBUFFER&&(l[s.FRAMEBUFFER]=U),T===s.FRAMEBUFFER&&(l[s.DRAW_FRAMEBUFFER]=U),!0)},drawBuffers:function(T,U){let k=h,ee=!1;if(T){k=c.get(U),k===void 0&&(k=[],c.set(U,k));let B=T.textures;if(k.length!==B.length||k[0]!==s.COLOR_ATTACHMENT0){for(let K=0,J=B.length;K<J;K++)k[K]=s.COLOR_ATTACHMENT0+K;k.length=B.length,ee=!0}}else k[0]!==s.BACK&&(k[0]=s.BACK,ee=!0);ee&&s.drawBuffers(k)},useProgram:function(T){return u!==T&&(s.useProgram(T),u=T,!0)},setBlending:O,setMaterial:function(T,U){T.side===2?de(s.CULL_FACE):_e(s.CULL_FACE);let k=T.side===1;U&&(k=!k),N(k),T.blending===1&&T.transparent===!1?O(0):O(T.blending,T.blendEquation,T.blendSrc,T.blendDst,T.blendEquationAlpha,T.blendSrcAlpha,T.blendDstAlpha,T.blendColor,T.blendAlpha,T.premultipliedAlpha),i.setFunc(T.depthFunc),i.setTest(T.depthTest),i.setMask(T.depthWrite),t.setMask(T.colorWrite);let ee=T.stencilWrite;n.setTest(ee),ee&&(n.setMask(T.stencilWriteMask),n.setFunc(T.stencilFunc,T.stencilRef,T.stencilFuncMask),n.setOp(T.stencilFail,T.stencilZFail,T.stencilZPass)),D(T.polygonOffset,T.polygonOffsetFactor,T.polygonOffsetUnits),T.alphaToCoverage===!0?_e(s.SAMPLE_ALPHA_TO_COVERAGE):de(s.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:N,setCullFace:I,setLineWidth:function(T){T!==H&&(q&&s.lineWidth(T),H=T)},setPolygonOffset:D,setScissorTest:function(T){T?_e(s.SCISSOR_TEST):de(s.SCISSOR_TEST)},activeTexture:function(T){T===void 0&&(T=s.TEXTURE0+G-1),$!==T&&(s.activeTexture(T),$=T)},bindTexture:function(T,U,k){k===void 0&&(k=$===null?s.TEXTURE0+G-1:$);let ee=ae[k];ee===void 0&&(ee={type:void 0,texture:void 0},ae[k]=ee),ee.type===T&&ee.texture===U||($!==k&&(s.activeTexture(k),$=k),s.bindTexture(T,U||ve[T]),ee.type=T,ee.texture=U)},unbindTexture:function(){let T=ae[$];T!==void 0&&T.type!==void 0&&(s.bindTexture(T.type,null),T.type=void 0,T.texture=void 0)},compressedTexImage2D:function(){try{s.compressedTexImage2D.apply(s,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},compressedTexImage3D:function(){try{s.compressedTexImage3D.apply(s,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},texImage2D:function(){try{s.texImage2D.apply(s,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},texImage3D:function(){try{s.texImage3D.apply(s,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},updateUBOMapping:function(T,U){let k=a.get(U);k===void 0&&(k=new WeakMap,a.set(U,k));let ee=k.get(T);ee===void 0&&(ee=s.getUniformBlockIndex(U,T.name),k.set(T,ee))},uniformBlockBinding:function(T,U){let k=a.get(U).get(T);r.get(U)!==k&&(s.uniformBlockBinding(U,k,T.__bindingPointIndex),r.set(U,k))},texStorage2D:function(){try{s.texStorage2D.apply(s,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},texStorage3D:function(){try{s.texStorage3D.apply(s,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},texSubImage2D:function(){try{s.texSubImage2D.apply(s,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},texSubImage3D:function(){try{s.texSubImage3D.apply(s,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},compressedTexSubImage2D:function(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},compressedTexSubImage3D:function(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},scissor:function(T){we.equals(T)===!1&&(s.scissor(T.x,T.y,T.z,T.w),we.copy(T))},viewport:function(T){ie.equals(T)===!1&&(s.viewport(T.x,T.y,T.z,T.w),ie.copy(T))},reset:function(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),i.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),o={},$=null,ae={},l={},c=new WeakMap,h=[],u=null,d=!1,p=null,f=null,x=null,m=null,g=null,v=null,_=null,y=new ye(0,0,0),E=0,M=!1,C=null,L=null,H=null,F=null,z=null,we.set(0,0,s.canvas.width,s.canvas.height),ie.set(0,0,s.canvas.width,s.canvas.height),t.reset(),i.reset(),n.reset()}}}function Dh(s,e,t,i){let n=(function(r){switch(r){case _i:case Kh:return{byteLength:1,components:1};case Ns:case Qh:case bn:return{byteLength:2,components:1};case sc:case rc:return{byteLength:2,components:4};case mn:case nc:case xi:return{byteLength:4,components:1};case eu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)})(i);switch(t){case tu:case nu:return s*e;case su:return s*e*2;case ac:case oc:return s*e/n.components*n.byteLength;case ru:case lc:return s*e*2/n.components*n.byteLength;case iu:return s*e*3/n.components*n.byteLength;case vi:case cc:return s*e*4/n.components*n.byteLength;case Or:case zr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Br:case kr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Do:case Ho:return Math.max(s,16)*Math.max(e,8)/4;case Uo:case No:return Math.max(s,8)*Math.max(e,8)/2;case Oo:case zo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Bo:case ko:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Fo:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Go:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Vo:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Wo:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case jo:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Xo:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case qo:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Yo:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Zo:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case $o:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Jo:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Ko:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Qo:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Fr:case el:case tl:return Math.ceil(s/4)*Math.ceil(e/4)*16;case au:case il:return Math.ceil(s/4)*Math.ceil(e/4)*8;case nl:case sl:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Sf(s,e,t,i,n,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),c=new re,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(R,w){return p?new OffscreenCanvas(R,w):Wr("canvas")}function x(R,w,O){let N=1,I=de(R);if((I.width>O||I.height>O)&&(N=O/Math.max(I.width,I.height)),N<1){if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let D=Math.floor(N*I.width),T=Math.floor(N*I.height);u===void 0&&(u=f(D,T));let U=w?f(D,T):u;return U.width=D,U.height=T,U.getContext("2d").drawImage(R,0,0,D,T),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+I.width+"x"+I.height+") to ("+D+"x"+T+")."),U}return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+I.width+"x"+I.height+")."),R}return R}function m(R){return R.generateMipmaps}function g(R){s.generateMipmap(R)}function v(R){return R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?s.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function _(R,w,O,N,I=!1){if(R!==null){if(s[R]!==void 0)return s[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let D=w;if(w===s.RED&&(O===s.FLOAT&&(D=s.R32F),O===s.HALF_FLOAT&&(D=s.R16F),O===s.UNSIGNED_BYTE&&(D=s.R8)),w===s.RED_INTEGER&&(O===s.UNSIGNED_BYTE&&(D=s.R8UI),O===s.UNSIGNED_SHORT&&(D=s.R16UI),O===s.UNSIGNED_INT&&(D=s.R32UI),O===s.BYTE&&(D=s.R8I),O===s.SHORT&&(D=s.R16I),O===s.INT&&(D=s.R32I)),w===s.RG&&(O===s.FLOAT&&(D=s.RG32F),O===s.HALF_FLOAT&&(D=s.RG16F),O===s.UNSIGNED_BYTE&&(D=s.RG8)),w===s.RG_INTEGER&&(O===s.UNSIGNED_BYTE&&(D=s.RG8UI),O===s.UNSIGNED_SHORT&&(D=s.RG16UI),O===s.UNSIGNED_INT&&(D=s.RG32UI),O===s.BYTE&&(D=s.RG8I),O===s.SHORT&&(D=s.RG16I),O===s.INT&&(D=s.RG32I)),w===s.RGB_INTEGER&&(O===s.UNSIGNED_BYTE&&(D=s.RGB8UI),O===s.UNSIGNED_SHORT&&(D=s.RGB16UI),O===s.UNSIGNED_INT&&(D=s.RGB32UI),O===s.BYTE&&(D=s.RGB8I),O===s.SHORT&&(D=s.RGB16I),O===s.INT&&(D=s.RGB32I)),w===s.RGBA_INTEGER&&(O===s.UNSIGNED_BYTE&&(D=s.RGBA8UI),O===s.UNSIGNED_SHORT&&(D=s.RGBA16UI),O===s.UNSIGNED_INT&&(D=s.RGBA32UI),O===s.BYTE&&(D=s.RGBA8I),O===s.SHORT&&(D=s.RGBA16I),O===s.INT&&(D=s.RGBA32I)),w===s.RGB&&O===s.UNSIGNED_INT_5_9_9_9_REV&&(D=s.RGB9_E5),w===s.RGBA){let T=I?va:$e.getTransfer(N);O===s.FLOAT&&(D=s.RGBA32F),O===s.HALF_FLOAT&&(D=s.RGBA16F),O===s.UNSIGNED_BYTE&&(D=T===tt?s.SRGB8_ALPHA8:s.RGBA8),O===s.UNSIGNED_SHORT_4_4_4_4&&(D=s.RGBA4),O===s.UNSIGNED_SHORT_5_5_5_1&&(D=s.RGB5_A1)}return D!==s.R16F&&D!==s.R32F&&D!==s.RG16F&&D!==s.RG32F&&D!==s.RGBA16F&&D!==s.RGBA32F||e.get("EXT_color_buffer_float"),D}function y(R,w){let O;return R?w===null||w===mn||w===Kn?O=s.DEPTH24_STENCIL8:w===xi?O=s.DEPTH32F_STENCIL8:w===Ns&&(O=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===mn||w===Kn?O=s.DEPTH_COMPONENT24:w===xi?O=s.DEPTH_COMPONENT32F:w===Ns&&(O=s.DEPTH_COMPONENT16),O}function E(R,w){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==_t&&R.minFilter!==Ut?Math.log2(Math.max(w.width,w.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?w.mipmaps.length:1}function M(R){let w=R.target;w.removeEventListener("dispose",M),(function(O){let N=i.get(O);if(N.__webglInit===void 0)return;let I=O.source,D=d.get(I);if(D){let T=D[N.__cacheKey];T.usedTimes--,T.usedTimes===0&&L(O),Object.keys(D).length===0&&d.delete(I)}i.remove(O)})(w),w.isVideoTexture&&h.delete(w)}function C(R){let w=R.target;w.removeEventListener("dispose",C),(function(O){let N=i.get(O);if(O.depthTexture&&(O.depthTexture.dispose(),i.remove(O.depthTexture)),O.isWebGLCubeRenderTarget)for(let D=0;D<6;D++){if(Array.isArray(N.__webglFramebuffer[D]))for(let T=0;T<N.__webglFramebuffer[D].length;T++)s.deleteFramebuffer(N.__webglFramebuffer[D][T]);else s.deleteFramebuffer(N.__webglFramebuffer[D]);N.__webglDepthbuffer&&s.deleteRenderbuffer(N.__webglDepthbuffer[D])}else{if(Array.isArray(N.__webglFramebuffer))for(let D=0;D<N.__webglFramebuffer.length;D++)s.deleteFramebuffer(N.__webglFramebuffer[D]);else s.deleteFramebuffer(N.__webglFramebuffer);if(N.__webglDepthbuffer&&s.deleteRenderbuffer(N.__webglDepthbuffer),N.__webglMultisampledFramebuffer&&s.deleteFramebuffer(N.__webglMultisampledFramebuffer),N.__webglColorRenderbuffer)for(let D=0;D<N.__webglColorRenderbuffer.length;D++)N.__webglColorRenderbuffer[D]&&s.deleteRenderbuffer(N.__webglColorRenderbuffer[D]);N.__webglDepthRenderbuffer&&s.deleteRenderbuffer(N.__webglDepthRenderbuffer)}let I=O.textures;for(let D=0,T=I.length;D<T;D++){let U=i.get(I[D]);U.__webglTexture&&(s.deleteTexture(U.__webglTexture),a.memory.textures--),i.remove(I[D])}i.remove(O)})(w)}function L(R){let w=i.get(R);s.deleteTexture(w.__webglTexture);let O=R.source;delete d.get(O)[w.__cacheKey],a.memory.textures--}let H=0;function F(R,w){let O=i.get(R);if(R.isVideoTexture&&(function(N){let I=a.render.frame;h.get(N)!==I&&(h.set(N,I),N.update())})(R),R.isRenderTargetTexture===!1&&R.version>0&&O.__version!==R.version){let N=R.image;if(N===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(N.complete!==!1)return void $(O,R,w);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}t.bindTexture(s.TEXTURE_2D,O.__webglTexture,s.TEXTURE0+w)}let z={[fn]:s.REPEAT,[Ds]:s.CLAMP_TO_EDGE,[Lo]:s.MIRRORED_REPEAT},G={[_t]:s.NEAREST,[Id]:s.NEAREST_MIPMAP_NEAREST,[nr]:s.NEAREST_MIPMAP_LINEAR,[Ut]:s.LINEAR,[ja]:s.LINEAR_MIPMAP_NEAREST,[gi]:s.LINEAR_MIPMAP_LINEAR},q={[Pd]:s.NEVER,[zd]:s.ALWAYS,[Ld]:s.LESS,[Dd]:s.LEQUAL,[Ud]:s.EQUAL,[Od]:s.GEQUAL,[Nd]:s.GREATER,[Hd]:s.NOTEQUAL};function W(R,w){if(w.type!==xi||e.has("OES_texture_float_linear")!==!1||w.magFilter!==Ut&&w.magFilter!==ja&&w.magFilter!==nr&&w.magFilter!==gi&&w.minFilter!==Ut&&w.minFilter!==ja&&w.minFilter!==nr&&w.minFilter!==gi||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(R,s.TEXTURE_WRAP_S,z[w.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,z[w.wrapT]),R!==s.TEXTURE_3D&&R!==s.TEXTURE_2D_ARRAY||s.texParameteri(R,s.TEXTURE_WRAP_R,z[w.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,G[w.magFilter]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,G[w.minFilter]),w.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,q[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===_t||w.minFilter!==nr&&w.minFilter!==gi||w.type===xi&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let O=e.get("EXT_texture_filter_anisotropic");s.texParameterf(R,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,n.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function Z(R,w){let O=!1;R.__webglInit===void 0&&(R.__webglInit=!0,w.addEventListener("dispose",M));let N=w.source,I=d.get(N);I===void 0&&(I={},d.set(N,I));let D=(function(T){let U=[];return U.push(T.wrapS),U.push(T.wrapT),U.push(T.wrapR||0),U.push(T.magFilter),U.push(T.minFilter),U.push(T.anisotropy),U.push(T.internalFormat),U.push(T.format),U.push(T.type),U.push(T.generateMipmaps),U.push(T.premultiplyAlpha),U.push(T.flipY),U.push(T.unpackAlignment),U.push(T.colorSpace),U.join()})(w);if(D!==R.__cacheKey){I[D]===void 0&&(I[D]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,O=!0),I[D].usedTimes++;let T=I[R.__cacheKey];T!==void 0&&(I[R.__cacheKey].usedTimes--,T.usedTimes===0&&L(w)),R.__cacheKey=D,R.__webglTexture=I[D].texture}return O}function $(R,w,O){let N=s.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(N=s.TEXTURE_2D_ARRAY),w.isData3DTexture&&(N=s.TEXTURE_3D);let I=Z(R,w),D=w.source;t.bindTexture(N,R.__webglTexture,s.TEXTURE0+O);let T=i.get(D);if(D.version!==T.__version||I===!0){t.activeTexture(s.TEXTURE0+O);let U=$e.getPrimaries($e.workingColorSpace),k=w.colorSpace===jn?null:$e.getPrimaries(w.colorSpace),ee=w.colorSpace===jn||U===k?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let B=x(w.image,!1,n.maxTextureSize);B=_e(w,B);let K=r.convert(w.format,w.colorSpace),J=r.convert(w.type),te,ge=_(w.internalFormat,K,J,w.colorSpace,w.isVideoTexture);W(N,w);let pe=w.mipmaps,Te=w.isVideoTexture!==!0,Le=T.__version===void 0||I===!0,Ze=D.dataReady,We=E(w,B);if(w.isDepthTexture)ge=y(w.format===Qn,w.type),Le&&(Te?t.texStorage2D(s.TEXTURE_2D,1,ge,B.width,B.height):t.texImage2D(s.TEXTURE_2D,0,ge,B.width,B.height,0,K,J,null));else if(w.isDataTexture)if(pe.length>0){Te&&Le&&t.texStorage2D(s.TEXTURE_2D,We,ge,pe[0].width,pe[0].height);for(let Se=0,Je=pe.length;Se<Je;Se++)te=pe[Se],Te?Ze&&t.texSubImage2D(s.TEXTURE_2D,Se,0,0,te.width,te.height,K,J,te.data):t.texImage2D(s.TEXTURE_2D,Se,ge,te.width,te.height,0,K,J,te.data);w.generateMipmaps=!1}else Te?(Le&&t.texStorage2D(s.TEXTURE_2D,We,ge,B.width,B.height),Ze&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,B.width,B.height,K,J,B.data)):t.texImage2D(s.TEXTURE_2D,0,ge,B.width,B.height,0,K,J,B.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Te&&Le&&t.texStorage3D(s.TEXTURE_2D_ARRAY,We,ge,pe[0].width,pe[0].height,B.depth);for(let Se=0,Je=pe.length;Se<Je;Se++)if(te=pe[Se],w.format!==vi)if(K!==null)if(Te){if(Ze)if(w.layerUpdates.size>0){let st=Dh(te.width,te.height,w.format,w.type);for(let ht of w.layerUpdates){let be=te.data.subarray(ht*st/te.data.BYTES_PER_ELEMENT,(ht+1)*st/te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Se,0,0,ht,te.width,te.height,1,K,be)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Se,0,0,0,te.width,te.height,B.depth,K,te.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Se,ge,te.width,te.height,B.depth,0,te.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Te?Ze&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,Se,0,0,0,te.width,te.height,B.depth,K,J,te.data):t.texImage3D(s.TEXTURE_2D_ARRAY,Se,ge,te.width,te.height,B.depth,0,K,J,te.data)}else{Te&&Le&&t.texStorage2D(s.TEXTURE_2D,We,ge,pe[0].width,pe[0].height);for(let Se=0,Je=pe.length;Se<Je;Se++)te=pe[Se],w.format!==vi?K!==null?Te?Ze&&t.compressedTexSubImage2D(s.TEXTURE_2D,Se,0,0,te.width,te.height,K,te.data):t.compressedTexImage2D(s.TEXTURE_2D,Se,ge,te.width,te.height,0,te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Te?Ze&&t.texSubImage2D(s.TEXTURE_2D,Se,0,0,te.width,te.height,K,J,te.data):t.texImage2D(s.TEXTURE_2D,Se,ge,te.width,te.height,0,K,J,te.data)}else if(w.isDataArrayTexture)if(Te){if(Le&&t.texStorage3D(s.TEXTURE_2D_ARRAY,We,ge,B.width,B.height,B.depth),Ze)if(w.layerUpdates.size>0){let Se=Dh(B.width,B.height,w.format,w.type);for(let Je of w.layerUpdates){let st=B.data.subarray(Je*Se/B.data.BYTES_PER_ELEMENT,(Je+1)*Se/B.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Je,B.width,B.height,1,K,J,st)}w.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,B.width,B.height,B.depth,K,J,B.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,ge,B.width,B.height,B.depth,0,K,J,B.data);else if(w.isData3DTexture)Te?(Le&&t.texStorage3D(s.TEXTURE_3D,We,ge,B.width,B.height,B.depth),Ze&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,B.width,B.height,B.depth,K,J,B.data)):t.texImage3D(s.TEXTURE_3D,0,ge,B.width,B.height,B.depth,0,K,J,B.data);else if(w.isFramebufferTexture){if(Le)if(Te)t.texStorage2D(s.TEXTURE_2D,We,ge,B.width,B.height);else{let Se=B.width,Je=B.height;for(let st=0;st<We;st++)t.texImage2D(s.TEXTURE_2D,st,ge,Se,Je,0,K,J,null),Se>>=1,Je>>=1}}else if(pe.length>0){if(Te&&Le){let Se=de(pe[0]);t.texStorage2D(s.TEXTURE_2D,We,ge,Se.width,Se.height)}for(let Se=0,Je=pe.length;Se<Je;Se++)te=pe[Se],Te?Ze&&t.texSubImage2D(s.TEXTURE_2D,Se,0,0,K,J,te):t.texImage2D(s.TEXTURE_2D,Se,ge,K,J,te);w.generateMipmaps=!1}else if(Te){if(Le){let Se=de(B);t.texStorage2D(s.TEXTURE_2D,We,ge,Se.width,Se.height)}Ze&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,K,J,B)}else t.texImage2D(s.TEXTURE_2D,0,ge,K,J,B);m(w)&&g(N),T.__version=D.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function ae(R,w,O,N,I,D){let T=r.convert(O.format,O.colorSpace),U=r.convert(O.type),k=_(O.internalFormat,T,U,O.colorSpace),ee=i.get(w),B=i.get(O);if(B.__renderTarget=w,!ee.__hasExternalTextures){let K=Math.max(1,w.width>>D),J=Math.max(1,w.height>>D);I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY?t.texImage3D(I,D,k,K,J,w.depth,0,T,U,null):t.texImage2D(I,D,k,K,J,0,T,U,null)}t.bindFramebuffer(s.FRAMEBUFFER,R),ve(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,N,I,B.__webglTexture,0,le(w)):(I===s.TEXTURE_2D||I>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&I<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,N,I,B.__webglTexture,D),t.bindFramebuffer(s.FRAMEBUFFER,null)}function se(R,w,O){if(s.bindRenderbuffer(s.RENDERBUFFER,R),w.depthBuffer){let N=w.depthTexture,I=N&&N.isDepthTexture?N.type:null,D=y(w.stencilBuffer,I),T=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,U=le(w);ve(w)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,U,D,w.width,w.height):O?s.renderbufferStorageMultisample(s.RENDERBUFFER,U,D,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,D,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,T,s.RENDERBUFFER,R)}else{let N=w.textures;for(let I=0;I<N.length;I++){let D=N[I],T=r.convert(D.format,D.colorSpace),U=r.convert(D.type),k=_(D.internalFormat,T,U,D.colorSpace),ee=le(w);O&&ve(w)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,ee,k,w.width,w.height):ve(w)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ee,k,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,k,w.width,w.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Me(R){let w=i.get(R),O=R.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==R.depthTexture){let N=R.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),N){let I=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,N.removeEventListener("dispose",I)};N.addEventListener("dispose",I),w.__depthDisposeCallback=I}w.__boundDepthTexture=N}if(R.depthTexture&&!w.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");(function(N,I){if(I&&I.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,N),!I.depthTexture||!I.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let D=i.get(I.depthTexture);D.__renderTarget=I,D.__webglTexture&&I.depthTexture.image.width===I.width&&I.depthTexture.image.height===I.height||(I.depthTexture.image.width=I.width,I.depthTexture.image.height=I.height,I.depthTexture.needsUpdate=!0),F(I.depthTexture,0);let T=D.__webglTexture,U=le(I);if(I.depthTexture.format===Hs)ve(I)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,T,0,U):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,T,0);else{if(I.depthTexture.format!==Qn)throw new Error("Unknown depthTexture format");ve(I)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,T,0,U):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,T,0)}})(w.__webglFramebuffer,R)}else if(O){w.__webglDepthbuffer=[];for(let N=0;N<6;N++)if(t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[N]),w.__webglDepthbuffer[N]===void 0)w.__webglDepthbuffer[N]=s.createRenderbuffer(),se(w.__webglDepthbuffer[N],R,!1);else{let I=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,D=w.__webglDepthbuffer[N];s.bindRenderbuffer(s.RENDERBUFFER,D),s.framebufferRenderbuffer(s.FRAMEBUFFER,I,s.RENDERBUFFER,D)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=s.createRenderbuffer(),se(w.__webglDepthbuffer,R,!1);else{let N=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,I=w.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,I),s.framebufferRenderbuffer(s.FRAMEBUFFER,N,s.RENDERBUFFER,I)}t.bindFramebuffer(s.FRAMEBUFFER,null)}let we=[],ie=[];function le(R){return Math.min(n.maxSamples,R.samples)}function ve(R){let w=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function _e(R,w){let O=R.colorSpace,N=R.format,I=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||O!==os&&O!==jn&&($e.getTransfer(O)===tt?N===vi&&I===_i||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),w}function de(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=function(){let R=H;return R>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+n.maxTextures),H+=1,R},this.resetTextureUnits=function(){H=0},this.setTexture2D=F,this.setTexture2DArray=function(R,w){let O=i.get(R);R.version>0&&O.__version!==R.version?$(O,R,w):t.bindTexture(s.TEXTURE_2D_ARRAY,O.__webglTexture,s.TEXTURE0+w)},this.setTexture3D=function(R,w){let O=i.get(R);R.version>0&&O.__version!==R.version?$(O,R,w):t.bindTexture(s.TEXTURE_3D,O.__webglTexture,s.TEXTURE0+w)},this.setTextureCube=function(R,w){let O=i.get(R);R.version>0&&O.__version!==R.version?(function(N,I,D){if(I.image.length!==6)return;let T=Z(N,I),U=I.source;t.bindTexture(s.TEXTURE_CUBE_MAP,N.__webglTexture,s.TEXTURE0+D);let k=i.get(U);if(U.version!==k.__version||T===!0){t.activeTexture(s.TEXTURE0+D);let ee=$e.getPrimaries($e.workingColorSpace),B=I.colorSpace===jn?null:$e.getPrimaries(I.colorSpace),K=I.colorSpace===jn||ee===B?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,I.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,I.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let J=I.isCompressedTexture||I.image[0].isCompressedTexture,te=I.image[0]&&I.image[0].isDataTexture,ge=[];for(let be=0;be<6;be++)ge[be]=J||te?te?I.image[be].image:I.image[be]:x(I.image[be],!0,n.maxCubemapSize),ge[be]=_e(I,ge[be]);let pe=ge[0],Te=r.convert(I.format,I.colorSpace),Le=r.convert(I.type),Ze=_(I.internalFormat,Te,Le,I.colorSpace),We=I.isVideoTexture!==!0,Se=k.__version===void 0||T===!0,Je=U.dataReady,st,ht=E(I,pe);if(W(s.TEXTURE_CUBE_MAP,I),J){We&&Se&&t.texStorage2D(s.TEXTURE_CUBE_MAP,ht,Ze,pe.width,pe.height);for(let be=0;be<6;be++){st=ge[be].mipmaps;for(let Xe=0;Xe<st.length;Xe++){let it=st[Xe];I.format!==vi?Te!==null?We?Je&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,Xe,0,0,it.width,it.height,Te,it.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,Xe,Ze,it.width,it.height,0,it.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):We?Je&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,Xe,0,0,it.width,it.height,Te,Le,it.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,Xe,Ze,it.width,it.height,0,Te,Le,it.data)}}}else{if(st=I.mipmaps,We&&Se){st.length>0&&ht++;let be=de(ge[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,ht,Ze,be.width,be.height)}for(let be=0;be<6;be++)if(te){We?Je&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,ge[be].width,ge[be].height,Te,Le,ge[be].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,Ze,ge[be].width,ge[be].height,0,Te,Le,ge[be].data);for(let Xe=0;Xe<st.length;Xe++){let it=st[Xe].image[be].image;We?Je&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,Xe+1,0,0,it.width,it.height,Te,Le,it.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,Xe+1,Ze,it.width,it.height,0,Te,Le,it.data)}}else{We?Je&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,Te,Le,ge[be]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,Ze,Te,Le,ge[be]);for(let Xe=0;Xe<st.length;Xe++){let it=st[Xe];We?Je&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,Xe+1,0,0,Te,Le,it.image[be]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+be,Xe+1,Ze,Te,Le,it.image[be])}}}m(I)&&g(s.TEXTURE_CUBE_MAP),k.__version=U.version,I.onUpdate&&I.onUpdate(I)}N.__version=I.version})(O,R,w):t.bindTexture(s.TEXTURE_CUBE_MAP,O.__webglTexture,s.TEXTURE0+w)},this.rebindTextures=function(R,w,O){let N=i.get(R);w!==void 0&&ae(N.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),O!==void 0&&Me(R)},this.setupRenderTarget=function(R){let w=R.texture,O=i.get(R),N=i.get(w);R.addEventListener("dispose",C);let I=R.textures,D=R.isWebGLCubeRenderTarget===!0,T=I.length>1;if(T||(N.__webglTexture===void 0&&(N.__webglTexture=s.createTexture()),N.__version=w.version,a.memory.textures++),D){O.__webglFramebuffer=[];for(let U=0;U<6;U++)if(w.mipmaps&&w.mipmaps.length>0){O.__webglFramebuffer[U]=[];for(let k=0;k<w.mipmaps.length;k++)O.__webglFramebuffer[U][k]=s.createFramebuffer()}else O.__webglFramebuffer[U]=s.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){O.__webglFramebuffer=[];for(let U=0;U<w.mipmaps.length;U++)O.__webglFramebuffer[U]=s.createFramebuffer()}else O.__webglFramebuffer=s.createFramebuffer();if(T)for(let U=0,k=I.length;U<k;U++){let ee=i.get(I[U]);ee.__webglTexture===void 0&&(ee.__webglTexture=s.createTexture(),a.memory.textures++)}if(R.samples>0&&ve(R)===!1){O.__webglMultisampledFramebuffer=s.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let U=0;U<I.length;U++){let k=I[U];O.__webglColorRenderbuffer[U]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,O.__webglColorRenderbuffer[U]);let ee=r.convert(k.format,k.colorSpace),B=r.convert(k.type),K=_(k.internalFormat,ee,B,k.colorSpace,R.isXRRenderTarget===!0),J=le(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,J,K,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+U,s.RENDERBUFFER,O.__webglColorRenderbuffer[U])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(O.__webglDepthRenderbuffer=s.createRenderbuffer(),se(O.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(D){t.bindTexture(s.TEXTURE_CUBE_MAP,N.__webglTexture),W(s.TEXTURE_CUBE_MAP,w);for(let U=0;U<6;U++)if(w.mipmaps&&w.mipmaps.length>0)for(let k=0;k<w.mipmaps.length;k++)ae(O.__webglFramebuffer[U][k],R,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+U,k);else ae(O.__webglFramebuffer[U],R,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+U,0);m(w)&&g(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(T){for(let U=0,k=I.length;U<k;U++){let ee=I[U],B=i.get(ee);t.bindTexture(s.TEXTURE_2D,B.__webglTexture),W(s.TEXTURE_2D,ee),ae(O.__webglFramebuffer,R,ee,s.COLOR_ATTACHMENT0+U,s.TEXTURE_2D,0),m(ee)&&g(s.TEXTURE_2D)}t.unbindTexture()}else{let U=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(U=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(U,N.__webglTexture),W(U,w),w.mipmaps&&w.mipmaps.length>0)for(let k=0;k<w.mipmaps.length;k++)ae(O.__webglFramebuffer[k],R,w,s.COLOR_ATTACHMENT0,U,k);else ae(O.__webglFramebuffer,R,w,s.COLOR_ATTACHMENT0,U,0);m(w)&&g(U),t.unbindTexture()}R.depthBuffer&&Me(R)},this.updateRenderTargetMipmap=function(R){let w=R.textures;for(let O=0,N=w.length;O<N;O++){let I=w[O];if(m(I)){let D=v(R),T=i.get(I).__webglTexture;t.bindTexture(D,T),g(D),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(R){if(R.samples>0){if(ve(R)===!1){let w=R.textures,O=R.width,N=R.height,I=s.COLOR_BUFFER_BIT,D=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,T=i.get(R),U=w.length>1;if(U)for(let k=0;k<w.length;k++)t.bindFramebuffer(s.FRAMEBUFFER,T.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+k,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+k,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,T.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,T.__webglFramebuffer);for(let k=0;k<w.length;k++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(I|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(I|=s.STENCIL_BUFFER_BIT)),U){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,T.__webglColorRenderbuffer[k]);let ee=i.get(w[k]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ee,0)}s.blitFramebuffer(0,0,O,N,0,0,O,N,I,s.NEAREST),l===!0&&(we.length=0,ie.length=0,we.push(s.COLOR_ATTACHMENT0+k),R.depthBuffer&&R.resolveDepthBuffer===!1&&(we.push(D),ie.push(D),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,ie)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,we))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),U)for(let k=0;k<w.length;k++){t.bindFramebuffer(s.FRAMEBUFFER,T.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+k,s.RENDERBUFFER,T.__webglColorRenderbuffer[k]);let ee=i.get(w[k]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+k,s.TEXTURE_2D,ee,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,T.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let w=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[w])}}},this.setupDepthRenderbuffer=Me,this.setupFrameBufferTexture=ae,this.useMultisampledRTT=ve}function wf(s,e){return{convert:function(t,i=""){let n,r=$e.getTransfer(i);if(t===_i)return s.UNSIGNED_BYTE;if(t===sc)return s.UNSIGNED_SHORT_4_4_4_4;if(t===rc)return s.UNSIGNED_SHORT_5_5_5_1;if(t===eu)return s.UNSIGNED_INT_5_9_9_9_REV;if(t===Kh)return s.BYTE;if(t===Qh)return s.SHORT;if(t===Ns)return s.UNSIGNED_SHORT;if(t===nc)return s.INT;if(t===mn)return s.UNSIGNED_INT;if(t===xi)return s.FLOAT;if(t===bn)return s.HALF_FLOAT;if(t===tu)return s.ALPHA;if(t===iu)return s.RGB;if(t===vi)return s.RGBA;if(t===nu)return s.LUMINANCE;if(t===su)return s.LUMINANCE_ALPHA;if(t===Hs)return s.DEPTH_COMPONENT;if(t===Qn)return s.DEPTH_STENCIL;if(t===ac)return s.RED;if(t===oc)return s.RED_INTEGER;if(t===ru)return s.RG;if(t===lc)return s.RG_INTEGER;if(t===cc)return s.RGBA_INTEGER;if(t===Or||t===zr||t===Br||t===kr)if(r===tt){if(n=e.get("WEBGL_compressed_texture_s3tc_srgb"),n===null)return null;if(t===Or)return n.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===zr)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===Br)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===kr)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(n=e.get("WEBGL_compressed_texture_s3tc"),n===null)return null;if(t===Or)return n.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===zr)return n.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===Br)return n.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===kr)return n.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===Uo||t===Do||t===No||t===Ho){if(n=e.get("WEBGL_compressed_texture_pvrtc"),n===null)return null;if(t===Uo)return n.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===Do)return n.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===No)return n.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===Ho)return n.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===Oo||t===zo||t===Bo){if(n=e.get("WEBGL_compressed_texture_etc"),n===null)return null;if(t===Oo||t===zo)return r===tt?n.COMPRESSED_SRGB8_ETC2:n.COMPRESSED_RGB8_ETC2;if(t===Bo)return r===tt?n.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:n.COMPRESSED_RGBA8_ETC2_EAC}if(t===ko||t===Fo||t===Go||t===Vo||t===Wo||t===jo||t===Xo||t===qo||t===Yo||t===Zo||t===$o||t===Jo||t===Ko||t===Qo){if(n=e.get("WEBGL_compressed_texture_astc"),n===null)return null;if(t===ko)return r===tt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:n.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===Fo)return r===tt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:n.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===Go)return r===tt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:n.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===Vo)return r===tt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:n.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===Wo)return r===tt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:n.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===jo)return r===tt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:n.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===Xo)return r===tt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:n.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===qo)return r===tt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:n.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===Yo)return r===tt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:n.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===Zo)return r===tt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:n.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===$o)return r===tt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:n.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===Jo)return r===tt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:n.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===Ko)return r===tt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:n.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===Qo)return r===tt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:n.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===Fr||t===el||t===tl){if(n=e.get("EXT_texture_compression_bptc"),n===null)return null;if(t===Fr)return r===tt?n.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:n.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===el)return n.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===tl)return n.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===au||t===il||t===nl||t===sl){if(n=e.get("EXT_texture_compression_rgtc"),n===null)return null;if(t===Fr)return n.COMPRESSED_RED_RGTC1_EXT;if(t===il)return n.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===nl)return n.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===sl)return n.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===Kn?s.UNSIGNED_INT_24_8:s[t]!==void 0?s[t]:null}}}var bl=class extends Lt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Ve=class extends bt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Rf={type:"move"},Ps=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ve,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ve,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new b,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new b),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ve,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new b,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new b),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let n=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,i),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,f=.005;c.inputState.pinching&&d>p+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(n=t.getPose(e.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Rf)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Ve;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Ml=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let n=new kt;e.properties.get(n).__webglTexture=t.texture,t.depthNear==i.depthNear&&t.depthFar==i.depthFar||(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Zt({vertexShader:`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fragmentShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new P(new $t(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},El=class extends ji{constructor(e,t){super();let i=this,n=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,f=null,x=new Ml,m=t.getContextAttributes(),g=null,v=null,_=[],y=[],E=new re,M=null,C=new Lt;C.viewport=new Qe;let L=new Lt;L.viewport=new Qe;let H=[C,L],F=new bl,z=null,G=null;function q(ie){let le=y.indexOf(ie.inputSource);if(le===-1)return;let ve=_[le];ve!==void 0&&(ve.update(ie.inputSource,ie.frame,c||a),ve.dispatchEvent({type:ie.type,data:ie.inputSource}))}function W(){n.removeEventListener("select",q),n.removeEventListener("selectstart",q),n.removeEventListener("selectend",q),n.removeEventListener("squeeze",q),n.removeEventListener("squeezestart",q),n.removeEventListener("squeezeend",q),n.removeEventListener("end",W),n.removeEventListener("inputsourceschange",Z);for(let ie=0;ie<_.length;ie++){let le=y[ie];le!==null&&(y[ie]=null,_[ie].disconnect(le))}z=null,G=null,x.reset(),e.setRenderTarget(g),p=null,d=null,u=null,n=null,v=null,we.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}function Z(ie){for(let le=0;le<ie.removed.length;le++){let ve=ie.removed[le],_e=y.indexOf(ve);_e>=0&&(y[_e]=null,_[_e].disconnect(ve))}for(let le=0;le<ie.added.length;le++){let ve=ie.added[le],_e=y.indexOf(ve);if(_e===-1){for(let R=0;R<_.length;R++){if(R>=y.length){y.push(ve),_e=R;break}if(y[R]===null){y[R]=ve,_e=R;break}}if(_e===-1)break}let de=_[_e];de&&de.connect(ve)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ie){let le=_[ie];return le===void 0&&(le=new Ps,_[ie]=le),le.getTargetRaySpace()},this.getControllerGrip=function(ie){let le=_[ie];return le===void 0&&(le=new Ps,_[ie]=le),le.getGripSpace()},this.getHand=function(ie){let le=_[ie];return le===void 0&&(le=new Ps,_[ie]=le),le.getHandSpace()},this.setFramebufferScaleFactor=function(ie){r=ie,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ie){o=ie,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ie){c=ie},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return f},this.getSession=function(){return n},this.setSession=async function(ie){if(n=ie,n!==null){if(g=e.getRenderTarget(),n.addEventListener("select",q),n.addEventListener("selectstart",q),n.addEventListener("selectend",q),n.addEventListener("squeeze",q),n.addEventListener("squeezestart",q),n.addEventListener("squeezeend",q),n.addEventListener("end",W),n.addEventListener("inputsourceschange",Z),m.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(E),n.renderState.layers===void 0){let le={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(n,t,le),n.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new hi(p.framebufferWidth,p.framebufferHeight,{format:vi,type:_i,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let le=null,ve=null,_e=null;m.depth&&(_e=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,le=m.stencil?Qn:Hs,ve=m.stencil?Kn:mn);let de={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:r};u=new XRWebGLBinding(n,t),d=u.createProjectionLayer(de),n.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new hi(d.textureWidth,d.textureHeight,{format:vi,type:_i,depthTexture:new Kr(d.textureWidth,d.textureHeight,ve,void 0,void 0,void 0,void 0,void 0,void 0,le),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),we.setContext(n),we.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};let $=new b,ae=new b;function se(ie,le){le===null?ie.matrixWorld.copy(ie.matrix):ie.matrixWorld.multiplyMatrices(le.matrixWorld,ie.matrix),ie.matrixWorldInverse.copy(ie.matrixWorld).invert()}this.updateCamera=function(ie){if(n===null)return;let le=ie.near,ve=ie.far;x.texture!==null&&(x.depthNear>0&&(le=x.depthNear),x.depthFar>0&&(ve=x.depthFar)),F.near=L.near=C.near=le,F.far=L.far=C.far=ve,z===F.near&&G===F.far||(n.updateRenderState({depthNear:F.near,depthFar:F.far}),z=F.near,G=F.far),C.layers.mask=2|ie.layers.mask,L.layers.mask=4|ie.layers.mask,F.layers.mask=C.layers.mask|L.layers.mask;let _e=ie.parent,de=F.cameras;se(F,_e);for(let R=0;R<de.length;R++)se(de[R],_e);de.length===2?(function(R,w,O){$.setFromMatrixPosition(w.matrixWorld),ae.setFromMatrixPosition(O.matrixWorld);let N=$.distanceTo(ae),I=w.projectionMatrix.elements,D=O.projectionMatrix.elements,T=I[14]/(I[10]-1),U=I[14]/(I[10]+1),k=(I[9]+1)/I[5],ee=(I[9]-1)/I[5],B=(I[8]-1)/I[0],K=(D[8]+1)/D[0],J=T*B,te=T*K,ge=N/(-B+K),pe=ge*-B;if(w.matrixWorld.decompose(R.position,R.quaternion,R.scale),R.translateX(pe),R.translateZ(ge),R.matrixWorld.compose(R.position,R.quaternion,R.scale),R.matrixWorldInverse.copy(R.matrixWorld).invert(),I[10]===-1)R.projectionMatrix.copy(w.projectionMatrix),R.projectionMatrixInverse.copy(w.projectionMatrixInverse);else{let Te=T+ge,Le=U+ge,Ze=J-pe,We=te+(N-pe),Se=k*U/Le*Te,Je=ee*U/Le*Te;R.projectionMatrix.makePerspective(Ze,We,Se,Je,Te,Le),R.projectionMatrixInverse.copy(R.projectionMatrix).invert()}})(F,C,L):F.projectionMatrix.copy(C.projectionMatrix),(function(R,w,O){O===null?R.matrix.copy(w.matrixWorld):(R.matrix.copy(O.matrixWorld),R.matrix.invert(),R.matrix.multiply(w.matrixWorld)),R.matrix.decompose(R.position,R.quaternion,R.scale),R.updateMatrixWorld(!0),R.projectionMatrix.copy(w.projectionMatrix),R.projectionMatrixInverse.copy(w.projectionMatrixInverse),R.isPerspectiveCamera&&(R.fov=2*Os*Math.atan(1/R.projectionMatrix.elements[5]),R.zoom=1)})(ie,F,_e)},this.getCamera=function(){return F},this.getFoveation=function(){if(d!==null||p!==null)return l},this.setFoveation=function(ie){l=ie,d!==null&&(d.fixedFoveation=ie),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ie)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(F)};let Me=null,we=new hu;we.setAnimationLoop((function(ie,le){if(h=le.getViewerPose(c||a),f=le,h!==null){let ve=h.views;p!==null&&(e.setRenderTargetFramebuffer(v,p.framebuffer),e.setRenderTarget(v));let _e=!1;ve.length!==F.cameras.length&&(F.cameras.length=0,_e=!0);for(let R=0;R<ve.length;R++){let w=ve[R],O=null;if(p!==null)O=p.getViewport(w);else{let I=u.getViewSubImage(d,w);O=I.viewport,R===0&&(e.setRenderTargetTextures(v,I.colorTexture,d.ignoreDepthValues?void 0:I.depthStencilTexture),e.setRenderTarget(v))}let N=H[R];N===void 0&&(N=new Lt,N.layers.enable(R),N.viewport=new Qe,H[R]=N),N.matrix.fromArray(w.transform.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale),N.projectionMatrix.fromArray(w.projectionMatrix),N.projectionMatrixInverse.copy(N.projectionMatrix).invert(),N.viewport.set(O.x,O.y,O.width,O.height),R===0&&(F.matrix.copy(N.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),_e===!0&&F.cameras.push(N)}let de=n.enabledFeatures;if(de&&de.includes("depth-sensing")){let R=u.getDepthInformation(ve[0]);R&&R.isValid&&R.texture&&x.init(e,R,n.renderState)}}for(let ve=0;ve<_.length;ve++){let _e=y[ve],de=_[ve];_e!==null&&de!==void 0&&de.update(_e,le,c||a)}Me&&Me(ie,le),le.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:le}),f=null})),this.setAnimationLoop=function(ie){Me=ie},this.dispose=function(){}}},cn=new Wt,Af=new De;function Cf(s,e){function t(n,r){n.matrixAutoUpdate===!0&&n.updateMatrix(),r.value.copy(n.matrix)}function i(n,r){n.opacity.value=r.opacity,r.color&&n.diffuse.value.copy(r.color),r.emissive&&n.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(n.map.value=r.map,t(r.map,n.mapTransform)),r.alphaMap&&(n.alphaMap.value=r.alphaMap,t(r.alphaMap,n.alphaMapTransform)),r.bumpMap&&(n.bumpMap.value=r.bumpMap,t(r.bumpMap,n.bumpMapTransform),n.bumpScale.value=r.bumpScale,r.side===1&&(n.bumpScale.value*=-1)),r.normalMap&&(n.normalMap.value=r.normalMap,t(r.normalMap,n.normalMapTransform),n.normalScale.value.copy(r.normalScale),r.side===1&&n.normalScale.value.negate()),r.displacementMap&&(n.displacementMap.value=r.displacementMap,t(r.displacementMap,n.displacementMapTransform),n.displacementScale.value=r.displacementScale,n.displacementBias.value=r.displacementBias),r.emissiveMap&&(n.emissiveMap.value=r.emissiveMap,t(r.emissiveMap,n.emissiveMapTransform)),r.specularMap&&(n.specularMap.value=r.specularMap,t(r.specularMap,n.specularMapTransform)),r.alphaTest>0&&(n.alphaTest.value=r.alphaTest);let a=e.get(r),o=a.envMap,l=a.envMapRotation;o&&(n.envMap.value=o,cn.copy(l),cn.x*=-1,cn.y*=-1,cn.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(cn.y*=-1,cn.z*=-1),n.envMapRotation.value.setFromMatrix4(Af.makeRotationFromEuler(cn)),n.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,n.reflectivity.value=r.reflectivity,n.ior.value=r.ior,n.refractionRatio.value=r.refractionRatio),r.lightMap&&(n.lightMap.value=r.lightMap,n.lightMapIntensity.value=r.lightMapIntensity,t(r.lightMap,n.lightMapTransform)),r.aoMap&&(n.aoMap.value=r.aoMap,n.aoMapIntensity.value=r.aoMapIntensity,t(r.aoMap,n.aoMapTransform))}return{refreshFogUniforms:function(n,r){r.color.getRGB(n.fogColor.value,cu(s)),r.isFog?(n.fogNear.value=r.near,n.fogFar.value=r.far):r.isFogExp2&&(n.fogDensity.value=r.density)},refreshMaterialUniforms:function(n,r,a,o,l){r.isMeshBasicMaterial||r.isMeshLambertMaterial?i(n,r):r.isMeshToonMaterial?(i(n,r),(function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)})(n,r)):r.isMeshPhongMaterial?(i(n,r),(function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)})(n,r)):r.isMeshStandardMaterial?(i(n,r),(function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,c.roughnessMapTransform)),h.envMap&&(c.envMapIntensity.value=h.envMapIntensity)})(n,r),r.isMeshPhysicalMaterial&&(function(c,h,u){c.ior.value=h.ior,h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===1&&c.clearcoatNormalScale.value.negate())),h.dispersion>0&&(c.dispersion.value=h.dispersion),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=u.texture,c.transmissionSamplerSize.value.set(u.width,u.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,c.specularIntensityMapTransform))})(n,r,l)):r.isMeshMatcapMaterial?(i(n,r),(function(c,h){h.matcap&&(c.matcap.value=h.matcap)})(n,r)):r.isMeshDepthMaterial?i(n,r):r.isMeshDistanceMaterial?(i(n,r),(function(c,h){let u=e.get(h).light;c.referencePosition.value.setFromMatrixPosition(u.matrixWorld),c.nearDistance.value=u.shadow.camera.near,c.farDistance.value=u.shadow.camera.far})(n,r)):r.isMeshNormalMaterial?i(n,r):r.isLineBasicMaterial?((function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform))})(n,r),r.isLineDashedMaterial&&(function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale})(n,r)):r.isPointsMaterial?(function(c,h,u,d){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*u,c.scale.value=.5*d,h.map&&(c.map.value=h.map,t(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(n,r,a,o):r.isSpriteMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(n,r):r.isShadowMaterial?(n.color.value.copy(r.color),n.opacity.value=r.opacity):r.isShaderMaterial&&(r.uniformsNeedUpdate=!1)}}}function If(s,e,t,i){let n={},r={},a=[],o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(u,d,p,f){let x=u.value,m=d+"_"+p;if(f[m]===void 0)return f[m]=typeof x=="number"||typeof x=="boolean"?x:x.clone(),!0;{let g=f[m];if(typeof x=="number"||typeof x=="boolean"){if(g!==x)return f[m]=x,!0}else if(g.equals(x)===!1)return g.copy(x),!0}return!1}function c(u){let d={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(d.boundary=4,d.storage=4):u.isVector2?(d.boundary=8,d.storage=8):u.isVector3||u.isColor?(d.boundary=16,d.storage=12):u.isVector4?(d.boundary=16,d.storage=16):u.isMatrix3?(d.boundary=48,d.storage=48):u.isMatrix4?(d.boundary=64,d.storage=64):u.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",u),d}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=a.indexOf(d.__bindingPointIndex);a.splice(p,1),s.deleteBuffer(n[d.id]),delete n[d.id],delete r[d.id]}return{bind:function(u,d){let p=d.program;i.uniformBlockBinding(u,p)},update:function(u,d){let p=n[u.id];p===void 0&&((function(m){let g=m.uniforms,v=0,_=16;for(let E=0,M=g.length;E<M;E++){let C=Array.isArray(g[E])?g[E]:[g[E]];for(let L=0,H=C.length;L<H;L++){let F=C[L],z=Array.isArray(F.value)?F.value:[F.value];for(let G=0,q=z.length;G<q;G++){let W=c(z[G]),Z=v%_,$=Z%W.boundary,ae=Z+$;v+=$,ae!==0&&_-ae<W.storage&&(v+=_-ae),F.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=v,v+=W.storage}}}let y=v%_;y>0&&(v+=_-y),m.__size=v,m.__cache={}})(u),p=(function(m){let g=(function(){for(let E=0;E<o;E++)if(a.indexOf(E)===-1)return a.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();m.__bindingPointIndex=g;let v=s.createBuffer(),_=m.__size,y=m.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,_,y),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,g,v),v})(u),n[u.id]=p,u.addEventListener("dispose",h));let f=d.program;i.updateUBOMapping(u,f);let x=e.render.frame;r[u.id]!==x&&((function(m){let g=n[m.id],v=m.uniforms,_=m.__cache;s.bindBuffer(s.UNIFORM_BUFFER,g);for(let y=0,E=v.length;y<E;y++){let M=Array.isArray(v[y])?v[y]:[v[y]];for(let C=0,L=M.length;C<L;C++){let H=M[C];if(l(H,y,C,_)===!0){let F=H.__offset,z=Array.isArray(H.value)?H.value:[H.value],G=0;for(let q=0;q<z.length;q++){let W=z[q],Z=c(W);typeof W=="number"||typeof W=="boolean"?(H.__data[0]=W,s.bufferSubData(s.UNIFORM_BUFFER,F+G,H.__data)):W.isMatrix3?(H.__data[0]=W.elements[0],H.__data[1]=W.elements[1],H.__data[2]=W.elements[2],H.__data[3]=0,H.__data[4]=W.elements[3],H.__data[5]=W.elements[4],H.__data[6]=W.elements[5],H.__data[7]=0,H.__data[8]=W.elements[6],H.__data[9]=W.elements[7],H.__data[10]=W.elements[8],H.__data[11]=0):(W.toArray(H.__data,G),G+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,F,H.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)})(u),r[u.id]=x)},dispose:function(){for(let u in n)s.deleteBuffer(n[u]);a=[],n={},r={}}}}var Qr=class{constructor(e={}){let{canvas:t=Bd(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e,p;if(this.isWebGLRenderer=!0,i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let f=new Uint32Array(4),x=new Int32Array(4),m=null,g=null,v=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ft,this.toneMapping=0,this.toneMappingExposure=1;let y=this,E=!1,M=0,C=0,L=null,H=-1,F=null,z=new Qe,G=new Qe,q=null,W=new ye(0),Z=0,$=t.width,ae=t.height,se=1,Me=null,we=null,ie=new Qe(0,0,$,ae),le=new Qe(0,0,$,ae),ve=!1,_e=new ns,de=!1,R=!1,w=new De,O=new De,N=new b,I=new Qe,D={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},T=!1;function U(){return L===null?se:1}let k,ee,B,K,J,te,ge,pe,Te,Le,Ze,We,Se,Je,st,ht,be,Xe,it,Sn,er,ti,pi,Qi,V=i;function fs(S,j){return t.getContext(S,j)}try{let S={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",Tc,!1),t.addEventListener("webglcontextrestored",Sc,!1),t.addEventListener("webglcontextcreationerror",wc,!1),V===null){let j="webgl2";if(V=fs(j,S),V===null)throw fs(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}function Ec(){k=new hp(V),k.init(),ti=new wf(V,k),ee=new ap(V,k,e,ti),B=new Tf(V,k),ee.reverseDepthBuffer&&d&&B.buffers.depth.setReversed(!0),K=new pp(V),J=new ff,te=new Sf(V,k,B,J,ee,ti,K),ge=new lp(y),pe=new cp(y),Te=new tp(V),pi=new sp(V,Te),Le=new up(V,Te,K,pi),Ze=new mp(V,Le,Te,K),it=new fp(V,ee,te),ht=new op(J),We=new pf(y,ge,pe,k,ee,pi,ht),Se=new Cf(y,J),Je=new gf,st=new bf(k),Xe=new np(y,ge,pe,B,Ze,p,l),be=new Mf(y,Ze,ee),Qi=new If(V,K,ee,B),Sn=new rp(V,k,K),er=new dp(V,k,K),K.programs=We.programs,y.capabilities=ee,y.extensions=k,y.properties=J,y.renderLists=Je,y.shadowMap=be,y.state=B,y.info=K}Ec();let St=new El(y,V);function Tc(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Sc(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let S=K.autoReset,j=be.enabled,Y=be.autoUpdate,Q=be.needsUpdate,X=be.type;Ec(),K.autoReset=S,be.enabled=j,be.autoUpdate=Y,be.needsUpdate=Q,be.type=X}function wc(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Rc(S){let j=S.target;j.removeEventListener("dispose",Rc),(function(Y){(function(Q){let X=J.get(Q).programs;X!==void 0&&(X.forEach((function(oe){We.releaseProgram(oe)})),Q.isShaderMaterial&&We.releaseShaderCache(Q))})(Y),J.remove(Y)})(j)}function Ac(S,j,Y){S.transparent===!0&&S.side===2&&S.forceSinglePass===!1?(S.side=1,S.needsUpdate=!0,ir(S,j,Y),S.side=0,S.needsUpdate=!0,ir(S,j,Y),S.side=2):ir(S,j,Y)}this.xr=St,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let S=k.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=k.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return se},this.setPixelRatio=function(S){S!==void 0&&(se=S,this.setSize($,ae,!1))},this.getSize=function(S){return S.set($,ae)},this.setSize=function(S,j,Y=!0){St.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):($=S,ae=j,t.width=Math.floor(S*se),t.height=Math.floor(j*se),Y===!0&&(t.style.width=S+"px",t.style.height=j+"px"),this.setViewport(0,0,S,j))},this.getDrawingBufferSize=function(S){return S.set($*se,ae*se).floor()},this.setDrawingBufferSize=function(S,j,Y){$=S,ae=j,se=Y,t.width=Math.floor(S*Y),t.height=Math.floor(j*Y),this.setViewport(0,0,S,j)},this.getCurrentViewport=function(S){return S.copy(z)},this.getViewport=function(S){return S.copy(ie)},this.setViewport=function(S,j,Y,Q){S.isVector4?ie.set(S.x,S.y,S.z,S.w):ie.set(S,j,Y,Q),B.viewport(z.copy(ie).multiplyScalar(se).round())},this.getScissor=function(S){return S.copy(le)},this.setScissor=function(S,j,Y,Q){S.isVector4?le.set(S.x,S.y,S.z,S.w):le.set(S,j,Y,Q),B.scissor(G.copy(le).multiplyScalar(se).round())},this.getScissorTest=function(){return ve},this.setScissorTest=function(S){B.setScissorTest(ve=S)},this.setOpaqueSort=function(S){Me=S},this.setTransparentSort=function(S){we=S},this.getClearColor=function(S){return S.copy(Xe.getClearColor())},this.setClearColor=function(){Xe.setClearColor.apply(Xe,arguments)},this.getClearAlpha=function(){return Xe.getClearAlpha()},this.setClearAlpha=function(){Xe.setClearAlpha.apply(Xe,arguments)},this.clear=function(S=!0,j=!0,Y=!0){let Q=0;if(S){let X=!1;if(L!==null){let oe=L.texture.format;X=oe===cc||oe===lc||oe===oc}if(X){let oe=L.texture.type,xe=oe===_i||oe===mn||oe===Ns||oe===Kn||oe===sc||oe===rc,Ee=Xe.getClearColor(),Ce=Xe.getClearAlpha(),Ne=Ee.r,ze=Ee.g,Ie=Ee.b;xe?(f[0]=Ne,f[1]=ze,f[2]=Ie,f[3]=Ce,V.clearBufferuiv(V.COLOR,0,f)):(x[0]=Ne,x[1]=ze,x[2]=Ie,x[3]=Ce,V.clearBufferiv(V.COLOR,0,x))}else Q|=V.COLOR_BUFFER_BIT}j&&(Q|=V.DEPTH_BUFFER_BIT),Y&&(Q|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Tc,!1),t.removeEventListener("webglcontextrestored",Sc,!1),t.removeEventListener("webglcontextcreationerror",wc,!1),Je.dispose(),st.dispose(),J.dispose(),ge.dispose(),pe.dispose(),Ze.dispose(),pi.dispose(),Qi.dispose(),We.dispose(),St.dispose(),St.removeEventListener("sessionstart",Cc),St.removeEventListener("sessionend",Ic),en.stop()},this.renderBufferDirect=function(S,j,Y,Q,X,oe){j===null&&(j=D);let xe=X.isMesh&&X.matrixWorld.determinant()<0,Ee=(function(Ye,Ht,At,Ge,Ue){Ht.isScene!==!0&&(Ht=D),te.resetTextureUnits();let ii=Ht.fog,Ba=Ge.isMeshStandardMaterial?Ht.environment:null,ms=L===null?y.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:os,wn=(Ge.isMeshStandardMaterial?pe:ge).get(Ge.envMap||Ba),ka=Ge.vertexColors===!0&&!!At.attributes.color&&At.attributes.color.itemSize===4,Fa=!!At.attributes.tangent&&(!!Ge.normalMap||Ge.anisotropy>0),Ga=!!At.morphAttributes.position,Hi=!!At.morphAttributes.normal,td=!!At.morphAttributes.color,Hc=0;Ge.toneMapped&&(L!==null&&L.isXRRenderTarget!==!0||(Hc=y.toneMapping));let Oc=At.morphAttributes.position||At.morphAttributes.normal||At.morphAttributes.color,id=Oc!==void 0?Oc.length:0,qe=J.get(Ge),nd=g.state.lights;if(de===!0&&(R===!0||Ye!==F)){let Xt=Ye===F&&Ge.id===H;ht.setState(Ge,Ye,Xt)}let ni=!1;Ge.version===qe.__version?qe.needsLights&&qe.lightsStateVersion!==nd.state.version||qe.outputColorSpace!==ms||Ue.isBatchedMesh&&qe.batching===!1?ni=!0:Ue.isBatchedMesh||qe.batching!==!0?Ue.isBatchedMesh&&qe.batchingColor===!0&&Ue.colorTexture===null||Ue.isBatchedMesh&&qe.batchingColor===!1&&Ue.colorTexture!==null||Ue.isInstancedMesh&&qe.instancing===!1?ni=!0:Ue.isInstancedMesh||qe.instancing!==!0?Ue.isSkinnedMesh&&qe.skinning===!1?ni=!0:Ue.isSkinnedMesh||qe.skinning!==!0?Ue.isInstancedMesh&&qe.instancingColor===!0&&Ue.instanceColor===null||Ue.isInstancedMesh&&qe.instancingColor===!1&&Ue.instanceColor!==null||Ue.isInstancedMesh&&qe.instancingMorph===!0&&Ue.morphTexture===null||Ue.isInstancedMesh&&qe.instancingMorph===!1&&Ue.morphTexture!==null||qe.envMap!==wn||Ge.fog===!0&&qe.fog!==ii?ni=!0:qe.numClippingPlanes===void 0||qe.numClippingPlanes===ht.numPlanes&&qe.numIntersection===ht.numIntersection?(qe.vertexAlphas!==ka||qe.vertexTangents!==Fa||qe.morphTargets!==Ga||qe.morphNormals!==Hi||qe.morphColors!==td||qe.toneMapping!==Hc||qe.morphTargetsCount!==id)&&(ni=!0):ni=!0:ni=!0:ni=!0:ni=!0:(ni=!0,qe.__version=Ge.version);let tn=qe.currentProgram;ni===!0&&(tn=ir(Ge,Ht,Ue));let zc=!1,gs=!1,Va=!1,mt=tn.getUniforms(),Oi=qe.uniforms;if(B.useProgram(tn.program)&&(zc=!0,gs=!0,Va=!0),Ge.id!==H&&(H=Ge.id,gs=!0),zc||F!==Ye){B.buffers.depth.getReversed()?(w.copy(Ye.projectionMatrix),(function(nn){let lt=nn.elements;lt[2]=.5*lt[2]+.5*lt[3],lt[6]=.5*lt[6]+.5*lt[7],lt[10]=.5*lt[10]+.5*lt[11],lt[14]=.5*lt[14]+.5*lt[15]})(w),(function(nn){let lt=nn.elements;lt[11]===-1?(lt[10]=-lt[10]-1,lt[14]=-lt[14]):(lt[10]=-lt[10],lt[14]=1-lt[14])})(w),mt.setValue(V,"projectionMatrix",w)):mt.setValue(V,"projectionMatrix",Ye.projectionMatrix),mt.setValue(V,"viewMatrix",Ye.matrixWorldInverse);let Xt=mt.map.cameraPosition;Xt!==void 0&&Xt.setValue(V,N.setFromMatrixPosition(Ye.matrixWorld)),ee.logarithmicDepthBuffer&&mt.setValue(V,"logDepthBufFC",2/(Math.log(Ye.far+1)/Math.LN2)),(Ge.isMeshPhongMaterial||Ge.isMeshToonMaterial||Ge.isMeshLambertMaterial||Ge.isMeshBasicMaterial||Ge.isMeshStandardMaterial||Ge.isShaderMaterial)&&mt.setValue(V,"isOrthographic",Ye.isOrthographicCamera===!0),F!==Ye&&(F=Ye,gs=!0,Va=!0)}if(Ue.isSkinnedMesh){mt.setOptional(V,Ue,"bindMatrix"),mt.setOptional(V,Ue,"bindMatrixInverse");let Xt=Ue.skeleton;Xt&&(Xt.boneTexture===null&&Xt.computeBoneTexture(),mt.setValue(V,"boneTexture",Xt.boneTexture,te))}Ue.isBatchedMesh&&(mt.setOptional(V,Ue,"batchingTexture"),mt.setValue(V,"batchingTexture",Ue._matricesTexture,te),mt.setOptional(V,Ue,"batchingIdTexture"),mt.setValue(V,"batchingIdTexture",Ue._indirectTexture,te),mt.setOptional(V,Ue,"batchingColorTexture"),Ue._colorsTexture!==null&&mt.setValue(V,"batchingColorTexture",Ue._colorsTexture,te));let Wa=At.morphAttributes;Wa.position===void 0&&Wa.normal===void 0&&Wa.color===void 0||it.update(Ue,At,tn),(gs||qe.receiveShadow!==Ue.receiveShadow)&&(qe.receiveShadow=Ue.receiveShadow,mt.setValue(V,"receiveShadow",Ue.receiveShadow)),Ge.isMeshGouraudMaterial&&Ge.envMap!==null&&(Oi.envMap.value=wn,Oi.flipEnvMap.value=wn.isCubeTexture&&wn.isRenderTargetTexture===!1?-1:1),Ge.isMeshStandardMaterial&&Ge.envMap===null&&Ht.environment!==null&&(Oi.envMapIntensity.value=Ht.environmentIntensity),gs&&(mt.setValue(V,"toneMappingExposure",y.toneMappingExposure),qe.needsLights&&(si=Va,(fi=Oi).ambientLightColor.needsUpdate=si,fi.lightProbe.needsUpdate=si,fi.directionalLights.needsUpdate=si,fi.directionalLightShadows.needsUpdate=si,fi.pointLights.needsUpdate=si,fi.pointLightShadows.needsUpdate=si,fi.spotLights.needsUpdate=si,fi.spotLightShadows.needsUpdate=si,fi.rectAreaLights.needsUpdate=si,fi.hemisphereLights.needsUpdate=si),ii&&Ge.fog===!0&&Se.refreshFogUniforms(Oi,ii),Se.refreshMaterialUniforms(Oi,Ge,se,ae,g.state.transmissionRenderTarget[Ye.id]),Zn.upload(V,Dc(qe),Oi,te));var fi,si;if(Ge.isShaderMaterial&&Ge.uniformsNeedUpdate===!0&&(Zn.upload(V,Dc(qe),Oi,te),Ge.uniformsNeedUpdate=!1),Ge.isSpriteMaterial&&mt.setValue(V,"center",Ue.center),mt.setValue(V,"modelViewMatrix",Ue.modelViewMatrix),mt.setValue(V,"normalMatrix",Ue.normalMatrix),mt.setValue(V,"modelMatrix",Ue.matrixWorld),Ge.isShaderMaterial||Ge.isRawShaderMaterial){let Xt=Ge.uniformsGroups;for(let nn=0,lt=Xt.length;nn<lt;nn++){let Bc=Xt[nn];Qi.update(Bc,tn),Qi.bind(Bc,tn)}}return tn})(S,j,Y,Q,X);B.setMaterial(Q,xe);let Ce=Y.index,Ne=1;if(Q.wireframe===!0){if(Ce=Le.getWireframeAttribute(Y),Ce===void 0)return;Ne=2}let ze=Y.drawRange,Ie=Y.attributes.position,je=ze.start*Ne,pt=(ze.start+ze.count)*Ne;oe!==null&&(je=Math.max(je,oe.start*Ne),pt=Math.min(pt,(oe.start+oe.count)*Ne)),Ce!==null?(je=Math.max(je,0),pt=Math.min(pt,Ce.count)):Ie!=null&&(je=Math.max(je,0),pt=Math.min(pt,Ie.count));let rt=pt-je;if(rt<0||rt===1/0)return;let yt;pi.setup(X,Q,Ee,Y,Ce);let ot=Sn;if(Ce!==null&&(yt=Te.get(Ce),ot=er,ot.setIndex(yt)),X.isMesh)Q.wireframe===!0?(B.setLineWidth(Q.wireframeLinewidth*U()),ot.setMode(V.LINES)):ot.setMode(V.TRIANGLES);else if(X.isLine){let Ye=Q.linewidth;Ye===void 0&&(Ye=1),B.setLineWidth(Ye*U()),X.isLineSegments?ot.setMode(V.LINES):X.isLineLoop?ot.setMode(V.LINE_LOOP):ot.setMode(V.LINE_STRIP)}else X.isPoints?ot.setMode(V.POINTS):X.isSprite&&ot.setMode(V.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)ot.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(k.get("WEBGL_multi_draw"))ot.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Ye=X._multiDrawStarts,Ht=X._multiDrawCounts,At=X._multiDrawCount,Ge=Ce?Te.get(Ce).bytesPerElement:1,Ue=J.get(Q).currentProgram.getUniforms();for(let ii=0;ii<At;ii++)Ue.setValue(V,"_gl_DrawID",ii),ot.render(Ye[ii]/Ge,Ht[ii])}else if(X.isInstancedMesh)ot.renderInstances(je,rt,X.count);else if(Y.isInstancedBufferGeometry){let Ye=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Ht=Math.min(Y.instanceCount,Ye);ot.renderInstances(je,rt,Ht)}else ot.render(je,rt)},this.compile=function(S,j,Y=null){Y===null&&(Y=S),g=st.get(Y),g.init(j),_.push(g),Y.traverseVisible((function(X){X.isLight&&X.layers.test(j.layers)&&(g.pushLight(X),X.castShadow&&g.pushShadow(X))})),S!==Y&&S.traverseVisible((function(X){X.isLight&&X.layers.test(j.layers)&&(g.pushLight(X),X.castShadow&&g.pushShadow(X))})),g.setupLights();let Q=new Set;return S.traverse((function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let oe=X.material;if(oe)if(Array.isArray(oe))for(let xe=0;xe<oe.length;xe++){let Ee=oe[xe];Ac(Ee,Y,X),Q.add(Ee)}else Ac(oe,Y,X),Q.add(oe)})),_.pop(),g=null,Q},this.compileAsync=function(S,j,Y=null){let Q=this.compile(S,j,Y);return new Promise((X=>{function oe(){Q.forEach((function(xe){J.get(xe).currentProgram.isReady()&&Q.delete(xe)})),Q.size!==0?setTimeout(oe,10):X(S)}k.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)}))};let Oa=null;function Cc(){en.stop()}function Ic(){en.start()}let en=new hu;function za(S,j,Y,Q){if(S.visible===!1)return;if(S.layers.test(j.layers)){if(S.isGroup)Y=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(j);else if(S.isLight)g.pushLight(S),S.castShadow&&g.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||_e.intersectsSprite(S)){Q&&I.setFromMatrixPosition(S.matrixWorld).applyMatrix4(O);let oe=Ze.update(S),xe=S.material;xe.visible&&m.push(S,oe,xe,Y,I.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||_e.intersectsObject(S))){let oe=Ze.update(S),xe=S.material;if(Q&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),I.copy(S.boundingSphere.center)):(oe.boundingSphere===null&&oe.computeBoundingSphere(),I.copy(oe.boundingSphere.center)),I.applyMatrix4(S.matrixWorld).applyMatrix4(O)),Array.isArray(xe)){let Ee=oe.groups;for(let Ce=0,Ne=Ee.length;Ce<Ne;Ce++){let ze=Ee[Ce],Ie=xe[ze.materialIndex];Ie&&Ie.visible&&m.push(S,oe,Ie,Y,I.z,ze)}}else xe.visible&&m.push(S,oe,xe,Y,I.z,null)}}let X=S.children;for(let oe=0,xe=X.length;oe<xe;oe++)za(X[oe],j,Y,Q)}function Pc(S,j,Y,Q){let X=S.opaque,oe=S.transmissive,xe=S.transparent;g.setupLightsView(Y),de===!0&&ht.setGlobalState(y.clippingPlanes,Y),Q&&B.viewport(z.copy(Q)),X.length>0&&tr(X,j,Y),oe.length>0&&tr(oe,j,Y),xe.length>0&&tr(xe,j,Y),B.buffers.depth.setTest(!0),B.buffers.depth.setMask(!0),B.buffers.color.setMask(!0),B.setPolygonOffset(!1)}function Lc(S,j,Y,Q){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[Q.id]===void 0&&(g.state.transmissionRenderTarget[Q.id]=new hi(1,1,{generateMipmaps:!0,type:k.has("EXT_color_buffer_half_float")||k.has("EXT_color_buffer_float")?bn:_i,minFilter:gi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:$e.workingColorSpace}));let X=g.state.transmissionRenderTarget[Q.id],oe=Q.viewport||z;X.setSize(oe.z,oe.w);let xe=y.getRenderTarget();y.setRenderTarget(X),y.getClearColor(W),Z=y.getClearAlpha(),Z<1&&y.setClearColor(16777215,.5),y.clear(),T&&Xe.render(Y);let Ee=y.toneMapping;y.toneMapping=0;let Ce=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),g.setupLightsView(Q),de===!0&&ht.setGlobalState(y.clippingPlanes,Q),tr(S,Y,Q),te.updateMultisampleRenderTarget(X),te.updateRenderTargetMipmap(X),k.has("WEBGL_multisampled_render_to_texture")===!1){let Ne=!1;for(let ze=0,Ie=j.length;ze<Ie;ze++){let je=j[ze],pt=je.object,rt=je.geometry,yt=je.material,ot=je.group;if(yt.side===2&&pt.layers.test(Q.layers)){let Ye=yt.side;yt.side=1,yt.needsUpdate=!0,Uc(pt,Y,Q,rt,yt,ot),yt.side=Ye,yt.needsUpdate=!0,Ne=!0}}Ne===!0&&(te.updateMultisampleRenderTarget(X),te.updateRenderTargetMipmap(X))}y.setRenderTarget(xe),y.setClearColor(W,Z),Ce!==void 0&&(Q.viewport=Ce),y.toneMapping=Ee}function tr(S,j,Y){let Q=j.isScene===!0?j.overrideMaterial:null;for(let X=0,oe=S.length;X<oe;X++){let xe=S[X],Ee=xe.object,Ce=xe.geometry,Ne=Q===null?xe.material:Q,ze=xe.group;Ee.layers.test(Y.layers)&&Uc(Ee,j,Y,Ce,Ne,ze)}}function Uc(S,j,Y,Q,X,oe){S.onBeforeRender(y,j,Y,Q,X,oe),S.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),X.onBeforeRender(y,j,Y,Q,S,oe),X.transparent===!0&&X.side===2&&X.forceSinglePass===!1?(X.side=1,X.needsUpdate=!0,y.renderBufferDirect(Y,j,Q,X,S,oe),X.side=0,X.needsUpdate=!0,y.renderBufferDirect(Y,j,Q,X,S,oe),X.side=2):y.renderBufferDirect(Y,j,Q,X,S,oe),S.onAfterRender(y,j,Y,Q,X,oe)}function ir(S,j,Y){j.isScene!==!0&&(j=D);let Q=J.get(S),X=g.state.lights,oe=g.state.shadowsArray,xe=X.state.version,Ee=We.getParameters(S,X.state,oe,j,Y),Ce=We.getProgramCacheKey(Ee),Ne=Q.programs;Q.environment=S.isMeshStandardMaterial?j.environment:null,Q.fog=j.fog,Q.envMap=(S.isMeshStandardMaterial?pe:ge).get(S.envMap||Q.environment),Q.envMapRotation=Q.environment!==null&&S.envMap===null?j.environmentRotation:S.envMapRotation,Ne===void 0&&(S.addEventListener("dispose",Rc),Ne=new Map,Q.programs=Ne);let ze=Ne.get(Ce);if(ze!==void 0){if(Q.currentProgram===ze&&Q.lightsStateVersion===xe)return Nc(S,Ee),ze}else Ee.uniforms=We.getUniforms(S),S.onBeforeCompile(Ee,y),ze=We.acquireProgram(Ee,Ce),Ne.set(Ce,ze),Q.uniforms=Ee.uniforms;let Ie=Q.uniforms;return(S.isShaderMaterial||S.isRawShaderMaterial)&&S.clipping!==!0||(Ie.clippingPlanes=ht.uniform),Nc(S,Ee),Q.needsLights=(function(je){return je.isMeshLambertMaterial||je.isMeshToonMaterial||je.isMeshPhongMaterial||je.isMeshStandardMaterial||je.isShadowMaterial||je.isShaderMaterial&&je.lights===!0})(S),Q.lightsStateVersion=xe,Q.needsLights&&(Ie.ambientLightColor.value=X.state.ambient,Ie.lightProbe.value=X.state.probe,Ie.directionalLights.value=X.state.directional,Ie.directionalLightShadows.value=X.state.directionalShadow,Ie.spotLights.value=X.state.spot,Ie.spotLightShadows.value=X.state.spotShadow,Ie.rectAreaLights.value=X.state.rectArea,Ie.ltc_1.value=X.state.rectAreaLTC1,Ie.ltc_2.value=X.state.rectAreaLTC2,Ie.pointLights.value=X.state.point,Ie.pointLightShadows.value=X.state.pointShadow,Ie.hemisphereLights.value=X.state.hemi,Ie.directionalShadowMap.value=X.state.directionalShadowMap,Ie.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Ie.spotShadowMap.value=X.state.spotShadowMap,Ie.spotLightMatrix.value=X.state.spotLightMatrix,Ie.spotLightMap.value=X.state.spotLightMap,Ie.pointShadowMap.value=X.state.pointShadowMap,Ie.pointShadowMatrix.value=X.state.pointShadowMatrix),Q.currentProgram=ze,Q.uniformsList=null,ze}function Dc(S){if(S.uniformsList===null){let j=S.currentProgram.getUniforms();S.uniformsList=Zn.seqWithValue(j.seq,S.uniforms)}return S.uniformsList}function Nc(S,j){let Y=J.get(S);Y.outputColorSpace=j.outputColorSpace,Y.batching=j.batching,Y.batchingColor=j.batchingColor,Y.instancing=j.instancing,Y.instancingColor=j.instancingColor,Y.instancingMorph=j.instancingMorph,Y.skinning=j.skinning,Y.morphTargets=j.morphTargets,Y.morphNormals=j.morphNormals,Y.morphColors=j.morphColors,Y.morphTargetsCount=j.morphTargetsCount,Y.numClippingPlanes=j.numClippingPlanes,Y.numIntersection=j.numClipIntersection,Y.vertexAlphas=j.vertexAlphas,Y.vertexTangents=j.vertexTangents,Y.toneMapping=j.toneMapping}en.setAnimationLoop((function(S){Oa&&Oa(S)})),typeof self<"u"&&en.setContext(self),this.setAnimationLoop=function(S){Oa=S,St.setAnimationLoop(S),S===null?en.stop():en.start()},St.addEventListener("sessionstart",Cc),St.addEventListener("sessionend",Ic),this.render=function(S,j){if(j!==void 0&&j.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(E===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),St.enabled===!0&&St.isPresenting===!0&&(St.cameraAutoUpdate===!0&&St.updateCamera(j),j=St.getCamera()),S.isScene===!0&&S.onBeforeRender(y,S,j,L),g=st.get(S,_.length),g.init(j),_.push(g),O.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),_e.setFromProjectionMatrix(O),R=this.localClippingEnabled,de=ht.init(this.clippingPlanes,R),m=Je.get(S,v.length),m.init(),v.push(m),St.enabled===!0&&St.isPresenting===!0){let oe=y.xr.getDepthSensingMesh();oe!==null&&za(oe,j,-1/0,y.sortObjects)}za(S,j,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(Me,we),T=St.enabled===!1||St.isPresenting===!1||St.hasDepthSensing()===!1,T&&Xe.addToRenderList(m,S),this.info.render.frame++,de===!0&&ht.beginShadows();let Y=g.state.shadowsArray;be.render(Y,S,j),de===!0&&ht.endShadows(),this.info.autoReset===!0&&this.info.reset();let Q=m.opaque,X=m.transmissive;if(g.setupLights(),j.isArrayCamera){let oe=j.cameras;if(X.length>0)for(let xe=0,Ee=oe.length;xe<Ee;xe++)Lc(Q,X,S,oe[xe]);T&&Xe.render(S);for(let xe=0,Ee=oe.length;xe<Ee;xe++){let Ce=oe[xe];Pc(m,S,Ce,Ce.viewport)}}else X.length>0&&Lc(Q,X,S,j),T&&Xe.render(S),Pc(m,S,j);L!==null&&(te.updateMultisampleRenderTarget(L),te.updateRenderTargetMipmap(L)),S.isScene===!0&&S.onAfterRender(y,S,j),pi.resetDefaultState(),H=-1,F=null,_.pop(),_.length>0?(g=_[_.length-1],de===!0&&ht.setGlobalState(y.clippingPlanes,g.state.camera)):g=null,v.pop(),m=v.length>0?v[v.length-1]:null},this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(S,j,Y){J.get(S.texture).__webglTexture=j,J.get(S.depthTexture).__webglTexture=Y;let Q=J.get(S);Q.__hasExternalTextures=!0,Q.__autoAllocateDepthBuffer=Y===void 0,Q.__autoAllocateDepthBuffer||k.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,j){let Y=J.get(S);Y.__webglFramebuffer=j,Y.__useDefaultFramebuffer=j===void 0},this.setRenderTarget=function(S,j=0,Y=0){L=S,M=j,C=Y;let Q=!0,X=null,oe=!1,xe=!1;if(S){let Ee=J.get(S);if(Ee.__useDefaultFramebuffer!==void 0)B.bindFramebuffer(V.FRAMEBUFFER,null),Q=!1;else if(Ee.__webglFramebuffer===void 0)te.setupRenderTarget(S);else if(Ee.__hasExternalTextures)te.rebindTextures(S,J.get(S.texture).__webglTexture,J.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let ze=S.depthTexture;if(Ee.__boundDepthTexture!==ze){if(ze!==null&&J.has(ze)&&(S.width!==ze.image.width||S.height!==ze.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");te.setupDepthRenderbuffer(S)}}let Ce=S.texture;(Ce.isData3DTexture||Ce.isDataArrayTexture||Ce.isCompressedArrayTexture)&&(xe=!0);let Ne=J.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(X=Array.isArray(Ne[j])?Ne[j][Y]:Ne[j],oe=!0):X=S.samples>0&&te.useMultisampledRTT(S)===!1?J.get(S).__webglMultisampledFramebuffer:Array.isArray(Ne)?Ne[Y]:Ne,z.copy(S.viewport),G.copy(S.scissor),q=S.scissorTest}else z.copy(ie).multiplyScalar(se).floor(),G.copy(le).multiplyScalar(se).floor(),q=ve;if(B.bindFramebuffer(V.FRAMEBUFFER,X)&&Q&&B.drawBuffers(S,X),B.viewport(z),B.scissor(G),B.setScissorTest(q),oe){let Ee=J.get(S.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ee.__webglTexture,Y)}else if(xe){let Ee=J.get(S.texture),Ce=j||0;V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ee.__webglTexture,Y||0,Ce)}H=-1},this.readRenderTargetPixels=function(S,j,Y,Q,X,oe,xe){if(!S||!S.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=J.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&xe!==void 0&&(Ee=Ee[xe]),Ee){B.bindFramebuffer(V.FRAMEBUFFER,Ee);try{let Ce=S.texture,Ne=Ce.format,ze=Ce.type;if(!ee.textureFormatReadable(Ne))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!ee.textureTypeReadable(ze))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");j>=0&&j<=S.width-Q&&Y>=0&&Y<=S.height-X&&V.readPixels(j,Y,Q,X,ti.convert(Ne),ti.convert(ze),oe)}finally{let Ce=L!==null?J.get(L).__webglFramebuffer:null;B.bindFramebuffer(V.FRAMEBUFFER,Ce)}}},this.readRenderTargetPixelsAsync=async function(S,j,Y,Q,X,oe,xe){if(!S||!S.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=J.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&xe!==void 0&&(Ee=Ee[xe]),Ee){let Ce=S.texture,Ne=Ce.format,ze=Ce.type;if(!ee.textureFormatReadable(Ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ee.textureTypeReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(j>=0&&j<=S.width-Q&&Y>=0&&Y<=S.height-X){B.bindFramebuffer(V.FRAMEBUFFER,Ee);let Ie=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,Ie),V.bufferData(V.PIXEL_PACK_BUFFER,oe.byteLength,V.STREAM_READ),V.readPixels(j,Y,Q,X,ti.convert(Ne),ti.convert(ze),0);let je=L!==null?J.get(L).__webglFramebuffer:null;B.bindFramebuffer(V.FRAMEBUFFER,je);let pt=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await(function(rt,yt,ot){return new Promise((function(Ye,Ht){setTimeout((function At(){switch(rt.clientWaitSync(yt,rt.SYNC_FLUSH_COMMANDS_BIT,0)){case rt.WAIT_FAILED:Ht();break;case rt.TIMEOUT_EXPIRED:setTimeout(At,ot);break;default:Ye()}}),ot)}))})(V,pt,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,Ie),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,oe),V.deleteBuffer(Ie),V.deleteSync(pt),oe}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,j=null,Y=0){S.isTexture!==!0&&(Cs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),j=arguments[0]||null,S=arguments[1]);let Q=Math.pow(2,-Y),X=Math.floor(S.image.width*Q),oe=Math.floor(S.image.height*Q),xe=j!==null?j.x:0,Ee=j!==null?j.y:0;te.setTexture2D(S,0),V.copyTexSubImage2D(V.TEXTURE_2D,Y,0,0,xe,Ee,X,oe),B.unbindTexture()},this.copyTextureToTexture=function(S,j,Y=null,Q=null,X=0){let oe,xe,Ee,Ce,Ne,ze,Ie,je,pt;S.isTexture!==!0&&(Cs("WebGLRenderer: copyTextureToTexture function signature has changed."),Q=arguments[0]||null,S=arguments[1],j=arguments[2],X=arguments[3]||0,Y=null);let rt=S.isCompressedTexture?S.mipmaps[X]:S.image;Y!==null?(oe=Y.max.x-Y.min.x,xe=Y.max.y-Y.min.y,Ee=Y.isBox3?Y.max.z-Y.min.z:1,Ce=Y.min.x,Ne=Y.min.y,ze=Y.isBox3?Y.min.z:0):(oe=rt.width,xe=rt.height,Ee=rt.depth||1,Ce=0,Ne=0,ze=0),Q!==null?(Ie=Q.x,je=Q.y,pt=Q.z):(Ie=0,je=0,pt=0);let yt=ti.convert(j.format),ot=ti.convert(j.type),Ye;j.isData3DTexture?(te.setTexture3D(j,0),Ye=V.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(te.setTexture2DArray(j,0),Ye=V.TEXTURE_2D_ARRAY):(te.setTexture2D(j,0),Ye=V.TEXTURE_2D),V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,j.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,j.unpackAlignment);let Ht=V.getParameter(V.UNPACK_ROW_LENGTH),At=V.getParameter(V.UNPACK_IMAGE_HEIGHT),Ge=V.getParameter(V.UNPACK_SKIP_PIXELS),Ue=V.getParameter(V.UNPACK_SKIP_ROWS),ii=V.getParameter(V.UNPACK_SKIP_IMAGES);V.pixelStorei(V.UNPACK_ROW_LENGTH,rt.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,rt.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,Ce),V.pixelStorei(V.UNPACK_SKIP_ROWS,Ne),V.pixelStorei(V.UNPACK_SKIP_IMAGES,ze);let Ba=S.isDataArrayTexture||S.isData3DTexture,ms=j.isDataArrayTexture||j.isData3DTexture;if(S.isRenderTargetTexture||S.isDepthTexture){let wn=J.get(S),ka=J.get(j),Fa=J.get(wn.__renderTarget),Ga=J.get(ka.__renderTarget);B.bindFramebuffer(V.READ_FRAMEBUFFER,Fa.__webglFramebuffer),B.bindFramebuffer(V.DRAW_FRAMEBUFFER,Ga.__webglFramebuffer);for(let Hi=0;Hi<Ee;Hi++)Ba&&V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,J.get(S).__webglTexture,X,ze+Hi),S.isDepthTexture?(ms&&V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,J.get(j).__webglTexture,X,pt+Hi),V.blitFramebuffer(Ce,Ne,oe,xe,Ie,je,oe,xe,V.DEPTH_BUFFER_BIT,V.NEAREST)):ms?V.copyTexSubImage3D(Ye,X,Ie,je,pt+Hi,Ce,Ne,oe,xe):V.copyTexSubImage2D(Ye,X,Ie,je,pt+Hi,Ce,Ne,oe,xe);B.bindFramebuffer(V.READ_FRAMEBUFFER,null),B.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else ms?S.isDataTexture||S.isData3DTexture?V.texSubImage3D(Ye,X,Ie,je,pt,oe,xe,Ee,yt,ot,rt.data):j.isCompressedArrayTexture?V.compressedTexSubImage3D(Ye,X,Ie,je,pt,oe,xe,Ee,yt,rt.data):V.texSubImage3D(Ye,X,Ie,je,pt,oe,xe,Ee,yt,ot,rt):S.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,X,Ie,je,oe,xe,yt,ot,rt.data):S.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,X,Ie,je,rt.width,rt.height,yt,rt.data):V.texSubImage2D(V.TEXTURE_2D,X,Ie,je,oe,xe,yt,ot,rt);V.pixelStorei(V.UNPACK_ROW_LENGTH,Ht),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,At),V.pixelStorei(V.UNPACK_SKIP_PIXELS,Ge),V.pixelStorei(V.UNPACK_SKIP_ROWS,Ue),V.pixelStorei(V.UNPACK_SKIP_IMAGES,ii),X===0&&j.generateMipmaps&&V.generateMipmap(Ye),B.unbindTexture()},this.copyTextureToTexture3D=function(S,j,Y=null,Q=null,X=0){return S.isTexture!==!0&&(Cs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Y=arguments[0]||null,Q=arguments[1]||null,S=arguments[2],j=arguments[3],X=arguments[4]||0),Cs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,j,Y,Q,X)},this.initRenderTarget=function(S){J.get(S).__webglFramebuffer===void 0&&te.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?te.setTextureCube(S,0):S.isData3DTexture?te.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?te.setTexture2DArray(S,0):te.setTexture2D(S,0),B.unbindTexture()},this.resetState=function(){M=0,C=0,L=null,B.reset(),pi.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return es}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=$e._getDrawingBufferColorSpace(e),t.unpackColorSpace=$e._getUnpackColorSpace()}};var ea=class s{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new ye(e),this.near=t,this.far=i}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},rs=class extends bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wt,this.environmentIntensity=1,this.environmentRotation=new Wt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Tl=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=al,this.updateRanges=[],this.version=0,this.uuid=yi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let n=0,r=this.stride;n<r;n++)this.array[e+n]=t.array[i+n];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=yi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=yi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Ot=new b,ta=class s{constructor(e,t,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=n}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix4(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ot.fromBufferAttribute(this,t),Ot.applyNormalMatrix(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ot.fromBufferAttribute(this,t),Ot.transformDirection(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=li(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=et(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=et(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=et(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=et(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=et(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=li(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=li(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=li(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=li(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=et(t,this.array),i=et(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=et(t,this.array),i=et(i,this.array),n=et(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=n,this}setXYZW(e,t,i,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=et(t,this.array),i=et(i,this.array),n=et(n,this.array),r=et(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=n,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[n+r])}return new vt(new this.array.constructor(t),this.itemSize,this.normalized)}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[n+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Xi=class extends bi{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new ye(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},kn,Es=new b,Fn=new b,Gn=new b,Vn=new re,Ts=new re,mu=new De,Tr=new b,Ss=new b,Sr=new b,Nh=new re,_o=new re,Hh=new re,gn=class extends bt{constructor(e=new Xi){if(super(),this.isSprite=!0,this.type="Sprite",kn===void 0){kn=new Ke;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Tl(t,5);kn.setIndex([0,1,2,0,2,3]),kn.setAttribute("position",new ta(i,3,0,!1)),kn.setAttribute("uv",new ta(i,2,3,!1))}this.geometry=kn,this.material=e,this.center=new re(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Fn.setFromMatrixScale(this.matrixWorld),mu.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Gn.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Fn.multiplyScalar(-Gn.z);let i=this.material.rotation,n,r;i!==0&&(r=Math.cos(i),n=Math.sin(i));let a=this.center;wr(Tr.set(-.5,-.5,0),Gn,a,Fn,n,r),wr(Ss.set(.5,-.5,0),Gn,a,Fn,n,r),wr(Sr.set(.5,.5,0),Gn,a,Fn,n,r),Nh.set(0,0),_o.set(1,0),Hh.set(1,1);let o=e.ray.intersectTriangle(Tr,Ss,Sr,!1,Es);if(o===null&&(wr(Ss.set(-.5,.5,0),Gn,a,Fn,n,r),_o.set(0,1),o=e.ray.intersectTriangle(Tr,Sr,Ss,!1,Es),o===null))return;let l=e.ray.origin.distanceTo(Es);l<e.near||l>e.far||t.push({distance:l,point:Es.clone(),uv:Li.getInterpolation(Es,Tr,Ss,Sr,Nh,_o,Hh,new re),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function wr(s,e,t,i,n,r){Vn.subVectors(s,t).addScalar(.5).multiply(i),n!==void 0?(Ts.x=r*Vn.x-n*Vn.y,Ts.y=n*Vn.x+r*Vn.y):Ts.copy(Vn),s.copy(e),s.x+=Ts.x,s.y+=Ts.y,s.applyMatrix4(mu)}var vm=new b,ym=new b;var _m=new b,bm=new Qe,Mm=new Qe,Em=new b,Tm=new De,Sm=new b,wm=new di,Rm=new De,Am=new ts;var Sl=class extends kt{constructor(e=null,t=1,i=1,n,r,a,o,l,c=1003,h=1003,u,d){super(null,a,o,l,c,h,n,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Cm=new De,Im=new De;var ia=class extends vt{constructor(e,t,i,n=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Wn=new De,Oh=new De,Rr=[],zh=new ui,Pf=new De,ws=new P,Rs=new di,na=class extends P{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ia(new Float32Array(16*i),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,Pf)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ui),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Wn),zh.copy(e.boundingBox).applyMatrix4(Wn),this.boundingBox.union(zh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new di),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Wn),Rs.copy(e.boundingSphere).applyMatrix4(Wn),this.boundingSphere.union(Rs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let i=t.morphTargetInfluences,n=this.morphTexture.source.data.data,r=e*(i.length+1)+1;for(let a=0;a<i.length;a++)i[a]=n[r+a]}raycast(e,t){let i=this.matrixWorld,n=this.count;if(ws.geometry=this.geometry,ws.material=this.material,ws.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Rs.copy(this.boundingSphere),Rs.applyMatrix4(i),e.ray.intersectsSphere(Rs)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,Wn),Oh.multiplyMatrices(i,Wn),ws.matrixWorld=Oh,ws.raycast(e,Rr);for(let a=0,o=Rr.length;a<o;a++){let l=Rr[a];l.instanceId=r,l.object=this,t.push(l)}Rr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ia(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}setMorphAt(e,t){let i=t.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new Sl(new Float32Array(n*this.count),n,this.count,ac,xi));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=n*e;r[l]=o,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var wl=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,i,n){let r=this.pool,a=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let o=r[this.index];a.push(o),this.index++,o.start=e,o.count=t,o.z=i,o.index=n}reset(){this.list.length=0,this.index=0}},Pm=new De,Lm=new ye(1,1,1),Um=new ns,Dm=new ui,Nm=new di,Hm=new b,Om=new b,zm=new b,Bm=new wl,km=new P;var Fm=new b,Gm=new b,Vm=new De,Wm=new ts,jm=new di,Xm=new b,qm=new b;var Ym=new b,Zm=new b;var Mi=class extends bi{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new ye(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Bh=new De,Rl=new ts,Ar=new di,Cr=new b,Di=class extends bt{constructor(e=new Ke,t=new Mi){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,n=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ar.copy(i.boundingSphere),Ar.applyMatrix4(n),Ar.radius+=r,e.ray.intersectsSphere(Ar)===!1)return;Bh.copy(n).invert(),Rl.copy(e.ray).applyMatrix4(Bh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,h=i.attributes.position;if(c!==null)for(let u=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);u<d;u++){let p=c.getX(u);Cr.fromBufferAttribute(h,p),kh(Cr,p,l,n,e,t,this)}else for(let u=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);u<d;u++)Cr.fromBufferAttribute(h,u),kh(Cr,u,l,n,e,t,this)}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,r=i.length;n<r;n++){let a=i[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=n}}}}};function kh(s,e,t,i,n,r,a){let o=Rl.distanceSqToPoint(s);if(o<t){let l=new b;Rl.closestPointToPoint(s,l),l.applyMatrix4(i);let c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Dt=class extends kt{constructor(e,t,i,n,r,a,o,l,c){super(e,t,i,n,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Jt=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,n=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(n),t.push(r),n=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),n=0,r=i.length,a;a=t||e*i[r-1];let o,l=0,c=r-1;for(;l<=c;)if(n=Math.floor(l+(c-l)/2),o=i[n]-a,o<0)l=n+1;else{if(!(o>0)){c=n;break}c=n-1}if(n=c,i[n]===a)return n/(r-1);let h=i[n];return(n+(a-h)/(i[n+1]-h))/(r-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let a=this.getPoint(n),o=this.getPoint(r),l=t||(a.isVector2?new re:new b);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new b,n=[],r=[],a=[],o=new b,l=new De;for(let p=0;p<=e;p++){let f=p/e;n[p]=this.getTangentAt(f,new b)}r[0]=new b,a[0]=new b;let c=Number.MAX_VALUE,h=Math.abs(n[0].x),u=Math.abs(n[0].y),d=Math.abs(n[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(n[0],i).normalize(),r[0].crossVectors(n[0],o),a[0].crossVectors(n[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(n[p-1],n[p]),o.length()>Number.EPSILON){o.normalize();let f=Math.acos(Rt(n[p-1].dot(n[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,f))}a[p].crossVectors(n[p],r[p])}if(t===!0){let p=Math.acos(Rt(r[0].dot(r[e]),-1,1));p/=e,n[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let f=1;f<=e;f++)r[f].applyMatrix4(l.makeRotationAxis(n[f],p*f)),a[f].crossVectors(n[f],r[f])}return{tangents:n,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Bs=class extends Jt{constructor(e=0,t=0,i=1,n=1,r=0,a=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=n,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new re){let i=t,n=2*Math.PI,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=n;for(;r>n;)r-=n;r<Number.EPSILON&&(r=a?0:n),this.aClockwise!==!0||a||(r===n?r=-n:r-=n);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Al=class extends Bs{constructor(e,t,i,n,r,a){super(e,t,i,i,n,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function uc(){let s=0,e=0,t=0,i=0;function n(r,a,o,l){s=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){n(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,p*=h,n(a,o,d,p)},calc:function(r){let a=r*r;return s+e*r+t*a+i*(a*r)}}}var Ir=new b,bo=new uc,Mo=new uc,Eo=new uc,Cl=class extends Jt{constructor(e=[],t=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=n}getPoint(e,t=new b){let i=t,n=this.points,r=n.length,a=(r-(this.closed?0:1))*e,o,l,c=Math.floor(a),h=a-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/r)+1)*r:h===0&&c===r-1&&(c=r-2,h=1),this.closed||c>0?o=n[(c-1)%r]:(Ir.subVectors(n[0],n[1]).add(n[0]),o=Ir);let u=n[c%r],d=n[(c+1)%r];if(this.closed||c+2<r?l=n[(c+2)%r]:(Ir.subVectors(n[r-1],n[r-2]).add(n[r-1]),l=Ir),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,f=Math.pow(o.distanceToSquared(u),p),x=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(l),p);x<1e-4&&(x=1),f<1e-4&&(f=x),m<1e-4&&(m=x),bo.initNonuniformCatmullRom(o.x,u.x,d.x,l.x,f,x,m),Mo.initNonuniformCatmullRom(o.y,u.y,d.y,l.y,f,x,m),Eo.initNonuniformCatmullRom(o.z,u.z,d.z,l.z,f,x,m)}else this.curveType==="catmullrom"&&(bo.initCatmullRom(o.x,u.x,d.x,l.x,this.tension),Mo.initCatmullRom(o.y,u.y,d.y,l.y,this.tension),Eo.initCatmullRom(o.z,u.z,d.z,l.z,this.tension));return i.set(bo.calc(h),Mo.calc(h),Eo.calc(h)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(new b().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Fh(s,e,t,i,n){let r=.5*(i-e),a=.5*(n-t),o=s*s;return(2*t-2*i+r+a)*(s*o)+(-3*t+3*i-2*r-a)*o+r*s+t}function Ls(s,e,t,i){return(function(n,r){let a=1-n;return a*a*r})(s,e)+(function(n,r){return 2*(1-n)*n*r})(s,t)+(function(n,r){return n*n*r})(s,i)}function Us(s,e,t,i,n){return(function(r,a){let o=1-r;return o*o*o*a})(s,e)+(function(r,a){let o=1-r;return 3*o*o*r*a})(s,t)+(function(r,a){return 3*(1-r)*r*r*a})(s,i)+(function(r,a){return r*r*r*a})(s,n)}var sa=class extends Jt{constructor(e=new re,t=new re,i=new re,n=new re){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new re){let i=t,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Us(e,n.x,r.x,a.x,o.x),Us(e,n.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Il=class extends Jt{constructor(e=new b,t=new b,i=new b,n=new b){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new b){let i=t,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Us(e,n.x,r.x,a.x,o.x),Us(e,n.y,r.y,a.y,o.y),Us(e,n.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ra=class extends Jt{constructor(e=new re,t=new re){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new re){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new re){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Pl=class extends Jt{constructor(e=new b,t=new b){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new b){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new b){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},aa=class extends Jt{constructor(e=new re,t=new re,i=new re){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new re){let i=t,n=this.v0,r=this.v1,a=this.v2;return i.set(Ls(e,n.x,r.x,a.x),Ls(e,n.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},oa=class extends Jt{constructor(e=new b,t=new b,i=new b){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new b){let i=t,n=this.v0,r=this.v1,a=this.v2;return i.set(Ls(e,n.x,r.x,a.x),Ls(e,n.y,r.y,a.y),Ls(e,n.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},la=class extends Jt{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new re){let i=t,n=this.points,r=(n.length-1)*e,a=Math.floor(r),o=r-a,l=n[a===0?a:a-1],c=n[a],h=n[a>n.length-2?n.length-1:a+1],u=n[a>n.length-3?n.length-1:a+2];return i.set(Fh(o,l.x,c.x,h.x,u.x),Fh(o,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(new re().fromArray(n))}return this}},ca=Object.freeze({__proto__:null,ArcCurve:Al,CatmullRomCurve3:Cl,CubicBezierCurve:sa,CubicBezierCurve3:Il,EllipseCurve:Bs,LineCurve:ra,LineCurve3:Pl,QuadraticBezierCurve:aa,QuadraticBezierCurve3:oa,SplineCurve:la}),Ll=class extends Jt{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ca[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),n=this.getCurveLengths(),r=0;for(;r<n.length;){if(n[r]>=i){let a=n[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,n=this.curves.length;i<n;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let n=0,r=this.curves;n<r.length;n++){let a=r[n],o=a.isEllipseCurve?2*e:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let n=e.curves[t];this.curves.push(new ca[n.type]().fromJSON(n))}return this}},ks=class extends Ll{constructor(e){super(),this.type="Path",this.currentPoint=new re,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new ra(this.currentPoint.clone(),new re(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,n){let r=new aa(this.currentPoint.clone(),new re(e,t),new re(i,n));return this.curves.push(r),this.currentPoint.set(i,n),this}bezierCurveTo(e,t,i,n,r,a){let o=new sa(this.currentPoint.clone(),new re(e,t),new re(i,n),new re(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new la(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,n,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,n,r,a),this}absarc(e,t,i,n,r,a){return this.absellipse(e,t,i,i,n,r,a),this}ellipse(e,t,i,n,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,n,r,a,o,l),this}absellipse(e,t,i,n,r,a,o,l){let c=new Bs(e,t,i,n,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ha=class s extends Ke{constructor(e=[new re(0,-.5),new re(.5,0),new re(0,.5)],t=12,i=0,n=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:n},t=Math.floor(t),n=Rt(n,0,2*Math.PI);let r=[],a=[],o=[],l=[],c=[],h=1/t,u=new b,d=new re,p=new b,f=new b,x=new b,m=0,g=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:m=e[v+1].x-e[v].x,g=e[v+1].y-e[v].y,p.x=1*g,p.y=-m,p.z=0*g,x.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:m=e[v+1].x-e[v].x,g=e[v+1].y-e[v].y,p.x=1*g,p.y=-m,p.z=0*g,f.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),l.push(p.x,p.y,p.z),x.copy(f)}for(let v=0;v<=t;v++){let _=i+v*h*n,y=Math.sin(_),E=Math.cos(_);for(let M=0;M<=e.length-1;M++){u.x=e[M].x*y,u.y=e[M].y,u.z=e[M].x*E,a.push(u.x,u.y,u.z),d.x=v/t,d.y=M/(e.length-1),o.push(d.x,d.y);let C=l[3*M+0]*y,L=l[3*M+1],H=l[3*M+0]*E;c.push(C,L,H)}}for(let v=0;v<t;v++)for(let _=0;_<e.length-1;_++){let y=_+v*e.length,E=y,M=y+e.length,C=y+e.length+1,L=y+1;r.push(E,M,L),r.push(C,L,M)}this.setIndex(r),this.setAttribute("position",new Re(a,3)),this.setAttribute("uv",new Re(o,2)),this.setAttribute("normal",new Re(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}},Ul=class s extends ha{constructor(e=1,t=1,i=4,n=8){let r=new ks;r.absarc(0,-t/2,e,1.5*Math.PI,0),r.absarc(0,t/2,e,0,.5*Math.PI),super(r.getPoints(i),n),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:n}}static fromJSON(e){return new s(e.radius,e.length,e.capSegments,e.radialSegments)}},xn=class s extends Ke{constructor(e=1,t=32,i=0,n=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:n},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new b,h=new re;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let p=i+u/t*n;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Re(a,3)),this.setAttribute("normal",new Re(o,3)),this.setAttribute("uv",new Re(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},me=class s extends Ke{constructor(e=1,t=1,i=1,n=32,r=1,a=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;n=Math.floor(n),r=Math.floor(r);let h=[],u=[],d=[],p=[],f=0,x=[],m=i/2,g=0;function v(_){let y=f,E=new re,M=new b,C=0,L=_===!0?e:t,H=_===!0?1:-1;for(let z=1;z<=n;z++)u.push(0,m*H,0),d.push(0,H,0),p.push(.5,.5),f++;let F=f;for(let z=0;z<=n;z++){let G=z/n*l+o,q=Math.cos(G),W=Math.sin(G);M.x=L*W,M.y=m*H,M.z=L*q,u.push(M.x,M.y,M.z),d.push(0,H,0),E.x=.5*q+.5,E.y=.5*W*H+.5,p.push(E.x,E.y),f++}for(let z=0;z<n;z++){let G=y+z,q=F+z;_===!0?h.push(q,q+1,G):h.push(q+1,q,G),C+=3}c.addGroup(g,C,_===!0?1:2),g+=C}(function(){let _=new b,y=new b,E=0,M=(t-e)/i;for(let C=0;C<=r;C++){let L=[],H=C/r,F=H*(t-e)+e;for(let z=0;z<=n;z++){let G=z/n,q=G*l+o,W=Math.sin(q),Z=Math.cos(q);y.x=F*W,y.y=-H*i+m,y.z=F*Z,u.push(y.x,y.y,y.z),_.set(W,M,Z).normalize(),d.push(_.x,_.y,_.z),p.push(G,1-H),L.push(f++)}x.push(L)}for(let C=0;C<n;C++)for(let L=0;L<r;L++){let H=x[L][C],F=x[L+1][C],z=x[L+1][C+1],G=x[L][C+1];(e>0||L!==0)&&(h.push(H,F,G),E+=3),(t>0||L!==r-1)&&(h.push(F,z,G),E+=3)}c.addGroup(g,E,0),g+=E})(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new Re(u,3)),this.setAttribute("normal",new Re(d,3)),this.setAttribute("uv",new Re(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Oe=class s extends me{constructor(e=1,t=1,i=32,n=1,r=!1,a=0,o=2*Math.PI){super(0,e,t,i,n,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:n,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},vn=class s extends Ke{constructor(e=[],t=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:n};let r=[],a=[];function o(d,p,f,x){let m=x+1,g=[];for(let v=0;v<=m;v++){g[v]=[];let _=d.clone().lerp(f,v/m),y=p.clone().lerp(f,v/m),E=m-v;for(let M=0;M<=E;M++)g[v][M]=M===0&&v===m?_:_.clone().lerp(y,M/E)}for(let v=0;v<m;v++)for(let _=0;_<2*(m-v)-1;_++){let y=Math.floor(_/2);_%2==0?(l(g[v][y+1]),l(g[v+1][y]),l(g[v][y])):(l(g[v][y+1]),l(g[v+1][y+1]),l(g[v+1][y]))}}function l(d){r.push(d.x,d.y,d.z)}function c(d,p){let f=3*d;p.x=e[f+0],p.y=e[f+1],p.z=e[f+2]}function h(d,p,f,x){x<0&&d.x===1&&(a[p]=d.x-1),f.x===0&&f.z===0&&(a[p]=x/2/Math.PI+.5)}function u(d){return Math.atan2(d.z,-d.x)}(function(d){let p=new b,f=new b,x=new b;for(let m=0;m<t.length;m+=3)c(t[m+0],p),c(t[m+1],f),c(t[m+2],x),o(p,f,x,d)})(n),(function(d){let p=new b;for(let f=0;f<r.length;f+=3)p.x=r[f+0],p.y=r[f+1],p.z=r[f+2],p.normalize().multiplyScalar(d),r[f+0]=p.x,r[f+1]=p.y,r[f+2]=p.z})(i),(function(){let d=new b;for(let f=0;f<r.length;f+=3){d.x=r[f+0],d.y=r[f+1],d.z=r[f+2];let x=u(d)/2/Math.PI+.5,m=(p=d,Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))/Math.PI+.5);a.push(x,1-m)}var p;(function(){let f=new b,x=new b,m=new b,g=new b,v=new re,_=new re,y=new re;for(let E=0,M=0;E<r.length;E+=9,M+=6){f.set(r[E+0],r[E+1],r[E+2]),x.set(r[E+3],r[E+4],r[E+5]),m.set(r[E+6],r[E+7],r[E+8]),v.set(a[M+0],a[M+1]),_.set(a[M+2],a[M+3]),y.set(a[M+4],a[M+5]),g.copy(f).add(x).add(m).divideScalar(3);let C=u(g);h(v,M+0,f,C),h(_,M+2,x,C),h(y,M+4,m,C)}})(),(function(){for(let f=0;f<a.length;f+=6){let x=a[f+0],m=a[f+2],g=a[f+4],v=Math.max(x,m,g),_=Math.min(x,m,g);v>.9&&_<.1&&(x<.2&&(a[f+0]+=1),m<.2&&(a[f+2]+=1),g<.2&&(a[f+4]+=1))}})()})(),this.setAttribute("position",new Re(r,3)),this.setAttribute("normal",new Re(r.slice(),3)),this.setAttribute("uv",new Re(a,2)),n===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.details)}},Dl=class s extends vn{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,n=1/i;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-n,-i,0,-n,i,0,n,-i,0,n,i,-n,-i,0,-n,i,0,n,-i,0,n,i,0,-i,0,-n,i,0,-n,-i,0,n,i,0,n],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Pr=new b,Lr=new b,To=new b,Ur=new Li,Nl=class extends Ke{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let n=Math.pow(10,4),r=Math.cos(qn*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},p=[];for(let f=0;f<l;f+=3){a?(c[0]=a.getX(f),c[1]=a.getX(f+1),c[2]=a.getX(f+2)):(c[0]=f,c[1]=f+1,c[2]=f+2);let{a:x,b:m,c:g}=Ur;if(x.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),g.fromBufferAttribute(o,c[2]),Ur.getNormal(To),u[0]=`${Math.round(x.x*n)},${Math.round(x.y*n)},${Math.round(x.z*n)}`,u[1]=`${Math.round(m.x*n)},${Math.round(m.y*n)},${Math.round(m.z*n)}`,u[2]=`${Math.round(g.x*n)},${Math.round(g.y*n)},${Math.round(g.z*n)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let v=0;v<3;v++){let _=(v+1)%3,y=u[v],E=u[_],M=Ur[h[v]],C=Ur[h[_]],L=`${y}_${E}`,H=`${E}_${y}`;H in d&&d[H]?(To.dot(d[H].normal)<=r&&(p.push(M.x,M.y,M.z),p.push(C.x,C.y,C.z)),d[H]=null):L in d||(d[L]={index0:c[v],index1:c[_],normal:To.clone()})}}for(let f in d)if(d[f]){let{index0:x,index1:m}=d[f];Pr.fromBufferAttribute(o,x),Lr.fromBufferAttribute(o,m),p.push(Pr.x,Pr.y,Pr.z),p.push(Lr.x,Lr.y,Lr.z)}this.setAttribute("position",new Re(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},ua=class extends ks{constructor(e){super(e),this.uuid=yi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,n=this.holes.length;i<n;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let n=e.holes[t];this.holes.push(new ks().fromJSON(n))}return this}},Lf=function(s,e,t=2){let i=e&&e.length,n=i?e[0]*t:s.length,r=Gh(s,0,n,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c,h,u,d,p;if(i&&(r=(function(f,x,m,g){let v=[],_,y,E,M,C;for(_=0,y=x.length;_<y;_++)E=x[_]*g,M=_<y-1?x[_+1]*g:f.length,C=Gh(f,E,M,g,!1),C===C.next&&(C.steiner=!0),v.push(kf(C));for(v.sort(Of),_=0;_<v.length;_++)m=zf(v[_],m);return m})(s,e,r,t)),s.length>80*t){o=c=s[0],l=h=s[1];for(let f=t;f<n;f+=t)u=s[f],d=s[f+1],u<o&&(o=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);p=Math.max(c-o,h-l),p=p!==0?32767/p:0}return Fs(r,a,t,o,l,p,0),a};function Gh(s,e,t,i,n){let r,a;if(n===(function(o,l,c,h){let u=0;for(let d=l,p=c-h;d<c;d+=h)u+=(o[p]-o[d])*(o[d+1]+o[p+1]),p=d;return u})(s,e,t,i)>0)for(r=e;r<t;r+=i)a=Vh(r,s[r],s[r+1],a);else for(r=t-i;r>=e;r-=i)a=Vh(r,s[r],s[r+1],a);return a&&_a(a,a.next)&&(Vs(a),a=a.next),a}function yn(s,e){if(!s)return s;e||(e=s);let t,i=s;do if(t=!1,i.steiner||!_a(i,i.next)&&ut(i.prev,i,i.next)!==0)i=i.next;else{if(Vs(i),i=e=i.prev,i===i.next)break;t=!0}while(t||i!==e);return e}function Fs(s,e,t,i,n,r,a){if(!s)return;!a&&r&&(function(h,u,d,p){let f=h;do f.z===0&&(f.z=Hl(f.x,f.y,u,d,p)),f.prevZ=f.prev,f.nextZ=f.next,f=f.next;while(f!==h);f.prevZ.nextZ=null,f.prevZ=null,(function(x){let m,g,v,_,y,E,M,C,L=1;do{for(g=x,x=null,y=null,E=0;g;){for(E++,v=g,M=0,m=0;m<L&&(M++,v=v.nextZ,v);m++);for(C=L;M>0||C>0&&v;)M!==0&&(C===0||!v||g.z<=v.z)?(_=g,g=g.nextZ,M--):(_=v,v=v.nextZ,C--),y?y.nextZ=_:x=_,_.prevZ=y,y=_;g=v}y.nextZ=null,L*=2}while(E>1)})(f)})(s,i,n,r);let o,l,c=s;for(;s.prev!==s.next;)if(o=s.prev,l=s.next,r?Df(s,i,n,r):Uf(s))e.push(o.i/t|0),e.push(s.i/t|0),e.push(l.i/t|0),Vs(s),s=l.next,c=l.next;else if((s=l)===c){a?a===1?Fs(s=Nf(yn(s),e,t),e,t,i,n,r,2):a===2&&Hf(s,e,t,i,n,r):Fs(yn(s),e,t,i,n,r,1);break}}function Uf(s){let e=s.prev,t=s,i=s.next;if(ut(e,t,i)>=0)return!1;let n=e.x,r=t.x,a=i.x,o=e.y,l=t.y,c=i.y,h=n<r?n<a?n:a:r<a?r:a,u=o<l?o<c?o:c:l<c?l:c,d=n>r?n>a?n:a:r>a?r:a,p=o>l?o>c?o:c:l>c?l:c,f=i.next;for(;f!==e;){if(f.x>=h&&f.x<=d&&f.y>=u&&f.y<=p&&Xn(n,o,r,l,a,c,f.x,f.y)&&ut(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function Df(s,e,t,i){let n=s.prev,r=s,a=s.next;if(ut(n,r,a)>=0)return!1;let o=n.x,l=r.x,c=a.x,h=n.y,u=r.y,d=a.y,p=o<l?o<c?o:c:l<c?l:c,f=h<u?h<d?h:d:u<d?u:d,x=o>l?o>c?o:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,g=Hl(p,f,e,t,i),v=Hl(x,m,e,t,i),_=s.prevZ,y=s.nextZ;for(;_&&_.z>=g&&y&&y.z<=v;){if(_.x>=p&&_.x<=x&&_.y>=f&&_.y<=m&&_!==n&&_!==a&&Xn(o,h,l,u,c,d,_.x,_.y)&&ut(_.prev,_,_.next)>=0||(_=_.prevZ,y.x>=p&&y.x<=x&&y.y>=f&&y.y<=m&&y!==n&&y!==a&&Xn(o,h,l,u,c,d,y.x,y.y)&&ut(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;_&&_.z>=g;){if(_.x>=p&&_.x<=x&&_.y>=f&&_.y<=m&&_!==n&&_!==a&&Xn(o,h,l,u,c,d,_.x,_.y)&&ut(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;y&&y.z<=v;){if(y.x>=p&&y.x<=x&&y.y>=f&&y.y<=m&&y!==n&&y!==a&&Xn(o,h,l,u,c,d,y.x,y.y)&&ut(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Nf(s,e,t){let i=s;do{let n=i.prev,r=i.next.next;!_a(n,r)&&gu(n,i,i.next,r)&&Gs(n,r)&&Gs(r,n)&&(e.push(n.i/t|0),e.push(i.i/t|0),e.push(r.i/t|0),Vs(i),Vs(i.next),i=s=r),i=i.next}while(i!==s);return yn(i)}function Hf(s,e,t,i,n,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Ff(a,o)){let l=xu(a,o);return a=yn(a,a.next),l=yn(l,l.next),Fs(a,e,t,i,n,r,0),void Fs(l,e,t,i,n,r,0)}o=o.next}a=a.next}while(a!==s)}function Of(s,e){return s.x-e.x}function zf(s,e){let t=(function(n,r){let a,o=r,l=-1/0,c=n.x,h=n.y;do{if(h<=o.y&&h>=o.next.y&&o.next.y!==o.y){let m=o.x+(h-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(m<=c&&m>l&&(l=m,a=o.x<o.next.x?o:o.next,m===c))return a}o=o.next}while(o!==r);if(!a)return null;let u=a,d=a.x,p=a.y,f,x=1/0;o=a;do c>=o.x&&o.x>=d&&c!==o.x&&Xn(h<p?c:l,h,d,p,h<p?l:c,h,o.x,o.y)&&(f=Math.abs(h-o.y)/(c-o.x),Gs(o,n)&&(f<x||f===x&&(o.x>a.x||o.x===a.x&&Bf(a,o)))&&(a=o,x=f)),o=o.next;while(o!==u);return a})(s,e);if(!t)return e;let i=xu(t,s);return yn(i,i.next),yn(t,t.next)}function Bf(s,e){return ut(s.prev,s,e.prev)<0&&ut(e.next,s,s.next)<0}function Hl(s,e,t,i,n){return(s=1431655765&((s=858993459&((s=252645135&((s=16711935&((s=(s-t)*n|0)|s<<8))|s<<4))|s<<2))|s<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-i)*n|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function kf(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function Xn(s,e,t,i,n,r,a,o){return(n-a)*(e-o)>=(s-a)*(r-o)&&(s-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(n-a)*(i-o)}function Ff(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!(function(t,i){let n=t;do{if(n.i!==t.i&&n.next.i!==t.i&&n.i!==i.i&&n.next.i!==i.i&&gu(n,n.next,t,i))return!0;n=n.next}while(n!==t);return!1})(s,e)&&(Gs(s,e)&&Gs(e,s)&&(function(t,i){let n=t,r=!1,a=(t.x+i.x)/2,o=(t.y+i.y)/2;do n.y>o!=n.next.y>o&&n.next.y!==n.y&&a<(n.next.x-n.x)*(o-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==t);return r})(s,e)&&(ut(s.prev,s,e.prev)||ut(s,e.prev,e))||_a(s,e)&&ut(s.prev,s,s.next)>0&&ut(e.prev,e,e.next)>0)}function ut(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function _a(s,e){return s.x===e.x&&s.y===e.y}function gu(s,e,t,i){let n=Nr(ut(s,e,t)),r=Nr(ut(s,e,i)),a=Nr(ut(t,i,s)),o=Nr(ut(t,i,e));return n!==r&&a!==o||!(n!==0||!Dr(s,t,e))||!(r!==0||!Dr(s,i,e))||!(a!==0||!Dr(t,s,i))||!(o!==0||!Dr(t,e,i))}function Dr(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function Nr(s){return s>0?1:s<0?-1:0}function Gs(s,e){return ut(s.prev,s,s.next)<0?ut(s,e,s.next)>=0&&ut(s,s.prev,e)>=0:ut(s,e,s.prev)<0||ut(s,s.next,e)<0}function xu(s,e){let t=new Ol(s.i,s.x,s.y),i=new Ol(e.i,e.x,e.y),n=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=n,n.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Vh(s,e,t,i){let n=new Ol(s,e,t);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function Vs(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Ol(s,e,t){this.i=s,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var Wi=class s{static area(e){let t=e.length,i=0;for(let n=t-1,r=0;r<t;n=r++)i+=e[n].x*e[r].y-e[r].x*e[n].y;return .5*i}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let i=[],n=[],r=[];Wh(e),jh(i,e);let a=e.length;t.forEach(Wh);for(let l=0;l<t.length;l++)n.push(a),a+=t[l].length,jh(i,t[l]);let o=Lf(i,n);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Wh(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function jh(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var zl=class s extends Ke{constructor(e=new ua([new re(.5,.5),new re(-.5,.5),new re(-.5,-.5),new re(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,n=[],r=[];for(let o=0,l=e.length;o<l;o++)a(e[o]);function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled===void 0||t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,f=t.bevelSize!==void 0?t.bevelSize:p-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:Gf,_,y,E,M,C,L=!1;g&&(_=g.getSpacedPoints(h),L=!0,d=!1,y=g.computeFrenetFrames(h,!1),E=new b,M=new b,C=new b),d||(m=0,p=0,f=0,x=0);let H=o.extractPoints(c),F=H.shape,z=H.holes;if(!Wi.isClockWise(F)){F=F.reverse();for(let N=0,I=z.length;N<I;N++){let D=z[N];Wi.isClockWise(D)&&(z[N]=D.reverse())}}let G=Wi.triangulateShape(F,z),q=F;for(let N=0,I=z.length;N<I;N++){let D=z[N];F=F.concat(D)}function W(N,I,D){return I||console.error("THREE.ExtrudeGeometry: vec does not exist"),N.clone().addScaledVector(I,D)}let Z=F.length,$=G.length;function ae(N,I,D){let T,U,k,ee=N.x-I.x,B=N.y-I.y,K=D.x-N.x,J=D.y-N.y,te=ee*ee+B*B,ge=ee*J-B*K;if(Math.abs(ge)>Number.EPSILON){let pe=Math.sqrt(te),Te=Math.sqrt(K*K+J*J),Le=I.x-B/pe,Ze=I.y+ee/pe,We=((D.x-J/Te-Le)*J-(D.y+K/Te-Ze)*K)/(ee*J-B*K);T=Le+ee*We-N.x,U=Ze+B*We-N.y;let Se=T*T+U*U;if(Se<=2)return new re(T,U);k=Math.sqrt(Se/2)}else{let pe=!1;ee>Number.EPSILON?K>Number.EPSILON&&(pe=!0):ee<-Number.EPSILON?K<-Number.EPSILON&&(pe=!0):Math.sign(B)===Math.sign(J)&&(pe=!0),pe?(T=-B,U=ee,k=Math.sqrt(te)):(T=ee,U=B,k=Math.sqrt(te/2))}return new re(T/k,U/k)}let se=[];for(let N=0,I=q.length,D=I-1,T=N+1;N<I;N++,D++,T++)D===I&&(D=0),T===I&&(T=0),se[N]=ae(q[N],q[D],q[T]);let Me=[],we,ie=se.concat();for(let N=0,I=z.length;N<I;N++){let D=z[N];we=[];for(let T=0,U=D.length,k=U-1,ee=T+1;T<U;T++,k++,ee++)k===U&&(k=0),ee===U&&(ee=0),we[T]=ae(D[T],D[k],D[ee]);Me.push(we),ie=ie.concat(we)}for(let N=0;N<m;N++){let I=N/m,D=p*Math.cos(I*Math.PI/2),T=f*Math.sin(I*Math.PI/2)+x;for(let U=0,k=q.length;U<k;U++){let ee=W(q[U],se[U],T);_e(ee.x,ee.y,-D)}for(let U=0,k=z.length;U<k;U++){let ee=z[U];we=Me[U];for(let B=0,K=ee.length;B<K;B++){let J=W(ee[B],we[B],T);_e(J.x,J.y,-D)}}}let le=f+x;for(let N=0;N<Z;N++){let I=d?W(F[N],ie[N],le):F[N];L?(M.copy(y.normals[0]).multiplyScalar(I.x),E.copy(y.binormals[0]).multiplyScalar(I.y),C.copy(_[0]).add(M).add(E),_e(C.x,C.y,C.z)):_e(I.x,I.y,0)}for(let N=1;N<=h;N++)for(let I=0;I<Z;I++){let D=d?W(F[I],ie[I],le):F[I];L?(M.copy(y.normals[N]).multiplyScalar(D.x),E.copy(y.binormals[N]).multiplyScalar(D.y),C.copy(_[N]).add(M).add(E),_e(C.x,C.y,C.z)):_e(D.x,D.y,u/h*N)}for(let N=m-1;N>=0;N--){let I=N/m,D=p*Math.cos(I*Math.PI/2),T=f*Math.sin(I*Math.PI/2)+x;for(let U=0,k=q.length;U<k;U++){let ee=W(q[U],se[U],T);_e(ee.x,ee.y,u+D)}for(let U=0,k=z.length;U<k;U++){let ee=z[U];we=Me[U];for(let B=0,K=ee.length;B<K;B++){let J=W(ee[B],we[B],T);L?_e(J.x,J.y+_[h-1].y,_[h-1].x+D):_e(J.x,J.y,u+D)}}}function ve(N,I){let D=N.length;for(;--D>=0;){let T=D,U=D-1;U<0&&(U=N.length-1);for(let k=0,ee=h+2*m;k<ee;k++){let B=Z*k,K=Z*(k+1);R(I+T+B,I+U+B,I+U+K,I+T+K)}}}function _e(N,I,D){l.push(N),l.push(I),l.push(D)}function de(N,I,D){w(N),w(I),w(D);let T=n.length/3,U=v.generateTopUV(i,n,T-3,T-2,T-1);O(U[0]),O(U[1]),O(U[2])}function R(N,I,D,T){w(N),w(I),w(T),w(I),w(D),w(T);let U=n.length/3,k=v.generateSideWallUV(i,n,U-6,U-3,U-2,U-1);O(k[0]),O(k[1]),O(k[3]),O(k[1]),O(k[2]),O(k[3])}function w(N){n.push(l[3*N+0]),n.push(l[3*N+1]),n.push(l[3*N+2])}function O(N){r.push(N.x),r.push(N.y)}(function(){let N=n.length/3;if(d){let I=0,D=Z*I;for(let T=0;T<$;T++){let U=G[T];de(U[2]+D,U[1]+D,U[0]+D)}I=h+2*m,D=Z*I;for(let T=0;T<$;T++){let U=G[T];de(U[0]+D,U[1]+D,U[2]+D)}}else{for(let I=0;I<$;I++){let D=G[I];de(D[2],D[1],D[0])}for(let I=0;I<$;I++){let D=G[I];de(D[0]+Z*h,D[1]+Z*h,D[2]+Z*h)}}i.addGroup(N,n.length/3-N,0)})(),(function(){let N=n.length/3,I=0;ve(q,I),I+=q.length;for(let D=0,T=z.length;D<T;D++){let U=z[D];ve(U,I),I+=U.length}i.addGroup(N,n.length/3-N,1)})()}this.setAttribute("position",new Re(n,3)),this.setAttribute("uv",new Re(r,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i,n){if(n.shapes=[],Array.isArray(t))for(let r=0,a=t.length;r<a;r++){let o=t[r];n.shapes.push(o.uuid)}else n.shapes.push(t.uuid);return n.options=Object.assign({},i),i.extrudePath!==void 0&&(n.options.extrudePath=i.extrudePath.toJSON()),n})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let n=e.options.extrudePath;return n!==void 0&&(e.options.extrudePath=new ca[n.type]().fromJSON(n)),new s(i,e.options)}},Gf={generateTopUV:function(s,e,t,i,n){let r=e[3*t],a=e[3*t+1],o=e[3*i],l=e[3*i+1],c=e[3*n],h=e[3*n+1];return[new re(r,a),new re(o,l),new re(c,h)]},generateSideWallUV:function(s,e,t,i,n,r){let a=e[3*t],o=e[3*t+1],l=e[3*t+2],c=e[3*i],h=e[3*i+1],u=e[3*i+2],d=e[3*n],p=e[3*n+1],f=e[3*n+2],x=e[3*r],m=e[3*r+1],g=e[3*r+2];return Math.abs(o-h)<Math.abs(a-c)?[new re(a,1-l),new re(c,1-u),new re(d,1-f),new re(x,1-g)]:[new re(o,1-l),new re(h,1-u),new re(p,1-f),new re(m,1-g)]}},Kt=class s extends vn{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2;super([-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},nt=class s extends vn{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Ws=class s extends Ke{constructor(e=.5,t=1,i=32,n=1,r=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:n,thetaStart:r,thetaLength:a},i=Math.max(3,i);let o=[],l=[],c=[],h=[],u=e,d=(t-e)/(n=Math.max(1,n)),p=new b,f=new re;for(let x=0;x<=n;x++){for(let m=0;m<=i;m++){let g=r+m/i*a;p.x=u*Math.cos(g),p.y=u*Math.sin(g),l.push(p.x,p.y,p.z),c.push(0,0,1),f.x=(p.x/t+1)/2,f.y=(p.y/t+1)/2,h.push(f.x,f.y)}u+=d}for(let x=0;x<n;x++){let m=x*(i+1);for(let g=0;g<i;g++){let v=g+m,_=v,y=v+i+1,E=v+i+2,M=v+1;o.push(_,y,M),o.push(y,E,M)}}this.setIndex(o),this.setAttribute("position",new Re(l,3)),this.setAttribute("normal",new Re(c,3)),this.setAttribute("uv",new Re(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Bl=class s extends Ke{constructor(e=new ua([new re(0,.5),new re(-.5,-.5),new re(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],n=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;function c(h){let u=n.length/3,d=h.extractPoints(t),p=d.shape,f=d.holes;Wi.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,g=f.length;m<g;m++){let v=f[m];Wi.isClockWise(v)===!0&&(f[m]=v.reverse())}let x=Wi.triangulateShape(p,f);for(let m=0,g=f.length;m<g;m++){let v=f[m];p=p.concat(v)}for(let m=0,g=p.length;m<g;m++){let v=p[m];n.push(v.x,v.y,0),r.push(0,0,1),a.push(v.x,v.y)}for(let m=0,g=x.length;m<g;m++){let v=x[m],_=v[0]+u,y=v[1]+u,E=v[2]+u;i.push(_,y,E),l+=3}}this.setIndex(i),this.setAttribute("position",new Re(n,3)),this.setAttribute("normal",new Re(r,3)),this.setAttribute("uv",new Re(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i){if(i.shapes=[],Array.isArray(t))for(let n=0,r=t.length;n<r;n++){let a=t[n];i.shapes.push(a.uuid)}else i.shapes.push(t.uuid);return i})(this.parameters.shapes,e)}static fromJSON(e,t){let i=[];for(let n=0,r=e.shapes.length;n<r;n++){let a=t[e.shapes[n]];i.push(a)}return new s(i,e.curveSegments)}},Ae=class s extends Ke{constructor(e=1,t=32,i=16,n=0,r=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:n,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new b,d=new b,p=[],f=[],x=[],m=[];for(let g=0;g<=i;g++){let v=[],_=g/i,y=0;g===0&&a===0?y=.5/t:g===i&&l===Math.PI&&(y=-.5/t);for(let E=0;E<=t;E++){let M=E/t;u.x=-e*Math.cos(n+M*r)*Math.sin(a+_*o),u.y=e*Math.cos(a+_*o),u.z=e*Math.sin(n+M*r)*Math.sin(a+_*o),f.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(M+y,1-_),v.push(c++)}h.push(v)}for(let g=0;g<i;g++)for(let v=0;v<t;v++){let _=h[g][v+1],y=h[g][v],E=h[g+1][v],M=h[g+1][v+1];(g!==0||a>0)&&p.push(_,y,M),(g!==i-1||l<Math.PI)&&p.push(y,E,M)}this.setIndex(p),this.setAttribute("position",new Re(f,3)),this.setAttribute("normal",new Re(x,3)),this.setAttribute("uv",new Re(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},kl=class s extends vn{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},at=class s extends Ke{constructor(e=1,t=.4,i=12,n=48,r=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:n,arc:r},i=Math.floor(i),n=Math.floor(n);let a=[],o=[],l=[],c=[],h=new b,u=new b,d=new b;for(let p=0;p<=i;p++)for(let f=0;f<=n;f++){let x=f/n*r,m=p/i*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(x),u.y=(e+t*Math.cos(m))*Math.sin(x),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(f/n),c.push(p/i)}for(let p=1;p<=i;p++)for(let f=1;f<=n;f++){let x=(n+1)*p+f-1,m=(n+1)*(p-1)+f-1,g=(n+1)*(p-1)+f,v=(n+1)*p+f;a.push(x,m,v),a.push(m,g,v)}this.setIndex(a),this.setAttribute("position",new Re(o,3)),this.setAttribute("normal",new Re(l,3)),this.setAttribute("uv",new Re(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},Fl=class s extends Ke{constructor(e=1,t=.4,i=64,n=8,r=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:i,radialSegments:n,p:r,q:a},i=Math.floor(i),n=Math.floor(n);let o=[],l=[],c=[],h=[],u=new b,d=new b,p=new b,f=new b,x=new b,m=new b,g=new b;for(let _=0;_<=i;++_){let y=_/i*r*Math.PI*2;v(y,r,a,e,p),v(y+.01,r,a,e,f),m.subVectors(f,p),g.addVectors(f,p),x.crossVectors(m,g),g.crossVectors(x,m),x.normalize(),g.normalize();for(let E=0;E<=n;++E){let M=E/n*Math.PI*2,C=-t*Math.cos(M),L=t*Math.sin(M);u.x=p.x+(C*g.x+L*x.x),u.y=p.y+(C*g.y+L*x.y),u.z=p.z+(C*g.z+L*x.z),l.push(u.x,u.y,u.z),d.subVectors(u,p).normalize(),c.push(d.x,d.y,d.z),h.push(_/i),h.push(E/n)}}for(let _=1;_<=i;_++)for(let y=1;y<=n;y++){let E=(n+1)*(_-1)+(y-1),M=(n+1)*_+(y-1),C=(n+1)*_+y,L=(n+1)*(_-1)+y;o.push(E,M,L),o.push(M,C,L)}function v(_,y,E,M,C){let L=Math.cos(_),H=Math.sin(_),F=E/y*_,z=Math.cos(F);C.x=M*(2+z)*.5*L,C.y=M*(2+z)*H*.5,C.z=M*Math.sin(F)*.5}this.setIndex(o),this.setAttribute("position",new Re(l,3)),this.setAttribute("normal",new Re(c,3)),this.setAttribute("uv",new Re(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},Gl=class s extends Ke{constructor(e=new oa(new b(-1,-1,0),new b(-1,1,0),new b(1,1,0)),t=64,i=1,n=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:n,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new b,l=new b,c=new re,h=new b,u=[],d=[],p=[],f=[];function x(m){h=e.getPointAt(m/t,h);let g=a.normals[m],v=a.binormals[m];for(let _=0;_<=n;_++){let y=_/n*Math.PI*2,E=Math.sin(y),M=-Math.cos(y);l.x=M*g.x+E*v.x,l.y=M*g.y+E*v.y,l.z=M*g.z+E*v.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,u.push(o.x,o.y,o.z)}}(function(){for(let m=0;m<t;m++)x(m);x(r===!1?t:0),(function(){for(let m=0;m<=t;m++)for(let g=0;g<=n;g++)c.x=m/t,c.y=g/n,p.push(c.x,c.y)})(),(function(){for(let m=1;m<=t;m++)for(let g=1;g<=n;g++){let v=(n+1)*(m-1)+(g-1),_=(n+1)*m+(g-1),y=(n+1)*m+g,E=(n+1)*(m-1)+g;f.push(v,_,E),f.push(_,y,E)}})()})(),this.setIndex(f),this.setAttribute("position",new Re(u,3)),this.setAttribute("normal",new Re(d,3)),this.setAttribute("uv",new Re(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new ca[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Vl=class extends Ke{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,n=new b,r=new b;if(e.index!==null){let a=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],d=u.start;for(let p=d,f=d+u.count;p<f;p+=3)for(let x=0;x<3;x++){let m=o.getX(p+x),g=o.getX(p+(x+1)%3);n.fromBufferAttribute(a,m),r.fromBufferAttribute(a,g),Xh(n,r,i)===!0&&(t.push(n.x,n.y,n.z),t.push(r.x,r.y,r.z))}}}else{let a=e.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,u=3*o+(c+1)%3;n.fromBufferAttribute(a,h),r.fromBufferAttribute(a,u),Xh(n,r,i)===!0&&(t.push(n.x,n.y,n.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new Re(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function Xh(s,e,t){let i=`${s.x},${s.y},${s.z}-${e.x},${e.y},${e.z}`,n=`${e.x},${e.y},${e.z}-${s.x},${s.y},${s.z}`;return t.has(i)!==!0&&t.has(n)!==!0&&(t.add(i),t.add(n),!0)}var $m=Object.freeze({__proto__:null,BoxGeometry:he,CapsuleGeometry:Ul,CircleGeometry:xn,ConeGeometry:Oe,CylinderGeometry:me,DodecahedronGeometry:Dl,EdgesGeometry:Nl,ExtrudeGeometry:zl,IcosahedronGeometry:Kt,LatheGeometry:ha,OctahedronGeometry:nt,PlaneGeometry:$t,PolyhedronGeometry:vn,RingGeometry:Ws,ShapeGeometry:Bl,SphereGeometry:Ae,TetrahedronGeometry:kl,TorusGeometry:at,TorusKnotGeometry:Fl,TubeGeometry:Gl,WireframeGeometry:Vl});var da=class extends bi{static get type(){return"MeshPhongMaterial"}constructor(e){super(),this.isMeshPhongMaterial=!0,this.color=new ye(16777215),this.specular=new ye(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wt,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var jt=class extends bi{static get type(){return"MeshLambertMaterial"}constructor(e){super(),this.isMeshLambertMaterial=!0,this.color=new ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wt,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function Hr(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Vf(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var as=class{constructor(e,t,i,n){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,n=t[i],r=t[i-1];t:{e:{let a;i:{n:if(!(e<n)){for(let o=i+2;;){if(n===void 0){if(e<r)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=n,n=t[++i],e<n)break e}a=t.length;break i}if(e>=r)break t;{let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=r,r=t[--i-1],e>=r)break e}a=i,i=0}}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(n=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,e,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=e*n;for(let a=0;a!==n;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Wl=class extends as{constructor(e,t,i,n){super(e,t,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:kc,endingEnd:kc}}intervalChanged_(e,t,i){let n=this.parameterPositions,r=e-2,a=e+1,o=n[r],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case Fc:r=e,o=2*t-i;break;case Gc:r=n.length-2,o=t+n[r]-n[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Fc:a=e,l=2*i-t;break;case Gc:a=1,l=i+n[1]-n[0];break;default:a=e-1,l=t}let c=.5*(i-t),h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,f=(i-t)/(n-t),x=f*f,m=x*f,g=-d*m+2*d*x-d*f,v=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*f+1,_=(-1-p)*m+(1.5+p)*x+.5*f,y=p*m-p*x;for(let E=0;E!==o;++E)r[E]=g*a[h+E]+v*a[c+E]+_*a[l+E]+y*a[u+E];return r}},jl=class extends as{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(n-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Xl=class extends as{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e){return this.copySampleValue_(e-1)}},ci=class{constructor(e,t,i,n){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Hr(t,this.TimeBufferType),this.values=Hr(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Hr(e.times,Array),values:Hr(e.values,Array)};let n=e.getInterpolation();n!==e.DefaultInterpolation&&(i.interpolation=n)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Xl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new jl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Wl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Gr:t=this.InterpolantFactoryMethodDiscrete;break;case rl:t=this.InterpolantFactoryMethodLinear;break;case Xa:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(i);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Gr;case this.InterpolantFactoryMethodLinear:return rl;case this.InterpolantFactoryMethodSmooth:return Xa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]*=e}return this}trim(e,t){let i=this.times,n=i.length,r=0,a=n-1;for(;r!==n&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==n){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,n=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(n!==void 0&&Vf(n))for(let o=0,l=n.length;o!==l;++o){let c=n[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===Xa,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o];if(c!==e[o+1]&&(o!==1||c!==e[0]))if(n)l=!0;else{let h=o*i,u=h-i,d=h+i;for(let p=0;p!==i;++p){let f=t[h+p];if(f!==t[u+p]||f!==t[d+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*i,u=a*i;for(let d=0;d!==i;++d)t[u+d]=t[h+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};ci.prototype.TimeBufferType=Float32Array,ci.prototype.ValueBufferType=Float32Array,ci.prototype.DefaultInterpolation=rl;var dn=class extends ci{constructor(e,t,i){super(e,t,i)}};dn.prototype.ValueTypeName="bool",dn.prototype.ValueBufferType=Array,dn.prototype.DefaultInterpolation=Gr,dn.prototype.InterpolantFactoryMethodLinear=void 0,dn.prototype.InterpolantFactoryMethodSmooth=void 0;var ql=class extends ci{};ql.prototype.ValueTypeName="color";var Yl=class extends ci{};Yl.prototype.ValueTypeName="number";var Zl=class extends as{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(n-t),c=e*o;for(let h=c+o;c!==h;c+=4)Yt.slerpFlat(r,0,a,c-o,a,c,l);return r}},pa=class extends ci{InterpolantFactoryMethodLinear(e){return new Zl(this.times,this.values,this.getValueSize(),e)}};pa.prototype.ValueTypeName="quaternion",pa.prototype.InterpolantFactoryMethodSmooth=void 0;var pn=class extends ci{constructor(e,t,i){super(e,t,i)}};pn.prototype.ValueTypeName="string",pn.prototype.ValueBufferType=Array,pn.prototype.DefaultInterpolation=Gr,pn.prototype.InterpolantFactoryMethodLinear=void 0,pn.prototype.InterpolantFactoryMethodSmooth=void 0;var $l=class extends ci{};$l.prototype.ValueTypeName="vector";var Jl=class{constructor(e,t,i){let n=this,r,a=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){l++,a===!1&&n.onStart!==void 0&&n.onStart(h,o,l),a=!0},this.itemEnd=function(h){o++,n.onProgress!==void 0&&n.onProgress(h,o,l),o===l&&(a=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return r?r(h):h},this.setURLModifier=function(h){return r=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],f=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return f}return null}}},Wf=new Jl,Kl=class{constructor(e){this.manager=e!==void 0?e:Wf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise((function(n,r){i.load(e,n,t,r)}))}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Kl.DEFAULT_MATERIAL_NAME="__DEFAULT";var js=class extends bt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ye(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},fa=class extends js{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ye(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},So=new De,qh=new b,Yh=new b,ma=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new re(512,512),this.map=null,this.mapPass=null,this.matrix=new De,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ns,this._frameExtents=new re(1,1),this._viewportCount=1,this._viewports=[new Qe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;qh.setFromMatrixPosition(e.matrixWorld),t.position.copy(qh),Yh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Yh),t.updateMatrixWorld(),So.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(So),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(So)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Zh=new De,As=new b,wo=new b,Ql=class extends ma{constructor(){super(new Lt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new re(4,2),this._viewportCount=6,this._viewports=[new Qe(2,1,1,1),new Qe(0,1,1,1),new Qe(3,1,1,1),new Qe(1,1,1,1),new Qe(3,0,1,1),new Qe(1,0,1,1)],this._cubeDirections=[new b(1,0,0),new b(-1,0,0),new b(0,0,1),new b(0,0,-1),new b(0,1,0),new b(0,-1,0)],this._cubeUps=[new b(0,1,0),new b(0,1,0),new b(0,1,0),new b(0,1,0),new b(0,0,1),new b(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,n=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),As.setFromMatrixPosition(e.matrixWorld),i.position.copy(As),wo.copy(i.position),wo.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(wo),i.updateMatrixWorld(),n.makeTranslation(-As.x,-As.y,-As.z),Zh.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Zh)}},ga=class extends js{constructor(e,t,i=0,n=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new Ql}get power(){return 4*this.intensity*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},ec=class extends ma{constructor(){super(new ss(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Xs=class extends js{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.target=new bt,this.shadow=new ec}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Jm=new De,Km=new De,Qm=new De;var e0=new b,t0=new Yt,i0=new b,n0=new b;var s0=new b,r0=new Yt,a0=new b,o0=new b;var dc="\\[\\]\\.:\\/",jf=new RegExp("["+dc+"]","g"),Ro="[^"+dc+"]",Xf="[^"+dc.replace("\\.","")+"]",qf=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",Ro)+/(WCOD+)?/.source.replace("WCOD",Xf)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ro)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ro)+"$"),Yf=["material","materials","bones","map"],ct=class s{constructor(e,t,i){this.path=t,this.parsedPath=i||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,i):new s(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(jf,"")}static parseTrackName(e){let t=qf.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);Yf.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},n=i(e.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)e[t++]=i[n]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,n=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[i]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[i]}if(c!==void 0){if(e[c]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let a=e[n];if(a===void 0){let c=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ct.Composite=class{constructor(s,e,t){let i=t||ct.parseTrackName(e);this._targetGroup=s,this._bindings=s.subscribe_(e,i)}getValue(s,e){this.bind();let t=this._targetGroup.nCachedObjects_,i=this._bindings[t];i!==void 0&&i.getValue(s,e)}setValue(s,e){let t=this._bindings;for(let i=this._targetGroup.nCachedObjects_,n=t.length;i!==n;++i)t[i].setValue(s,e)}bind(){let s=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=s.length;e!==t;++e)s[e].bind()}unbind(){let s=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=s.length;e!==t;++e)s[e].unbind()}},ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},ct.prototype.GetterByBindingType=[ct.prototype._getValue_direct,ct.prototype._getValue_array,ct.prototype._getValue_arrayElement,ct.prototype._getValue_toArray],ct.prototype.SetterByBindingTypeAndVersioning=[[ct.prototype._setValue_direct,ct.prototype._setValue_direct_setNeedsUpdate,ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_array,ct.prototype._setValue_array_setNeedsUpdate,ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_arrayElement,ct.prototype._setValue_arrayElement_setNeedsUpdate,ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_fromArray,ct.prototype._setValue_fromArray_setNeedsUpdate,ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var l0=new Float32Array(1);var c0=new De;var h0=new re;var u0=new b,d0=new b;var p0=new b;var f0=new b,m0=new De,g0=new De;var x0=new b,v0=new ye,y0=new ye;var _0=new b,b0=new b,M0=new b;var E0=new b,T0=new zs;var S0=new ui;var w0=new b;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Ni=[{name:"POTATO",ss:.5,msaa:0,shadows:!1,shadowSize:512,bloom:0,detail:.12,aniso:1,snow:.25,fog:.6,texRes:64,blurry:"No shadows, no bloom, tiny scenery. For toasters."},{name:"LOW",ss:.65,msaa:0,shadows:!0,shadowSize:1024,bloom:0,detail:.35,aniso:2,snow:.5,fog:.8,texRes:128,blurry:"Basic shadows, light scenery."},{name:"MEDIUM",ss:.8,msaa:2,shadows:!0,shadowSize:2048,bloom:.4,detail:.6,aniso:4,snow:.8,fog:1,texRes:128,blurry:"Soft shadows, bloom, 2x AA."},{name:"HIGH",ss:1,msaa:4,shadows:!0,shadowSize:2048,bloom:.55,detail:1,aniso:8,snow:1,fog:1,texRes:128,blurry:"Full-res, 4x AA, dense scenery."},{name:"ULTRA",ss:1.25,msaa:4,shadows:!0,shadowSize:4096,bloom:.6,detail:1.6,aniso:16,snow:1.5,fog:1.2,texRes:256,blurry:"1.25x supersampling, sharp shadows, 256px textures, very dense scenery."},{name:"SUPERCOMPUTER",ss:1.75,msaa:8,shadows:!0,shadowSize:8192,bloom:.7,detail:2.6,aniso:16,snow:2.5,fog:1.6,texRes:512,blurry:"1.75x supersampling, 8x AA, 8K shadows, 512px textures, absurd scenery. Needs a beast of a GPU."}],vu=3,ke={...Ni[vu]},ba=vu;function pc(s){ba=Math.max(0,Math.min(Ni.length-1,Math.round(s))),Object.assign(ke,Ni[ba])}var fc=new Map,qs=!0;function mc(s){s.magFilter=qs?Ut:_t,s.minFilter=qs?gi:_t,s.generateMipmaps=qs,s.anisotropy=qs?ke.aniso:1,s.needsUpdate=!0}function _u(s){qs=s;for(let e of fc.values())mc(e)}function Zf(s){let e=s>>>0;return()=>(e=e*1664525+1013904223>>>0)/4294967296}function $f(s){let e=2166136261;for(let t=0;t<s.length;t++)e=Math.imul(e^s.charCodeAt(t),16777619);return e>>>0}function Qt(s,e,t,i,n=64){for(let r=0;r<i;r++)s.fillStyle=t[Math.floor(e()*t.length)],s.fillRect(Math.floor(e()*n),Math.floor(e()*n),1+Math.floor(e()*2),1+Math.floor(e()*2))}function Ma(s,e,t,i=16){s.fillStyle=e,s.fillRect(0,0,64,64),s.fillStyle=t;for(let n=-64;n<128;n+=i*2)s.beginPath(),s.moveTo(n,0),s.lineTo(n+i,0),s.lineTo(n+i+64,64),s.lineTo(n+64,64),s.closePath(),s.fill()}var yu={snow:(s,e)=>{s.fillStyle="#f2f8ff",s.fillRect(0,0,64,64),Qt(s,e,["#dfeeff","#ffffff","#cfe3fa","#e9f3ff"],260)},snowside:(s,e)=>{s.fillStyle="#a9cdf0",s.fillRect(0,0,64,64),Qt(s,e,["#8fb8e6","#c8e2fa","#7aa6d8"],300),s.fillStyle="#f2f8ff",s.fillRect(0,0,64,10)},ice:(s,e)=>{s.fillStyle="#9fe4ff",s.fillRect(0,0,64,64),Qt(s,e,["#c9f3ff","#7fd2f5","#e8fbff"],200),s.strokeStyle="#e8fbff",s.lineWidth=1;for(let t=0;t<5;t++)s.beginPath(),s.moveTo(e()*64,e()*64),s.lineTo(e()*64,e()*64),s.stroke()},candy:s=>Ma(s,"#e8213a","#ffffff",10),mint:s=>Ma(s,"#1fae5a","#ffffff",10),wood:(s,e)=>{s.fillStyle="#9a6234",s.fillRect(0,0,64,64);for(let t=0;t<64;t+=16)s.fillStyle="#5e3a1c",s.fillRect(0,t,64,1);Qt(s,e,["#7b4a25","#b07a46","#6b4120"],160)},metal:(s,e)=>{s.fillStyle="#7e8aa0",s.fillRect(0,0,64,64),Qt(s,e,["#8d99ae","#6f7b92"],160),s.fillStyle="#c9d2e3";for(let[t,i]of[[4,4],[58,4],[4,58],[58,58]])s.fillRect(t,i,3,3);s.fillStyle="#556079",s.fillRect(0,31,64,2)},conveyor:s=>{s.fillStyle="#2b2f3a",s.fillRect(0,0,64,64),s.fillStyle="#ffcc1a";for(let e=0;e<64;e+=16)s.beginPath(),s.moveTo(8,e+12),s.lineTo(32,e),s.lineTo(56,e+12),s.lineTo(56,e+16),s.lineTo(32,e+4),s.lineTo(8,e+16),s.closePath(),s.fill()},brick:(s,e)=>{s.fillStyle="#7a3524",s.fillRect(0,0,64,64),s.fillStyle="#c9b8a4";for(let t=0;t<64;t+=16){s.fillRect(0,t,64,2);for(let i=t/16%2?0:16;i<64;i+=32)s.fillRect(i,t,2,16)}Qt(s,e,["#8d4130","#6a2c1d"],120)},ginger:(s,e)=>{s.fillStyle="#b56a2c",s.fillRect(0,0,64,64),Qt(s,e,["#9c5521","#c98040"],140),s.fillStyle="#fff",s.fillRect(0,0,64,3),s.fillRect(0,61,64,3)},gingerface:s=>{s.fillStyle="#b56a2c",s.fillRect(0,0,64,64),s.fillStyle="#fff",s.fillRect(16,20,8,8),s.fillRect(40,20,8,8),s.fillStyle="#2a1608",s.fillRect(19,23,3,3),s.fillRect(43,23,3,3),s.fillStyle="#fff",s.fillRect(14,42,36,4),s.fillRect(12,38,4,4),s.fillRect(48,38,4,4),s.fillStyle="#e8213a",s.fillRect(16,8,32,4)},pine:(s,e)=>{s.fillStyle="#1f7a3e",s.fillRect(0,0,64,64),Qt(s,e,["#176432","#2a9a50","#f2f8ff"],220)},gift:s=>{s.fillStyle="#d6203a",s.fillRect(0,0,64,64),s.fillStyle="#ffd23f",s.fillRect(28,0,8,64),s.fillRect(0,28,64,8)},coal:(s,e)=>{s.fillStyle="#1b1b22",s.fillRect(0,0,64,64),Qt(s,e,["#33333d","#0e0e12"],60)},fire:(s,e)=>{s.fillStyle="#ff7a1a",s.fillRect(0,0,64,64),Qt(s,e,["#ffd23f","#ff3b1a","#fff2a8"],300)},crate_orn:s=>{s.fillStyle="#c4202f",s.fillRect(0,0,64,64),s.fillStyle="#ffd23f",s.fillRect(0,0,64,6),s.fillRect(0,58,64,6),s.fillRect(0,0,6,64),s.fillRect(58,0,6,64),s.beginPath();for(let e=0;e<10;e++){let t=e*Math.PI/5-Math.PI/2,i=e%2?7:16;s.lineTo(32+Math.cos(t)*i,32+Math.sin(t)*i)}s.closePath(),s.fill()},crate_boom:s=>{s.fillStyle="#1f6f3a",s.fillRect(0,0,64,64),s.fillStyle="#ff5a1a",s.fillRect(0,0,64,6),s.fillRect(0,58,64,6),s.fillStyle="#fff",s.font="bold 22px monospace",s.fillText("BOOM",3,38)},crate_check:s=>{s.fillStyle="#2a58c8",s.fillRect(0,0,64,64),s.fillStyle="#ffd23f",s.fillRect(0,0,64,5),s.fillRect(0,59,64,5),s.beginPath(),s.moveTo(20,44),s.quadraticCurveTo(20,16,32,14),s.quadraticCurveTo(44,16,44,44),s.closePath(),s.fill(),s.fillRect(30,44,4,6)},crate_check_on:s=>{s.fillStyle="#34c759",s.fillRect(0,0,64,64),s.fillStyle="#fff",s.fillRect(0,0,64,5),s.fillRect(0,59,64,5),s.beginPath(),s.moveTo(20,44),s.quadraticCurveTo(20,16,32,14),s.quadraticCurveTo(44,16,44,44),s.closePath(),s.fill(),s.fillRect(30,44,4,6)},crate_shield:s=>{Ma(s,"#e8213a","#ffffff",8),s.fillStyle="#fff",s.fillRect(14,14,36,36),s.fillStyle="#1fae5a",s.fillRect(18,18,28,28)},crate_life:s=>{s.fillStyle="#17803a",s.fillRect(0,0,64,64),s.fillStyle="#fff",s.font="bold 28px monospace",s.fillText("+1",10,42),s.fillRect(0,0,64,4),s.fillRect(0,60,64,4)},shard:(s,e)=>{s.fillStyle="#bff0ff",s.fillRect(0,0,64,64),Qt(s,e,["#fff","#7fd2f5"],80)},baron:(s,e)=>{s.fillStyle="#6fb6ff",s.fillRect(0,0,64,64),Qt(s,e,["#c9f3ff","#3a86e0","#ffffff"],240)},toy:s=>{Ma(s,"#ffcc1a","#2a58c8",8)}};function Ea(s){let e=fc.get(s);if(e)return e;let t=yu[s]??yu.snow,i=document.createElement("canvas"),n=Math.max(64,ke.texRes);i.width=i.height=n;let r=i.getContext("2d",{willReadFrequently:!0});r.imageSmoothingEnabled=!1,r.scale(n/64,n/64);let a=Zf($f(s));t(r,a),r.setTransform(1,0,0,1,0,0);let o=r.getImageData(0,0,n,n),l=o.data;for(let c=0;c<l.length;c+=4){let h=(c>>2)%n,u=Math.floor((c>>2)/n),d=((h>>1)+(u>>1)&1?5:-5)+((h*7+u*3)%9<1?-6:0),p=(a()-.5)*16+d;l[c]+=p,l[c+1]+=p,l[c+2]+=p}return r.putImageData(o,0,0),e=new Dt(i),e.wrapS=e.wrapT=fn,e.colorSpace=ft,mc(e),fc.set(s,e),e}function Ta(s){let e=Ea(s).clone();return mc(e),e}function bu(s,e="#ffffff",t=512,i=128){let n=document.createElement("canvas");n.width=t,n.height=i;let r=n.getContext("2d"),a=Math.max(14,Math.min(46,Math.floor(t*.94/(Math.max(1,s.length)*.6))));r.font=`bold ${a}px "Trebuchet MS", "Segoe UI", sans-serif`,r.textAlign="center",r.textBaseline="middle",r.lineJoin="round",r.strokeStyle="rgba(8,10,40,0.95)",r.lineWidth=Math.max(5,a*.26),r.strokeText(s,t/2,i/2),r.fillStyle=e,r.fillText(s,t/2,i/2);let o=new Dt(n);return o.magFilter=Ut,o.minFilter=Ut,o.generateMipmaps=!1,o.colorSpace=ft,o}var gt={uRes:{value:new re(320,240)},uWobble:{value:0},uClay:{value:0},hd:!0,stopMotion:!1};function Sa(s){return gt.stopMotion?Math.floor(s*12)/12:s}var Jf=new Set(["ice","candy","mint","metal","shard","baron","toy","gift","ginger"]);function wa(s){return s.onBeforeCompile=e=>{e.uniforms.uRes=gt.uRes,e.uniforms.uWobble=gt.uWobble,e.uniforms.uClay=gt.uClay,e.vertexShader=`uniform vec2 uRes; uniform float uWobble; uniform float uClay;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        transformed += normal * (sin(position.x * 3.1 + position.y * 2.3) * sin(position.z * 2.7 + position.x * 1.7) + 0.5 * sin(position.y * 7.3 + position.z * 5.1)) * 0.035 * uClay;`).replace("#include <project_vertex>",`#include <project_vertex>
        { vec4 q = gl_Position; vec2 n = q.xy / q.w;
          vec2 sn = floor(n * 0.5 * uRes + 0.5) / (0.5 * uRes);
          q.xy = mix(n, sn, uWobble) * q.w; gl_Position = q; }`)},s.customProgramCacheKey=()=>"ps1",s}var Mn=new Map;function ne(s,e=16777215){let t=`L:${s}:${e}`,i=Mn.get(t);return i||(i=wa(Jf.has(s)?new da({map:Ea(s),color:e,flatShading:!gt.hd,shininess:14,specular:2761760}):new jt({map:Ea(s),color:e,flatShading:!gt.hd})),Mn.set(t,i)),i}function ce(s){let e=`F:${s}`,t=Mn.get(e);return t||(t=wa(new jt({color:s,flatShading:!gt.hd})),Mn.set(e,t)),t}function fe(s){let e=`B:${s}`,t=Mn.get(e);return t||(t=wa(new Ct({color:s})),t.color.multiplyScalar(2.6),Mn.set(e,t)),t}function Yi(s){return wa(s)}function Nt(s,e,t){let i=new he(s,e,t),n=i.attributes.uv,r=[[t,e],[t,e],[s,t],[s,t],[s,e],[s,e]];for(let a=0;a<6;a++)for(let o=0;o<4;o++){let l=a*4+o;n.setXY(l,n.getX(l)*r[a][0]/3,n.getY(l)*r[a][1]/3)}return i}function gc(s){gt.hd=s;for(let e of Mn.values()){let t=e;"flatShading"in t&&(t.flatShading=!s,t.needsUpdate=!0)}_u(s)}var Ra=class{constructor(e){A(this,"canvas",e);A(this,"renderer");A(this,"rt");A(this,"quad");A(this,"quadScene",new rs);A(this,"quadCam",new ss(-1,1,1,-1,0,1));A(this,"uniforms",{tDiffuse:{value:null},uRes:gt.uRes,uDither:{value:0},uLevels:{value:32},uHD:{value:1},uBloom:{value:.55},uTime:{value:0},uClay:gt.uClay});A(this,"style","hd");A(this,"width",960);A(this,"height",540);A(this,"aspect",16/9);A(this,"floatOk");this.renderer=new Qr({canvas:e,antialias:!1,powerPreference:"high-performance"}),this.renderer.setPixelRatio(1),this.renderer.shadowMap.enabled=ke.shadows,this.renderer.shadowMap.type=tc,this.floatOk=this.renderer.extensions.has("EXT_color_buffer_float")||this.renderer.extensions.has("EXT_color_buffer_half_float");let t=new Zt({uniforms:this.uniforms,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`
        uniform sampler2D tDiffuse; uniform vec2 uRes; uniform float uDither; uniform float uLevels;
        uniform float uHD; uniform float uBloom; uniform float uTime; uniform float uClay;
        float vnoise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); float a = fract(sin(dot(i, vec2(12.9898, 78.233))) * 43758.5453), b = fract(sin(dot(i + vec2(1.0, 0.0), vec2(12.9898, 78.233))) * 43758.5453), c2 = fract(sin(dot(i + vec2(0.0, 1.0), vec2(12.9898, 78.233))) * 43758.5453), d = fract(sin(dot(i + vec2(1.0, 1.0), vec2(12.9898, 78.233))) * 43758.5453); return mix(mix(a, b, f.x), mix(c2, d, f.x), f.y); }
        varying vec2 vUv;
        float bayer(vec2 p){
          int x = int(mod(p.x, 4.0)); int y = int(mod(p.y, 4.0));
          int i = x + y * 4;
          float m[16] = float[16](0.,8.,2.,10., 12.,4.,14.,6., 3.,11.,1.,9., 15.,7.,13.,5.);
          return m[i] / 16.0 - 0.5;
        }
        float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
        vec3 aces(vec3 x){ return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0); }
        void main(){
          float tilt = clamp(abs(vUv.y - 0.55) * 2.0 - 0.3, 0.0, 1.0) * uClay * 1.4;   // tilt-shift miniature focus
          vec3 c = tilt > 0.0 ? textureLod(tDiffuse, vUv, tilt * 2.6).rgb : texture2D(tDiffuse, vUv).rgb;
          if (uHD > 0.5) {
            if (uBloom > 0.0) {
              vec3 b = textureLod(tDiffuse, vUv, 2.0).rgb * 0.5
                     + textureLod(tDiffuse, vUv, 3.0).rgb * 0.8
                     + textureLod(tDiffuse, vUv, 4.0).rgb * 1.0
                     + textureLod(tDiffuse, vUv, 5.0).rgb * 0.8
                     + textureLod(tDiffuse, vUv, 6.0).rgb * 0.5;
              b /= 3.6;
              float l = dot(b, vec3(0.299, 0.587, 0.114));
              b *= smoothstep(0.55, 1.6, l);
              c += b * uBloom * 2.0;
            }
            c = aces(c * 0.8);
            float g = dot(c, vec3(0.299, 0.587, 0.114));
            c = mix(vec3(g), c, 1.06);                       // saturation
            c = mix(c, c * c * (3.0 - 2.0 * c), 0.28);       // contrast
            c *= vec3(1.07, 1.0, 0.93) * mix(vec3(1.04, 0.97, 1.06), vec3(1.0), smoothstep(0.0, 0.5, g)); // warm highlights, plum shadows
            c = c * 0.94 + vec3(0.035, 0.022, 0.03);      // lifted, soft blacks
            if (uClay > 0.5) {
              vec2 px = vUv * uRes;
              float fp = vnoise(px * 0.09) * 0.6 + vnoise(px * 0.31) * 0.4;        // fingerprint smudges
              float ridge = sin((px.x * 0.7 + px.y * 0.4 + fp * 14.0)) * 0.5 + 0.5;
              c *= 0.84 + fp * 0.3 + ridge * 0.05;
              c = mix(vec3(dot(c, vec3(0.299, 0.587, 0.114))), c, 1.12);
            }
            c = pow(c, vec3(1.0 / 2.2));
            vec2 q = vUv - 0.5;
            c *= mix(vec3(1.0), vec3(1.0, 0.92, 0.86), dot(q, q) * 1.6) * (1.0 - dot(q, q) * 0.7); // warm vignette
            float paper = hash(floor(vUv * uRes * 0.5)) - 0.5;      // fixed paper fibre
            c += paper / 45.0 + (hash(vUv * uRes + fract(uTime)) - 0.5) / 200.0; // film grain / anti banding
          } else {
            c = pow(clamp(c, 0.0, 1.0), vec3(1.0 / 2.2));
            float d = bayer(vUv * uRes) * uDither / uLevels;
            c = floor((c + d) * uLevels + 0.5) / uLevels;
          }
          gl_FragColor = vec4(c, 1.0);
        }`});this.quad=new P(new $t(2,2),t),this.quadScene.add(this.quad),this.resize(),addEventListener("resize",()=>this.resize())}setStyle(e){this.style=e,gc(e==="hd"),this.uniforms.uHD.value=e==="hd"?1:0,this.uniforms.uBloom.value=ke.bloom,this.resize()}applyQuality(){this.renderer.shadowMap.enabled=ke.shadows,this.renderer.shadowMap.type=ke.shadowSize>=2048?tc:$h,this.uniforms.uBloom.value=ke.bloom,gc(this.style==="hd"),this.resize()}resize(){let e=this.style==="hd",t=Math.max(1.2,Math.min(2.4,innerWidth/Math.max(1,innerHeight)));this.aspect=t;let i=Math.min(2,window.devicePixelRatio||1),n=matchMedia("(pointer: coarse)").matches||/[?&]touch=1/.test(location.search);this.height=e?Math.max(240,Math.min(n?1080:2160,Math.round(innerHeight*i*ke.ss))):240,this.width=Math.round(this.height*t),this.renderer.setSize(this.width,this.height,!1),gt.uRes.value.set(this.width,this.height),this.rt&&this.rt.dispose(),this.rt=new hi(this.width,this.height,{type:e&&this.floatOk?bn:_i,minFilter:e?ke.bloom>0?gi:Ut:_t,magFilter:e?Ut:_t,generateMipmaps:e&&ke.bloom>0,samples:e?Math.min(ke.msaa,this.renderer.capabilities.maxSamples):0,depthBuffer:!0});let r=this.canvas.style,a=Math.min(innerWidth,innerHeight*t);r.width=`${a}px`,r.height=`${a/t}px`,this.canvas.style.imageRendering=e?"auto":"pixelated"}setDither(e){this.uniforms.uDither.value=e?1:0}setWobble(e){gt.uWobble.value=e&&this.style==="ps1"?1:0}render(e,t,i=0){t.aspect=this.aspect,t.updateProjectionMatrix(),this.uniforms.uTime.value=i,this.renderer.setRenderTarget(this.rt),this.renderer.render(e,t),this.renderer.setRenderTarget(null),this.uniforms.tDiffuse.value=this.rt.texture,this.renderer.render(this.quadScene,this.quadCam)}};var Mu={left:["ArrowLeft","KeyA"],right:["ArrowRight","KeyD"],up:["ArrowUp","KeyW"],down:["ArrowDown","KeyS"],jump:["Space","KeyZ"],spin:["KeyJ","ShiftLeft","ShiftRight","KeyX"],roll:["KeyK","KeyC","ControlLeft","ControlRight"],pause:["Escape","KeyP"],retry:["KeyR"],confirm:["Enter","Space"]},Kf=Object.keys(Mu),Aa=class{constructor(){A(this,"down",new Set);A(this,"tapped",new Set);A(this,"cur",{});A(this,"prev",{});A(this,"x",0);A(this,"y",0);A(this,"touchX",0);A(this,"touchY",0);addEventListener("keydown",e=>{["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(e.code)&&e.preventDefault(),this.down.add(e.code),this.tapped.add(e.code)}),addEventListener("keyup",e=>this.down.delete(e.code)),addEventListener("blur",()=>this.down.clear())}setVirtual(e,t){t?(this.down.add(e),this.tapped.add(e)):this.down.delete(e)}update(){this.prev=this.cur;let e={};for(let a of Kf)e[a]=Mu[a].some(o=>this.down.has(o)||this.tapped.has(o));this.tapped.clear();let t=0,i=0,n=navigator.getGamepads?navigator.getGamepads():[];for(let a of n){if(!a)continue;let o=c=>Math.abs(c)<.2?0:c;t+=o(a.axes[0]??0),i-=o(a.axes[1]??0);let l=c=>!!a.buttons[c]?.pressed;l(14)&&(t-=1),l(15)&&(t+=1),l(12)&&(i+=1),l(13)&&(i-=1),e.jump=e.jump||l(0),e.confirm=e.confirm||l(0)||l(9),e.spin=e.spin||l(2)||l(3),e.roll=e.roll||l(1)||l(7)||l(5),e.pause=e.pause||l(9)}t+=this.touchX,i+=this.touchY,t+=(e.right?1:0)-(e.left?1:0),i+=(e.up?1:0)-(e.down?1:0);let r=Math.hypot(t,i);r>1&&(t/=r,i/=r),this.x=t,this.y=i,e.left=e.left||t<-.6,e.right=e.right||t>.6,e.up=e.up||i>.6,e.down=e.down||i<-.6,this.cur=e}consume(){this.prev={...this.cur}}held(e){return!!this.cur[e]}pressed(e){return!!this.cur[e]&&!this.prev[e]}};var Qf={hub:{bpm:84,wave:"sine",bassWave:"sine",root:0,box:!0,bells:!0,lead:[12,null,16,null,19,null,16,null,14,null,17,null,21,null,17,null,12,16,19,24,23,null,19,null,17,null,14,null,12,null,null,null],bass:[0,null,null,null,0,null,null,null,-3,null,null,null,-3,null,null,null,-5,null,null,null,-5,null,null,null,-7,null,null,null,0,null,null,null]},candy:{bpm:120,wave:"triangle",bassWave:"sine",root:2,box:!0,bells:!0,lead:[12,14,16,12,19,null,16,null,14,16,17,14,21,null,17,null,16,17,19,16,24,null,19,null,21,19,17,16,14,null,12,null],bass:[0,null,7,null,0,null,7,null,-3,null,4,null,-3,null,4,null,-5,null,2,null,-5,null,2,null,-7,null,0,null,-7,null,0,null]},chase:{bpm:168,wave:"sawtooth",bassWave:"square",root:-2,lead:[12,12,15,12,17,12,15,12,19,19,17,15,14,15,17,null,12,12,15,12,20,19,17,15,14,12,11,12,14,null,null,null],bass:[0,0,null,0,0,null,0,null,-2,-2,null,-2,-2,null,-2,null,-4,-4,null,-4,-4,null,-4,null,-5,-5,null,-5,-5,null,-5,null]},factory:{bpm:120,wave:"square",bassWave:"sawtooth",root:-5,lead:[12,null,12,15,null,12,null,10,12,null,12,15,null,17,null,15,12,null,12,15,null,12,null,10,8,null,10,null,12,null,null,null],bass:[0,null,0,null,0,null,0,0,-2,null,-2,null,-2,null,-2,-2,-4,null,-4,null,-4,null,-4,-4,-5,null,-5,null,-5,null,-7,null]},boss:{bpm:150,wave:"sawtooth",bassWave:"square",root:-4,lead:[12,null,15,null,18,null,15,null,12,null,15,null,19,18,15,null,11,null,14,null,17,null,14,null,11,14,17,20,19,null,18,null],bass:[0,0,null,0,0,null,0,0,0,0,null,0,-1,-1,null,-1,-2,-2,null,-2,-2,null,-2,-2,-4,-4,null,-4,-5,-5,-5,null]}},Ca=class{constructor(){A(this,"ctx",null);A(this,"master");A(this,"musicGain");A(this,"sfxGain");A(this,"volume",.6);A(this,"musicOn",!0);A(this,"track",null);A(this,"trackName","");A(this,"step",0);A(this,"nextTime",0);A(this,"timer",null);A(this,"tempo",1);A(this,"filter",null);A(this,"wind",null);A(this,"muted",!1);A(this,"fireTimer",null)}unlock(){if(!this.ctx){let e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx=new e,this.master=this.ctx.createGain(),this.musicGain=this.ctx.createGain(),this.sfxGain=this.ctx.createGain(),this.musicGain.gain.value=.22,this.sfxGain.gain.value=.5,this.filter=this.ctx.createBiquadFilter(),this.filter.type="lowpass",this.filter.frequency.value=2e4,this.musicGain.connect(this.filter),this.filter.connect(this.master),this.sfxGain.connect(this.master),this.master.connect(this.ctx.destination),this.applyVolume(),this.trackName&&this.music(this.trackName)}this.ctx.state==="suspended"&&this.ctx.resume()}applyVolume(){this.master&&(this.master.gain.value=this.volume),this.musicGain&&(this.musicGain.gain.value=this.musicOn?.22:0)}setVolume(e){this.volume=Math.max(0,Math.min(1,e)),this.applyVolume()}muffle(e){this.filter&&this.ctx&&this.filter.frequency.setTargetAtTime(e?500:2e4,this.ctx.currentTime,.05)}setTempo(e){this.tempo=e}toggleMute(){return this.muted=!this.muted,this.master&&(this.master.gain.value=this.muted?0:this.volume),this.muted}ambience(e){if(this.ctx){if(!this.wind){let t=this.ctx.sampleRate*2,i=this.ctx.createBuffer(1,t,this.ctx.sampleRate),n=i.getChannelData(0),r=0;for(let h=0;h<t;h++)r=r*.97+(Math.random()*2-1)*.03,n[h]=r*6;let a=this.ctx.createBufferSource();a.buffer=i,a.loop=!0;let o=this.ctx.createBiquadFilter();o.type="bandpass",o.frequency.value=500,o.Q.value=.6;let l=this.ctx.createOscillator();l.frequency.value=.12;let c=this.ctx.createGain();c.gain.value=250,l.connect(c),c.connect(o.frequency),l.start(),this.wind=this.ctx.createGain(),this.wind.gain.value=0,a.connect(o),o.connect(this.wind),this.wind.connect(this.master),a.start()}this.wind.gain.setTargetAtTime(e?.35:0,this.ctx.currentTime,.3)}}fire(e){this.fireTimer!==null&&(clearInterval(this.fireTimer),this.fireTimer=null),e&&(this.fireTimer=window.setInterval(()=>{if(!this.ctx||this.muted)return;let t=this.ctx.currentTime;Math.random()<.7&&this.noise(t,.02+Math.random()*.04,.05+Math.random()*.08,1800+Math.random()*2500),Math.random()<.15&&this.tone(120+Math.random()*60,t,.12,"sine",.05,this.sfxGain)},140))}setMusic(e){this.musicOn=e,this.applyVolume()}tone(e,t,i,n,r,a,o){if(!this.ctx)return;let l=this.ctx.createOscillator(),c=this.ctx.createGain();l.type=n,l.frequency.setValueAtTime(e,t),o&&l.frequency.exponentialRampToValueAtTime(Math.max(20,o),t+i),c.gain.setValueAtTime(1e-4,t),c.gain.exponentialRampToValueAtTime(r,t+.01),c.gain.exponentialRampToValueAtTime(1e-4,t+i),l.connect(c),c.connect(a),l.start(t),l.stop(t+i+.05)}noise(e,t,i,n=800){if(!this.ctx)return;let r=Math.floor(this.ctx.sampleRate*t),a=this.ctx.createBuffer(1,r,this.ctx.sampleRate),o=a.getChannelData(0);for(let u=0;u<r;u++)o[u]=(Math.random()*2-1)*(1-u/r);let l=this.ctx.createBufferSource();l.buffer=a;let c=this.ctx.createBiquadFilter();c.type="highpass",c.frequency.value=n;let h=this.ctx.createGain();h.gain.value=i,l.connect(c),c.connect(h),h.connect(this.sfxGain),l.start(e)}sfx(e,t=0){if(!this.ctx)return;let i=this.ctx.currentTime,n=this.sfxGain;switch(e){case"jump":this.tone(300,i,.16,"square",.3,n,640);break;case"double":this.tone(520,i,.14,"triangle",.35,n,900);break;case"spin":this.noise(i,.25,.5,1500),this.tone(500,i,.2,"sawtooth",.15,n,200);break;case"light":{let r=Math.pow(2,t*2/12);this.tone(988*r,i,.07,"square",.22,n),this.tone(1319*r,i+.06,.1,"square",.22,n);break}case"gift":[523,659,784,1047].forEach((r,a)=>this.tone(r,i+a*.07,.12,"triangle",.35,n));break;case"star":[523,659,784,1047,1319].forEach((r,a)=>this.tone(r,i+a*.09,.2,"triangle",.4,n));break;case"crate":this.noise(i,.25,.7,500),this.tone(160,i,.15,"square",.25,n,70);break;case"boom":this.noise(i,.6,1,100),this.tone(110,i,.5,"sawtooth",.4,n,30);break;case"fuse":this.tone(900,i,.08,"square",.15,n);break;case"bell":[1568,2093].forEach((r,a)=>this.tone(r,i+a*.1,.5,"sine",.35,n));break;case"hit":this.noise(i,.3,.8,300),this.tone(220,i,.3,"sawtooth",.3,n,60);break;case"die":[440,370,311,247,196].forEach((r,a)=>this.tone(r,i+a*.12,.2,"square",.3,n));break;case"stomp":this.tone(240,i,.12,"square",.35,n,110);break;case"hat":this.tone(700,i,.1,"triangle",.3,n,1e3);break;case"shield":this.tone(600,i,.3,"triangle",.3,n,1200);break;case"life":[523,659,784,1047,1319,1568].forEach((r,a)=>this.tone(r,i+a*.06,.14,"square",.25,n));break;case"portal":this.tone(200,i,.5,"sine",.4,n,1200);break;case"clear":[523,659,784,659,784,1047,1319].forEach((r,a)=>this.tone(r,i+a*.12,.25,"triangle",.4,n));break;case"shard":this.tone(1200,i,.2,"sawtooth",.15,n,400);break;case"slam":this.noise(i,.5,.9,80),this.tone(80,i,.4,"sine",.6,n,30);break;case"bossHurt":this.tone(300,i,.4,"sawtooth",.4,n,80),this.noise(i,.3,.5,400);break;case"menu":this.tone(660,i,.06,"square",.18,n);break;case"select":this.tone(880,i,.1,"square",.22,n);break;case"step":this.noise(i,.07,.1,900),this.noise(i+.03,.05,.06,2200);break;case"thud":this.tone(110,i,.12,"sine",.35,n,60),this.noise(i,.08,.15,400);break;case"boing":this.tone(200,i,.35,"sine",.5,n,900),this.tone(400,i+.05,.3,"triangle",.25,n,1400);break;case"crumble":this.noise(i,.5,.5,200),this.tone(90,i,.4,"sawtooth",.2,n,40);break;case"cocoa":[660,784,988].forEach((r,a)=>this.tone(r,i+a*.08,.2,"sine",.35,n));break;case"pound":this.tone(180,i,.25,"sawtooth",.4,n,40),this.noise(i+.02,.35,.7,120);break;case"combo":{let r=Math.min(t,10);[0,4,7].forEach((a,o)=>this.tone(523*Math.pow(2,(a+r)/12),i+o*.05,.12,"square",.22,n));break}case"ready":this.tone(440,i,.15,"square",.25,n),this.tone(660,i+.2,.25,"square",.3,n);break;case"back":this.tone(440,i,.07,"square",.18,n,300);break;case"sting":[220,233,220,196].forEach((r,a)=>this.tone(r,i+a*.18,.4,"sawtooth",.35,n)),this.noise(i,.8,.3,200);break;case"locked":this.tone(150,i,.2,"square",.3,n);break}}music(e){if(this.trackName=e??"",this.timer!==null&&(clearInterval(this.timer),this.timer=null),!e||!this.ctx){this.track=null;return}this.track=Qf[e]??null,this.step=0,this.nextTime=this.ctx.currentTime+.1,this.timer=window.setInterval(()=>this.schedule(),80)}schedule(){if(!this.ctx||!this.track)return;let e=this.track,t=60/(e.bpm*this.tempo)/2;for(;this.nextTime<this.ctx.currentTime+.25;){let i=this.step%e.lead.length,n=o=>261.63*Math.pow(2,(o+e.root)/12),r=e.lead[i],a=e.bass[i%e.bass.length];if(r!==null&&(this.tone(n(r),this.nextTime,t*(e.box?1.8:.9),e.wave,.35,this.musicGain),e.box&&this.tone(n(r)*2,this.nextTime,t*.9,"sine",.12,this.musicGain)),e.bells&&this.step%8===0)for(let o=0;o<3;o++)this.tone(3520+o*440,this.nextTime+o*.04,.18,"sine",.05,this.musicGain);a!==null&&this.tone(n(a-12),this.nextTime,t*1.6,e.bassWave,.5,this.musicGain),!e.box&&this.step%4===2&&this.tone(5e3,this.nextTime,.03,"square",.05,this.musicGain),this.nextTime+=t,this.step++}}};function em(){let s=document.createElement("canvas");s.width=s.height=64;let e=s.getContext("2d"),t=32,i=e.createRadialGradient(t,t,0,t,t,14);i.addColorStop(0,"rgba(255,255,255,1)"),i.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=i,e.fillRect(0,0,64,64),e.fillStyle="rgba(255,255,255,.95)",e.beginPath(),e.moveTo(t,2),e.lineTo(t+4,t-4),e.lineTo(62,t),e.lineTo(t+4,t+4),e.lineTo(t,62),e.lineTo(t-4,t+4),e.lineTo(2,t),e.lineTo(t-4,t-4),e.closePath(),e.fill();let n=new Dt(s);return n.colorSpace=ft,n}function tm(){let s=document.createElement("canvas");s.width=s.height=64;let e=s.getContext("2d");e.translate(32,32),e.strokeStyle="#fff",e.lineCap="round";for(let n=0;n<6;n++)e.save(),e.rotate(n*Math.PI/3),e.lineWidth=4,e.beginPath(),e.moveTo(0,0),e.lineTo(0,-26),e.stroke(),e.lineWidth=3,e.beginPath(),e.moveTo(0,-14),e.lineTo(-7,-21),e.moveTo(0,-14),e.lineTo(7,-21),e.stroke(),e.restore();let t=e.createRadialGradient(0,0,0,0,0,9);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(-32,-32,64,64);let i=new Dt(s);return i.colorSpace=ft,i}var Ia=class{constructor(e){A(this,"n",700);A(this,"pos",new Float32Array(this.n*3));A(this,"col",new Float32Array(this.n*3));A(this,"vel",new Float32Array(this.n*3));A(this,"life",new Float32Array(this.n));A(this,"next",0);A(this,"points");A(this,"snow");A(this,"snowBase");A(this,"S",2600);A(this,"snowN",400);for(let n=0;n<this.n;n++)this.pos[n*3+1]=-9999;let t=new Ke;t.setAttribute("position",new vt(this.pos,3)),t.setAttribute("color",new vt(this.col,3)),this.points=new Di(t,new Mi({size:.62,sizeAttenuation:!0,vertexColors:!0,map:em(),transparent:!0,depthWrite:!1,alphaTest:.02})),this.points.frustumCulled=!1,e.add(this.points),this.snowBase=new Float32Array(this.S*3);for(let n=0;n<this.S;n++)this.snowBase[n*3]=Math.random()*60-30,this.snowBase[n*3+1]=Math.random()*30,this.snowBase[n*3+2]=Math.random()*60-30;let i=new Ke;i.setAttribute("position",new vt(new Float32Array(this.S*3),3)),this.snow=new Di(i,new Mi({color:16777215,size:.46,sizeAttenuation:!0,map:tm(),transparent:!0,depthWrite:!1,opacity:.92,alphaTest:.02})),this.snow.frustumCulled=!1,e.add(this.snow)}setSnow(e){this.snowN=Math.min(this.S,e),this.snow.geometry.setDrawRange(0,this.snowN)}burst(e,t,i=10,n=5,r=3){let a=new ye(t);for(let o=0;o<i;o++){let l=this.next;this.next=(this.next+1)%this.n,this.pos[l*3]=e.x,this.pos[l*3+1]=e.y,this.pos[l*3+2]=e.z;let c=Math.random()*Math.PI*2,h=Math.random()*n;this.vel[l*3]=Math.cos(c)*h,this.vel[l*3+1]=Math.random()*n*.6+r,this.vel[l*3+2]=Math.sin(c)*h,this.col[l*3]=a.r,this.col[l*3+1]=a.g,this.col[l*3+2]=a.b,this.life[l]=.5+Math.random()*.6}}puff(e,t,i,n,r,a,o=16777215,l=.8){let c=this.next;this.next=(this.next+1)%this.n,this.pos[c*3]=e,this.pos[c*3+1]=t,this.pos[c*3+2]=i,this.vel[c*3]=n,this.vel[c*3+1]=r,this.vel[c*3+2]=a;let h=new ye(o);this.col[c*3]=h.r,this.col[c*3+1]=h.g,this.col[c*3+2]=h.b,this.life[c]=l}update(e,t,i){for(let a=0;a<this.n;a++){if(this.life[a]<=0){this.pos[a*3+1]=-9999;continue}this.life[a]-=e,this.vel[a*3+1]-=14*e,this.pos[a*3]+=this.vel[a*3]*e,this.pos[a*3+1]+=this.vel[a*3+1]*e,this.pos[a*3+2]+=this.vel[a*3+2]*e}this.points.geometry.attributes.position.needsUpdate=!0,this.points.geometry.attributes.color.needsUpdate=!0;let n=this.snow.geometry.attributes.position,r=(a,o,l)=>o+((a-o+l/2)%l+l)%l-l/2;for(let a=0;a<this.snowN;a++){let o=this.snowBase[a*3]+Math.sin(i*.6+a)*.8,l=this.snowBase[a*3+1]-i*(1+a%5*.2),c=this.snowBase[a*3+2];n.setXYZ(a,r(o,t.x,60),r(l,t.y+8,30),r(c,t.z,60))}n.needsUpdate=!0}};var Eu=[16726843,16765503,3932026,3912959,16739312];function Zi(s,e,t,i,n=1){let r=new Ve,a=new P(new me(.22,.32,1.2,8),ne("wood"));a.position.y=.6,r.add(a);for(let l=0;l<4;l++){let c=1.9-l*.38,h=1.7,u=new P(new Oe(c,h,12),ne("pine"));u.position.y=1.5+l*1,r.add(u);let d=new P(new Oe(c*.78,h*.55,12),ne("snow"));d.position.y=1.5+l*1+h*.3,r.add(d)}for(let l=0;l<16;l++){let c=new P(new Ae(.1,6,5),fe(Eu[l%5])),h=l*2.4,u=1.2+l%4*.85,d=1.55-(u-1.2)*.34;c.position.set(Math.cos(h)*d*.8,u,Math.sin(h)*d*.8),r.add(c)}let o=new P(new nt(.34),fe(16765503));return o.position.y=5.3,o.scale.y=1.3,r.add(o),r.position.set(e,t,i),r.scale.setScalar(n),s.add(r),r}function En(s,e,t,i,n=3,r="candy"){let a=new Ve,o=new P(new me(.22,.22,n,6),ne(r));o.position.y=n/2,a.add(o);let l=new P(new at(.5,.22,5,8,Math.PI),ne(r));return l.position.set(.5,n,0),a.add(l),a.position.set(e,t,i),s.add(a),a}function Ys(s,e,t,i,n=14032954,r=1){let a=new Ve,o=new P(new he(1,.8,1),ce(n));o.position.y=.4,a.add(o);let l=new P(new he(1.04,.84,.18),ce(16765503));l.position.y=.4,a.add(l);let c=new P(new he(.18,.84,1.04),ce(16765503));return c.position.y=.4,a.add(c),a.position.set(e,t,i),a.scale.setScalar(r),s.add(a),a}function $i(s,e,t,i,n=0){let r=new Ve,a=new P(new he(5,3,4),ne("wood"));a.position.y=1.5,r.add(a);let o=new P(new Oe(4,2,4),ne("snow"));o.rotation.y=Math.PI/4,o.position.y=4,r.add(o);let l=new P(new he(.9,1.6,.1),ce(11739183));l.position.set(0,.8,2.02),r.add(l);for(let h of[-1.6,1.6]){let u=new P(new he(.9,.9,.1),fe(16769162));u.position.set(h,1.8,2.02),r.add(u)}let c=new P(new he(.8,1.6,.8),ne("brick"));return c.position.set(1.4,4.4,-.8),r.add(c),r.position.set(e,t,i),r.rotation.y=n,s.add(r),r}function Zs(s,e,t,i){let n=new Ve,r=new P(new me(.08,.1,3,5),ne("candy"));r.position.y=1.5,n.add(r);let a=new P(new he(.35,.35,.35),fe(16773280));return a.position.y=3.1,n.add(a),n.position.set(e,t,i),s.add(n),n}function ei(s,e="#ffffff",t=6){let i=new gn(new Xi({map:bu(s,e),transparent:!0,depthWrite:!1}));return i.scale.set(t,t/4,1),i}function xc(s,e,t,i=10,n=.8){for(let r=0;r<=i;r++){let a=r/i,o=new P(new he(.16,.16,.16),fe(Eu[r%5]));o.position.lerpVectors(e,t,a),o.position.y-=Math.sin(a*Math.PI)*n,s.add(o)}}function Ei(s,e,t,i,n=14,r=90){let a=ce(i);for(let l=0;l<2;l++)for(let c=0;c<n;c++){let h=c/n*Math.PI*2+.3+l*.22,u=r+l*45+c%3*14,d=26+l*16+c*37%19,p=16+c%4*4+l*6,f=new P(new Oe(p,d,6),l?ce(new ye(i).multiplyScalar(.75).getHex()):a);f.position.set(e+Math.cos(h)*u,d/2-14,t+Math.sin(h)*u),s.add(f);let x=new P(new Oe(p*.46,d*.4,6),ne("snow"));x.position.set(f.position.x,f.position.y+d*.31,f.position.z),s.add(x)}let o=ce(997932);for(let l=0;l<46;l++){let c=l/46*Math.PI*2+l%3*.05,h=r*.62+l%5*6,u=new P(new Oe(3+l%3,10+l%4*2,7),o);u.position.set(e+Math.cos(c)*h,-9,t+Math.sin(c)*h),s.add(u)}}function Ti(s,e,t=0,i=0,n="snow"){let r=Ta(n);r.repeat.set(150,150);let a=new P(new $t(500,500),Yi(new jt({map:r})));return a.rotation.x=-Math.PI/2,a.position.set(t,e,i),a.name="ground",s.add(a),a}function Tu(s,e,t,i,n=1,r=0){let a=new Ve,o=ne("snow"),l=new P(new Ae(.6,7,5),o);l.position.y=.6;let c=new P(new Ae(.45,7,5),o);c.position.y=1.35;let h=new P(new Ae(.34,7,5),o);h.position.y=1.9;let u=new P(new Oe(.07,.35,4),ce(16742938));u.rotation.x=Math.PI/2,u.position.set(0,1.9,.42);let d=new P(new me(.25,.28,.45,7),ce(1776418));d.position.y=2.3;let p=new P(new at(.33,.09,4,7),ne("mint"));return p.rotation.x=Math.PI/2,p.position.y=1.62,a.add(l,c,h,u,d,p),a.position.set(e,t,i),a.scale.setScalar(n),a.rotation.y=r,s.add(a),a}function Su(s,e,t,i,n=3,r=1,a=3){let o=new P(new Ae(1,8,5),ne("snow"));return o.scale.set(n,r,a),o.position.set(e,t-r*.35,i),s.add(o),o}function vc(s,e,t,i,n,r=1){let a=new P(new Ae(1,7,5,0,Math.PI*2,0,Math.PI/2),ce(n));return a.scale.setScalar(r),a.position.set(e,t,i),s.add(a),a}function yc(s,e,t,i,n=4,r="candy"){let a=new Ve,o=new P(new me(.1,.1,n,5),ce(16053492));o.position.y=n/2,a.add(o);let l=new P(new me(1.1,1.1,.25,10),ne(r));return l.rotation.x=Math.PI/2,l.position.y=n+.8,a.add(l),a.position.set(e,t,i),s.add(a),a}var cs=class cs{constructor(){A(this,"pos",[]);A(this,"nor",[]);A(this,"col",[]);A(this,"count",0)}add(e,t,i,n,r,a=0,o=0,l=0,c=1,h=1,u=1){let d=e.index?e.toNonIndexed():e,p=new De().compose(new b(t,i,n),new Yt().setFromEuler(new Wt(a,o,l)),new b(c,h,u));d.applyMatrix4(p);let f=d.attributes.position.array,x=d.attributes.normal.array,m=new ye(r);for(let g=0;g<f.length;g++)this.pos.push(f[g]),this.nor.push(x[g]);for(let g=0;g<f.length/3;g++)this.col.push(m.r,m.g,m.b);this.count++,d!==e&&e.dispose(),d.dispose()}box(e,t,i,n,r,a,o,l=0,c=0,h=0){this.add(new he(e,t,i),n,r,a,o,h,l,c)}cyl(e,t,i,n,r,a,o,l=6,c=0,h=0){this.add(new me(e,t,i,l),n,r,a,o,c,0,h)}cone(e,t,i,n,r,a,o=5,l=0,c=0){this.add(new Oe(e,t,o),i,n,r,a,l,0,c)}sph(e,t,i,n,r,a=1,o=6){this.add(new Ae(e,o,Math.max(3,o-2)),t,i,n,r,0,0,0,1,a,1)}tor(e,t,i,n,r,a,o=Math.PI/2,l=12){this.add(new at(e,t,5,l),i,n,r,a,o,0,0)}oct(e,t,i,n,r){this.add(new nt(e),t,i,n,r)}build(e=!1){if(!this.count||!e&&ke.detail<.3)return null;let t=new Ke,i=this.pos.slice();for(let r=0;r<i.length;r+=3){let a=Math.round(i[r]*40)*73856093^Math.round(i[r+1]*40)*19349663^Math.round(i[r+2]*40)*83492791,o=l=>((Math.imul(a^l,2654435761)>>>0)%1e3/1e3-.5)*.014;i[r]+=o(1),i[r+1]+=o(2),i[r+2]+=o(3)}t.setAttribute("position",new Re(i,3)),t.setAttribute("normal",new Re(this.nor,3)),t.setAttribute("color",new Re(this.col,3)),cs.mat||(cs.mat=Yi(new jt({vertexColors:!0,flatShading:!0})));let n=new P(t,cs.mat);return n.name="detail",n}};A(cs,"mat",null);var Fe=cs,wu=()=>Math.max(.12,ke.detail),hs=7,Pe=()=>(hs=hs*16807%2147483647,hs/2147483647);function Ji(s,e,t,i){let n=Math.max(1,Math.round(s/t)),r=Math.max(1,Math.round(e/t));for(let a=0;a<=n;a++){let o=-s/2+a/n*s;i(o,e/2,0,0),i(o,-e/2,0,1)}for(let a=1;a<r;a++){let o=-e/2+a/r*e;i(s/2,o,1,2),i(-s/2,o,1,3)}}function Ru(s,e,t,i){let n=new Fe,r=t/2,a=wu();hs=Math.floor(e*131+i*71+t*13)+3;let o=.9/Math.min(2,a+.3),l=e*i>6;switch(s){case"snow":case"roof":{Ji(e,i,o*1.4,(c,h,u)=>{let d=.12+Pe()*.16;n.sph(d,c,r+.02,h,Pe()<.5?16777215:15135487,.6)});for(let c=0;c<Math.min(40,e*i*.2*a);c++)n.sph(.05+Pe()*.07,(Pe()-.5)*e,r+.05,(Pe()-.5)*i,16777215,.5);if(s==="roof")for(let c=0;c<Math.min(18,i/.6);c++)n.box(e*.96,.06,.08,0,r+.03,-i/2+(c+.5)*(i/Math.min(18,i/.6)),12109016);for(let c of[-1,1])for(let h of[-1,1])n.sph(.18,c*(e/2),-r*.2,h*(i/2),14412280,.8);break}case"ice":{Ji(e,i,o*1.2,(c,h)=>{Pe()<.6&&n.cone(.05+Pe()*.07,.25+Pe()*.5,c,r+.15,h,Pe()<.5?13627391:10475775,4)});for(let c=0;c<Math.min(20,e*i*.15*a);c++)n.box(.04,.02,.5+Pe()*1.2,(Pe()-.5)*(e-1),r+.01,(Pe()-.5)*(i-1),8372200,Pe()*3);for(let c=0;c<Math.min(14,e*i*.1*a);c++)n.oct(.05+Pe()*.05,(Pe()-.5)*e,r+.08,(Pe()-.5)*i,16777215);break}case"candy":case"mint":{let c=s==="candy"?[16726876,16777215]:[3791242,16777215],h=0;Ji(e,i,.55,(u,d,p)=>{n.box(p?.14:.3,.14,p?.3:.14,u,r+.05,d,c[h++%2])});for(let u=0;u<Math.min(60,e*i*.35*a);u++)n.box(.07,.04,.16,(Pe()-.5)*(e-.5),r+.03,(Pe()-.5)*(i-.5),[16751288,16769162,10143999,13146879][u%4],Pe()*6);for(let u of[-1,1])for(let d of[-1,1])n.sph(.26,u*(e/2-.1),r+.1,d*(i/2-.1),c[0],1,7);for(let u=0;u<Math.min(8,e/.8);u++)n.sph(.13,-e/2+.4+u*.8,-r+.05,i/2+.05,16769162,1.2,5);break}case"wood":{for(let c=1;c<Math.min(14,i/.6);c++)n.box(e*.98,.03,.04,0,r+.015,-i/2+c*(i/Math.min(14,i/.6)),4860948);Ji(e,i,1.3,(c,h)=>n.cyl(.05,.05,.05,c,r+.03,h,2763312,5));for(let c of[-1,1])for(let h of[-1,1])n.box(.22,t+.2,.22,c*(e/2-.1),0,h*(i/2-.1),5911576);for(let c of[-1,1])n.box(e,.14,.1,0,-r-.06,c*(i/2),4860948);for(let c=0;c<Math.min(12,e*i*.25);c++)n.box(.18+Pe()*.2,.02,.03,(Pe()-.5)*e,r+.02,(Pe()-.5)*i,6964516,Pe()*6);break}case"metal":case"conv":{let c=0;Ji(e,i,.5,(h,u,d)=>{n.box(d?.12:.26,.05,d?.26:.12,h,r+.03,u,c++%2?1381658:16762394)}),Ji(e,i,1,(h,u)=>n.cyl(.07,.07,.05,h*.94,r+.06,u*.94,11844811,6));for(let h of[-1,1])for(let u of[-1,1])n.box(.3,t+.1,.3,h*(e/2-.1),0,u*(i/2-.1),4871528);if(l)for(let h=0;h<Math.min(5,e/2);h++)n.cyl(.08,.08,i*.95,-e/2+(h+.5)*(e/Math.min(5,e/2)),-r-.12,0,6978198,6,Math.PI/2);for(let h=0;h<Math.min(6,e*i*.05*a);h++)n.box(.4,.03,.4,(Pe()-.5)*(e-1),r+.02,(Pe()-.5)*(i-1),3818840);break}case"brick":{let c=0;Ji(e,i,.6,(h,u,d)=>n.box(d?.34:.5,.14,d?.5:.34,h,r+.05,u,c++%3?9059626:10767154));for(let h=0;h<Math.min(20,e*i*.15*a);h++)n.box(.4,.03,.2,(Pe()-.5)*e,r+.02,(Pe()-.5)*i,6958108,Pe()*6);for(let h of[-1,1])for(let u of[-1,1])n.box(.4,.2,.4,h*(e/2-.1),r+.1,u*(i/2-.1),12895428);break}case"ginger":{let c=0;Ji(e,i,.5,(h,u)=>n.sph(.1,h,r+.03,u,16774376,.7));for(let h=0;h<Math.min(30,e*i*.3*a);h++)n.sph(.1,(Pe()-.5)*(e-.5),r+.05,(Pe()-.5)*(i-.5),[16726876,3791242,16765503,3912959][c++%4],.7,5);for(let h=0;h<Math.min(8,i/.7);h++)n.box(e*.9,.03,.05,0,-r*.2,-i/2+.3+h*.7,16774376);break}}return n.build()}function Au(s,e){let t=new Fe,i=e/2+.02,n=11844811,r=3816004;for(let a of[-1,1])for(let o of[-1,1])for(let l of[-1,1])t.box(.22,.22,.22,a*i,o*i,l*i,n),t.cyl(.04,.04,.05,a*i*1.1,o*i*1.1,l*i*1.1,r,5);for(let a of[-1,1])for(let o of[-1,1])t.box(e,.09,.09,0,a*i,o*i,n);for(let a of[-1,1])for(let o of[-1,1])t.box(.09,e,.09,a*i,0,o*i,n);for(let a of[-1,1])for(let o of[-1,1])t.box(.09,.09,e,a*i,o*i,0,n);for(let a of[-1,1])for(let o=0;o<4;o++)t.box(.03,.03,.02,a*i,-.4+o*.27,.5,r),t.box(.02,.03,.03,.5,-.4+o*.27,a*i,r);if(s==="boom"){for(let a=0;a<3;a++)t.cyl(.07,.07,.4,-.2+a*.2,e/2+.2,0,14032954,6);t.cyl(.015,.015,.3,0,e/2+.5,0,2236962,4),t.sph(.05,0,e/2+.68,0,16755234,1,5)}else if(s==="orn")for(let[a,o,l]of[[-.3,-.3,16726876],[.3,.3,16765503],[.3,-.3,3912959],[-.3,.3,3932026]])t.sph(.12,a,e/2+.12,o,l,1,7),t.cyl(.04,.04,.06,a,e/2+.26,o,16765503,5);else s==="shield"?(t.cone(.3,.3,0,e/2+.2,0,3782911,6),t.tor(.28,.04,0,e/2+.05,0,16777215)):s==="life"?(t.sph(.15,-.13,e/2+.15,0,16726876,1,7),t.sph(.15,.13,e/2+.15,0,16726876,1,7),t.cone(.28,.3,0,e/2+.05,0,16726876,4,Math.PI,0)):s==="check"&&(t.cyl(.04,.04,.5,0,e/2+.25,0,16765503,5),t.sph(.1,0,e/2+.52,0,16765503,1,6));return t.build()}function Cu(){let s=new Fe;for(let e=0;e<6;e++)s.tor(.26,.035,0,.26+e*.07,0,15265272);for(let e=0;e<8;e++){let t=e/8*Math.PI*2;s.cyl(.04,.04,.06,Math.cos(t)*.62,.27,Math.sin(t)*.62,16765503,5),s.box(.14,.06,.04,Math.cos(t)*.55,.7,Math.sin(t)*.55,e%2?16777215:16726876,-t)}return s.tor(.72,.05,0,.27,0,16765503),s.build()}function Iu(){let s=new Fe;for(let e of[-2.2,2.2]){for(let t=0;t<10;t++)s.cyl(.33,.33,.25,e,.25+t*.5,0,t%2?16777215:16726876,6);s.sph(.45,e,5.1,0,16765503,1,8),s.cyl(.5,.55,.3,e,.1,0,5921384,7);for(let t=0;t<5;t++)s.sph(.12,e+(t%2?.3:-.3),.5+t*.9,.25,[16726876,16765503,3932026,3912959,16739312][t],1,5)}for(let e=0;e<14;e++){let t=-2.4+e*.37;s.box(.3,.3,.1,t,4.7-Math.abs(Math.sin(e*.45))*.1,.35,e%2?16777215:14032954),s.sph(.1,t,4.5,.4,[16726876,16765503,3932026,3912959][e%4],1,5)}for(let e=0;e<24;e++){let t=e/24*Math.PI*2;s.oct(.08,Math.cos(t)*.9,6+Math.sin(t)*.9,.1,16770688)}return s.build()}function Pu(s){hs=99;let e=new Fe;for(let t=0;t<70*Math.min(2,wu()+.4);t++){let i=Pe()*2-1,n=Pe()*Math.PI*2,r=Math.sqrt(1-i*i),a=r*Math.cos(n)*s,o=i*s,l=r*Math.sin(n)*s;e.cone(.18+Pe()*.3,.6+Pe()*.9,a*1.02,o*1.02,l*1.02,Pe()<.5?15267071:12572914,5,0,0)}for(let t=0;t<24;t++){let i=Pe()*2-1,n=Pe()*6.28,r=Math.sqrt(1-i*i);e.sph(.2+Pe()*.3,r*Math.cos(n)*s*.99,i*s*.99,r*Math.sin(n)*s*.99,6969930,.8,5)}return e.build()}function Lu(s,e,t,i){hs=Math.floor(e*17+i*7)+5;let n=new Fe;if(s==="fire"){for(let r=0;r<5;r++)n.cyl(.14,.14,Math.max(e,i)*.9,0,.1+r%2*.12,0,3810328,6,Math.PI/2,r*.6);for(let r=0;r<14;r++)n.oct(.04+Pe()*.05,(Pe()-.5)*e,.3+Pe()*t,(Pe()-.5)*i,Pe()<.5?16765503:16742938);for(let r=0;r<8;r++)n.sph(.18+Pe()*.12,(Pe()-.5)*e*1.2,.05,(Pe()-.5)*i*1.2,2763312,.6,5)}else if(s==="spike"){n.box(e+.3,.12,.8,0,.02,0,6978198);let r=Math.max(2,Math.floor(e/.4));for(let a=0;a<r;a++)n.cone(.1,t*(.3+Pe()*.25),-e/2+(a+.5)*(e/r),t*.18,(Pe()-.5)*.5,14677247,4);for(let a=0;a<r/2;a++)n.cyl(.04,.04,.05,-e/2+a*(e/(r/2)),.1,.35,12634328,5)}else{for(let a=0;a<6;a++)n.cyl(.1,.1,.04,(a%3-1)*e*.35,t/2+.03,(a<3?-1:1)*i*.3,16765503,6);let r=0;for(let a=-e/2+.25;a<e/2;a+=.5)n.box(.25,.05,i+.05,a,-t/2+.2,0,r++%2?1381658:16762394)}return n.build()}function Uu(){let i=new Fe;i.sph(.62,0,.95,0,15764004,1.05,10),i.sph(.45,0,.85,.28,16773336,.95,8);for(let u=0;u<5;u++){let d=.55+u*.2;i.box(.04,.13,.5,-.6+Math.abs(u-2)*.03,d,0,2759186,0,.35-u*.05),i.box(.04,.13,.5,.6-Math.abs(u-2)*.03,d,0,2759186,0,-.35+u*.05)}i.sph(.5,0,1.75,.08,15764004,.95,10),i.sph(.26,0,1.6,.42,16773336,.8,8),i.sph(.07,0,1.68,.64,14700650,.8,6),i.box(.02,.1,.02,0,1.58,.62,2759186);for(let u of[-1,1])i.sph(.1,u*.2,1.88,.45,1118488,1,6),i.sph(.03,u*.18,1.91,.54,16777215,1,4),i.cyl(.015,.015,.08,u*.2,1.88,.52,13619151,4,Math.PI/2),i.sph(.17,u*.34,2.18,0,15764004,1,6),i.sph(.1,u*.34,2.16,.06,16098992,.9,5),i.box(.05,.01,.35,u*.18,1.52,.55,2759186,u*.3),i.box(.06,.28,.06,u*.78,1,.1,15764004,0,u*.4),i.sph(.14,u*.84,.82,.12,16773336,1,6),i.box(.03,.01,.3,u*.3,2.04,.4,2759186,0,0,.4*u);for(let u=0;u<3;u++)i.box(.3-u*.05,.05,.03,0,2+u*.05,.3-u*.08,2759186);for(let u=0;u<6;u++)i.cyl(.04,.04,.02,-.3+u*.12,.62,.52,15259312,5,Math.PI/2);let n=new Fe;for(let u=0;u<6;u++)n.sph(.12-u*.008,0,.9+u*.12,-.7-u*.1,u%2?2759186:15764004,1,6);i.sph(.1,0,1.55,-.55,15764004,1,5);let r=new Fe;r.box(.22,.14,.06,-.14,1.35,.38,14032954),r.box(.22,.14,.06,.14,1.35,.38,14032954),r.sph(.06,0,1.35,.4,16765503,1,5);let a=new Fe,o=new Fe;for(let[u,d]of[[a,-1],[o,1]]){u.sph(.2,d*.3,.3,0,15764004,1.1,7),u.sph(.22,d*.3,.1,.1,16773336,.6,7);for(let p=-1;p<=1;p++)u.sph(.05,d*.3+p*.08,.08,.28,2759186,1,4)}let l=i.build(!0),c=n.build(!0),h=r.build(!0);return l&&(c&&l.add(c),h&&l.add(h)),{body:l,legA:a.build(!0),legB:o.build(!0)}}function Du(){let s=new Fe,e=new Fe,t=9059370,i=16765503;s.box(1,.7,1,0,.35,0,t);for(let a of[-1,1])for(let o of[-1,1])s.box(.14,.72,.14,a*.5,.36,o*.5,i),s.sph(.08,a*.5,.74,o*.5,16777215,1,5);for(let a=0;a<5;a++)s.box(.12,.12,.04,-.4+a*.2,.35,.51,a%2?3912959:16726876);s.box(.9,.06,.9,0,.72,0,5907480),s.box(.2,.1,.06,.62,.45,0,12634328),s.cyl(.04,.04,.12,.7,.45,0,12634328,5,0,Math.PI/2);for(let a=0;a<9;a++)e.tor(.2,.03,0,.8+a*.1,0,13160672,Math.PI/2,8);e.cyl(.26,.32,.5,0,1.9,0,16726876,8);for(let a=0;a<3;a++)e.sph(.06,0,1.78+a*.16,.31,[16765503,3912959,3932026][a],1,5);e.tor(.3,.1,0,2.2,0,16777215,Math.PI/2,10),e.sph(.4,0,2.62,0,16770768,1,10),e.sph(.12,0,2.58,.38,16722474,1,6);for(let a of[-1,1])e.sph(.09,a*.16,2.72,.34,16777215,1,6),e.sph(.045,a*.16,2.72,.42,1118488,1,5),e.box(.2,.04,.04,a*.16,2.88,.34,3912959,0,a*.3),e.sph(.22,a*.46,2.75,0,[16726876,3912959][a<0?0:1],1,7),e.sph(.1,a*.22,2.5,.32,16747168,.8,5),e.box(.1,.36,.1,a*.4,1.95,0,16726876,0,a*-.5),e.sph(.12,a*.5,1.78,0,16777215,1,6);e.box(.36,.06,.04,0,2.38,.36,14032954);for(let a=0;a<5;a++)e.box(.04,.04,.03,-.12+a*.06,2.4,.37,16777215);e.cone(.3,.55,0,3.2,0,3912959,7);for(let a=0;a<4;a++)e.tor(.2-a*.04,.025,0,3+a*.12,0,16765503,Math.PI/2,8);e.sph(.1,0,3.5,0,16726876,1,6);let n=s.build(!0),r=e.build(!0);return r&&(r.name="pop"),{body:n,legA:null,legB:null,extra:r}}function Nu(){let i=new Fe;i.sph(1,0,1.7,0,15332091,1.15,10),i.sph(.8,0,1.4,.2,13228522,1,8);for(let a=0;a<26;a++){let o=a*2.4,l=a*37%17/17;i.cone(.17,.5,Math.cos(o)*.95*(1-l*.2),.9+l*1.7,Math.sin(o)*.9*(1-l*.2),a%2?15332091:13228522,4,Math.sin(o)*.9,-Math.cos(o)*.9)}i.sph(.62,0,2.95,.12,15332091,.95,10),i.box(.7,.35,.4,0,2.75,.58,9071194),i.box(.5,.1,.1,0,2.62,.78,16777215);for(let a=0;a<6;a++)i.cone(.05,.22,-.2+a*.08,2.52,.78,16774880,4,Math.PI);i.sph(.13,0,2.9,.78,1450030,.9,6);for(let a of[-1,1]){i.sph(.12,a*.26,3.1,.62,16777215,1,6),i.sph(.07,a*.26,3.1,.7,16722474,1,5),i.box(.34,.07,.07,a*.26,3.28,.66,1450030,0,a*.4),i.cone(.16,.9,a*.52,3.55,.05,14207136,6,0,-a*.5),i.cone(.1,.4,a*.74,3.95,.05,14207136,5,0,-a*.9),i.sph(.4,a*1.15,2.1,.1,15332091,1.4,8),i.sph(.35,a*1.25,1.35,.25,13228522,1.3,8);for(let o=-1;o<=1;o++)i.cone(.07,.4,a*1.28+o*.12,.85,.5,16774880,4,Math.PI);i.cone(.1,.35,a*.5,3.35,.45,13228522,4)}let n=new Fe,r=new Fe;for(let[a,o]of[[n,-1],[r,1]]){a.sph(.42,o*.5,.5,0,15332091,1.2,8),a.sph(.4,o*.5,.18,.2,13228522,.6,7);for(let l=-1;l<=1;l++)a.cone(.06,.25,o*.5+l*.14,.12,.55,16774880,4,Math.PI/2)}return{body:i.build(!0),legA:n.build(!0),legB:r.build(!0)}}function Hu(){let n=new Fe;n.box(1.9,.12,.14,0,.1,.4,6963232),n.box(1.9,.12,.14,0,.1,-.4,6963232);for(let o of[-1,1])n.cone(.08,.4,o*.95,.22,.4,6963232,5,0,o*-1.2),n.cone(.08,.4,o*.95,.22,-.4,6963232,5,0,o*-1.2);for(let[o,l]of[[-.55,.28],[.55,.28],[-.55,-.28],[.55,-.28]])n.cyl(.07,.05,.9,o,.6,l,11564863,6,0,(o>0?-1:1)*.12);n.sph(.6,0,1.3,0,11564863,.75,9),n.box(1.5,.12,.7,0,1,0,14032954),n.box(1.5,.05,.72,0,1,0,16765503),n.box(.34,.9,.3,.7,1.85,0,11564863,0,-.35),n.sph(.3,1,2.35,0,11564863,1,8),n.box(.5,.28,.3,1.3,2.2,0,11564863,0,-.2),n.sph(.07,1.5,2.2,.12,1118488,1,5),n.sph(.08,1.05,2.5,.27,1118488,1,5),n.sph(.08,1.05,2.5,-.27,1118488,1,5),n.cone(.09,.3,.85,2.7,.1,11564863,4),n.cone(.09,.3,.85,2.7,-.1,11564863,4);for(let o=0;o<6;o++)n.box(.1,.3,.2,.55+o*.07-.1,2.5-o*.2,0,16049072,0,-.35);for(let o=0;o<5;o++)n.cone(.07,.4,-.75-o*.04,1.4-o*.12,0,16049072,4,0,1.5);n.box(.1,.5,.05,.9,2.05,.3,14032954),n.tor(.1,.03,1.2,2.3,0,16765503,0),n.cyl(.04,.04,.7,.15,1.12,0,12634328,5,Math.PI/2);let r=new Fe,a=new Fe;return{body:n.build(!0),legA:r.build(!0),legB:a.build(!0)}}function Ou(){let n=new Fe;n.sph(.7,0,1,0,3126122,1,10),n.sph(.55,0,.95,.25,16769162,1,8);for(let o=0;o<6;o++)n.box(.55,.05,.04,0,.5+o*.16,.78-Math.abs(o-2.5)*.06,14203744);n.sph(.46,0,1.9,.2,3126122,.95,9),n.box(.5,.3,.45,0,1.75,.65,1935951),n.sph(.05,-.12,1.77,.9,1118488,1,4),n.sph(.05,.12,1.77,.9,1118488,1,4);for(let o=0;o<6;o++)n.cone(.04,.12,-.15+o*.06,1.6,.85,16777215,4,Math.PI);for(let o of[-1,1]){n.sph(.11,o*.22,2.05,.5,16769162,1,6),n.sph(.06,o*.22,2.05,.58,1118488,1,5),n.cone(.1,.5,o*.25,2.5,.05,16049072,5,0,-o*.3),n.box(.04,.9,.7,o*.85,1.55,-.25,14032954,0,o*.4,.2),n.box(.04,.5,.5,o*1.25,1.95,-.25,16738940,0,o*.7,.2),n.tor(.18,.03,o*.85,1.55,-.25,16774376,0,8),n.sph(.18,o*.82,1,.25,3126122,1,6);for(let l=-1;l<=1;l++)n.cone(.03,.14,o*.82+l*.07,.85,.42,16774376,4,Math.PI/2)}for(let o=0;o<8;o++)n.cone(.1,.26,0,1.75-o*.18,-.55-o*.05,o%2?14032954:16765503,4,-.5);for(let o=0;o<7;o++)n.sph(.22-o*.025,0,.5-o*.03,-.75-o*.28,3126122,.9,6);n.cone(.12,.3,0,.4,-2.6,14032954,4,-1.5),n.cyl(.03,.03,.25,0,1.5,.9,7829367,4,Math.PI/2),n.sph(.08,0,1.45,1.05,16742938,1,5);let r=new Fe,a=new Fe;for(let[o,l]of[[r,-1],[a,1]]){o.sph(.24,l*.35,.3,0,1935951,1.1,7),o.sph(.2,l*.35,.1,.12,16769162,.6,6);for(let c=-1;c<=1;c++)o.cone(.04,.14,l*.35+c*.1,.06,.3,16774376,4,Math.PI/2)}return{body:n.build(!0),legA:r.build(!0),legB:a.build(!0)}}function zu(){let i=new Fe;i.sph(.5,0,.95,0,12092762,1.15,9);for(let a=0;a<5;a++)i.box(.95,.07,.05,0,.55+a*.18,.47-Math.abs(a-2)*.04,a%2?14032954:16777215);i.sph(.46,0,1.75,0,12092762,1,9),i.sph(.3,0,1.62,.3,15255968,.85,8),i.sph(.06,0,1.7,.58,2759186,1,5),i.box(.2,.04,.04,0,1.52,.55,14032954);for(let a of[-1,1]){i.sph(.1,a*.18,1.9,.38,1118488,1,6),i.sph(.03,a*.16,1.93,.46,16777215,1,4),i.sph(.22,a*.5,1.8,0,15255968,1,7),i.sph(.12,a*.5,1.8,.08,12618336,1,6),i.cyl(.1,.09,.9,a*.62,1,.05,12092762,6,0,a*.35),i.sph(.13,a*.78,.55,.05,14032954,1,6);for(let[o,l]of[[.3,.85],[-.2,1.1]])i.box(.18,.18,.04,a*o,l,.5,a>0?3912959:16765503,0,0,.3);i.cyl(.01,.01,.24,a*.3,.85,.53,2759186,3,Math.PI/2,.8)}for(let a=0;a<5;a++)i.sph(.1,.1+Math.sin(a)*.04,.5-a*.14,-.55-a*.2,a===4?14032954:12092762,1,6);i.sph(.07,0,2.28,0,14032954,1,6),i.sph(.25,0,2.15,0,14032954,.5,7);let n=new Fe,r=new Fe;for(let[a,o]of[[n,-1],[r,1]])a.cyl(.14,.12,.5,o*.28,.3,0,12092762,6),a.sph(.17,o*.28,.08,.1,14032954,.7,6);return{body:i.build(!0),legA:n.build(!0),legB:r.build(!0)}}function Bu(){let n=new Fe;n.box(1,.18,1.9,0,.5,0,1776418),n.box(.9,.9,.9,0,1.1,-.45,14032954),n.box(.96,.08,.96,0,1.58,-.45,1776418),n.cyl(.32,.32,1,0,1,.45,2775240,10,Math.PI/2),n.cyl(.14,.18,.5,0,1.55,.7,1776418,8),n.cyl(.24,.14,.12,0,1.85,.7,16765503,8),n.sph(.18,0,1.2,.98,16777215,1,7),n.sph(.1,0,1.2,1.08,16772744,1,6),n.cone(.45,.35,0,.55,1.1,16765503,4,Math.PI/2);for(let h=0;h<4;h++)n.tor(.33,.025,0,1,.1+h*.28,16765503,0,10);for(let h of[-1,1])n.box(.04,.5,.4,h*.47,1.2,-.45,10083839),n.box(.06,.04,.5,h*.5,.66,.2,16765503);n.box(.6,.06,.06,0,1,.78,16765503),n.sph(.12,0,1.95,.7,14540253,1,6),n.sph(.1,.1,2.15,.7,15658734,1,6),n.cyl(.04,.04,.5,.52,.9,-.1,12634328,4,Math.PI/2);let r=new Fe;r.box(.08,.5,.06,0,0,0,16765503),r.box(.35,.08,.06,0,.3,0,16765503);let a=r.build(!0);a&&(a.name="key",a.position.set(.6,1.25,-.5));let o=new Fe,l=new Fe;for(let[h,u]of[[o,-1],[l,1]])for(let d of[-.55,.4])h.box(.14,.4,.4,u*.55,.25,d,9079446),h.box(.16,.12,.12,u*.56,.25,d,16765503);let c=n.build(!0);return c&&a&&c.add(a),{body:c,legA:o.build(!0),legB:l.build(!0)}}function ku(){let i=new Fe;i.sph(.6,0,1,0,10119740,1,10),i.sph(.45,0,.85,.3,15917248,.95,8),i.cyl(.28,.35,.8,0,1.55,.35,10119740,8,-.4),i.sph(.38,0,2.05,.55,10119740,1,9),i.sph(.2,0,1.95,.88,15917248,.9,7),i.sph(.08,0,1.98,1.04,2759186,1,5),i.tor(.3,.05,0,1.55,.35,14032954,1.1,10);for(let a=0;a<4;a++)i.sph(.06,Math.sin(a-1.5)*.28,1.4,.5+Math.cos(a-1.5)*.04,16765503,1,5);for(let a of[-1,1]){i.sph(.09,a*.22,2.15,.82,1118488,1,6),i.sph(.03,a*.21,2.18,.9,16777215,1,4),i.cone(.1,.35,a*.35,2.4,.4,10119740,4,0,-a*.8),i.sph(.06,a*.35,2.4,.45,16098992,.9,5),i.cyl(.05,.04,.6,a*.2,2.65,.4,14207136,5,0,-a*.35);for(let o=0;o<3;o++)i.cyl(.03,.02,.3,a*(.3+o*.1),2.75+o*.12,.42,14207136,4,0,-a*.9);i.sph(.06,a*.52,3.05,.4,14207136,1,5),i.sph(.15,a*.4,.25,.4,10119740,1,6)}for(let a=0;a<5;a++)i.box(.05,.05,.4,-.3+a*.15,1.45,.05,8014372,0,0,0);i.sph(.12,0,1,-.65,15917248,1,6);let n=new Fe,r=new Fe;for(let[a,o]of[[n,-1],[r,1]])a.cyl(.13,.1,.55,o*.3,.32,.1,10119740,6),a.sph(.14,o*.3,.06,.15,3811868,.7,6),a.cyl(.14,.1,.55,o*.3,.32,-.45,10119740,6);return{body:i.build(!0),legA:n.build(!0),legB:r.build(!0)}}var im={snow:"snow",ice:"ice",candy:"candy",mint:"mint",wood:"wood",metal:"metal",conv:"conveyor",brick:"brick",roof:"snow",ginger:"ginger"},nm={snow:"snowside",ice:"ice",candy:"candy",mint:"mint",wood:"wood",metal:"metal",conv:"metal",brick:"brick",roof:"brick",ginger:"ginger"},sm={orn:"crate_orn",boom:"crate_boom",check:"crate_check",shield:"crate_shield",life:"crate_life"},Fu=[16726843,16765503,3932026,3912959,16739312],Pa=class{constructor(e){A(this,"ev",e);A(this,"scene",new rs);A(this,"solids",[]);A(this,"hazards",[]);A(this,"collects",[]);A(this,"enemies",[]);A(this,"portals",[]);A(this,"winds",[]);A(this,"pads",[]);A(this,"vents",[]);A(this,"boulder",null);A(this,"boss",null);A(this,"meta");A(this,"goal",null);A(this,"checkpoint",new b);A(this,"time",0);A(this,"player");A(this,"particles");A(this,"sky",null);A(this,"sun");A(this,"baseSnow",400);A(this,"detailHook",null);A(this,"tickers",[]);A(this,"aurora",[]);A(this,"totalLights",0);A(this,"totalCrates",0);A(this,"totalGifts",0);A(this,"lights",0);A(this,"crates",0);A(this,"gifts",0);A(this,"star",!1);A(this,"hasStar",!1);A(this,"lightMeshGeo",new he(.34,.34,.34));A(this,"difficulty",1);A(this,"combo",0);A(this,"comboT",0);A(this,"lightStreak",0);A(this,"lastLightT",-9);A(this,"popups",[]);A(this,"springs",[]);A(this,"bells",[]);A(this,"spinners",[]);A(this,"emitters",[]);A(this,"haloTex",{});this.particles=new Ia(this.scene),this.scene.add(new fa(16771538,8544396,1.35));let t=new Xs(16763274,2.3);t.castShadow=!0,t.shadow.mapSize.set(ke.shadowSize,ke.shadowSize),t.castShadow=ke.shadows;let i=t.shadow.camera;i.left=-30,i.right=30,i.top=30,i.bottom=-30,i.near=1,i.far=150,t.shadow.bias=-6e-4,t.shadow.normalBias=.04,t.shadow.radius=3,this.sun=t,this.scene.add(t,t.target);let n=new Xs(11832063,.7);n.position.set(.6,.5,-1),this.scene.add(n)}applyQuality(){this.sun.castShadow=ke.shadows,ke.shadows&&(this.sun.shadow.mapSize.set(ke.shadowSize,ke.shadowSize),this.sun.shadow.map?.dispose(),this.sun.shadow.map=null),this.particles.setSnow(Math.round(this.baseSnow*ke.snow)),this.scene.traverse(e=>{let t=e.material;t&&(Array.isArray(t)?t:[t]).forEach(i=>i.needsUpdate=!0)})}setMeta(e){this.meta=e,this.baseSnow=e.snow??400,this.particles.setSnow(Math.round(this.baseSnow*ke.snow));let t=new ye(e.fog).lerp(new ye(16765112),.12);this.scene.fog=new ea(t,e.fogNear*ke.fog*.9,e.fogFar*ke.fog*.92),this.scene.background=t.clone(),this.checkpoint.copy(e.spawn);let i=new Ae(260,12,8),n=new ye(e.skyTop),r=new ye(e.skyBot),a=[],o=i.attributes.position;for(let x=0;x<o.count;x++){let m=dt.clamp(o.getY(x)/260*1.4+.1,0,1),g=r.clone().lerp(n,m);a.push(g.r,g.g,g.b)}i.setAttribute("color",new Re(a,3)),this.sky=new P(i,new Ct({vertexColors:!0,side:ic,fog:!1,depthWrite:!1})),this.sky.renderOrder=-10,this.scene.add(this.sky);let l=document.createElement("canvas");l.width=l.height=128;let c=l.getContext("2d"),h=c.createRadialGradient(64,64,6,64,64,64);h.addColorStop(0,"rgba(255,250,225,1)"),h.addColorStop(.18,"rgba(255,248,215,0.95)"),h.addColorStop(.22,"rgba(255,248,215,0.35)"),h.addColorStop(1,"rgba(255,248,215,0)"),c.fillStyle=h,c.fillRect(0,0,128,128);let u=new gn(new Xi({map:new Dt(l),fog:!1,transparent:!0,depthWrite:!1}));u.scale.set(70,70,1),u.position.set(-90,120,-170),this.sky.add(u);let d=[];for(let x=0;x<Math.round(160*Math.max(.4,ke.detail));x++){let m=Math.random()*Math.PI*2,g=Math.random()*1.2+.1,v=240;d.push(Math.cos(m)*Math.cos(g)*v,Math.sin(g)*v,Math.sin(m)*Math.cos(g)*v)}let p=new Ke;p.setAttribute("position",new Re(d,3));let f=new Di(p,new Mi({color:16777215,size:2,sizeAttenuation:!1,fog:!1}));f.name="stars",this.scene.add(f);for(let x=0;x<2;x++){let m=document.createElement("canvas");m.width=64,m.height=64;let g=m.getContext("2d"),v=g.createLinearGradient(0,0,0,64),_=new ye(e.aurora[x]);v.addColorStop(0,"rgba(0,0,0,0)"),v.addColorStop(.6,`rgba(${_.r*255|0},${_.g*255|0},${_.b*255|0},0.55)`),v.addColorStop(1,"rgba(0,0,0,0)"),g.fillStyle=v,g.fillRect(0,0,64,64);let y=new Dt(m);y.wrapS=fn,y.colorSpace=ft;let E=new P(new $t(420,70,12,1),new Ct({map:y,transparent:!0,blending:_n,depthWrite:!1,fog:!1,side:qi}));E.position.set(0,90+x*22,-200+x*40),E.rotation.x=-.15,E.renderOrder=-9,this.aurora.push(E),this.scene.add(E)}}zoneAt(e){for(let t of this.meta.zones)if(e.x>=t.x0&&e.x<=t.x1&&e.z>=t.z0&&e.z<=t.z1)return t;return{x0:0,x1:0,z0:0,z1:0,mode:"follow"}}plat(e,t,i,n,r,a="snow",o={}){let l=o.h??1,c=Nt(n,l,r),h,u;if(o.conv){let x=Ta("conveyor");x.repeat.set(n/3,r/3),u=x;let m=Yi(new jt({map:x,flatShading:!0}));h=[ne("metal"),ne("metal"),m,ne("metal"),ne("metal"),ne("metal")]}else{let x=ne(nm[a]),m=ne(im[a]);h=[x,x,m,x,x,x]}let d=new P(c,h),p=new b(e,t-l/2,i);d.position.copy(p),this.scene.add(d);{let x=Ru(o.conv?"conv":a,n,l,r);x&&d.add(x)}let f={kind:a,c:p,s:new b(n,l,r),min:new b,max:new b,base:p.clone(),d:new b,mesh:d,conv:o.conv,scroll:u};if((a==="snow"||a==="roof")&&!o.move&&!o.crumble){let x=new P(Nt(n+.5,.3,r+.5),ne("snow"));x.position.set(e,t-.12,i),this.scene.add(x)}return o.crumble&&(f.crumble={phase:"idle",t:0}),o.move&&(f.move={axis:o.move.axis==="x"?0:o.move.axis==="y"?1:2,amp:o.move.amp??3,speed:o.move.speed??1,phase:o.move.phase??0}),this.updateBounds(f),this.solids.push(f),f}updateBounds(e){e.min.set(e.c.x-e.s.x/2,e.c.y-e.s.y/2,e.c.z-e.s.z/2),e.max.set(e.c.x+e.s.x/2,e.c.y+e.s.y/2,e.c.z+e.s.z/2)}crate(e,t,i,n){let a=new P(Nt(1.2,1.2,1.2),ne(sm[n])),o=new b(e,t+1.2/2,i);a.position.copy(o),this.scene.add(a);{let h=Au(n,1.2);h&&a.add(h)}let l={type:n,fuse:-1,broken:!1,active:!1},c={kind:"crate",c:o,s:new b(1.2,1.2,1.2),min:new b,max:new b,base:o.clone(),d:new b,mesh:a,crate:l};if(this.updateBounds(c),this.solids.push(c),n==="check"){let h=new Ve,u=new P(new Oe(.32,.5,6),fe(16765503));u.position.y=-.25,h.add(u);let d=new P(new he(.12,.12,.12),fe(16777215));d.position.y=-.55,h.add(d),h.position.set(e,t+1.2+.9,i),this.scene.add(h),this.bells.push({mesh:h,solid:c,swing:.1})}return n==="orn"?(this.totalCrates++,this.totalLights+=5):n!=="check"&&this.totalCrates++,c}light(e,t,i){let n=this.collects.length,r=new P(this.lightMeshGeo,fe(Fu[n%5]));r.position.set(e,t,i),this.scene.add(r);let a=Fu[n%5],o=this.haloTex[a];if(!o){let u=document.createElement("canvas");u.width=u.height=32;let d=u.getContext("2d"),p=d.createRadialGradient(16,16,1,16,16,16);p.addColorStop(0,"rgba(255,255,255,0.9)"),p.addColorStop(1,"rgba(255,255,255,0)"),d.fillStyle=p,d.fillRect(0,0,32,32);let f=new Dt(u);f.magFilter=_t,o=new Xi({map:f,color:a,transparent:!0,opacity:.55,blending:_n,depthWrite:!1}),this.haloTex[a]=o}let l=new gn(o);l.scale.setScalar(1.6),r.add(l);let c=new P(new me(.08,.1,.12,6),ce(2787898));c.position.y=.22,r.add(c);let h=new P(new nt(.1),fe(16777215));r.add(h),this.collects.push({kind:"light",mesh:r,pos:new b(e,t,i),taken:!1,age:0,bob:n*.7}),this.totalLights++}bigLight(e,t,i){let n=new Ve,r=new P(new nt(.34),fe(16765503));n.add(r);for(let o=0;o<4;o++){let l=new P(new Oe(.07,.5,4),fe(16777215));l.rotation.z=o*Math.PI/2,l.position.set(Math.cos(o*Math.PI/2)*.4,Math.sin(o*Math.PI/2)*.4,0),l.rotation.z=o*Math.PI/2-Math.PI/2,n.add(l)}let a=new P(new at(.5,.04,5,14),fe(16742938));n.add(a),n.position.set(e,t,i),this.scene.add(n),this.collects.push({kind:"light",mesh:n,pos:n.position.clone(),taken:!1,age:0,bob:e+i,val:5}),this.totalLights+=5}boostPad(e,t,i,n=3,r=4){let a=new Fe;a.box(n,.08,r,0,.04,0,1776418);for(let l=0;l<3;l++){let c=r/2-.7-l*.9;a.box(n*.42,.05,.18,-n*.2,.1,c+.2,16765503,.6),a.box(n*.42,.05,.18,n*.2,.1,c+.2,16765503,-.6)}let o=a.build(!0);o.position.set(e,t,i),this.scene.add(o),this.pads.push({x0:e-n/2,x1:e+n/2,z0:i-r/2,z1:i+r/2,y:t,inside:!1,mesh:o})}lightLine(e,t,i,n,r,a,o){for(let l=0;l<o;l++){let c=o===1?0:l/(o-1);this.light(e+(n-e)*c,t+(r-t)*c,i+(a-i)*c)}}gift(e,t,i){let n=new Ve,r=new P(Nt(.9,.9,.9),ne("gift"));n.add(r);for(let h of[-.18,.18]){let u=new P(new he(.3,.2,.2),fe(16765503));u.position.set(h,.55,0),u.rotation.z=h*3,n.add(u)}let a=new P(new he(.96,.96,.16),fe(16765503));n.add(a);let o=new P(new he(.16,.96,.96),fe(16765503));n.add(o);let l=new P(new he(1,.14,1),ce(16734826));l.position.y=.42,n.add(l);let c=new P(new Ae(.1,8,6),fe(16770688));c.position.y=.52,n.add(c);for(let h of[-1,1]){let u=new P(new he(.08,.3,.04),fe(16765503));u.position.set(h*.12,.35,.2),u.rotation.z=h*.5,n.add(u)}n.position.set(e,t+.6,i),this.scene.add(n),this.collects.push({kind:"gift",mesh:n,pos:n.position.clone(),taken:!1,age:0,bob:e+i}),this.totalGifts++}starPickup(e,t,i){let n=new P(new nt(.75),fe(16765503));n.scale.z=.5,n.position.set(e,t+1,i),this.scene.add(n);for(let a=0;a<5;a++){let o=a/5*Math.PI*2,l=new P(new Oe(.18,.6,4),fe(16770688));l.position.set(Math.cos(o)*.8,Math.sin(o)*.8,0),l.rotation.z=o-Math.PI/2,n.add(l)}let r=new P(new nt(.4),fe(16777215));n.add(r),this.collects.push({kind:"star",mesh:n,pos:n.position.clone(),taken:!1,age:0,bob:0}),this.hasStar=!0}enemy(e,t,i,n,r={}){let a=new Ve,o=.6,l=1.5,c=2;if(e==="ginger"){let f=new P(Nt(1,1.1,.5),ne("ginger"));f.position.y=.75,a.add(f);let x=new P(new he(.8,.7,.45),ne("gingerface"));x.position.y=1.55,a.add(x);let m=new P(Nt(.35,.8,.35),ne("ginger"));m.position.set(-.7,.9,0),a.add(m);let g=m.clone();g.position.x=.7,a.add(g);for(let C of[-.28,.28]){let L=new P(Nt(.35,.4,.4),ne("ginger"));L.position.set(C,.2,0),L.name=C<0?"legA":"legB",a.add(L)}let v=new P(new he(.16,.16,.06),fe(16726843));v.position.set(0,.9,.28),a.add(v);let _=ce(16774376);for(let C of[-1,1]){let L=new P(new Ae(.1,8,6),ce(16777215));L.position.set(C*.18,1.62,.24),a.add(L);let H=new P(new Ae(.05,6,5),ce(1118488));H.position.set(C*.18,1.62,.33),a.add(H);let F=new P(new he(.22,.05,.05),_);F.position.set(C*.18,1.78,.25),F.rotation.z=-C*.4,a.add(F);let z=new P(new he(.38,.08,.38),_);z.position.set(C*.7,.55,0),a.add(z);let G=new P(new Ae(.2,8,6),ne("ginger"));G.position.set(C*.7,.4,0),a.add(G);let q=new P(new he(.38,.08,.43),_);q.position.set(C*.28,.38,0),a.add(q);let W=new P(new Ae(.17,8,6),ne("ginger"));W.position.set(C*.32,1.98,0),a.add(W)}let y=new P(new he(.34,.06,.05),ce(4856848));y.position.set(0,1.4,.24),a.add(y);for(let C=0;C<3;C++){let L=new P(new Ae(.07,6,5),fe([3932026,16765503,3912959][C]));L.position.set(-.3+C*.3,.45,.27),a.add(L)}let E=new P(new at(.4,.05,6,14),_);E.rotation.x=Math.PI/2,E.position.y=1.22,a.add(E);let M=new P(new he(.9,.06,.06),_);M.position.set(0,1.05,.27),a.add(M),c=2.2,o=.6,l=1.9}else if(e==="plush"||e==="jack"||e==="yeti"||e==="horse"||e==="dragon"||e==="monkey"||e==="train"||e==="deer"){let f={plush:Uu,jack:Du,yeti:Nu,horse:Hu,dragon:Ou,monkey:zu,train:Bu,deer:ku}[e]();e==="horse"&&f.body&&(f.body.rotation.y=-Math.PI/2),f.body&&a.add(f.body),f.extra&&a.add(f.extra),f.legA&&(f.legA.name="legA",a.add(f.legA)),f.legB&&(f.legB.name="legB",a.add(f.legB)),e==="plush"?(c=2,o=.7,l=2.2):e==="jack"?(c=0,o=.6,l=3.7):e==="yeti"?(c=1.4,o=1.1,l=4.2):e==="horse"?(c=1.6,o=.9,l=2.9):e==="dragon"?(c=1.9,o=.8,l=2.6):e==="monkey"?(c=2.4,o=.6,l=2.3):e==="train"?(c=3,o=.7,l=2):(c=2.1,o=.75,l=3.2)}else if(e==="nut"){let f=new P(Nt(1.1,1.5,.8),ce(12853295));f.position.y=1,a.add(f);let x=new P(new Ae(.42,6,5),ce(15843466));x.position.y=2.05,a.add(x);let m=new P(new me(.4,.45,.9,6),ce(1776418));m.position.y=2.7,a.add(m);let g=new P(new me(.46,.46,.12,6),fe(16765503));g.position.y=2.35,a.add(g);for(let z=0;z<3;z++){let G=new P(new he(.18,.18,.06),fe(16765503));G.position.set(0,1.5-z*.4,.42),a.add(G)}let v=new P(Nt(.9,.6,.6),ce(16053492));v.position.y=.3,a.add(v);let _=new P(new he(.1,1.6,.1),fe(14542581));_.position.set(.8,1.2,.2),a.add(_);let y=fe(16765503);for(let z of[-1,1]){let G=new P(new Ae(.07,6,5),ce(1118488));G.position.set(z*.16,2.12,.36),a.add(G);let q=new P(new he(.2,.05,.05),ce(3809808));q.position.set(z*.16,2.24,.38),q.rotation.z=-z*.35,a.add(q);let W=new P(new Ae(.22,8,6),y);W.position.set(z*.62,1.78,0),a.add(W);let Z=new P(new me(.1,.06,.4,6),y);Z.position.set(z*.62,1.5,0),a.add(Z);let $=new P(new he(.4,.3,.7),ce(1776418));$.position.set(z*.25,.1,.05),$.name=z<0?"legA":"legB",a.add($);let ae=new P(new he(.28,1,.3),ce(12853295));ae.position.set(z*.72,1.1,.05),a.add(ae);let se=new P(new Ae(.17,8,6),ce(16777215));se.position.set(z*.72,.55,.05),a.add(se)}let E=new P(new he(.6,.3,.3),ce(14723184));E.position.set(0,1.85,.3),a.add(E);let M=new P(new he(.5,.06,.05),ce(16777215));M.position.set(0,1.9,.46),a.add(M);let C=new P(new he(.4,.08,.08),ce(16777215));C.position.set(0,2,.42),a.add(C);let L=new P(new Oe(.1,.6,6),fe(16726843));L.position.set(0,3.35,0),a.add(L);let H=new P(new he(1.14,.12,.84),ce(1776418));H.position.y=.75,a.add(H);let F=new P(new he(.2,.2,.06),y);F.position.set(0,.75,.44),a.add(F),c=1.5,o=.75,l=3.1}else{let f=new P(new me(.55,.55,.9,8),ne("toy"));f.position.y=.6,a.add(f);let x=new P(new he(.7,.55,.6),ce(16763930));x.position.y=1.35,a.add(x);let m=new P(new he(.5,.15,.06),fe(16726843));m.position.set(0,1.4,.32),a.add(m);let g=new P(new he(.9,.15,.15),ce(12634328));g.name="key",g.position.set(0,.7,-.6),a.add(g);for(let E of[-1,1]){let M=new P(new me(.22,.22,.1,10),ce(1776418));M.rotation.z=Math.PI/2,M.position.set(E*.52,.22,.2),M.name="wheel",a.add(M);let C=new P(new me(.1,.1,.12,8),ce(12634328));C.rotation.z=Math.PI/2,C.position.set(E*.52,.22,.2),a.add(C);let L=new P(new me(.02,.02,.4,5),ce(12634328));L.position.set(E*.2,1.8,0),a.add(L);let H=new P(new Ae(.06,6,5),fe(16726843));H.position.set(E*.2,2.02,0),a.add(H);let F=new P(new he(.14,.5,.14),ce(12634328));F.position.set(E*.65,.75,0),a.add(F);let z=new P(new Oe(.1,.2,4),ce(16742938));z.rotation.x=Math.PI,z.position.set(E*.65,.4,0),a.add(z)}for(let E=0;E<4;E++){let M=new P(new Ae(.05,6,5),ce(12634328)),C=E*Math.PI/2+.4;M.position.set(Math.cos(C)*.5,.95,Math.sin(C)*.5),a.add(M)}let v=new P(new me(.57,.57,.12,8),fe(16765503));v.position.y=.6,a.add(v);let _=new P(new he(.4,.06,.05),ce(1776418));_.position.set(0,1.22,.33),a.add(_);let y=new P(new me(.2,.3,.12,8),ce(16726843));y.position.y=1.68,a.add(y),c=2.4,o=.55,l=1.7}{let f=new Ve;f.name="rig";for(let x of[...a.children])f.add(x);a.add(f)}a.position.set(t,i,n),this.scene.add(a);let h=this.makeShadow(o*1.1);h.position.set(t,i+.03,n);let u=r.axis??"x",d=r.range??3,p=r.zrange??d;this.enemies.push({kind:e,mesh:a,pos:a.position,dir:1,axis:u,min:(u==="x"?t:n)-d,max:(u==="x"?t:n)+d,zmin:n-p,zmax:n+p,speed:c,state:"patrol",t:0,r:o,h:l,face:0,shadow:h})}hazard(e,t,i,n,r,a,o,l){let c=new Ve;if(e==="fire")for(let d=0;d<4;d++){let p=new P(new Oe(Math.min(r,o)*.3,a*(.7+d%2*.4),5),ne("fire"));p.position.set((d%2-.5)*r*.5,a*.4,(Math.floor(d/2)-.5)*o*.5),p.name="flame",c.add(p)}else if(e==="spike"){let d=Math.max(1,Math.floor(r/.8));for(let p=0;p<d;p++){let f=new P(new Oe(.35,a,5),ne("shard"));f.position.set(-r/2+(p+.5)*(r/d),a/2,0),c.add(f)}}else{let d=new P(Nt(r,a,o),ne("toy"));c.add(d);let p=new P(new he(.4,12,.4),ce(9279918));p.position.y=a/2+6,c.add(p)}{let d=Lu(e,r,a,o);d&&c.add(d)}let h=new b(t,i+a/2,n);c.position.set(t,i+(e==="piston"?a/2:0),n),this.scene.add(c);let u={kind:e,c:h,s:new b(r,a,o),min:new b,max:new b,base:h.clone(),d:new b,mesh:c};l&&(u.move={axis:l.axis==="x"?0:l.axis==="y"?1:2,amp:l.amp??3,speed:l.speed??1,phase:l.phase??0}),this.hbounds(u),this.hazards.push(u)}hbounds(e){let t=e.kind==="piston"?0:.15;e.min.set(e.c.x-e.s.x/2+t,e.c.y-e.s.y/2,e.c.z-e.s.z/2+t),e.max.set(e.c.x+e.s.x/2-t,e.c.y+e.s.y/2,e.c.z+e.s.z/2-t)}finish(e,t,i,n=0){let r=new Ve;for(let h of[-2.2,2.2]){let u=new P(new me(.3,.3,5,6),ne("candy"));u.position.set(h,2.5,0),r.add(u)}let a=new P(Nt(5.2,.6,.6),ne("mint"));a.position.y=5,r.add(a);let o=new P(new nt(.6),fe(16765503));o.position.y=6,o.name="spin",r.add(o);let l=new P(new $t(4.2,4.6),new Ct({color:10478847,transparent:!0,opacity:.35,side:qi,depthWrite:!1}));l.position.y=2.4,r.add(l);let c=ei("FINISH","#ffd23f",5);c.position.y=7.2,r.add(c);{let h=Iu();h&&r.add(h)}r.position.set(e,t,i),r.rotation.y=n,this.scene.add(r),this.goal={pos:new b(e,t+1,i),r:2.6,mesh:r}}addBoulder(e,t,i,n,r=0){let o=new P(new Kt(3.4,1),ne("snow")),l=new P(new at(3.4*.98,.3,4,12),ne("candy"));o.add(l);{let c=Pu(3.4);c&&o.add(c)}this.scene.add(o),this.boulder={mesh:o,z:e-15,x:r,speed:i,r:3.4,startOffset:15,v0:i,v1:n,startZ:e,endZ:t},o.position.set(r,3.4-.5,e-15)}update(e){this.time+=e;let t=this.time;for(let i of this.solids){if(i.d.set(0,0,0),i.move){let n=i.move.axis,r=i.c.getComponent(n),a=i.base.getComponent(n)+Math.sin(t*i.move.speed+i.move.phase)*i.move.amp;i.c.setComponent(n,a),i.d.setComponent(n,a-r),i.mesh.position.copy(i.c),this.updateBounds(i)}if(i.crumble&&this.updateCrumble(i,e),i.scroll&&i.conv&&(i.scroll.offset.x-=i.conv[0]*e*.1,i.scroll.offset.y+=i.conv[1]*e*.1),i.crate&&i.crate.fuse>=0&&!i.crate.broken){i.crate.fuse-=e;let n=Math.floor(i.crate.fuse*8)%2===0;i.mesh.material=n?ne("crate_boom",16746632):ne("crate_boom"),Math.floor(i.crate.fuse*8)!==Math.floor((i.crate.fuse+e)*8)&&this.ev.sfx("fuse"),i.crate.fuse<0&&this.explode(i)}}for(let i of this.hazards){if(i.d.set(0,0,0),i.move){let n=i.move.axis,r=i.c.getComponent(n),a=i.base.getComponent(n)+Math.sin(t*i.move.speed+i.move.phase)*i.move.amp;i.c.setComponent(n,a),i.d.setComponent(n,a-r),i.mesh.position.set(i.c.x,i.c.y-(i.kind==="piston"?0:i.s.y/2),i.c.z),this.hbounds(i)}i.kind==="fire"&&i.mesh.children.forEach((n,r)=>{n.name==="flame"&&(n.scale.y=.8+Math.sin(t*9+r*2)*.25,n.rotation.y=t*3+r)})}for(let i of this.collects)i.taken||(i.age+=e,i.kind==="hat"?this.updateHat(i,e):(i.mesh.rotation.y=t*2.5+i.bob,i.mesh.position.y=i.pos.y+Math.sin(t*3+i.bob)*.12,i.kind==="light"&&i.mesh.scale.setScalar((i.val&&i.val>1?1.9:1)*(1+Math.sin(t*6+i.bob*3)*.14))));this.updateEnemies(e),this.updateMechanics(e),this.updateExtras(e);for(let i of this.tickers)i(t);if(this.goal){let i=this.goal.mesh.getObjectByName("spin");i&&(i.rotation.y=t*2)}for(let i of this.portals){i.mesh.rotation.y=Math.sin(t*.8)*.15;let n=i.mesh.getObjectByName("ring");n&&(n.rotation.z=t*(i.locked?.3:1.5));let r=i.mesh.getObjectByName("disc");r&&(r.rotation.z=-t*(i.locked?.2:1.1))}this.boulder&&this.updateBoulder(e),this.boss&&this.boss.update(e,this);for(let i=0;i<this.aurora.length;i++){let n=this.aurora[i].material;n.map.offset.x=t*.01*(i+1),n.opacity=.7+Math.sin(t*.6+i*2)*.3}}finalize(){this.detailHook?.(this),this.scene.traverse(e=>{let t=e;if(!t.isMesh||e===this.sky||e.name==="blob")return;let i=t.material;if(!((Array.isArray(i)?i[0]:i)instanceof Ct)){if(e.name==="ground"){t.receiveShadow=!0;return}t.castShadow=!0,t.receiveShadow=!0}})}updateShadow(e){let t=this.sun.target.position;t.set(Math.round(e.x),Math.round(e.y),Math.round(e.z)),this.sun.position.set(t.x-22,t.y+44,t.z+26),this.sun.target.updateMatrixWorld()}followCamera(e){this.sky&&this.sky.position.copy(e);let t=this.scene.getObjectByName("stars");t&&t.position.copy(e),this.aurora.forEach((i,n)=>{i.position.x=e.x,i.position.z=e.z-200+n*40})}updateBoulder(e){let t=this.boulder,i=this.player;if(!i.dead&&this.meta.id==="chimney"){let n=dt.clamp((i.pos.z-t.startZ)/(t.endZ-t.startZ),0,1);t.speed=dt.lerp(t.v0,t.v1,n)*(this.difficulty===2?1.12:this.difficulty===0?.9:1),this.ev.tempo(1+dt.clamp((14-(i.pos.z-t.z))/14,0,1)*.3),t.z+=t.speed*e,t.x+=(i.pos.x-t.x)*Math.min(1,e*1.5),t.mesh.position.set(t.x,t.r-.5,t.z),t.mesh.rotation.x+=t.speed/t.r*e,t.z+t.r*.85>i.pos.z&&Math.abs(i.pos.x-t.x)<t.r&&i.pos.y<t.r*1.6&&i.die("crush")}}resetBoulder(){if(!this.boulder)return;let e=this.boulder;e.z=this.checkpoint.z-17,e.x=this.checkpoint.x,e.mesh.position.set(e.x,e.r-.5,e.z)}updateHat(e,t){let i=e.vel;i.y-=28*t,e.pos.addScaledVector(i,t);for(let n of this.solids)n.crate?.broken||n.off||e.pos.x>n.min.x&&e.pos.x<n.max.x&&e.pos.z>n.min.z&&e.pos.z<n.max.z&&e.pos.y<n.max.y+.1&&e.pos.y>n.max.y-.7&&i.y<0&&(e.pos.y=n.max.y+.1,i.y*=-.45,i.x*=.7,i.z*=.7,Math.abs(i.y)<1&&i.set(0,0,0));e.mesh.position.copy(e.pos),e.mesh.rotation.y+=t*6,i.lengthSq()>4&&Math.random()<.35&&this.particles.burst(e.pos,16777215,1,.5,.5),e.pos.y<this.meta.killY&&(e.taken=!0,this.scene.remove(e.mesh))}dropHat(e){let t=new Ve,i=new P(new me(.3,.32,.5,8),ce(1776418));i.position.y=.25,t.add(i);let n=new P(new me(.55,.55,.08,8),ce(1776418));t.add(n);let r=new P(new me(.33,.33,.1,8),ce(12853295));r.position.y=.12,t.add(r),t.position.copy(e).add(new b(0,1.8,0)),this.scene.add(t),this.collects.push({kind:"hat",mesh:t,pos:t.position.clone(),taken:!1,vel:new b((Math.random()-.5)*6,9,(Math.random()-.5)*6),age:0,bob:0})}clearHats(){for(let e of this.collects)e.kind==="hat"&&!e.taken&&(e.taken=!0,this.scene.remove(e.mesh))}updateEnemies(e){var i,n;let t=this.player;for(let r of this.enemies){if(r.dying!==void 0&&r.dying>0){r.dying-=e;let g=Math.max(.05,r.dying/.25);r.mesh.scale.set(1+(1-g)*.8,g,1+(1-g)*.8),r.dying<=0&&this.scene.remove(r.mesh);continue}if(r.state==="dead")continue;if(r.shadow){r.shadow.visible=!gt.hd;let g=this.groundHeightAt(r.pos.x,r.pos.z,r.pos.y+.6);r.shadow.position.set(r.pos.x,g+.04,r.pos.z)}if(r.t+=e,r.state==="stunned"){r.t>1.6&&(r.state="patrol",r.t=0),r.mesh.rotation.z=Math.sin(r.t*30)*.15;continue}r.mesh.rotation.z=0;let a=t.pos.x-r.pos.x,o=t.pos.z-r.pos.z;if(this.customAI(r,e,a,o))continue;let l=Math.abs(a)<9&&Math.abs(o)<9&&Math.abs(t.pos.y-r.pos.y)<2.5;if(r.kind==="wind"&&(l&&!t.dead?r.state="chase":r.state==="chase"&&(r.state="patrol")),r.state==="chase"){let g=Math.hypot(a,o)||1,v=5.4;r.pos.x=dt.clamp(r.pos.x+a/g*v*e,r.axis==="x"?r.min:r.pos.x-10,r.axis==="x"?r.max:r.pos.x+10),r.pos.z=dt.clamp(r.pos.z+o/g*v*e,r.zmin,r.zmax),r.axis==="x"&&(r.pos.x=dt.clamp(r.pos.x,r.min,r.max)),r.face=Math.atan2(a,o)}else{let g=r.axis==="x"?"x":"z";r.pos[g]+=r.dir*r.speed*e,r.pos[g]>r.max&&(r.pos[g]=r.max,r.dir=-1),r.pos[g]<r.min&&(r.pos[g]=r.min,r.dir=1),r.face=r.axis==="x"?r.dir>0?Math.PI/2:-Math.PI/2:r.dir>0?0:Math.PI}r.mesh.rotation.y=r.face;let c=Math.abs(Math.sin(r.t*(r.state==="chase"?14:6)))*.12,h=this.groundHeightAt(r.pos.x,r.pos.z,r.pos.y+.7);h>-9e3&&(r.pos.y+=(h-r.pos.y)*Math.min(1,e*18));let u=r.mesh.getObjectByName("rig"),d=r.state==="chase",p=Sa(r.t)*(d?14:r.kind==="nut"?5:8),f=Math.sin(p),x=Math.abs(f);if(r.kind==="wind")u.position.y=x*.05,u.rotation.x=d?.25:.05,u.rotation.z=Math.sin(p*.5)*.05,r.mesh.traverse(g=>{g.name==="wheel"&&(g.rotation.x+=e*(d?14:6))}),u.scale.set(1,1+Math.sin(p*2)*.02,1);else{u.position.y=r.kind==="train"?x*.1:r.kind==="jack"?Math.pow(x,.6)*.9:x*(r.kind==="nut"||r.kind==="yeti"?.07:.12),u.rotation.z=r.kind==="horse"?0:f*(r.kind==="nut"||r.kind==="yeti"?.035:.09),r.kind==="horse"&&(u.rotation.x=Math.sin(r.t*4)*.22),u.rotation.x=d?.18:.04+x*.03,u.scale.set(1+(1-x)*.03,1-(1-x)*.04+x*.02,1+(1-x)*.03);let g=r.mesh.getObjectByName("legA"),v=r.mesh.getObjectByName("legB");g&&(g.position.y=Math.max(0,f)*.16+((i=g.userData).y0??(i.y0=g.position.y)),g.position.z=f*.12),v&&(v.position.y=Math.max(0,-f)*.16+((n=v.userData).y0??(n.y0=v.position.y)),v.position.z=-f*.12)}let m=r.mesh.getObjectByName("key");m&&(m.rotation.z=r.t*8)}}customAI(e,t,i,n){if(e.kind!=="plush"&&e.kind!=="yeti"&&e.kind!=="jack")return!1;let r=this.player,a=e.mesh.getObjectByName("rig"),o=Math.hypot(i,n)||1,l=Math.abs(r.pos.y-e.pos.y)<2&&!r.dead;e.mode??(e.mode=e.kind==="jack"?"hide":"patrol"),e.mt??(e.mt=e.kind==="jack"?1+Math.random()*1.5:0),e.cd=Math.max(0,(e.cd??1)-t),e.baseY??(e.baseY=e.pos.y);let c=(d=18)=>{let p=this.groundHeightAt(e.pos.x,e.pos.z,e.pos.y+.7);p>-9e3&&(e.pos.y+=(p-e.pos.y)*Math.min(1,t*d))},h=d=>{e.axis==="x"&&(e.pos.x=dt.clamp(e.pos.x,e.min-d,e.max+d)),e.pos.z=dt.clamp(e.pos.z,e.zmin-d,e.zmax+d)};if(a.rotation.set(0,0,0),a.position.set(0,0,0),a.scale.set(1,1,1),e.kind==="plush"){if(e.mode==="patrol")if(o<6.5&&l&&e.cd<=0)e.mode="crouch",e.mt=.55,this.ev.sfx("fuse");else return!1;if(e.mode==="crouch")return e.mt-=t,e.face=Math.atan2(i,n),e.mesh.rotation.y=e.face,a.scale.set(1.12,.66+Math.sin(e.mt*40)*.02,1.12),a.rotation.x=.15,e.mt<=0&&(e.vx=dt.clamp(i/.7,-10,10),e.vz=dt.clamp(n/.7,-10,10),e.vy=30*.7/2,e.mode="leap",e.mt=0,this.ev.sfx("jump")),!0;if(e.mode==="leap"){e.vy-=30*t,e.pos.x+=e.vx*t,e.pos.z+=e.vz*t,e.pos.y+=e.vy*t,h(2.5),e.face=Math.atan2(e.vx,e.vz),e.mesh.rotation.y=e.face,a.rotation.x=e.vy>0?-.35:.3,a.scale.set(.92,1.12,.92);let d=this.groundHeightAt(e.pos.x,e.pos.z,e.pos.y+.6);return e.vy<0&&d>-9e3&&e.pos.y<=d+.05?(e.pos.y=d,e.mode="recover",e.mt=.9,this.particles.burst(e.pos,16777215,8,3,1),this.ev.sfx("thud")):e.pos.y<(e.baseY??0)-12&&this.killEnemy(e),!0}return e.mt-=t,a.scale.set(1.1,.85+(1-Math.max(0,e.mt))*.1,1.1),a.rotation.z=Math.sin(e.mt*30)*.05,c(),e.mt<=0&&(e.mode="patrol",e.cd=1.4),!0}if(e.kind==="yeti"){if(e.mode==="patrol")if(o<12&&l&&e.cd<=0)e.mode="roar",e.mt=.9,this.ev.sfx("stomp"),this.ev.shake(.15);else return!1;if(e.mode==="roar"){e.mt-=t,e.face=Math.atan2(i,n),e.mesh.rotation.y=e.face;let d=1+Math.sin(e.mt*22)*.04;return a.scale.set(d,1.05,d),a.rotation.x=-.2,a.position.y=Math.abs(Math.sin(e.mt*18))*.06,c(),e.mt<=0&&(e.mode="charge",e.mt=1.3,e.vx=i/o,e.vz=n/o),!0}if(e.mode==="charge"){e.mt-=t;let d=e.pos.x+e.vx*8.5*t,p=e.pos.z+e.vz*8.5*t,f=this.groundHeightAt(d,p,e.pos.y+.7),x=e.pos.x,m=e.pos.z;e.pos.x=d,e.pos.z=p,h(3);let g=f<-9e3||Math.abs(e.pos.x-d)>.01||Math.abs(e.pos.z-p)>.01;return f<-9e3&&(e.pos.x=x,e.pos.z=m),e.face=Math.atan2(e.vx,e.vz),e.mesh.rotation.y=e.face,a.rotation.x=.35,a.position.y=Math.abs(Math.sin(e.t*16))*.1,c(),Math.random()<t*30&&this.particles.puff(e.pos.x,e.pos.y+.2,e.pos.z,(Math.random()-.5)*2,1.5,(Math.random()-.5)*2,15398143,.6),(e.mt<=0||g)&&(e.mode="patrol",e.state="stunned",e.t=0,e.cd=2.2,this.ev.sfx("thud"),this.ev.shake(.2)),!0}return!1}let u=e.mesh.getObjectByName("pop");if(e.mt-=t,e.mode==="hide")e.passive=!0,u&&(u.visible=!1),c(),e.mt<=0&&(e.mode="shake",e.mt=.8);else if(e.mode==="shake")e.passive=!0,u&&(u.visible=!1),a.rotation.z=Math.sin(e.mt*60)*.1,a.position.x=Math.sin(e.mt*80)*.04,c(),Math.floor(e.mt*8)!==Math.floor((e.mt+t)*8)&&this.ev.sfx("fuse"),e.mt<=0&&(e.mode="up",e.mt=2.2,e.t=0,this.ev.sfx("boing"),this.particles.burst(e.pos.clone().setY(e.pos.y+.8),16765503,10,3,3));else{if(e.passive=!1,u){u.visible=!0;let d=Math.min(1,e.t/.18);u.scale.set(1-(1-d)*.3,.1+.9*(1-Math.pow(1-d,3)),1-(1-d)*.3)}e.face=Math.atan2(i,n),e.mesh.rotation.y=e.face,a.rotation.z=Math.sin(e.t*4)*.04,c(),e.mt<=0&&(e.mode="hide",e.mt=2.4)}return!0}killEnemy(e){e.state="dead",e.dying=.25,e.shadow&&this.scene.remove(e.shadow),this.registerHit(e.pos.clone().add(new b(0,1.5,0))),this.particles.burst(e.pos.clone().add(new b(0,1,0)),e.kind==="ginger"?11889196:e.kind==="nut"?12853295:e.kind==="plush"?15764004:e.kind==="jack"?16726876:e.kind==="yeti"?15332091:e.kind==="dragon"?3126122:e.kind==="train"?14032954:e.kind==="horse"?11564863:e.kind==="monkey"?12092762:e.kind==="deer"?10119740:16763930,16,5,3),this.ev.sfx("stomp")}breakCrate(e,t="player"){let i=e.crate;i.broken||i.type==="check"||(i.broken=!0,this.scene.remove(e.mesh),this.crates++,this.particles.burst(e.c,12853295,12,4,3),this.particles.burst(e.c,16765503,8,3,4),this.ev.sfx("crate"),this.registerHit(e.c),i.type==="orn"?(this.addLights(5),this.popup(e.c,"+5","#ffd23f")):i.type==="shield"?(this.player.shield=!0,this.ev.sfx("shield"),this.ev.msg("Candy cane shield!")):i.type==="life"?this.player.addLife():i.type==="boom"&&t==="player"&&this.explode(e,!0))}addLights(e){this.lights+=e,this.player.collectLights(e)}armBoom(e){e.crate&&e.crate.type==="boom"&&e.crate.fuse<0&&!e.crate.broken&&(e.crate.fuse=1.3)}explode(e,t=!1){let i=e.crate;i.broken||(i.broken=!0,this.scene.remove(e.mesh),this.crates++),i.fuse=-1,this.particles.burst(e.c,16742938,30,9,4),this.particles.burst(e.c,16765503,20,6,5),this.ev.sfx("boom"),this.ev.shake(.6);let n=this.player;n.pos.distanceTo(e.c)<3.2&&!n.dead&&n.hurt(e.c);for(let r of this.solids)r===e||!r.crate||r.crate.broken||r.crate.type==="check"||r.c.distanceTo(e.c)<3.6&&(r.crate.type==="boom"?this.explode(r):this.breakCrate(r,"blast"));for(let r of this.enemies)r.state!=="dead"&&r.pos.distanceTo(e.c)<3.6&&this.killEnemy(r)}activateCheckpoint(e){let t=e.crate;if(t.active)return;t.active=!0,e.mesh.material=ne("crate_check_on"),this.checkpoint.set(e.c.x,e.max.y+.3,e.c.z),this.ev.sfx("bell"),this.ev.msg("Checkpoint!",1.4),this.particles.burst(e.c,3458905,14,4,4);let i=this.bells.find(n=>n.solid===e);i&&(i.swing=1),this.difficulty===0&&!this.player.shield&&(this.player.shield=!0,this.ev.msg("Checkpoint! Easy mode shield",1.6)),this.resetBoulderRef()}resetBoulderRef(){}moveBody(e,t,i,n){let r=e.hx,a=e.h,o=e.pos,l=h=>!h.crate?.broken&&!h.off&&o.x+r>h.min.x&&o.x-r<h.max.x&&o.y+a>h.min.y&&o.y<h.max.y&&o.z+r>h.min.z&&o.z-r<h.max.z,c=h=>h.crate&&(e.rolling||e.spinT>0)?(h.crate.type==="boom"?this.explode(h):this.breakCrate(h),!0):!1;if(t!==0){o.x+=t;for(let h of this.solids)if(l(h)){if(c(h))continue;if(o.y+(e.vel.y>0?.7:.32)>=h.max.y){o.y=h.max.y;continue}o.x=t>0?h.min.x-r-.001:h.max.x+r+.001,e.vel.x=0}}if(n!==0){o.z+=n;for(let h of this.solids)if(l(h)){if(c(h))continue;if(o.y+(e.vel.y>0?.7:.32)>=h.max.y){o.y=h.max.y;continue}o.z=n>0?h.min.z-r-.001:h.max.z+r+.001,e.vel.z=0}}o.y+=i,e.ground=null;for(let h of this.solids)l(h)&&(i<=0?(o.y=h.max.y,e.ground=h,e.vel.y<-6&&h.kind!=="crate"&&(e.landed=Math.min(1,-e.vel.y/25)),e.vel.y=0,h.crate&&this.crateStomp(h,e)):(o.y=h.min.y-a-.001,e.vel.y=0));if(!e.ground&&i<.001){for(let h of this.solids)if(!(h.crate?.broken||h.off)&&o.x+r>h.min.x&&o.x-r<h.max.x&&o.z+r>h.min.z&&o.z-r<h.max.z&&Math.abs(o.y-h.max.y)<.02){e.ground=h;break}}}crateStomp(e,t){let i=e.crate;if(i.type==="check"){this.activateCheckpoint(e);return}if(i.type==="boom"){this.armBoom(e),t.vel.y=t.jumpHeld?13:10,t.ground=null,this.ev.sfx("stomp");return}this.breakCrate(e),t.vel.y=t.jumpHeld?13.5:9,t.ground=null}makeShadow(e){let t=new P(new xn(e,14),new Ct({color:16,transparent:!0,opacity:.38,depthWrite:!1}));return t.rotation.x=-Math.PI/2,t.visible=!gt.hd,t.name="blob",this.scene.add(t),t}groundHeightAt(e,t,i){let n=-9999;for(let r of this.solids)r.off||r.crate?.broken||e>r.min.x&&e<r.max.x&&t>r.min.z&&t<r.max.z&&r.max.y<=i+.5&&r.max.y>n&&(n=r.max.y);return n}popup(e,t,i="#ffffff"){let n=ei(t,i,3.4);n.position.copy(e).add(new b(0,1.4,0)),this.scene.add(n),this.popups.push({sp:n,t:0})}registerHit(e){if(this.combo++,this.comboT=2.5,this.combo>=3){let t=this.combo-2;this.addLights(t),this.popup(e,`COMBO x${this.combo} +${t}`,"#ffd23f"),this.ev.sfx("combo",this.combo)}}spring(e,t,i,n=18){let r=new Ve,a=new P(new me(.7,.8,.25,8),ne("metal"));a.position.y=.12,r.add(a);let o=new P(new me(.28,.28,.4,6),ce(12634328));o.name="coil",o.position.y=.4,r.add(o);let l=new P(new me(.65,.65,.14,8),ne("candy"));l.name="top",l.position.y=.65,r.add(l);{let c=Cu();c&&r.add(c)}r.position.set(e,t,i),this.scene.add(r),this.springs.push({pos:new b(e,t,i),mesh:r,power:n,anim:0})}cocoa(e,t,i){let n=new Ve,r=new P(new me(.34,.3,.55,8),ce(16053492));n.add(r);let a=new P(new me(.3,.3,.06,8),ce(5910294));a.position.y=.26,n.add(a);let o=new P(new at(.17,.05,4,8),ce(16053492));o.position.x=.38,n.add(o);let l=new P(new he(.16,.16,.16),fe(16777215));l.position.set(0,.36,0),n.add(l),n.position.set(e,t+.9,i),this.scene.add(n),this.collects.push({kind:"cocoa",mesh:n,pos:n.position.clone(),taken:!1,age:0,bob:e+i})}spinner(e,t,i){this.spinners.push({obj:e,ax:t,sp:i})}wind(e,t,i,n,r,a,o,l=4.5,c=6,h=.5,u=0){this.winds.push({x0:e,x1:t,z0:i,z1:n,y0:r,y1:r+8,fx:a,fz:o,strength:l,period:c,duty:h,phase:u})}vent(e,t,i,n=4,r=0){let a=new Ve,o=new P(new me(.95,1.05,.2,10),ne("metal"));o.position.y=.1,a.add(o);for(let c=0;c<5;c++){let h=new P(new he(1.6,.06,.1),ce(1381658));h.position.y=.22,h.rotation.y=c*.63,a.add(h)}let l=new P(new me(.8,.8,.05,10),new Ct({color:16742938,transparent:!0,opacity:.2}));l.position.y=.2,a.add(l),a.position.set(e,t,i),this.scene.add(a),this.vents.push({pos:new b(e,t,i),period:n,phase:r,glow:l,on:!1})}updateMechanics(e){let t=this.player,i=this.time;for(let n of this.winds){let r=((i+n.phase)%n.period+n.period)%n.period,a=r<n.period*n.duty,o=!a&&r>n.period-.9,l=t.pos.x>n.x0&&t.pos.x<n.x1&&t.pos.z>n.z0&&t.pos.z<n.z1&&t.pos.y>n.y0-1&&t.pos.y<n.y1;if(a||o){let c=a?22:6;for(let h=0;h<c*e*4;h++){let u=t.pos.x+(Math.random()-.5)*14,d=t.pos.z+(Math.random()-.5)*14;u>n.x0&&u<n.x1&&d>n.z0&&d<n.z1&&this.particles.puff(u-n.fx*2,n.y0+.6+Math.random()*3,d-n.fz*2,n.fx*(a?11:3),0,n.fz*(a?11:3),14676735,.5)}}a&&l&&!t.dead&&!t.pounding&&this.moveBody(t,n.fx*n.strength*e,0,n.fz*n.strength*e)}for(let n of this.pads){let r=!t.dead&&t.pos.x>n.x0&&t.pos.x<n.x1&&t.pos.z>n.z0&&t.pos.z<n.z1&&Math.abs(t.pos.y-n.y)<1.2;r&&!n.inside&&(t.boostT=1.4,this.ev.sfx("boing"),this.particles.burst(t.pos,16765503,10,3,1)),r&&(t.boostT=Math.max(t.boostT,1)),n.inside=r,n.mesh.material.emissive?.setScalar(0)}for(let n of this.vents){let r=((i+n.phase)%n.period+n.period)%n.period,a=r>n.period-1.3&&r<=n.period-.45,o=r>n.period-.45,l=n.glow.material;if(l.opacity=o?.95:a?.35+.35*Math.sin(i*25):.15,a&&Math.random()<e*20&&this.particles.puff(n.pos.x+(Math.random()-.5)*.8,n.pos.y+.3,n.pos.z+(Math.random()-.5)*.8,0,2,0,16756832,.5),o){for(let c=0;c<3;c++)this.particles.puff(n.pos.x+(Math.random()-.5)*.8,n.pos.y+.3,n.pos.z+(Math.random()-.5)*.8,(Math.random()-.5)*1.5,9+Math.random()*4,(Math.random()-.5)*1.5,16777215,.7);n.on||(n.on=!0,this.ev.sfx("boing")),!t.dead&&Math.hypot(t.pos.x-n.pos.x,t.pos.z-n.pos.z)<1&&t.pos.y>n.pos.y-.3&&t.pos.y<n.pos.y+1.2&&(t.vel.y=17,t.ground=null,t.jumps=1,t.jumping=!1,t.pounding=!1)}else n.on=!1}}emitter(e,t,i,n,r=3){this.emitters.push({pos:new b(e,t,i),color:n,rate:r,acc:Math.random()})}confetti(e){for(let t of[16726843,16765503,3932026,3912959,16739312])this.particles.burst(e.clone().add(new b(0,3,0)),t,14,7,6)}groundPound(e){this.ev.shake(.5),this.ev.sfx("pound"),this.particles.burst(e.pos,16777215,22,7,1.5),e.poundT=.25;for(let t of this.solids){let i=t.crate;!i||i.broken||i.type==="check"||Math.hypot(t.c.x-e.pos.x,t.c.z-e.pos.z)<2.6&&Math.abs(t.c.y-e.pos.y)<1.8&&(i.type==="boom"?this.explode(t):this.breakCrate(t))}for(let t of this.enemies)t.state!=="dead"&&Math.hypot(t.pos.x-e.pos.x,t.pos.z-e.pos.z)<2.8&&Math.abs(t.pos.y-e.pos.y)<2&&(t.kind==="nut"||t.kind==="yeti"?(t.state="stunned",t.t=0,this.ev.sfx("stomp")):this.killEnemy(t))}updateCrumble(e,t){let i=e.crumble;if(i.phase==="idle"){this.player.ground===e&&(i.phase="shake",i.t=0);return}if(i.t+=t,i.phase==="shake")e.mesh.position.x=e.c.x+Math.sin(this.time*70)*.07,i.t>.55&&(i.phase="fall",i.t=0,this.ev.sfx("crumble"),this.particles.burst(e.c,14675711,12,3,1));else if(i.phase==="fall"){let n=-12*t;e.c.y+=n,e.d.y=n,e.mesh.position.copy(e.c),this.updateBounds(e),i.t>1.2&&(i.phase="gone",i.t=0,e.off=!0,e.mesh.visible=!1)}else i.t>3.5&&!(this.player.pos.distanceTo(e.base)<2)&&(e.c.copy(e.base),e.mesh.position.copy(e.c),this.updateBounds(e),e.off=!1,e.mesh.visible=!0,i.phase="idle",i.t=0)}updateExtras(e){let t=this.time;this.comboT>0&&(this.comboT-=e,this.comboT<=0&&(this.combo=0));for(let i of this.springs){i.anim>0&&(i.anim=Math.max(0,i.anim-e*3));let n=i.mesh.getObjectByName("top"),r=i.mesh.getObjectByName("coil");n&&(n.position.y=.65+Math.sin(i.anim*Math.PI)*.35),r&&(r.scale.y=1+Math.sin(i.anim*Math.PI)*.9)}for(let i of this.bells)i.mesh.rotation.z=Math.sin(t*14)*i.swing*.6,i.swing=Math.max(.06,i.swing*Math.exp(-2.5*e));for(let i of this.spinners)i.obj.rotation[i.ax]+=i.sp*e;for(let i of this.emitters)for(i.acc+=e*i.rate;i.acc>=1;)i.acc-=1,this.particles.burst(i.pos,i.color,1,.5,1.5);for(let i of this.popups)i.t+=e,i.sp.position.y+=e*1.7,i.sp.material.opacity=Math.max(0,1-i.t/1.2),i.t>1.2&&(this.scene.remove(i.sp),i.sp.material.map?.dispose(),i.sp.material.dispose());this.popups=this.popups.filter(i=>i.t<=1.2)}};var Gu=7.5,rm=34,La=class{constructor(e){A(this,"ev",e);A(this,"pos",new b);A(this,"vel",new b);A(this,"ground",null);A(this,"hx",.4);A(this,"h",1.7);A(this,"face",Math.PI);A(this,"coyote",0);A(this,"buf",0);A(this,"jumps",0);A(this,"jumping",!1);A(this,"spinT",0);A(this,"spinCd",0);A(this,"rolling",!1);A(this,"rollSize",1);A(this,"hat",!0);A(this,"shield",!1);A(this,"inv",0);A(this,"melt",0);A(this,"dead",!1);A(this,"deadT",0);A(this,"landed",0);A(this,"squash",0);A(this,"lights",0);A(this,"lives",3);A(this,"lightsTotal",0);A(this,"lastGroundY",0);A(this,"spinHit",!1);A(this,"pounding",!1);A(this,"poundT",0);A(this,"jumpHeld",!1);A(this,"stepT",0);A(this,"trailT",0);A(this,"heatMul",1);A(this,"shadow",null);A(this,"group",new Ve);A(this,"body",new Ve);A(this,"ball");A(this,"hatMesh",new Ve);A(this,"armL");A(this,"armR");A(this,"tails",[]);A(this,"shieldMesh");A(this,"world");A(this,"lids",[]);A(this,"scarfMat");A(this,"blinkT",2.5);A(this,"idleT",0);A(this,"deathWhy","");A(this,"boostT",0);let t=ne("snow");this.scarfMat=Yi(ne("candy").clone());let i=new P(new Ae(.55,22,16),t);i.position.y=.55;let n=new P(new Ae(.42,20,14),t);n.position.y=1.2;let r=new P(new Ae(.33,20,14),t);r.position.y=1.7,this.body.add(i,n,r);for(let y of[-.12,.12]){let E=new P(new Ae(.055,10,8),ne("coal"));E.position.set(y,1.78,.29),this.body.add(E);let M=new P(new Ae(.017,6,5),fe(16777215));M.position.set(y+.015,1.8,.335),this.body.add(M);let C=new P(new Ae(.06,8,6),ce(16752808));C.scale.z=.35,C.position.set(y*1.7,1.66,.27),this.body.add(C)}let a=new P(new Oe(.075,.46,12),ce(16742938));a.rotation.x=Math.PI/2,a.position.set(0,1.7,.45),this.body.add(a);for(let y=0;y<3;y++){let E=new P(new Ae(.05,8,6),ne("coal"));E.position.set(0,.5+y*.28,.5-y*.07),this.body.add(E)}let o=ne("coal");for(let y=0;y<7;y++){let E=(y/6-.5)*1.5,M=new P(new Ae(.025,6,5),o);M.position.set(Math.sin(E)*.17,1.58+(Math.cos(E)-1)*-.12-.03,.3+Math.cos(E)*.04),this.body.add(M)}for(let y of[-1,1]){let E=new P(new he(.12,.025,.03),ce(5913122));E.position.set(y*.12,1.88,.3),E.rotation.z=-y*.25,this.body.add(E);let M=new P(new Ae(.17,10,8),ce(3811874));M.scale.set(1,.6,1.4),M.position.set(y*.25,.08,.2),this.body.add(M);let C=new P(new Ae(.11,10,8),ce(12853295));C.position.set(y*.34,1.76,0),this.body.add(C);for(let L=0;L<3;L++){let H=new P(new me(.012,.02,.22,5),ce(6963748));H.position.set(y*(.98+L*.04),1.5+L*.1-.1,0),H.rotation.z=y*(.9+(L-1)*.6),this.body.add(H)}}let l=new P(new at(.33,.035,6,18),ce(6963748));l.rotation.x=Math.PI/2,l.position.y=1.83,l.visible=!1,this.body.add(l);for(let y=0;y<2;y++){let E=new P(new he(.12,.34-y*.08,.05),ne("candy"));E.position.set(.18+y*.1,1.2-y*.04,.3-y*.04),E.rotation.z=.2+y*.25,this.body.add(E)}for(let y=0;y<6;y++){let E=new P(new nt(.035),ce(15399167)),M=y*1.05;E.position.set(Math.cos(M)*.5,.35+y%3*.3,Math.sin(M)*.45),this.body.add(E)}let c=new Fe,h=16777215,u=15135228;for(let y=0;y<46;y++){let E=y%3,M=[.55,.42,.33][E],C=[.55,1.2,1.7][E],L=y*.618%1*2-1,H=y*2.399,F=Math.sqrt(1-L*L);c.sph(.035+y%4*.012,Math.cos(H)*F*M*.99,C+L*M*.99,Math.sin(H)*F*M*.99,y%2?h:u,.7,5)}for(let y=0;y<3;y++)c.tor(.5-y*.07,.025,0,.98+y*.12,0,u,Math.PI/2,14);for(let y=0;y<4;y++)c.tor(.075-y*.012,.012,0,1.7,.2+y*.075,14704655,0,8);for(let y=0;y<5;y++){let E=(y/4-.5)*1.8;c.box(.05,.02,.08,Math.sin(E)*.42,1.43+Math.cos(E)*0,Math.cos(E)*.42,16777215,E)}c.box(.2,.2,.14,.22,1.36,.28,12853295,-.2);for(let y=0;y<2;y++){let E=.2+y*.1;c.box(.12,.42-y*.1,.05,E,1.1-y*.05,.36,y?16777215:12853295,0,.15+y*.3);for(let M=0;M<3;M++)c.box(.02,.07,.02,E-.04+M*.04,.9-y*.12,.38,16769162,0,.15+y*.3)}for(let y of[-1,1])c.cyl(.025,.025,.1,y*.17,1.8,.29,1118488,5,Math.PI/2),c.box(.1,.02,.02,y*.12,1.6,.31,2759186,0,-y*.5);for(let y=0;y<3;y++)c.sph(.012,-.05+y*.05,1.6,.33,2759186,1,4);for(let y=0;y<9;y++)c.box(.06,.03,.03,Math.cos(y/9*6.28)*.31,.04,Math.sin(y/9*6.28)*.31,3811874);let d=c.build(!0);d&&this.body.add(d);let p=new Fe;p.tor(.255,.012,0,0,0,5592422,Math.PI/2,14),p.box(.1,.07,.03,0,.08,.255,16765503),p.box(.06,.04,.035,0,.08,.26,1118488);for(let y=0;y<5;y++)p.sph(.02,Math.cos(y*1.2)*.2,.38,Math.sin(y*1.2)*.2,2763316,.6,4);p.sph(.05,.28,.14,.02,16722474,1,5),p.sph(.05,.31,.1,-.05,16722474,1,5);for(let y=0;y<3;y++)p.cone(.04,.16,.25+y*.03,.16,.05-y*.05,2076250,4,0,-1.4+y*.5);let f=p.build(!0);f&&this.hatMesh.add(f);for(let y of[-1,1]){let E=new P(new Ae(.067,8,6),ne("snow"));E.position.set(y*.12,1.78,.29),E.visible=!1,this.body.add(E),this.lids.push(E)}let x=new P(new at(.3,.11,8,18),this.scarfMat);x.rotation.x=Math.PI/2,x.position.y=1.43,this.body.add(x),this.armL=new P(new me(.035,.05,.95,7),ce(6963748)),this.armL.position.set(-.6,1.25,0),this.armL.rotation.z=.9,this.armR=this.armL.clone(),this.armR.position.x=.6,this.armR.rotation.z=-.9,this.body.add(this.armL,this.armR);let m=new P(new me(.22,.25,.4,18),ce(1776418));m.position.y=.2;let g=new P(new me(.42,.42,.06,20),ce(1776418)),v=new P(new me(.255,.255,.08,18),ce(12853295));v.position.y=.08;for(let y=0;y<3;y++){let E=new P(new Ae(.045,6,5),fe(16722474));E.position.set(.2+y*.03,.12+y%2*.05,.12-y*.1),this.hatMesh.add(E)}let _=new P(new Oe(.07,.2,5),ce(2076250));_.position.set(.22,.1,0),_.rotation.z=-1.2,this.hatMesh.add(_),this.hatMesh.add(m,g,v),this.hatMesh.position.y=1.98,this.body.add(this.hatMesh),this.ball=new P(new Ae(.7,20,14),ne("snow")),this.ball.position.y=.7,this.ball.visible=!1,this.ball.add(new P(new he(.3,.3,.3),ne("candy"))),this.group.add(this.body,this.ball),this.shieldMesh=new P(new at(.9,.09,4,12),ne("candy")),this.shieldMesh.rotation.x=Math.PI/2,this.shieldMesh.position.y=.9,this.shieldMesh.visible=!1,this.group.add(this.shieldMesh);for(let y=0;y<4;y++){let E=new P(new he(.22-y*.03,.12,.28),this.scarfMat);this.tails.push(E)}}setScarf(e){this.scarfMat.color.setHex(e)}attach(e){this.world=e,e.scene.add(this.group);for(let t of this.tails)e.scene.add(t);this.shadow=e.makeShadow(.7),this.group.traverse(t=>{let i=t;i.isMesh&&(i.castShadow=!0,i.receiveShadow=!0)});for(let t of this.tails)t.castShadow=!0}respawn(e){this.pos.copy(e),this.vel.set(0,0,0),this.dead=!1,this.hat=!0,this.melt=0,this.inv=1.2,this.rolling=!1,this.spinT=0,this.rollSize=1,this.shield=!1,this.boostT=0,this.pounding=!1,this.ground=null,this.group.visible=!0,this.lastGroundY=e.y,this.tails.forEach(t=>t.position.copy(e)),this.world?.clearHats()}get collectedBonus(){return this.lights}collectLights(e){this.lights+=e,this.lightsTotal+=e;let t=Math.floor((this.lightsTotal-e)/100);Math.floor(this.lightsTotal/100)>t?this.addLife():Math.floor(this.lightsTotal/25)>Math.floor((this.lightsTotal-e)/25)&&(this.boostT=Math.max(this.boostT,3.5),this.ev.sfx("star"),this.ev.msg("LIGHT SURGE! Speed boost",1.6))}addLife(){this.lives++,this.ev.sfx("life"),this.ev.msg("1UP!",1.5)}hurt(e,t="hit"){if(this.dead||this.inv>0)return!1;if(this.ev.shake(.4),this.ev.sfx("hit"),this.ev.flash("rgba(255,40,40,0.45)"),this.pounding=!1,this.shield)return this.shield=!1,this.inv=1.2,this.ev.msg("Shield broken!",1),!0;if(this.hat){this.hat=!1,this.inv=1.6,this.world.dropHat(this.pos);let i=e?new b(this.pos.x-e.x,0,this.pos.z-e.z):new b(0,0,1);return i.lengthSq()<.01&&i.set(0,0,1),i.normalize().multiplyScalar(8),this.vel.set(i.x,8,i.z),this.ground=null,!0}return this.die(t),!0}die(e){this.dead||(this.deathWhy=e,this.dead=!0,this.deadT=1.1,this.ev.sfx("die"),this.ev.shake(.5),this.world.particles.burst(this.pos.clone().add(new b(0,1,0)),16777215,28,6,5),this.group.visible=!1,this.tails.forEach(t=>t.visible=!1))}heal(){this.melt=0,this.hat=!0,this.world.clearHats(),this.ev.sfx("cocoa"),this.ev.msg("Hot cocoa! Fully warmed up",1.6)}heat(e){this.melt=Math.min(1,this.melt+e*.55*this.heatMul),this.melt>=1&&(this.melt=.5,this.hurt(null,"fire"))}update(e,t){let i=this.world;if(this.dead){this.deadT-=e;return}this.inv=Math.max(0,this.inv-e),this.poundT=Math.max(0,this.poundT-e),this.jumpHeld=t.held("jump"),this.spinCd=Math.max(0,this.spinCd-e),this.squash*=Math.max(0,1-e*9);let n=i.zoneAt(this.pos),r=t.x,a=-t.y;n.lockZ!==void 0&&(a=0);let o=Math.hypot(r,a);o>1&&(r/=o,a/=o);let l=!!this.ground;l?(this.coyote=.1,this.jumps=0,this.lastGroundY=this.pos.y):(this.coyote-=e,this.coyote<=0&&this.jumps===0&&(this.jumps=1)),t.pressed("roll")&&!this.ground&&!this.pounding&&!this.rolling&&this.spinT<=0&&(this.pounding=!0,this.vel.set(0,-30,0),this.ev.sfx("pound")),this.rolling=t.held("roll")&&!this.spinT&&!this.pounding,this.rolling||(this.rollSize=Math.max(1,this.rollSize-e*.25)),t.pressed("spin")&&this.spinCd<=0&&!this.rolling&&(this.spinT=.45,this.spinCd=.65,this.ev.sfx("spin")),this.spinT>0&&(this.spinT-=e),this.hx=this.rolling?.5:.4,this.h=this.rolling?1.2:1.7;let c=this.ground?.kind,h=c==="ice",u=Gu*(this.rolling?1.5:1)*(this.spinT>0?.9:1);u*=1-this.melt*.15,c==="ginger"&&(u*=.55),this.boostT>0&&(this.boostT-=e,u*=1.55,Math.random()<e*40&&this.world.particles.puff(this.pos.x,this.pos.y+.3,this.pos.z,(Math.random()-.5)*2,1,(Math.random()-.5)*2,16765503,.4));let d=r*u,p=a*u,x=(l?h?o>.1?7:1.2:o>.1?75:60:38)*e;this.pounding?(this.vel.x=0,this.vel.z=0):(this.vel.x+=dt.clamp(d-this.vel.x,-x,x),this.vel.z+=dt.clamp(p-this.vel.z,-x,x)),this.rolling&&c==="snow"&&(this.rollSize=Math.min(1.6,this.rollSize+e*.3)),this.buf=t.pressed("jump")?.12:this.buf-e,this.buf>0&&(this.coyote>0?(this.vel.y=11.8,this.buf=0,this.coyote=0,this.jumps=1,this.jumping=!0,this.ground=null,this.ev.sfx("jump"),this.squash=-.3,this.world.particles.burst(this.pos,16777215,5,2,1)):this.jumps<2&&(this.vel.y=10.4,this.buf=0,this.jumps=2,this.jumping=!0,this.ev.sfx("double"),this.world.particles.burst(this.pos,13625599,12,3,.5))),this.jumping&&!t.held("jump")&&this.vel.y>4&&(this.vel.y-=70*e),this.vel.y<=0&&(this.jumping=!1),this.vel.y=Math.max(this.pounding?-34:-32,this.vel.y-rm*e),this.spinT>0&&!this.ground&&!this.pounding&&this.vel.y<-2.5&&(this.vel.y=-2.5);let m=Math.hypot(this.vel.x,this.vel.z);this.ground&&m>3&&(this.stepT-=e,this.stepT<=0&&(this.stepT=this.rolling?.1:.22,this.rolling||this.ev.sfx("step"),this.world.particles.burst(this.pos,this.rolling?16777215:14675711,this.rolling?2:1,1.4,.5))),this.ground&&(this.pos.add(this.ground.d),this.ground.conv&&(this.pos.x+=this.ground.conv[0]*e,this.pos.z+=this.ground.conv[1]*e));let g=!!this.ground;if(this.landed=0,i.moveBody(this,this.vel.x*e,this.vel.y*e,this.vel.z*e),this.pounding&&this.ground&&(this.pounding=!1,i.groundPound(this)),!g&&this.ground&&this.landed>.2&&!this.pounding&&(this.ev.sfx("thud"),this.squash=this.landed*.4,this.world.particles.burst(this.pos,16777215,6,2.5,.5)),n.lockZ!==void 0&&(this.pos.z+=(n.lockZ-this.pos.z)*Math.min(1,e*12)),o>.15){let _=Math.atan2(r,a)-this.face;for(;_>Math.PI;)_-=Math.PI*2;for(;_<-Math.PI;)_+=Math.PI*2;this.face+=_*Math.min(1,e*16)}this.melt=Math.max(0,this.melt-e*.2)}syncMesh(e,t){if(t=Sa(t),this.dead)return;let i=this.group;if(i.position.copy(this.pos),this.shadow){let f=this.world.groundHeightAt(this.pos.x,this.pos.z,this.pos.y+.6),x=Math.max(0,this.pos.y-f);this.shadow.visible=f>-9e3&&!gt.hd,this.shadow.position.set(this.pos.x,f+.05,this.pos.z),this.shadow.scale.setScalar(Math.max(.35,1-x*.07))}i.rotation.y=this.face+(this.spinT>0?(.45-this.spinT)*Math.PI*2*3:0);let n=this.rolling;if(this.body.visible=!n,this.ball.visible=n,n){let f=this.rollSize;this.ball.scale.setScalar(f),this.ball.position.y=.7*f-.1,this.ball.rotation.x-=Math.hypot(this.vel.x,this.vel.z)*e*1.2}let r=dt.clamp(this.vel.y*.012,-.12,.16),a=this.squash,o=1-this.melt*.35,l=this.pounding?.25:0;this.body.scale.set(1-r*.5+a*.5-l*.4,(1+r-a+l)*o,1-r*.5+a*.5-l*.4),this.hatMesh.visible=this.hat;let c=this.spinT>0,h=Math.hypot(this.vel.x,this.vel.z)/Gu;this.blinkT-=e,this.blinkT<-.14&&(this.blinkT=2+Math.random()*3);for(let f of this.lids)f.visible=this.blinkT<0&&!this.dead;if(this.idleT+=e*(h<.05?1:0),h<.05&&this.ground&&!c){let f=Math.sin(this.idleT*2.2);this.body.scale.x*=1+f*.012,this.body.scale.z*=1+f*.012,this.body.scale.y*=1-f*.012,this.hatMesh.rotation.z=Math.sin(this.idleT*1.1)*.03}else this.hatMesh.rotation.z=0;this.body.rotation.x+=(Math.min(.22,h*.2)-this.body.rotation.x)*Math.min(1,e*10),this.body.rotation.z=this.ground&&h>.3?Math.sin(t*14)*.04*h:0,this.body.position.y=this.ground&&h>.3?Math.abs(Math.sin(t*14))*.06*h:0;let u=!this.ground&&!c;this.armL.rotation.z=c?1.5:u?2+Math.sin(t*10)*.08:.9+Math.sin(t*14)*.35*h,this.armR.rotation.z=c?-1.5:u?-2-Math.sin(t*10)*.08:-.9-Math.sin(t*14+3.14)*.35*h,this.armL.rotation.x=c||u?0:Math.sin(t*14)*.5*h,this.armR.rotation.x=c||u?0:-Math.sin(t*14)*.5*h,this.shieldMesh.visible=this.shield,this.shieldMesh.rotation.z=t*4,i.visible=this.inv>0?Math.floor(t*20)%2===0:!0;let d=new b(-Math.sin(this.face),0,-Math.cos(this.face)),p=new b(this.pos.x,this.pos.y+1.4*o,this.pos.z).addScaledVector(d,.3);this.tails.forEach((f,x)=>{f.visible=!n&&!this.dead;let m=p.clone().addScaledVector(d,.3).add(new b(0,Math.sin(t*9+x)*.06-.02,0));f.position.lerp(m,Math.min(1,e*(14-x*2))),f.lookAt(p),p=f.position})}tailsVisible(){this.tails.forEach(e=>e.visible=!0)}setVisible(e){this.shadow&&(this.shadow.visible=e),this.group.visible=e,this.tails.forEach(t=>t.visible=e)}glowFlash(){return fe}};function Vu(s,e,t){let i={finished:!1,portal:null,lockedPortal:null};if(e.dead)return i;let n=new b(e.pos.x,e.pos.y+.9,e.pos.z);if(e.pos.y<s.meta.killY)return e.die("fall"),i;for(let r of s.collects){if(r.taken)continue;let a=r.pos.distanceTo(n);if(r.kind==="hat"){r.age>.7&&a<4&&a>=1.3&&(r.pos.lerp(n,.18),r.vel?.set(0,0,0),r.mesh.position.copy(r.pos)),r.age>.7&&a<1.3&&(r.taken=!0,s.scene.remove(r.mesh),e.hat=!0,s.ev.sfx("hat"));continue}a<(r.kind==="light"?1.15:1.5)&&(r.taken=!0,s.scene.remove(r.mesh),r.kind==="cocoa"?(e.heal(),s.particles.burst(r.pos,16777215,14,4,3),s.popup(r.pos,"WARM!","#ffb36b")):r.kind==="light"&&r.val&&r.val>1?(s.lights+=r.val,e.collectLights(r.val),s.ev.sfx("gift"),s.popup(r.pos,`+${r.val}`,"#ffd23f"),s.particles.burst(r.pos,16765503,18,5,3)):r.kind==="light"?(s.lightStreak=s.time-s.lastLightT<.7?Math.min(s.lightStreak+1,12):0,s.lastLightT=s.time,s.lights++,e.collectLights(1),s.ev.sfx("light",s.lightStreak),s.particles.burst(r.pos,16765503,3,2,2)):r.kind==="gift"?(s.gifts++,e.hat?e.collectLights(5):(e.hat=!0,s.ev.msg("Gift: hat restored!",1.4)),s.ev.sfx("gift"),s.ev.msg(`Gift ${s.gifts}/${s.totalGifts}`,1.2),s.particles.burst(r.pos,14032954,12,4,3)):r.kind==="star"&&(s.star=!0,s.ev.sfx("star"),s.ev.msg("GOLDEN STAR!",2),s.particles.burst(r.pos,16765503,30,6,4)))}for(let r of s.solids){let a=r.crate;!a||a.broken||(a.type==="check"&&!a.active?e.pos.x+e.hx+.5>r.min.x&&e.pos.x-e.hx-.5<r.max.x&&e.pos.z+e.hx+.5>r.min.z&&e.pos.z-e.hx-.5<r.max.z&&e.pos.y<r.max.y+.5&&e.pos.y+e.h>r.min.y&&s.activateCheckpoint(r):e.spinT>0&&a.type!=="check"?Math.hypot(r.c.x-e.pos.x,r.c.z-e.pos.z)<2.2&&Math.abs(r.c.y-(e.pos.y+.8))<1.6&&(a.type==="boom"?s.explode(r):s.breakCrate(r)):e.rolling&&a.type!=="check"&&Math.hypot(r.c.x-e.pos.x,r.c.z-e.pos.z)<1.2*e.rollSize+.6&&Math.abs(r.c.y-(e.pos.y+.6))<1.3&&(a.type==="boom"?s.explode(r):s.breakCrate(r)))}for(let r of s.enemies){if(r.state==="dead"||r.passive)continue;let a=e.pos.x-r.pos.x,o=e.pos.z-r.pos.z,l=Math.hypot(a,o),c=e.pos.y<r.pos.y+r.h&&e.pos.y+e.h>r.pos.y;if(e.spinT>0&&l<2.3&&Math.abs(e.pos.y-r.pos.y)<2){r.kind==="nut"||r.kind==="yeti"?r.state!=="stunned"&&(r.state="stunned",r.t=0,s.ev.sfx("stomp"),s.particles.burst(r.pos,16765503,6,3,2)):s.killEnemy(r);continue}if(l<r.r+e.hx&&c){if(e.rolling){s.killEnemy(r);continue}if(e.vel.y<0&&e.pos.y>r.pos.y+r.h*.55){s.killEnemy(r),e.vel.y=e.jumpHeld?14:11,e.ground=null,e.jumps=1;continue}r.state!=="stunned"&&e.hurt(r.pos,"enemy")}}for(let r of s.springs)Math.hypot(e.pos.x-r.pos.x,e.pos.z-r.pos.z)<.95&&e.pos.y>r.pos.y-.15&&e.pos.y<r.pos.y+.8&&e.vel.y<=1&&(e.vel.y=r.power,e.ground=null,e.jumps=1,e.jumping=!1,r.anim=1,s.ev.sfx("boing"),e.pounding=!1,s.particles.burst(r.pos,16728160,8,3,2));for(let r of s.hazards)e.pos.x+e.hx>r.min.x&&e.pos.x-e.hx<r.max.x&&e.pos.y+e.h>r.min.y&&e.pos.y<r.max.y&&e.pos.z+e.hx>r.min.z&&e.pos.z-e.hx<r.max.z&&(r.kind==="fire"?(e.heat(t),Math.random()<.3&&s.particles.burst(e.pos.clone().add(new b(0,1,0)),10474751,1,1,2)):e.hurt(r.c,r.kind));if(s.goal){let r=s.goal;Math.hypot(e.pos.x-r.pos.x,e.pos.z-r.pos.z)<r.r&&Math.abs(e.pos.y-r.pos.y)<4&&(i.finished=!0)}for(let r of s.portals)Math.hypot(e.pos.x-r.pos.x,e.pos.z-r.pos.z)<2.3&&Math.abs(e.pos.y-r.pos.y)<3&&(r.locked?i.lockedPortal=r.id:i.portal=r.id);return i}var Bt=(()=>{try{return/[?&]touch=1/.test(location.search)?!0:/[?&]touch=0/.test(location.search)?!1:matchMedia("(pointer: coarse)").matches||(navigator.maxTouchPoints||0)>1||"ontouchstart"in window}catch{return!1}})(),Ua=class{constructor(e,t){A(this,"input",e);A(this,"onPause",t);A(this,"root",document.createElement("div"));A(this,"base",document.createElement("div"));A(this,"knob",document.createElement("div"));A(this,"stickId",-1);A(this,"ox",0);A(this,"oy",0);A(this,"shown",!1);A(this,"zone",document.createElement("div"));A(this,"rotate",document.createElement("div"));this.root.id="touch",this.zone.className="tzone",this.base.className="tbase",this.knob.className="tknob",this.base.appendChild(this.knob),this.root.append(this.zone,this.base);let i=(l,c,h)=>{let u=document.createElement("div");u.className=`tbtn ${l}`,u.textContent=c;let d=-1;u.addEventListener("pointerdown",f=>{f.preventDefault(),d=f.pointerId,u.setPointerCapture(d),u.classList.add("on"),this.input.setVirtual(h,!0)});let p=f=>{f.pointerId===d&&(d=-1,u.classList.remove("on"),this.input.setVirtual(h,!1))};return u.addEventListener("pointerup",p),u.addEventListener("pointercancel",p),u.addEventListener("lostpointercapture",p),this.root.appendChild(u),u};i("tjump","JUMP","Space"),i("tspin","SPIN","KeyJ"),i("troll","ROLL","KeyK");let n=document.createElement("div");n.className="tpause",n.textContent="II",n.addEventListener("pointerdown",l=>{l.preventDefault(),this.onPause()}),this.root.appendChild(n),document.body.appendChild(this.root),this.rotate.id="rotate",this.rotate.innerHTML='<div><div style="font-size:64px">&#8635;</div>Rotate your phone to landscape<div class="dim" style="font-size:14px;margin-top:8px">Tip: Share &gt; Add to Home Screen for full-screen play</div></div>',document.body.appendChild(this.rotate);let r=this.zone;r.addEventListener("pointerdown",l=>{this.stickId===-1&&(l.preventDefault(),this.stickId=l.pointerId,r.setPointerCapture(l.pointerId),this.ox=l.clientX,this.oy=l.clientY,this.base.style.display="block",this.base.style.left=`${this.ox}px`,this.base.style.top=`${this.oy}px`,this.knob.style.transform="translate(-50%,-50%)")}),r.addEventListener("pointermove",l=>{if(l.pointerId!==this.stickId)return;let c=56,h=l.clientX-this.ox,u=l.clientY-this.oy,d=Math.hypot(h,u);d>c&&(this.ox+=h/d*(d-c),this.oy+=u/d*(d-c),h=h/d*c,u=u/d*c,this.base.style.left=`${this.ox}px`,this.base.style.top=`${this.oy}px`),this.knob.style.transform=`translate(calc(-50% + ${h}px),calc(-50% + ${u}px))`;let p=.12,f=h/c,x=-u/c,m=Math.hypot(f,x);if(m<p)f=0,x=0;else{let g=(m-p)/(1-p)/m;f*=g,x*=g}this.input.touchX=f,this.input.touchY=x});let a=l=>{l.pointerId===this.stickId&&(this.stickId=-1,this.input.touchX=0,this.input.touchY=0,this.base.style.display="none")};r.addEventListener("pointerup",a),r.addEventListener("pointercancel",a),r.addEventListener("lostpointercapture",a);let o=l=>l.preventDefault();for(let l of["gesturestart","gesturechange","gestureend","contextmenu","dblclick"])document.addEventListener(l,o);document.addEventListener("touchmove",l=>{l.target.closest("#overlay")||l.preventDefault()},{passive:!1}),document.addEventListener("touchstart",l=>{l.touches.length>1&&!l.target.closest("#overlay")&&l.preventDefault()},{passive:!1}),document.body.classList.add("touch")}show(e){if(e!==this.shown&&(this.shown=e,this.root.style.display=e?"block":"none",!e)){this.stickId=-1,this.input.touchX=0,this.input.touchY=0,this.base.style.display="none";for(let t of["Space","KeyJ","KeyK"])this.input.setVirtual(t,!1)}}};var _c={unlockAll:!1};function Wu(s,e){s.setMeta({id:"hub",name:"North Pole Plaza",music:"hub",fog:1714790,fogNear:40,fogFar:150,skyTop:725040,skyBot:3824296,aurora:[3932058,9067519],spawn:new b(0,.3,14),killY:-14,zones:[],snow:500}),s.plat(0,0,0,46,46,"snow",{h:2}),s.plat(0,.7,-6,7,7,"mint",{h:.7});for(let c=0;c<14;c++){let h=c/14*Math.PI*2;Math.sin(h)>.35||Zi(s.scene,Math.cos(h)*21,0,Math.sin(h)*21,1.2)}$i(s.scene,-16,0,12,.5),$i(s.scene,16,0,12,-.5),$i(s.scene,-19,0,-3,1.2),$i(s.scene,19,0,-3,-1.2);for(let[c,h]of[[-8,8],[8,8],[-8,-2],[8,-2]])Zs(s.scene,c,0,h);xc(s.scene,new b(-8,3,8),new b(8,3,8),14,1.2),xc(s.scene,new b(-8,3,-2),new b(8,3,-2),14,1.2);for(let[c,h]of[[-10,4],[10,5],[-16,-8],[16,-8],[-9,17],[9,17]])En(s.scene,c,0,h,2.4+c%2);[[-11,3,14032954],[-10,3.5,2076250],[11,3,2775240],[-17,-8,14032954],[17,-9,16765503]].forEach(([c,h,u],d)=>Ys(s.scene,c,0,h,u,1+d%2*.4));let t=ei("NORTH POLE PLAZA","#ffd23f",12);t.position.set(0,11,-22),s.scene.add(t),Ei(s.scene,0,0,2768778,14,100),Ti(s.scene,-10,0,0,"snowside");for(let[c,h,u]of[[-20,16,3],[20,17,2.6],[-21,-14,3.4],[22,-12,3],[-6,21,2.4],[7,21,2.2]])Su(s.scene,c,0,h,u,u*.35,u);for(let[c,h,u]of[[-14,15,.6],[14,16,-.6],[-18,6,1.2],[18,6,-1.2],[-9,-17,.3],[9,-17,-.3]])Tu(s.scene,c,0,h,1+Math.abs(c)%3*.12,u);let i=new P(new me(1.8,2.2,.8,8),ne("candy"));i.position.set(0,.4,5),s.scene.add(i);let n=new P(new nt(.9),fe(16765503));n.position.set(0,2.4,5),s.scene.add(n),s.spinner(n,"y",1.6),Zi(s.scene,-30,0,-26,3.2),Zi(s.scene,30,0,-26,3.2);{let u=ne("brick"),d=new P(new he(3.2,2.6,1.2),u);d.position.set(-15,1.3,4.5),d.rotation.y=.5,s.scene.add(d);let p=new P(new he(1.6,1.3,.3),fe(16747050));p.position.set(-15+.3,.9,4.5+.5),p.rotation.y=.5,s.scene.add(p);for(let m=0;m<3;m++){let g=new P(new Oe(.28-m*.04,.8-m*.12,6),fe(m?16765503:16738842));g.position.set(-15+.2+(m-1)*.25,1,4.5+.65),s.scene.add(g),s.spinner(g,"y",2+m)}s.emitter(-15+.3,1.5,4.5+.6,16752704,6);let f=new ga(16748608,14,16,1.6);f.position.set(-15+1.5,1.6,4.5+2),s.scene.add(f),["candy","chimney","factory"].forEach((m,g)=>{let v=e[m]?.done,_=-16+g*1,y=4.5-.3+g*.5,E=new P(new he(.3,.7,.2),ce([14032954,2076250,2775240][g]));E.position.set(_+.5,2.2,y+.7),E.rotation.y=.5,s.scene.add(E);let M=new P(new he(.36,.18,.26),ce(16777215));if(M.position.set(_+.5,2.62,y+.7),M.rotation.y=.5,s.scene.add(M),v){let C=new P(new nt(.16),fe(16765503));C.position.set(_+.5,2.85,y+.7),s.scene.add(C),s.spinner(C,"y",2)}});let x=ei("HEARTH","#ffd9a0",4);x.position.set(-15,4,4.5),s.scene.add(x)}let r=ei(Bt?"JUMP (tap twice = DOUBLE JUMP)":"SPACE: JUMP (x2 = DOUBLE JUMP)","#ffffff",7);r.position.set(-6.5,3.4,9),s.scene.add(r);let a=ei(Bt?"SPIN  ROLL  AIR ROLL = POUND":"J: SPIN  K: ROLL  AIR ROLL: POUND","#ffffff",7);a.position.set(6.5,3.4,9),s.scene.add(a);let o=[{id:"candy",name:"Candy Cane Canyon",x:-12,z:-13},{id:"chimney",name:"Chimney Chase",x:0,z:-17},{id:"factory",name:"Toy Factory Frenzy",x:12,z:-13},{id:"boss",name:"The Frost Baron",x:0,z:-6,y:1.4}],l=_c.unlockAll||["candy","chimney","factory"].every(c=>e[c]?.done);for(let c of o){let h=c.id==="boss"&&!l,u=c.y??0,d=new Ve,p=h?6978202:c.id==="boss"?16728160:10485712,f=new P(new at(1.7,.25,12,36),fe(p));f.name="ring",f.position.y=2,d.add(f);let x=document.createElement("canvas");x.width=x.height=128;let m=x.getContext("2d"),g="#"+new ye(p).getHexString(),v=m.createRadialGradient(64,64,4,64,64,64);v.addColorStop(0,"#ffffff"),v.addColorStop(.5,g),v.addColorStop(1,"rgba(0,0,0,0)"),m.fillStyle=v,m.fillRect(0,0,128,128),m.strokeStyle="rgba(255,255,255,0.8)",m.lineWidth=5;for(let z=0;z<4;z++){m.beginPath();for(let G=0;G<5.2;G+=.15){let q=6+G*11,W=G+z*Math.PI/2;m.lineTo(64+Math.cos(W)*q,64+Math.sin(W)*q)}m.stroke()}let _=new Dt(x);_.colorSpace=ft;let y=new P(new xn(1.6,28),new Ct({map:_,transparent:!0,opacity:h?.35:.9,blending:_n,side:qi,depthWrite:!1}));y.name="disc",y.position.y=2,d.add(y),s.emitter(c.x,u+2,c.z,p,h?1:7);let E=new P(new me(2.2,2.4,.4,8),ne("candy"));E.position.y=.2,d.add(E);let M=e[c.id],C=h?`${c.name} (LOCKED)`:c.name,L=ei(C,h?"#9aa8c8":"#ffffff",8);L.position.y=4.9,d.add(L);let H=c.id==="boss"?h?"Clear all 3 levels":M?.done?"DEFEATED \u2605":"FINAL BOSS":M?.done?`${"\u2605".repeat(M.pct>=90?3:M.pct>=60?2:1)}  ${M.pct}%${M.star?" +gold":""}${M.best?"  "+Math.floor(M.best/60)+":"+(M.best%60).toFixed(1).padStart(4,"0"):""}`:"New",F=ei(H,M?.done?"#7dff9a":"#ffd23f",6);if(F.position.y=4.1,d.add(F),M?.star||(M?.pct??0)>=100){let z=new P(new nt(.45),fe(16765503));z.position.y=3.9,d.add(z),s.spinner(z,"y",2.5)}d.position.set(c.x,u,c.z),s.scene.add(d),s.portals.push({id:c.id,pos:new b(c.x,u,c.z),mesh:d,label:L,locked:h})}}function ju(s){s.setMeta({id:"candy",name:"Candy Cane Canyon",music:"candy",fog:12179455,fogNear:30,fogFar:120,skyTop:5079e3,skyBot:15976168,aurora:[16743129,8060880],spawn:new b(0,.3,2),killY:-14,zones:[],snow:450}),s.plat(0,0,0,10,14,"snow"),s.plat(0,0,-22,7,30,"snow"),s.lightLine(0,1,-10,0,1,-34,12),s.crate(-2.5,0,-14,"orn"),s.crate(2.5,0,-14,"orn"),s.crate(0,0,-23,"orn"),s.enemy("horse",0,0,-18,{axis:"x",range:2.6}),s.enemy("monkey",0,0,-29,{axis:"x",range:2.6}),s.plat(-6,0,-22,2,2,"candy"),s.gift(-6,0,-22),s.crate(0,0,-35,"check"),[[0,-41],[-2.5,-46],[2.5,-51],[0,-56]].forEach(([i,n],r)=>{s.plat(i,0,n,3,3,"mint",{crumble:r>=2}),s.light(i,1.6,n),s.light(i,2.4,n-2.5)}),s.gift(2.5,0,-51),s.plat(0,0,-67,8,12,"snow"),s.gift(3,0,-70),s.crate(0,0,-64,"shield"),s.crate(3.2,0,-64,"check"),s.cocoa(-3,0,-69),s.spring(3,0,-8),s.lightLine(3,3.5,-8,3,8.5,-8,5);let t=ei("SPIN (J) the crates \xB7 ROLL (K) to crush \xB7 POUND from the air","#ffffff",11);t.position.set(0,3.2,-3),s.scene.add(t),s.plat(-7,1.6,-66,3,3,"mint"),s.plat(-11,3.2,-66,3,3,"mint"),s.plat(-15,4.8,-66,3,3,"mint"),s.starPickup(-15,4.8,-66),s.bigLight(-11,5.2,-66),[[-77,0,1],[-84,2,1.3],[-91,4,.9]].forEach(([i,n,r])=>{s.plat(0,0,i,4,4,"mint",{move:{axis:"x",amp:3.5,speed:r,phase:n}}),s.light(0,2,i)}),s.plat(0,0,-99.5,8,8,"snow"),s.crate(0,0,-101,"check"),s.plat(0,0,-119.5,6,32,"ice"),s.cocoa(2.5,0,-108),s.crate(-1.5,0,-112,"boom"),s.crate(1.5,0,-125,"boom"),s.enemy("deer",0,0,-115,{axis:"x",range:2}),s.enemy("plush",0,0,-130,{axis:"x",range:2}),s.hazard("fire",0,0,-120,2,1.4,2),s.bigLight(0,3.6,-120),s.boostPad(0,0,-6,3,4);for(let i=0;i<10;i++)s.light(Math.sin(i)*1.8,1,-106-i*2.8);s.plat(6.5,0,-118,2.5,2.5,"mint"),s.gift(6.5,0,-118),s.plat(0,0,-145.5,1.8,20,"candy",{h:.6}),s.enemy("dragon",0,0,-145,{axis:"z",range:5}),s.lightLine(0,1.2,-137,0,1.2,-154,7),s.plat(0,0,-160,8,10,"snow"),s.plat(0,0,-175,8,20,"ginger"),s.enemy("plush",-2,0,-160,{axis:"x",range:2}),s.crate(0,0,-158,"check");for(let i=-2;i<=2;i++)s.crate(i*1.5,0,-163,"orn");for(let i=-2;i<=2;i++)s.crate(i*1.5,0,-167,i===0?"shield":"orn");s.crate(-3,0,-172,"boom"),s.crate(3,0,-172,"boom"),s.enemy("yeti",0,0,-177,{axis:"x",range:3}),s.gift(3.2,0,-183),s.plat(0,0,-200,12,30,"snow"),s.boostPad(0,0,-193,3,4),s.crate(-5,0,-190,"life"),s.lightLine(-3,1,-190,3,1,-204,8),s.finish(0,0,-210);for(let i=10;i>-225;i-=14)for(let n of[-1,1]){let r=12+Math.abs(i)*7%9,a=new P(Nt(7,r,12),ne(Math.abs(i/14)%2<1?"candy":"mint"));a.position.set(n*16,r/2-5,i),s.scene.add(a),Zi(s.scene,n*10.5,0,i+3,1.1),En(s.scene,n*8.6,0,i-4,3+i%3)}for(let i=6;i>-220;i-=9)vc(s.scene,-12.2,-4,i,[16734858,5963674,16765503,5944575][Math.abs(i/9|0)%4],2.2),vc(s.scene,12.2,-4,i-4,[5944575,16734858,5963674,16765503][Math.abs(i/9|0)%4],2.2),i%27===0&&(yc(s.scene,-8.2,0,i,4.5,"candy"),yc(s.scene,8.2,0,i-6,4,"mint"));Ys(s.scene,6,0,3,14032954),Ys(s.scene,-6,0,4,2775240,1.4),Ti(s.scene,-9,0,-100),Ei(s.scene,0,-100,8038120,16,120)}function Xu(s){s.setMeta({id:"chimney",name:"Chimney Chase",music:"chase",fog:2825042,fogNear:25,fogFar:110,skyTop:1182259,skyBot:14243706,aurora:[16765503,16734858],spawn:new b(0,.3,4),killY:-12,zones:[{x0:-80,x1:80,z0:-80,z1:400,mode:"chase"}],snow:800});let e=(t,i,n)=>(s.emitter(t,i+2,n,10132144,2.5),s.plat(t,i+1.6,n,1.7,1.7,"brick",{h:1.6}));s.plat(0,0,-10,10,12,"roof"),s.plat(0,0,4,10,16,"roof"),s.boostPad(0,0,8,3,4),s.lightLine(0,1,2,0,1,10,4),s.plat(0,0,20,8,12,"roof"),e(-2,0,20),s.lightLine(2.5,1,15,2.5,1,25,5),s.gift(3.2,0,17),s.plat(0,0,33,8,10,"roof"),s.crate(-2,0,31,"orn"),s.crate(2,0,31,"orn"),s.enemy("plush",0,0,36,{axis:"x",range:2.5}),s.gift(-3,0,36),s.plat(-5.8,1.4,31,2.4,2.4,"mint"),s.plat(-5.8,2.8,35.5,2.4,2.4,"mint"),s.starPickup(-5.8,2.8,35.5),s.plat(0,1.5,45,8,10,"roof"),s.wind(-4,4,40,50,1.5,1,0,3.4,6,.4,2),s.hazard("fire",-2.5,1.5,45,2.5,1.4,2.5),e(2.7,1.5,45),s.lightLine(0,2.6,41,0,2.6,49,4),s.plat(0,1.5,58,8,10,"roof"),s.crate(0,1.5,58,"check"),s.cocoa(2.5,1.5,55),s.spring(-3.5,3,118),s.lightLine(-3.5,8,118,-3.5,11,118,3),s.lightLine(0,4.2,176,0,4.2,187,6),s.lightLine(0,4,20,0,4,28,4),s.crate(-3,1.5,61,"orn"),s.plat(0,3,71,8,10,"roof"),s.enemy("jack",2.6,3,71,{axis:"x",range:0}),s.wind(-4,4,66,76,3,1,0,3.8,7,.45),s.gift(3,3,74),s.bigLight(0,6.2,91.5),[[0,80.5],[2,86],[-2,91.5],[0,97]].forEach(([t,i],n)=>{s.plat(t,3,i,3,3,"brick",{crumble:n>=1}),s.light(t,4.4,i)}),s.plat(0,3,110,12,18,"roof"),s.crate(0,3,104,"check"),s.crate(-3,3,108,"orn"),s.crate(3,3,108,"orn"),s.crate(0,3,113,"boom"),s.enemy("wind",-3,3,114,{axis:"x",range:3,zrange:3}),s.enemy("wind",3,3,116,{axis:"x",range:3,zrange:3}),s.gift(4.5,3,114),s.plat(0,3,126,3.6,3.6,"mint",{move:{axis:"x",amp:3,speed:1.4}}),s.plat(0,3,133,3.6,3.6,"mint",{move:{axis:"x",amp:3,speed:1.4,phase:3}}),s.light(0,5,126),s.light(0,5,133),s.plat(0,3,146,10,16,"roof"),s.hazard("spike",-3,3,146,3,1,1),s.bigLight(-3,5.4,146),s.boostPad(0,3,140,3,4),s.plat(0,3,164,10,20,"roof"),s.crate(0,3,155,"check"),e(-2.5,3,158),e(2.5,3,162),e(-2.5,3,166),e(2.5,3,170),s.wind(-5,5,154,174,3,1,0,4.2,6,.5),s.wind(-5,5,154,174,3,-1,0,4.2,6,.5,3),s.lightLine(0,4,157,0,4,172,6),s.plat(0,3,190,12,24,"roof"),s.crate(-4,3,184,"life"),s.gift(-4.5,3,200),s.finish(0,3,197),s.addBoulder(0,197,6.4,7.4),Ti(s.scene,-7,0,100,"snowside");for(let t=-20;t<220;t+=13)$i(s.scene,-17-t%3*2,-7,t,1.57),$i(s.scene,17+t%4,-7,t+5,-1.57),t%26===0&&(Zs(s.scene,-9,-7,t),Zs(s.scene,9,-7,t));Ei(s.scene,0,100,3811962,14,130)}function qu(s){s.setMeta({id:"factory",name:"Toy Factory Frenzy",music:"factory",fog:2366012,fogNear:25,fogFar:100,skyTop:1380138,skyBot:5913226,aurora:[3912959,16763930],spawn:new b(0,.3,2),killY:-14,zones:[{x0:6.5,x1:220,z0:-75,z1:-60,mode:"side",lockZ:-67}],snow:120}),s.plat(0,0,0,10,14,"metal"),s.plat(0,0,-17,8,20,"conv",{conv:[3,0]}),s.enemy("wind",-2,0,-13,{axis:"x",range:2.5,zrange:2}),s.enemy("nut",-2,0,-22,{axis:"x",range:1.5}),s.hazard("fire",3,0,-20,2,1.4,2),s.vent(-3,0,-17,4,1.2),s.lightLine(-3,5,-17,-3,6.5,-17,3),s.lightLine(0,1,-8,0,1,-26,8),s.crate(-3,0,-10,"orn"),s.gift(-3.4,0,-9),s.plat(0,0,-32,8,8,"metal"),s.crate(0,0,-30,"check"),s.cocoa(3,0,-31),s.vent(-3,0,-35.5,4,0),s.plat(-3,4.2,-38,4,3,"mint"),s.lightLine(-3,5.4,-37,-3,5.4,-39,3),s.gift(-3,4.2,-38.2),s.bigLight(-3,6.3,-37),s.emitter(0,.4,-45,16755251,5),s.emitter(0,.4,-52,16755251,5),s.plat(0,0,-48,8,24,"conv",{conv:[-3,0]}),s.hazard("fire",-3,0,-41,2,1.4,2),s.hazard("piston",0,5,-45,6,2.4,3,{axis:"y",amp:2.3,speed:2.2}),s.hazard("piston",0,5,-52,6,2.4,3,{axis:"y",amp:2.3,speed:2.2,phase:Math.PI}),s.enemy("train",2,0,-56,{axis:"x",range:2.5,zrange:1.5}),s.crate(3,0,-38,"orn"),s.gift(3.4,0,-55),s.lightLine(0,1,-38,0,1,-58,8),s.plat(0,0,-67,10,10,"metal"),s.crate(-3.5,0,-67,"check"),s.gift(3.5,0,-70);let e=-67;s.plat(13,0,e,10,6,"metal"),s.lightLine(9,1,e,17,1,e,5),s.plat(25,0,e,12,6,"conv",{conv:[-4,0]}),s.enemy("wind",25,0,e,{axis:"x",range:4,zrange:0}),s.lightLine(20,1,e,31,1,e,6),s.plat(35,0,e,4,4,"mint",{move:{axis:"y",amp:2.2,speed:1.2}}),s.starPickup(35,5.6,e),s.plat(44,2.6,e,8,6,"metal"),s.crate(41,2.6,e,"check"),s.enemy("nut",45.5,2.6,e,{axis:"x",range:1.8,zrange:0}),s.plat(58,2.6,e,14,6,"metal"),s.hazard("piston",55,5,e,3,2.4,4,{axis:"y",amp:2.2,speed:2}),s.hazard("piston",61,5,e,3,2.4,4,{axis:"y",amp:2.2,speed:2,phase:Math.PI}),s.lightLine(52,3.6,e,64,3.6,e,8),s.vent(80,4.6,e-0,3.6,.6),s.plat(70,3,e,3,4,"mint",{crumble:!0}),s.plat(75,3.6,e,3,4,"mint"),s.gift(75,3.6,e),s.plat(80,4.6,e,3,4,"mint",{crumble:!0}),s.spring(63,2.6,e),s.lightLine(63,8,e,63,11,e,3),s.emitter(55,3.2,e,16755251,5),s.emitter(61,3.2,e,16755251,5),s.hazard("fire",14,0,e,2,1.4,2),s.light(72.5,5.5,e),s.light(77.5,6,e),s.plat(92,4.6,e,16,6,"metal"),s.crate(86,4.6,e,"check"),s.crate(94,4.6,e,"boom"),s.crate(97,4.6,e,"orn"),s.crate(90,4.6,e,"shield"),s.enemy("wind",91,4.6,e,{axis:"x",range:4,zrange:0}),s.enemy("wind",96,4.6,e,{axis:"x",range:2,zrange:0}),s.plat(106,4.6,e,4,4,"mint",{move:{axis:"x",amp:2.5,speed:1.1}}),s.plat(113,4.6,e,4,4,"mint",{move:{axis:"x",amp:2.5,speed:1.1,phase:2}}),s.light(106,6.5,e),s.light(113,6.5,e),s.plat(128,4.6,e,20,6,"metal"),s.crate(121,4.6,e,"life"),s.gift(123,4.6,e),s.finish(134,4.6,e,Math.PI/2);for(let t=0;t<28;t++){let i=new P(Nt(2+t%3,6+t%5*3,2+t%4),ne(t%2?"metal":"toy")),n=t%2?1:-1;i.position.set(-14+t%5*1+(t>=14?40+(t-14)*11:0),-2,n*14+(t>=14?e-14*n:-t*5+5)),s.scene.add(i)}for(let t=0;t<6;t++){let i=new P(new me(4,4,1,8),ne("metal"));i.rotation.x=Math.PI/2;let n=new Ve;n.position.set(20+t*22,8+t%2*4,e-18),n.add(i),i.position.set(0,0,0);for(let r=0;r<8;r++){let a=new P(new he(1.2,1.2,1.2),ce(16763930)),o=r/8*Math.PI*2;a.position.set(Math.cos(o)*4.2,Math.sin(o)*4.2,0),n.add(a)}s.scene.add(n),s.spinner(n,"z",(t%2?-1:1)*.6)}Ti(s.scene,-10,60,-50,"metal"),Ei(s.scene,60,-50,3811946,12,130)}var Da=class{constructor(e){A(this,"group",new Ve);A(this,"hp",6);A(this,"maxHp",6);A(this,"state","intro");A(this,"t",0);A(this,"dead",!1);A(this,"onDefeated",null);A(this,"pos",new b(0,4,-7));A(this,"shards",[]);A(this,"waves",[]);A(this,"icicles",[]);A(this,"atkQueue",[]);A(this,"atk",null);A(this,"atkT",0);A(this,"fired",0);A(this,"slamStage",0);A(this,"rainAcc",0);A(this,"core");A(this,"doneTimer",0);A(this,"arms",[]);A(this,"aura");A(this,"parts",[]);A(this,"flashT",0);A(this,"boomDone",!1);let t=new P(new me(1.1,.25,3.2,7),ne("baron"));t.position.y=1.6,this.group.add(t);let i=new P(new Kt(.95,0),ne("baron"));i.position.y=3.7,this.group.add(i);for(let l=0;l<5;l++){let c=new P(new Oe(.2,.9,4),fe(12579071)),h=l/5*Math.PI*2;c.position.set(Math.cos(h)*.65,4.55,Math.sin(h)*.65),c.rotation.z=-Math.cos(h)*.3,c.rotation.x=Math.sin(h)*.3,this.group.add(c)}for(let l of[-.35,.35]){let c=new P(new he(.28,.14,.1),fe(16724016));c.position.set(l,3.75,.85),this.group.add(c)}for(let l of[-1.9,1.9]){let c=new P(new Kt(.7,0),ne("baron"));c.position.set(l,2.4,.3),this.arms.push(c),this.group.add(c)}let n=new P(new at(.7,.1,6,10),fe(16765503));n.rotation.x=Math.PI/2,n.position.y=4.3,this.group.add(n);for(let l=0;l<8;l++){let c=l/8*Math.PI*2,h=new P(new Oe(.1,.4,4),fe(16765503));h.position.set(Math.cos(c)*.7,4.55,Math.sin(c)*.7),this.group.add(h)}for(let l=0;l<7;l++){let c=l/7*Math.PI*2,h=new P(new Oe(.25,1,4),fe(12579071));h.position.set(Math.cos(c)*1,2.9+l%2*.3,Math.sin(c)*.9-.1),h.rotation.z=-Math.cos(c)*.9,h.rotation.x=Math.sin(c)*.9,this.group.add(h)}for(let l of[-1,1])for(let c=0;c<3;c++){let h=new P(new Oe(.1,.5,4),fe(12579071));h.position.set(l*(1.9+(c-1)*.28),2,.65),h.rotation.x=Math.PI/2+.2,this.group.add(h)}let r=new P(new he(.5,.08,.1),ce(1053468));r.position.set(0,3.45,.88),this.group.add(r);for(let l=0;l<4;l++){let c=new P(new Oe(.05,.14,4),ce(15399167));c.rotation.x=Math.PI,c.position.set(-.18+l*.12,3.5,.9),this.group.add(c)}let a=new P(new nt(.2),fe(16724016));a.position.set(0,1.2,1.05),this.group.add(a);let o=new P(new he(2.4,2.8,.1),ce(2767498));o.position.set(0,1.9,-.8),this.group.add(o),this.core=new P(new nt(.45),fe(16765503)),this.core.position.set(0,2.2,.8),this.core.visible=!1,this.group.add(this.core),this.aura=new P(new at(3,.16,4,16),fe(16765503)),this.aura.rotation.x=Math.PI/2,this.aura.visible=!1,e.scene.add(this.aura),this.group.traverse(l=>{let c=l;c.isMesh&&this.parts.push({m:c,orig:c.material})}),this.group.scale.setScalar(1.25),this.group.position.copy(this.pos),e.scene.add(this.group),e.ev.msg("The Frost Baron stole the Christmas lights!",3),e.ev.sfx("sting")}get phase(){return this.hp>4?1:this.hp>2?2:3}queueAttacks(){let e=this.phase;this.atkQueue=e===1?["shards","shards"]:e===2?["shards","slam","rain"]:["rain","slam","shards","slam"]}hurtBoss(e,t){this.state==="fall"&&(this.hp--,this.flashT=.18,e.ev.sfx("bossHurt"),e.ev.shake(.7),e.ev.flash("rgba(255,255,255,0.35)"),this.hp>0&&e.collects.filter(i=>i.kind==="cocoa"&&!i.taken).length<2&&e.cocoa((Math.random()-.5)*16,0,3+Math.random()*7),e.particles.burst(this.pos.clone().add(new b(0,2,0)),12579071,30,8,5),this.core.visible=!1,this.hp<=0?(this.state="dead",this.t=0,e.ev.msg("The Frost Baron melts away!",3)):(this.state="recover",this.t=0,e.ev.msg(this.hp===4||this.hp===2?"He is getting angry!":"Hit!",1.2)))}update(e,t){let i=t.player;this.t+=e,t.ev.tempo(1+(this.phase-1)*.1);let n=new ye(this.phase===1?858943:this.phase===2?2757712:4853808);if(t.scene.fog.color.lerp(n,Math.min(1,e*.8)),t.scene.background.copy(t.scene.fog.color),this.aura.visible=this.state==="fall"&&!this.dead,this.aura.visible&&(this.aura.position.set(this.pos.x,.25,this.pos.z),this.aura.rotation.z+=e*3,this.aura.scale.setScalar(1+Math.sin(t.time*8)*.08)),this.flashT>0){this.flashT-=e;let a=fe(16777215);this.parts.forEach(({m:o,orig:l})=>{o.material=this.flashT>0?a:l})}let r=new b(i.pos.x,0,i.pos.z);switch(this.group.rotation.y=Math.atan2(r.x-this.pos.x,r.z-this.pos.z),this.arms.forEach((a,o)=>{a.rotation.y+=e*2,a.position.y=2.4+Math.sin(t.time*3+o*3)*.2}),this.state){case"intro":this.pos.y=4+Math.sin(this.t*2)*.3,this.t>2.8&&(this.state="attack",this.t=0,this.queueAttacks(),this.atk=null);break;case"attack":this.doAttack(e,t);break;case"fall":{this.pos.x+=(0-this.pos.x)*Math.min(1,e*4),this.pos.z+=(-2-this.pos.z)*Math.min(1,e*4),this.pos.y+=(0-this.pos.y)*Math.min(1,e*6),this.core.visible=Math.floor(t.time*6)%2===0,this.group.rotation.z=Math.sin(this.t*6)*.08;let o=Math.hypot(i.pos.x-this.pos.x,i.pos.z-this.pos.z),l=i.spinT>0&&o<3&&Math.abs(i.pos.y-this.pos.y)<2.5,c=i.rolling&&o<2.4,h=i.poundT>0&&o<3.4,u=i.vel.y<0&&i.pos.y>this.pos.y+2.2&&i.pos.y<this.pos.y+5.2&&o<1.7;this.t>.5&&(l||c||u||h)?(u&&(i.vel.y=12),this.hurtBoss(t,l?"spin":"other")):this.t>5.5&&(this.state="recover",this.t=0,this.core.visible=!1,t.ev.msg("Too slow!",1));break}case"recover":this.group.rotation.z=0,this.pos.y+=(4-this.pos.y)*Math.min(1,e*3),this.t>1.2&&(this.state="attack",this.t=0,this.queueAttacks(),this.atk=null);break;case"dead":if(this.group.rotation.z+=e*3,this.group.scale.multiplyScalar(1-e*.5),Math.floor(this.t*10)!==Math.floor((this.t-e)*10)&&t.particles.burst(this.pos.clone().add(new b((Math.random()-.5)*3,2+Math.random()*2,(Math.random()-.5)*3)),12579071,8,5,4),this.doneTimer+=e,this.doneTimer>2.4&&!this.boomDone){this.boomDone=!0,t.ev.shake(1),t.ev.sfx("boom"),t.confetti(this.pos);for(let a=0;a<4;a++)t.particles.burst(this.pos.clone().add(new b(0,2,0)),16777215,40,12,6)}this.doneTimer>2.6&&!this.dead&&(this.dead=!0,this.group.visible=!1,this.onDefeated?.());break}this.group.position.copy(this.pos),this.updateProjectiles(e,t),this.state!=="fall"&&this.state!=="dead"&&!i.dead&&Math.hypot(i.pos.x-this.pos.x,i.pos.z-this.pos.z)<1.9&&i.pos.y<this.pos.y+4.2&&i.pos.y+i.h>this.pos.y&&i.hurt(this.pos)}doAttack(e,t){let i=t.player;if(!this.atk){let r=this.atkQueue.shift();if(!r){this.state="fall",this.t=0,t.ev.msg("He is exposed! Spin or stomp him!",2);return}this.atk=r,this.atkT=0,this.fired=0,this.slamStage=0,this.rainAcc=0}this.atkT+=e;let n=1+(this.phase-1)*.25;if(this.atk==="shards"){let r=t.time*.9*n;this.pos.x+=(Math.cos(r)*9-this.pos.x)*Math.min(1,e*2),this.pos.z+=(Math.sin(r)*6-2-this.pos.z)*Math.min(1,e*2),this.pos.y=4+Math.sin(this.atkT*4)*.4;let a=1.1/n;if(this.atkT>.8+this.fired*a&&this.fired<3){this.fired++;let o=3+this.phase*2,l=Math.atan2(i.pos.x-this.pos.x,i.pos.z-this.pos.z);for(let c=0;c<o;c++){let h=l+(c-(o-1)/2)*.22,u=new P(new Oe(.28,1.1,4),ne("shard"));u.position.copy(this.pos).add(new b(0,2.2,0)),u.rotation.x=Math.PI/2,u.rotation.y=h;let d=new b(Math.sin(h),0,Math.cos(h)).multiplyScalar(8.5*n);u.lookAt(u.position.clone().add(d)),t.scene.add(u),this.shards.push({mesh:u,vel:d,life:3.5})}t.ev.sfx("shard")}this.atkT>.8+3*a+.4&&(this.atk=null)}else if(this.atk==="slam")if(this.slamStage===0)this.pos.x+=(i.pos.x-this.pos.x)*Math.min(1,e*3),this.pos.z+=(i.pos.z-this.pos.z)*Math.min(1,e*3),this.pos.y+=(8-this.pos.y)*Math.min(1,e*4),this.atkT>1.4/n&&(this.slamStage=1,this.atkT=0);else if(this.slamStage===1){if(this.pos.y-=40*e,this.pos.y<=.1){this.pos.y=0,this.slamStage=2,this.atkT=0,t.ev.sfx("slam"),t.ev.shake(.8);let r=new P(new at(1,.22,4,20),fe(12579071));r.rotation.x=Math.PI/2,r.position.set(this.pos.x,.35,this.pos.z),t.scene.add(r),this.waves.push({mesh:r,r:1}),t.particles.burst(this.pos,16777215,24,8,2)}}else this.atkT>1&&(this.atk=null);else if(this.atk==="rain"){this.pos.x+=(0-this.pos.x)*Math.min(1,e*2),this.pos.z+=(-4-this.pos.z)*Math.min(1,e*2),this.pos.y=5+Math.sin(this.atkT*5)*.3,this.rainAcc+=e;let r=this.phase===3?.26:.4;if(this.rainAcc>r&&this.atkT<3.6){this.rainAcc=0;let a=dt.clamp(i.pos.x+(Math.random()-.5)*5,-11,11),o=dt.clamp(i.pos.z+(Math.random()-.5)*5,-11,11),l=new P(new Oe(.5,3,5),ne("shard"));l.rotation.x=Math.PI,l.position.set(a,14,o),l.visible=!1;let c=new P(new Ws(.2,1.2,12),new Ct({color:16728128,transparent:!0,opacity:.6,side:qi}));c.rotation.x=-Math.PI/2,c.position.set(a,.06,o),t.scene.add(l,c),this.icicles.push({mesh:l,ring:c,x:a,z:o,t:0,hit:!1})}this.atkT>4.6&&(this.atk=null)}}updateProjectiles(e,t){let i=t.player,n=new b(i.pos.x,i.pos.y+.9,i.pos.z);for(let r of this.shards){r.life-=e,r.mesh.position.addScaledVector(r.vel,e);let a=r.mesh.position.distanceTo(n);!i.dead&&i.spinT>0&&a<2.2?(r.life=0,t.particles.burst(r.mesh.position,12579071,6,3,1),t.ev.sfx("stomp")):!i.dead&&a<.95&&(r.life=0,i.hurt(r.mesh.position)),r.life<=0&&t.scene.remove(r.mesh)}this.shards=this.shards.filter(r=>r.life>0);for(let r of this.waves){r.r+=9*e,r.mesh.scale.setScalar(r.r);let a=Math.hypot(i.pos.x-r.mesh.position.x,i.pos.z-r.mesh.position.z);!i.dead&&Math.abs(a-r.r)<.9&&i.pos.y<.7&&i.hurt(new b(r.mesh.position.x,0,r.mesh.position.z)),r.r>18&&t.scene.remove(r.mesh)}this.waves=this.waves.filter(r=>r.r<=18);for(let r of this.icicles)r.t+=e,r.t<.9?(r.ring.material.opacity=.3+r.t/.9*.6,r.ring.scale.setScalar(.6+r.t*.5)):r.t<1.15?(r.mesh.visible=!0,r.mesh.position.y=14-(r.t-.9)/.25*12.5):r.hit||(r.hit=!0,r.mesh.position.y=1.5,t.ev.sfx("crate"),t.particles.burst(new b(r.x,.3,r.z),12579071,10,4,3),!i.dead&&Math.hypot(i.pos.x-r.x,i.pos.z-r.z)<1.3&&i.pos.y<1.8&&i.hurt(new b(r.x,0,r.z))),r.t>1.6&&(t.scene.remove(r.mesh,r.ring),r.t=99);this.icicles=this.icicles.filter(r=>r.t<90)}reset(e){for(let t of this.shards)e.scene.remove(t.mesh);for(let t of this.waves)e.scene.remove(t.mesh);for(let t of this.icicles)e.scene.remove(t.mesh,t.ring);this.shards=[],this.waves=[],this.icicles=[],(this.state==="attack"||this.state==="intro")&&(this.atk=null,this.queueAttacks())}};function Yu(s){s.setMeta({id:"boss",name:"The Frost Baron",music:"boss",fog:858943,fogNear:30,fogFar:110,skyTop:329752,skyBot:2759258,aurora:[16726891,3912959],spawn:new b(0,.3,10),killY:-14,zones:[],boss:!0,snow:650}),s.plat(0,0,0,28,28,"ice",{h:2});for(let[t,i]of[[-13,-13],[13,-13],[-13,13],[13,13]]){let n=new P(new me(.9,1.1,9,6),ne("candy"));n.position.set(t,4.5,i),s.scene.add(n)}s.crate(-8,0,8,"orn"),s.crate(8,0,8,"orn"),s.crate(0,0,2,"shield");for(let t=0;t<8;t++){let i=t/8*Math.PI*2;Zi(s.scene,Math.cos(i)*26,-4,Math.sin(i)*26,1.6)}En(s.scene,-16,0,0,5),En(s.scene,16,0,0,5),Ti(s.scene,-12,0,0,"ice"),Ei(s.scene,0,0,1714794,14,110);let e=new Ve;for(let t=0;t<10;t++){let i=t/10*Math.PI*2;if(Math.sin(i)>.2)continue;let n=new P(new nt(1.1),ne("shard"));n.scale.y=2,n.position.set(Math.cos(i)*20,3+t%2*2,Math.sin(i)*20),e.add(n)}s.scene.add(e),s.spinner(e,"y",.25),s.boss=new Da(s)}var Ki=class{constructor(e,t=1){A(this,"scene",e);A(this,"rng");A(this,"meshes",[]);let i=t>>>0;this.rng=()=>(i=i*1664525+1013904223>>>0)/4294967296}count(e){return Math.max(0,Math.round(e*ke.detail))}r(e,t){return e+(t-e)*this.rng()}pick(e){return e[Math.floor(this.rng()*e.length)]}ring(e,t,i=0,n=0){let r=this.rng()*Math.PI*2,a=Math.sqrt(this.r(e*e,t*t));return{x:i+Math.cos(r)*a,z:n+Math.sin(r)*a}}inst(e,t,i,n={}){if(!i.length)return null;let r=new na(e,t,i.length),a=new bt,o=new ye,l=!1;return i.forEach((c,h)=>{a.position.set(c.x,c.y,c.z);let u=c.s??1;a.scale.set(c.sx??u,c.sy??u,c.sz??u),a.rotation.set(0,c.ry??0,0),a.updateMatrix(),r.setMatrixAt(h,a.matrix),c.c!==void 0&&(o.setHex(c.c),r.setColorAt(h,o),l=!0)}),r.instanceMatrix.needsUpdate=!0,l&&r.instanceColor&&(r.instanceColor.needsUpdate=!0),r.castShadow=n.cast??!0,r.receiveShadow=!0,this.scene.add(r),this.meshes.push(r),r}pines(e){let t=(i,n)=>i.translate(0,n,0);this.inst(t(new me(.25,.36,1.5,7),.75),ne("wood"),e);for(let i=0;i<4;i++){let n=2.1-i*.45,r=1.9,a=1.5+i*1.05+r*.5;this.inst(t(new Oe(n,r,9),a),ne("pine"),e),this.inst(t(new Oe(n*.74,r*.5,9),a+r*.3),ne("snow"),e,{cast:!1})}}rocks(e){this.inst(new Kt(1,0),ce(8030374),e),this.inst(new Kt(1,0).scale(.8,.4,.8).translate(0,.6,0),ne("snow"),e,{cast:!1})}mounds(e){this.inst(new Ae(1,12,7),ne("snow"),e,{cast:!1})}crystals(e){let t=new nt(1,0).scale(.55,1.6,.55).translate(0,1.4,0);this.inst(t,fe(16777215),e,{cast:!1})}gumdrops(e){this.inst(new Ae(1,10,6,0,Math.PI*2,0,Math.PI/2),ce(16777215),e)}canes(e){this.inst(new me(.2,.2,1,7).translate(0,.5,0),ne("candy"),e),this.inst(new at(.4,.2,6,10,Math.PI).translate(.4,1,0),ne("candy"),e)}lollipops(e){this.inst(new me(.07,.07,1,6).translate(0,.5,0),ce(16053492),e),this.inst(new me(.4,.4,.09,14).rotateX(Math.PI/2).translate(0,1.2,0),ne("mint"),e)}presents(e){this.inst(new he(1,.8,1).translate(0,.4,0),ce(16777215),e),this.inst(new he(1.06,.84,.16).translate(0,.4,0),fe(16765503),e,{cast:!1}),this.inst(new he(.16,.84,1.06).translate(0,.4,0),fe(16765503),e,{cast:!1})}lamps(e){this.inst(new me(.06,.09,3,6).translate(0,1.5,0),ne("candy"),e),this.inst(new Ae(.2,8,6).translate(0,3.1,0),fe(16773280),e,{cast:!1})}bulbs(e,t=.11){this.inst(new Ae(t,6,5),fe(16777215),e,{cast:!1})}houses(e){this.inst(new he(5,3,4).translate(0,1.5,0),ne("wood"),e),this.inst(new Oe(4,2,4).rotateY(Math.PI/4).translate(0,4,0),ne("snow"),e),this.inst(new he(.8,1.6,.8).translate(1.4,4.2,-.8),ne("brick"),e),this.inst(new he(.9,.9,.1).translate(-1.4,1.8,2.02),fe(16769162),e,{cast:!1}),this.inst(new he(.9,.9,.1).translate(1.4,1.8,2.02),fe(16769162),e,{cast:!1}),this.inst(new he(.9,1.6,.1).translate(0,.8,2.02),ce(11739183),e)}snowmen(e){let t=ne("snow");this.inst(new Ae(.6,12,9).translate(0,.6,0),t,e),this.inst(new Ae(.45,12,9).translate(0,1.35,0),t,e),this.inst(new Ae(.34,12,9).translate(0,1.9,0),t,e),this.inst(new me(.26,.29,.5,10).translate(0,2.35,0),ce(1776418),e),this.inst(new Oe(.07,.4,6).rotateX(Math.PI/2).translate(0,1.9,.45),ce(16742938),e,{cast:!1}),this.inst(new at(.34,.09,6,12).rotateX(Math.PI/2).translate(0,1.62,0),ce(16777215),e,{cast:!1})}icicles(e){this.inst(new Oe(.14,1,5).rotateX(Math.PI).translate(0,-.5,0),ne("shard"),e,{cast:!1})}clumps(e,t="snow"){this.inst(new Kt(1,0),ne(t),e,{cast:!1})}spikes(e){this.inst(new Oe(1,1,5).translate(0,.5,0),ne("shard"),e)}shards(e){return this.inst(new nt(1,0).scale(.5,1.4,.5),ne("shard"),e,{cast:!1})}beams(e,t="metal"){this.inst(new he(1,1,1),ne(t),e)}pipes(e){this.inst(new me(.4,.4,1,8).rotateZ(Math.PI/2),ne("metal"),e)}vpipes(e){this.inst(new me(.5,.5,1,8).translate(0,.5,0),ne("metal"),e)}tanks(e){this.inst(new me(1,1,1,14).translate(0,.5,0),ne("metal"),e),this.inst(new me(1.03,1.03,.06,14).translate(0,.3,0),ne("toy"),e,{cast:!1}),this.inst(new me(1.03,1.03,.06,14).translate(0,.7,0),ne("toy"),e,{cast:!1})}gears(e){this.inst(new me(1,1,.25,16).rotateX(Math.PI/2),ne("toy"),e),this.inst(new me(.25,.25,.4,8).rotateX(Math.PI/2),ne("metal"),e)}crates(e){this.inst(new he(1,1,1).translate(0,.5,0),ne("wood"),e)}fireflies(e,t,i,n,r,a,o,l=16773280,c=.28,h){if(e<=0)return;let u=new Float32Array(e*3),d=new Float32Array(e*3);for(let v=0;v<e;v++)d[v*3]=t+(this.rng()-.5)*2*r,d[v*3+1]=i+this.rng()*a,d[v*3+2]=n+(this.rng()-.5)*2*o;u.set(d);let p=new Ke;p.setAttribute("position",new vt(u,3));let f=document.createElement("canvas");f.width=f.height=32;let x=f.getContext("2d"),m=x.createRadialGradient(16,16,0,16,16,16);m.addColorStop(0,"rgba(255,255,255,1)"),m.addColorStop(1,"rgba(255,255,255,0)"),x.fillStyle=m,x.fillRect(0,0,32,32);let g=new Di(p,new Mi({color:l,size:c,map:new Dt(f),transparent:!0,depthWrite:!1,blending:_n,sizeAttenuation:!0}));g.frustumCulled=!1,this.scene.add(g),h?.tickers.push(v=>{let _=p.attributes.position;for(let y=0;y<e;y++)_.setXYZ(y,d[y*3]+Math.sin(v*.6+y)*.8,d[y*3+1]+Math.sin(v*.9+y*1.7)*.6,d[y*3+2]+Math.cos(v*.5+y*.7)*.8);_.needsUpdate=!0})}};var Zu=[16751288,10158024,16769162,10143999,14199039,16758922],bc=[14032954,2076250,2775240,16765503,16739280,9067519],us=[7334143,16743129,10158024,16769162,11569919];function $s(s,e){let t=[],i=[],n=[],r=[],a=[];for(let o of s.solids){if(o.crate||o.move||o.crumble)continue;let l=o.max.y,c=o.s.x,h=o.s.z,u=c*h,d=o.kind==="snow"||o.kind==="roof",p=Math.min(120,Math.round(u*.16*ke.detail));for(let f=0;f<p;f++){let x=o.c.x+(e.rng()-.5)*(c-.4),m=o.c.z+(e.rng()-.5)*(h-.4),g=e.r(.07,.3),v={x,y:l+g*.25,z:m,sx:g*e.r(1,2),sy:g*.55,sz:g*e.r(1,2),ry:e.rng()*6};d?t.push(v):o.kind==="ice"?i.push(v):o.kind==="metal"||o.kind==="conv"?(v.sx=v.sz=.1,v.sy=.05,n.push(v)):(o.kind==="candy"||o.kind==="mint")&&(v.c=e.pick(Zu),a.push(v))}if((d||o.kind==="ice")&&c>=3){let f=1.15/Math.max(.35,ke.detail),x=(m,g,v,_)=>{let y=Math.hypot(v-m,_-g),E=Math.max(1,Math.floor(y/f));for(let M=0;M<=E;M++){let C=M/E;r.push({x:m+(v-m)*C+(e.rng()-.5)*.3,y:o.min.y+.05,z:g+(_-g)*C+(e.rng()-.5)*.3,sx:e.r(.7,1.5),sy:e.r(.5,2.2),sz:e.r(.7,1.5)})}};x(o.min.x,o.max.z,o.max.x,o.max.z),x(o.min.x,o.min.z,o.max.x,o.min.z),x(o.min.x,o.min.z,o.min.x,o.max.z),x(o.max.x,o.min.z,o.max.x,o.max.z)}}e.clumps(t,"snow"),e.clumps(i,"ice"),e.clumps(a,"snow"),n.length&&e.inst(new me(1,1,1,6),new jt({color:13226723}),n,{cast:!1}),e.icicles(r.slice(0,1400))}function Si(s,e,t,i,n,r,a,o={},l=0,c=0){let h=[];for(let u=0;u<e;u++){let d=s.ring(t,i,l,c);h.push({x:d.x,y:n,z:d.z,s:s.r(r,a),ry:s.rng()*6.28,...o})}return h}function am(s){let e=new Ki(s.scene,11);$s(s,e);let t=-10;e.pines(Si(e,e.count(280),28,110,t,2.2,4.8)),e.rocks(Si(e,e.count(60),25,75,t,1.5,5).map(a=>({...a,sx:a.s*e.r(.8,1.6),sy:a.s*e.r(.6,1.1),sz:a.s*e.r(.8,1.6)}))),e.mounds(Si(e,e.count(80),25,110,t,3,8).map(a=>({...a,sy:a.s*.4})));let i=a=>{let o=Math.floor(e.rng()*4);o===1&&a>=2&&(o=0);let l=0,c=(e.rng()-.5)*2*(22-a),h=23-a;return o===0?{x:c,z:-h}:o===1?{x:c,z:h}:o===2?{x:-h,z:c}:{x:h,z:c}},n=(a,o,l)=>Array.from({length:a},()=>l(i(o)));if(e.mounds(n(e.count(30),1.5,a=>({x:a.x,y:-.15,z:a.z,sx:e.r(1.4,3),sy:e.r(.4,.9),sz:e.r(1.4,3)}))),e.rocks(n(e.count(24),1,a=>({x:a.x,y:.1,z:a.z,sx:e.r(.4,1.1),sy:e.r(.3,.8),sz:e.r(.4,1.1),ry:e.rng()*6}))),e.crystals(n(e.count(44),2,a=>({x:a.x,y:0,z:a.z,s:e.r(.5,1.3),c:e.pick(us),ry:e.rng()*6}))),e.presents(n(e.count(46),3,a=>({x:a.x,y:0,z:a.z,s:e.r(.6,1.3),c:e.pick(bc),ry:e.rng()*6}))),e.canes(n(e.count(44),2.5,a=>({x:a.x,y:0,z:a.z,s:e.r(1.2,3),ry:e.rng()*6}))),e.snowmen(n(e.count(14),4,a=>({x:a.x,y:0,z:a.z,s:e.r(.8,1.4),ry:Math.atan2(-a.x,-a.z)}))),ke.detail>=.5){let a=[],o=[],l=[],c=2.4/Math.min(1.6,ke.detail+.2);for(let h=0;h<4;h++){let u=h<2,d=h%2?22.5:-22.5,p=Math.floor(45/c);for(let f=0;f<=p;f++){let x=-22.5+f/p*45,m=u?x:d,g=u?d:x;if(a.push({x:m,y:0,z:g,sx:.18,sy:1.1,sz:.18}),f<p){let v=-22.5+(f+1)/p*45,_=u?(x+v)/2:d,y=u?d:(x+v)/2;o.push({x:_,y:.8,z:y,sx:u?c:.1,sy:.1,sz:u?.1:c});for(let E=0;E<4;E++){let M=(E+.5)/4,C=u?x+(v-x)*M:d,L=u?d:x+(v-x)*M;l.push({x:C,y:1.5-Math.sin(M*Math.PI)*.35,z:L,c:us[(f+E)%5]})}}}}e.beams(a,"wood"),e.beams(o,"wood"),e.bulbs(l)}e.lamps(n(e.count(14),3.5,a=>({x:a.x,y:0,z:a.z,s:1.2})));let r=Si(e,e.count(34),40,105,t,1.6,2.6);e.houses(r);for(let a of r.slice(0,Math.min(10,r.length)))s.emitter(a.x+1.4*a.s,t+4.4*a.s,a.z,12105936,1.6);e.pines(Si(e,e.count(60),22,30,t,2.2,3.4)),e.fireflies(e.count(260),0,1,0,30,9,30,16773280,.3,s),e.fireflies(e.count(120),0,2,-10,25,12,25,10479871,.26,s)}function om(s){let e=new Ki(s.scene,23);$s(s,e);let t=-9,i=(n,r,a,o,l,c,h,u,d=()=>({}))=>Array.from({length:n},()=>({x:(e.rng()<.5?-1:1)*e.r(r,a),y:c,z:e.r(o,l),s:e.r(h,u),ry:e.rng()*6.28,...d()}));e.gumdrops(i(e.count(300),5,12,10,-225,t,.8,2.6,()=>({c:e.pick(Zu)}))),e.lollipops(i(e.count(150),5,12,10,-225,t,2,5,()=>({}))),e.canes(i(e.count(160),13,30,10,-225,t,3,8)),e.pines(i(e.count(260),22,95,30,-240,t,2.2,4.4)),e.presents(i(e.count(130),5,11.5,10,-225,t,.8,2.2,()=>({c:e.pick(bc)}))),e.mounds(i(e.count(150),4,14,10,-225,t,2,5,()=>({})).map(n=>({...n,sy:n.s*.4,c:e.pick([16777215,16767208,14219519])}))),e.crystals(i(e.count(110),6,20,10,-225,t,.8,2.8,()=>({c:e.pick(us)}))),e.rocks(i(e.count(60),18,60,30,-240,t,2,6)),e.snowmen(i(e.count(30),6,11,5,-220,t,1.6,2.6)),e.houses(i(e.count(26),40,90,20,-230,t,2,3).map(n=>({...n,ry:n.ry}))),e.fireflies(e.count(300),0,-6,-105,20,22,125,16769279,.3,s),e.fireflies(e.count(150),0,0,-105,12,10,125,12579071,.24,s)}function lm(s){let e=new Ki(s.scene,37);$s(s,e);let t=-7,i=(c,h,u,d,p,f,x,m,g=()=>({}))=>Array.from({length:c},()=>{let v=e.rng()<.5?-1:1,_=e.r(d,p);return{x:v*e.r(h,u),y:f,z:_,s:e.r(x,m),ry:v>0?-Math.PI/2+e.r(-.3,.3):Math.PI/2+e.r(-.3,.3),...g()}}),n=i(e.count(150),14,70,-30,240,t,1.3,2.6);e.houses(n);for(let c of n.slice(0,Math.min(14,n.length)))s.emitter(c.x+1.4*c.s,t+4.7*c.s,c.z,11579592,1.8);e.pines(i(e.count(260),24,120,-40,250,t,2.2,4.4)),e.mounds(i(e.count(120),10,100,-40,250,t,2,7).map(c=>({...c,sy:c.s*.35}))),e.rocks(i(e.count(50),20,90,-40,250,t,1.5,5)),e.crystals(i(e.count(40),12,60,-30,240,t,1,3.4,()=>({c:e.pick(us)}))),e.presents(i(e.count(70),11,18,-20,235,t,1,2.2,()=>({c:e.pick(bc)}))),e.snowmen(i(e.count(30),11,20,-20,235,t,1.6,2.6));let r=[];for(let c=-20;c<235;c+=10/Math.max(.5,ke.detail))r.push(c);let a=[],o=[];r.forEach((c,h)=>{for(let u of[-9,9])a.push({x:u,y:t,z:c,sy:3.2,sx:1.2,sz:1.2});if(h%2===0)for(let u=0;u<=14;u++){let d=u/14;o.push({x:-9+18*d,y:t+9.8-Math.sin(d*Math.PI)*1.3,z:c,c:us[(h+u)%5]})}}),e.lamps(a),e.bulbs(o,.16);let l=Array.from({length:e.count(140)},()=>({x:e.r(-60,60),y:e.r(6,36),z:e.r(-30,240),s:e.r(.5,1.2),c:e.pick([16757611,16743034,16769162])}));e.inst(new Ae(.4,8,6),fe(16777215),l,{cast:!1}),e.fireflies(e.count(260),0,-2,100,40,28,140,16767392,.34,s)}function cm(s){let e=new Ki(s.scene,51);$s(s,e);let t=-10,i=()=>{if(e.rng()<.45)return{x:(e.rng()<.5?-1:1)*e.r(7,22),z:e.r(12,-75),fwd:!0};let d=e.rng()<.5?-1:1;return{x:e.r(0,150),z:-67+d*e.r(8,26),fwd:!1}},n=[],r=[],a=[],o=[],l=[],c=[],h=[],u=[];for(let d=0;d<e.count(150);d++){let p=i(),f=e.r(6,22),x=e.r(2,16);n.push({x:p.x,y:x,z:p.z,sx:f,sy:1,sz:1,ry:p.fwd?Math.PI/2:0})}for(let d=0;d<e.count(70);d++){let p=i();r.push({x:p.x,y:t,z:p.z,sx:e.r(.6,1.6),sy:e.r(10,26),sz:e.r(.6,1.6)})}for(let d=0;d<e.count(60);d++){let p=i();a.push({x:p.x,y:t,z:p.z,sx:e.r(2,4),sy:e.r(7,16),sz:e.r(2,4)})}for(let d=0;d<e.count(90);d++){let p=i();o.push(p.fwd?{x:0,y:e.r(15,24),z:p.z,sx:e.r(26,40),sy:.7,sz:.7}:{x:p.x,y:e.r(15,24),z:-67,sx:.7,sy:.7,sz:e.r(26,40)})}for(let d=0;d<e.count(100);d++){let p=i();l.push({x:p.x,y:t,z:p.z,sx:.9,sy:e.r(14,32),sz:.9})}for(let d=0;d<e.count(150);d++){let p=i(),f=e.r(1.5,4);for(let x=0;x<3;x++)c.push({x:p.x+e.r(-1.5,1.5),y:t+x*f,z:p.z+e.r(-1.5,1.5),sx:f,sy:f,sz:f,ry:e.rng()*6})}for(let d=0;d<e.count(120);d++){let p=i();h.push({x:p.x,y:e.r(3,26),z:p.z,s:e.r(.25,.5),c:e.pick([16726843,16757802,3932026])})}for(let d=0;d<e.count(26);d++){let p=i();u.push({x:p.x,y:e.r(8,24),z:p.fwd?p.z:-91,s:e.r(2,6),ry:0})}e.pipes(n),e.vpipes(r),e.tanks(a),e.beams(o),e.beams(l),e.crates(c),e.bulbs(h,.45),e.gears(u);for(let d=0;d<Math.min(8,e.count(8));d++){let p=i();s.emitter(p.x,t+12,p.z,15263984,3)}e.fireflies(e.count(160),60,0,-50,90,14,40,16754762,.26,s)}function hm(s){let e=new Ki(s.scene,67);$s(s,e);let t=-12;e.spikes(Si(e,e.count(240),20,85,t,1,2).map(n=>({...n,sx:n.s*e.r(.8,2),sy:e.r(6,28),sz:n.s*e.r(.8,2)}))),e.crystals(Si(e,e.count(130),16,70,t,1.4,4.2).map(n=>({...n,c:e.pick(us)}))),e.pines(Si(e,e.count(170),34,110,t,2.2,4.6)),e.mounds(Si(e,e.count(90),20,100,t,3,8).map(n=>({...n,sy:n.s*.4}))),e.rocks(Si(e,e.count(60),18,80,t,2,6));let i=e.shards(Array.from({length:e.count(110)},()=>{let n=e.ring(24,56);return{x:n.x,y:e.r(4,32),z:n.z,s:e.r(.8,3),ry:e.rng()*6}}));i&&s.spinner(i,"y",.04),e.fireflies(e.count(320),0,0,0,40,18,40,16743129,.34,s),e.fireflies(e.count(200),0,0,0,40,18,40,7334143,.3,s)}function $u(s){let e={hub:am,candy:om,chimney:lm,factory:cm,boss:hm}[s.meta.id];e?.(s)}var um=[["candy","Candy Cane Canyon"],["chimney","Chimney Chase"],["factory","Toy Factory Frenzy"],["boss","The Frost Baron"]],ds=(s,e)=>Bt?e:s,Js=[{id:"move",title:"Move",text:()=>ds("Move with W A S D or the arrow keys.","Drag on the left side of the screen to move."),done:(s,e)=>Math.hypot(s.pos.x-e.x,s.pos.z-e.z)>4},{id:"jump",title:"Jump",text:()=>ds("Press SPACE to jump.","Tap JUMP."),done:s=>s.jumps>=1||!s.ground},{id:"double",title:"Double jump",text:()=>ds("Press SPACE again in mid-air for a double jump.","Tap JUMP again in mid-air."),done:s=>s.jumps>=2&&!s.ground},{id:"spin",title:"Spin",text:()=>ds("Press J to spin. It breaks crates and knocks out enemies.","Tap SPIN. It breaks crates and knocks out enemies."),done:s=>s.spinT>0},{id:"roll",title:"Roll",text:()=>ds("Press K to roll. You crush crates and enemies on the way.","Tap ROLL. You crush crates and enemies on the way."),done:s=>s.rolling},{id:"pound",title:"Ground pound",text:()=>ds("Jump, then press K in the air to slam down.","Jump, then tap ROLL in the air to slam down."),done:s=>s.pounding}],dm=[...["ginger","plush","monkey","deer","horse","dragon"].map(s=>({id:`e_${s}`,text:s==="ginger"?"Gingerbread guard! Jump on its head or spin to crumble it.":"Toy on patrol! Stomp it, spin into it or roll through it.",test:(e,t)=>ps(e,t,s,13)})),{id:"e_nut",text:"Nutcracker! A spin only stuns it. Then jump on it.",test:(s,e)=>ps(s,e,"nut",13)},{id:"e_yeti",text:"Snow beast! Spin to stun it, then jump on its head.",test:(s,e)=>ps(s,e,"yeti",14)},{id:"e_jack",text:"Jack-in-the-box! Jump on it when it drops down.",test:(s,e)=>ps(s,e,"jack",13)},{id:"e_wind",text:"Wind-up robot! It chases you when you get close.",test:(s,e)=>ps(s,e,"wind",13)},{id:"e_train",text:"Toy train! It rushes back and forth. Jump over or stomp it.",test:(s,e)=>ps(s,e,"train",13)},{id:"h_fire",text:"Fire melts you! Do not stay in it. Hot cocoa warms you back up.",test:(s,e)=>s.hazards.some(t=>t.kind==="fire"&&Ft(t.c,e)<14)},{id:"h_spike",text:"Ice spikes hurt. Jump over them.",test:(s,e)=>s.hazards.some(t=>t.kind==="spike"&&Ft(t.c,e)<14)},{id:"h_piston",text:"Pistons crush! Time your run between the slams.",test:(s,e)=>s.hazards.some(t=>t.kind==="piston"&&Ft(t.c,e)<14)},{id:"c_orn",text:"Ornament crates hold lights. Spin or roll into them, or jump on them.",test:(s,e)=>Ks(s,e,"orn")},{id:"c_boom",text:"Boom crate! Step back after you touch it.",test:(s,e)=>Ks(s,e,"boom")},{id:"c_check",text:"Bell crate: a checkpoint. Touch it to save your spot.",test:(s,e)=>Ks(s,e,"check")},{id:"c_shield",text:"Shield crate! It blocks one hit.",test:(s,e)=>Ks(s,e,"shield")},{id:"c_life",text:"Heart crate: an extra life!",test:(s,e)=>Ks(s,e,"life")},{id:"s_spring",text:"Springs launch you high. Hold JUMP for extra height.",test:(s,e)=>s.springs.some(t=>Ft(t.pos,e)<12)},{id:"p_crumble",text:"This ice cracks when you stand on it. Keep moving!",test:(s,e)=>s.solids.some(t=>t.crumble&&Ft(t.c,e)<12)},{id:"p_syrup",text:"Sticky syrup slows you down. Jump to keep your speed!",test:(s,e)=>s.solids.some(t=>t.kind==="ginger"&&Math.abs(t.c.x-e.pos.x)<t.s.x/2+6&&Math.abs(t.c.z-e.pos.z)<t.s.z/2+6&&Math.abs(t.max.y-e.pos.y)<3)},{id:"w_wind",text:"Wind gusts push you sideways. Watch the streaks and stay away from the edge!",test:(s,e)=>s.winds.some(t=>e.pos.x>t.x0-6&&e.pos.x<t.x1+6&&e.pos.z>t.z0-6&&e.pos.z<t.z1+6&&Math.abs(e.pos.y-t.y0)<4)},{id:"v_vent",text:"Steam vents blast you upward when they glow. Time it and ride the steam!",test:(s,e)=>s.vents.some(t=>Ft(t.pos,e)<9&&Math.abs(t.pos.y-e.pos.y)<4)},{id:"e_plush2",text:"The plush cat crouches before it pounces. Jump or sidestep, then hit it while it is dazed.",test:(s,e)=>s.enemies.some(t=>t.kind==="plush"&&t.mode==="crouch"&&Ft(t.pos,e)<10)},{id:"e_yeti2",text:"The snow beast roars, then charges in a straight line. Dodge sideways!",test:(s,e)=>s.enemies.some(t=>t.kind==="yeti"&&t.mode==="roar"&&Ft(t.pos,e)<14)},{id:"e_jack2",text:"The box shakes, then the clown pops out. Stomp it while it is up!",test:(s,e)=>s.enemies.some(t=>t.kind==="jack"&&t.mode==="shake"&&Ft(t.pos,e)<12)},{id:"p_pad",text:"Boost pad! Run over it for a burst of speed.",test:(s,e)=>s.pads.some(t=>e.pos.x>t.x0-5&&e.pos.x<t.x1+5&&e.pos.z>t.z0-8&&e.pos.z<t.z1+8&&Math.abs(e.pos.y-t.y)<3)},{id:"g_big",text:"Golden sparkle: worth 5 lights! They hide in risky spots.",test:(s,e)=>s.collects.some(t=>t.kind==="light"&&(t.val??1)>1&&!t.taken&&Ft(t.pos,e)<11)},{id:"b_boulder",text:"RUN! The giant snowball is rolling after you.",test:s=>!!s.boulder},{id:"g_gift",text:"Gifts hide off the main path. Look in corners and on high ledges.",test:(s,e)=>s.collects.some(t=>t.kind==="gift"&&!t.taken&&Ft(t.pos,e)<10)},{id:"g_star",text:"A golden star! Collecting it gives bonus completion.",test:(s,e)=>s.collects.some(t=>t.kind==="star"&&!t.taken&&Ft(t.pos,e)<12)}];function Ft(s,e){return Math.hypot(s.x-e.pos.x,s.z-e.pos.z)}function ps(s,e,t,i){return s.enemies.some(n=>n.kind===t&&n.state!=="dead"&&Ft(n.pos,e)<i&&Math.abs(n.pos.y-e.pos.y)<6)}function Ks(s,e,t){return s.solids.some(i=>i.crate&&i.crate.type===t&&!i.crate.broken&&Ft(i.c,e)<12&&Math.abs(i.c.y-e.pos.y)<5)}var Na=class{constructor(e){A(this,"h",e);A(this,"box",document.createElement("div"));A(this,"ttl",document.createElement("b"));A(this,"txt",document.createElement("span"));A(this,"skip",document.createElement("i"));A(this,"marker",document.createElement("div"));A(this,"mText",document.createElement("span"));A(this,"mArrow",document.createElement("em"));A(this,"step",-1);A(this,"start",new b);A(this,"stepWait",0);A(this,"doneT",0);A(this,"tipT",0);A(this,"tipCheck",0);A(this,"queue",null);A(this,"active",!1);A(this,"v",new b);this.box.id="coach",this.box.className="hidden",this.box.append(this.ttl,this.txt,this.skip),this.skip.textContent=Bt?"Skip":"Skip (T)",this.skip.addEventListener("pointerdown",t=>{t.preventDefault(),this.end()}),document.body.appendChild(this.box),this.marker.id="marker",this.marker.className="hidden",this.marker.append(this.mArrow,this.mText),document.body.appendChild(this.marker),addEventListener("keydown",t=>{t.code==="KeyT"&&this.active&&this.end()})}startTutorial(){this.active=!0,this.step=0,this.stepWait=.6,this.doneT=0,this.start.copy(this.h.player.pos),this.show()}maybeStart(){!this.h.save.tutorialDone&&this.h.levelId==="hub"&&this.startTutorial()}end(){this.active=!1,this.step=-1,this.h.save.tutorialDone=!0,this.h.persist(),this.box.className="hidden"}show(){let e=Js[this.step];this.box.className="tut",this.ttl.textContent=`Tutorial ${this.step+1}/${Js.length}: ${e.title}`,this.txt.textContent=e.text()}tip(e){this.tipT=5.5,this.box.className="tip",this.ttl.textContent="Tip",this.txt.textContent=e,this.skip.textContent=""}update(e){var r;let t=this.h,i=(t.state==="hub"||t.state==="level")&&!t.trans;if(this.box.style.visibility=t.state==="pause"?"hidden":"",!i){this.box.className!=="hidden"&&t.state!=="pause"&&(this.box.className="hidden");return}if(this.active){if(this.skip.textContent=Bt?"Skip":"Skip (T)",this.step>=Js.length){this.doneT-=e,this.doneT<=0&&this.end();return}if(this.stepWait>0){this.stepWait-=e;return}Js[this.step].done(t.player,this.start)&&(t.sfx("gift"),this.step++,this.stepWait=.9,this.step>=Js.length?(this.box.className="tut",this.ttl.textContent="Nice moves!",this.txt.textContent="Walk into a glowing portal to start your first level.",this.doneT=5,t.save.tutorialDone=!0,t.persist()):(this.start.copy(t.player.pos),this.show()));return}if(this.tipT>0){this.tipT-=e,this.tipT<=0&&(this.box.className="hidden");return}if(this.tipCheck-=e,this.tipCheck>0)return;this.tipCheck=.35;let n=(r=t.save).seen??(r.seen=[]);for(let a of dm){if(n.includes(a.id))continue;let o=!1;try{o=a.test(t.world,t.player)}catch{o=!1}if(o){n.push(a.id),t.persist(),this.tip(a.text);break}}}updateMarker(){let e=this.h,t=e.world,i=null,n="";if((e.state==="hub"||e.state==="level")&&!e.trans&&e.save.settings.marker!==!1&&!this.active)if(e.levelId==="hub")for(let[d,p]of um){let f=t.portals.find(x=>x.id===d);if(f&&!f.locked&&!e.save.levels[d]?.done){i=f.pos.clone().setY(f.pos.y+3.2),n=p;break}}else t.goal?(i=t.goal.pos.clone().setY(t.goal.pos.y+6.5),n="FINISH"):t.boss&&!t.boss.dead&&(i=t.boss.group.position.clone().setY(t.boss.group.position.y+6),n="FROST BARON");if(!i){this.marker.className="hidden";return}let a=Math.hypot(i.x-e.player.pos.x,i.z-e.player.pos.z);this.v.copy(i).project(e.camera);let o=this.v.z>1,l=(this.v.x*.5+.5)*innerWidth,c=(-this.v.y*.5+.5)*innerHeight;o&&(l=innerWidth-l,c=innerHeight-c);let h=54,u=o||l<h||l>innerWidth-h||c<h+40||c>innerHeight-h-30;if(!u&&a<7){this.marker.className="hidden";return}if(l=Math.min(innerWidth-h,Math.max(h,l)),c=Math.min(innerHeight-h-30,Math.max(h+40,c)),this.marker.className=u?"edge":"",this.marker.style.transform=`translate(${l}px,${c}px)`,this.mText.textContent=`${n}  ${Math.round(a)}m`,u){let d=Math.atan2(c-innerHeight/2,l-innerWidth/2);this.mArrow.style.transform=`rotate(${d+Math.PI/2}rad)`}else this.mArrow.style.transform="rotate(180deg)"}};var Ha=1/120,ed=2,pm="v1.1",Ju={version:ed,levels:{},settings:{marker:!0,quality:3,style:"hd",wobble:!0,dither:!0,volume:.6,music:!0,shake:!0,stopMotion:!1,clay:!1,unlockAll:!1,reduceMotion:!1,scanlines:!1,fps:!1,difficulty:1}},Ku=[5,3,2],Tn=[{name:"Candy red",color:16777215,need:null,hint:""},{name:"Ocean blue",color:8373503,need:"candy",hint:"Clear Candy Cane Canyon"},{name:"Pine green",color:9306015,need:"chimney",hint:"Clear Chimney Chase"},{name:"Toy gold",color:16769658,need:"factory",hint:"Clear Toy Factory Frenzy"},{name:"Frost violet",color:14133503,need:"boss",hint:"Defeat the Frost Baron"}],Qu=["EASY","NORMAL","HARD"],Qs=s=>`${Math.floor(s/60)}:${(s%60).toFixed(1).padStart(4,"0")}`;function fm(){try{let e=localStorage.getItem("frostbite-frenzy-save");if(e){let t=JSON.parse(e),i={...Ju.settings,...typeof t.settings=="object"&&t.settings?t.settings:{}};return i.difficulty=[0,1,2].includes(i.difficulty)?i.difficulty:1,i.style!=="ps1"&&(i.style="hd"),(typeof i.quality!="number"||i.quality<0||i.quality>5)&&(i.quality=3),!t.settings?.qHigh&&!Bt&&(i.quality=Math.max(i.quality,3)),i.qHigh=!0,{version:ed,levels:typeof t.levels=="object"&&t.levels?t.levels:{},settings:i,scarf:typeof t.scarf=="number"?t.scarf:0,tutorialDone:!!t.tutorialDone,seen:Array.isArray(t.seen)?t.seen.filter(n=>typeof n=="string"):[]}}}catch{}let s=JSON.parse(JSON.stringify(Ju));return Bt&&(s.settings.quality=2),s}var mm=[...Bt?["TOUCH: drag on the left half to move, JUMP / SPIN / ROLL buttons on the right (II to pause)"]:[],"MOVE: WASD / Arrows / Left stick","JUMP: Space (press again in air to double jump)","SPIN: J / Shift (breaks crates, stuns enemies, deflects shards)","ROLL: K / C / Ctrl (hold: crush crates and enemies, grows in snow)","GROUND POUND: press ROLL in the air (breaks crates, hurts the boss)","PAUSE: Esc / P   RETRY LEVEL: R   FULLSCREEN: F   MUTE: M   FPS: F3"],Mc=class{constructor(){A(this,"canvas",document.getElementById("c"));A(this,"rend",new Ra(this.canvas));A(this,"input",new Aa);A(this,"audio",new Ca);A(this,"camera",new Lt(62,4/3,.1,400));A(this,"save",fm());A(this,"state","title");A(this,"world");A(this,"player");A(this,"levelId","hub");A(this,"lives",3);A(this,"lowFpsT",0);A(this,"advised",!1);A(this,"touch",null);A(this,"guide");A(this,"autoBand",0);A(this,"levelTime",0);A(this,"levelDeaths",0);A(this,"cardT",0);A(this,"flashT",0);A(this,"fpsT",0);A(this,"fpsN",0);A(this,"acc",0);A(this,"shake",0);A(this,"msgText","");A(this,"msgT",0);A(this,"menu",[]);A(this,"menuIdx",0);A(this,"menuTitle","");A(this,"menuLines",[]);A(this,"menuBack",null);A(this,"trans",null);A(this,"camPos",new b(0,6,20));A(this,"camFocusY",0);A(this,"camOff",new b(0,4.6,8.8));A(this,"camLook",new b(0,1.2,-3.5));A(this,"lockedMsgT",0);A(this,"last",performance.now());A(this,"timeAll",0);A(this,"prevState","hub");A(this,"overlay",document.getElementById("overlay"));A(this,"hud",{lights:document.getElementById("h-lights"),lives:document.getElementById("h-lives"),hat:document.getElementById("h-hat"),level:document.getElementById("h-level"),msg:document.getElementById("msg"),boss:document.getElementById("boss"),fade:document.getElementById("fade"),stars:document.getElementById("h-stars"),time:document.getElementById("h-time"),melt:document.getElementById("b-melt"),prog:document.getElementById("b-prog"),flash:document.getElementById("flash"),card:document.getElementById("card"),hint:document.getElementById("hint"),fps:document.getElementById("fps"),scan:document.getElementById("scan")});A(this,"ev",{sfx:(e,t)=>this.audio.sfx(e,t),shake:e=>{!this.save.settings.shake||this.save.settings.reduceMotion||(this.shake=Math.max(this.shake,e),e>=.4&&this.rumble(e))},msg:(e,t=2)=>{this.msgText=e,this.msgT=t},tempo:e=>this.audio.setTempo(e),flash:e=>this.flash(e)});this.player=new La(this.ev);let e=this;this.guide=new Na({get world(){return e.world},get player(){return e.player},get camera(){return e.camera},get state(){return e.state},get trans(){return e.trans},get levelId(){return e.levelId},get save(){return e.save},persist:()=>this.persist(),sfx:n=>this.audio.sfx(n)}),pc(this.save.settings.quality),this.rend.applyQuality(),this.lives=Ku[this.save.settings.difficulty],this.applySettings(),this.applyScarf(),addEventListener("keydown",n=>{if(!n.repeat){if(n.code==="KeyF"&&(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.()),n.code==="KeyC"&&!n.repeat&&this.toggleClay(),n.code==="KeyM"){let r=this.audio.toggleMute();this.ev.msg(r?"Sound muted":"Sound on",1.2)}n.code==="F3"&&(n.preventDefault(),this.save.settings.fps=!this.save.settings.fps,this.applySettings(),this.persist())}}),addEventListener("blur",()=>{(this.state==="level"||this.state==="hub")&&this.openPause()}),Bt&&(this.touch=new Ua(this.input,()=>{(this.state==="level"||this.state==="hub")&&this.openPause()}));let t=()=>{(this.state==="level"||this.state==="hub")&&this.openPause()};document.addEventListener("visibilitychange",()=>{document.hidden&&t()}),addEventListener("pagehide",t),Bt&&matchMedia("(orientation: portrait)").addEventListener("change",n=>{n.matches&&t()}),this.overlay.addEventListener("pointermove",n=>{if(n.pointerType!=="mouse")return;let r=n.target.closest("[data-i]");if(r){let a=+r.dataset.i;a!==this.menuIdx&&(this.menuIdx=a,this.audio.sfx("menu"),this.renderMenu())}}),this.overlay.addEventListener("click",n=>{if(this.audio.unlock(),n.target.closest("[data-back]")){this.audio.sfx("menu"),this.menuBack?.();return}let r=n.target.closest("[data-i]");r?(this.menuIdx=+r.dataset.i,this.audio.sfx("select"),this.menu[this.menuIdx]?.act?.()):this.state==="title"&&this.menu[0]?.act?.()}),this.loadWorld("hub"),this.openTitle();let i=()=>{this.audio.unlock(),this.audio.ambience(this.levelId!=="factory"),this.audio.fire(this.levelId==="hub")};document.getElementById("claybtn")?.addEventListener("pointerdown",n=>{n.preventDefault(),n.stopPropagation(),this.toggleClay()}),addEventListener("keydown",i),addEventListener("pointerdown",i),addEventListener("touchend",i,{passive:!0}),addEventListener("click",i),requestAnimationFrame(n=>{this.frame(n),window.__booted=!0;let r=document.getElementById("loading");r&&(r.style.display="none")})}toggleClay(){let e=this.save.settings;e.clay=!e.clay,this.applySettings(),this.persist(),this.ev.msg(`Claymation ${e.clay?"ON":"OFF"}`,1.4),this.audio.sfx("menu")}unlockedScarves(){return Tn.map(e=>this.save.settings.unlockAll||!e.need||!!this.save.levels[e.need]?.done)}applyScarf(){let e=this.unlockedScarves(),t=this.save.scarf??0;e[t]||(t=0),this.save.scarf=t,this.player.setScarf(Tn[t].color)}applySettings(){let e=this.save.settings;if(e.quality!==ba&&(pc(e.quality),this.rend.applyQuality(),this.world?.applyQuality(),this.ev.msg(`Graphics: ${ke.name}. Scenery density applies next time you enter a level; texture detail after a reload.`,4)),this.rend.setStyle(e.style),_c.unlockAll=!!e.unlockAll,e.unlockAll&&this.world)for(let t of this.world.portals)t.locked=!1;document.getElementById("claybtn")?.classList.toggle("on",!!e.clay),gt.stopMotion=!!(e.stopMotion||e.clay),gt.uClay.value=e.clay&&e.style==="hd"?1:0,this.rend.setDither(e.dither),this.rend.setWobble(e.wobble&&!e.reduceMotion),this.hud.scan.style.display=e.scanlines?"block":"none",this.hud.fps.style.display=e.fps?"block":"none",this.audio.volume=e.volume,this.audio.musicOn=e.music,this.audio.applyVolume()}persist(){try{localStorage.setItem("frostbite-frenzy-save",JSON.stringify(this.save))}catch{}}hubStatus(){let e={};for(let t of Object.keys(this.save.levels))e[t]=this.save.levels[t];return e}loadWorld(e){let t=this.world;t&&t.scene.traverse(n=>{let r=n;r.geometry&&r.geometry.dispose()}),this.levelId=e;let i=new Pa(this.ev);switch(i.player=this.player,e){case"candy":ju(i);break;case"chimney":Xu(i);break;case"factory":qu(i);break;case"boss":Yu(i);break;default:Wu(i,this.hubStatus())}i.difficulty=this.save.settings.difficulty,this.player.heatMul=[.6,1,1.5][i.difficulty],this.world=i,this.player.attach(i),i.detailHook=$u,i.finalize(),this.levelTime=0,this.levelDeaths=0,this.autoBand=0,this.audio.setTempo(1),this.audio.ambience(e!=="factory"),this.audio.fire(e==="hub"),this.player.lights=0,this.player.respawn(i.meta.spawn),this.player.lives=this.lives,this.player.face=Math.PI,this.player.inv=0,this.player.setVisible(!0),i.boss&&(i.boss.onDefeated=()=>this.onBossDefeated()),this.audio.music(i.meta.music),this.camFocusY=i.meta.spawn.y,this.camPos.set(i.meta.spawn.x,i.meta.spawn.y+5,i.meta.spawn.z+9),this.msgText="",this.msgT=0}transition(e){this.trans={t:0,phase:"out",cb:e}}enterLevel(e){this.audio.sfx("portal"),this.audio.muffle(!1),this.transition(()=>{this.loadWorld(e),this.state=e==="hub"?"hub":"level",this.closeOverlay(),this.cardT=e==="hub"?0:1.8,e!=="hub"&&(this.hud.card.innerHTML=`${this.world.meta.name}<br><span style="font-size:26px;color:#fff">GET READY!</span>`,this.audio.sfx("ready"))})}showMenu(e,t,i,n=null){this.menuTitle=e,this.menuLines=t,this.menu=i,this.menuIdx=0,this.menuBack=n,this.renderMenu(),this.overlay.querySelector(".sheet")?.classList.add("enter")}renderMenu(){let e=this.state==="title"&&this.menuTitle==="FROSTBITE FRENZY",t=/\b(FPS|PS1|HD|UI|CPU|GPU|1UP)\b/,i=g=>g.toLowerCase().replace(/(^|[\s(\-/])([a-z0-9])/g,(v,_,y)=>_+y.toUpperCase()).replace(/\b(Fps|Ps1|Hd|Ui|1up)\b/g,v=>v.toUpperCase()),n=g=>g.replace(/&/g,"&amp;").replace(/</g,"&lt;"),r=this.menu.map((g,v)=>{let _=g.label(),y="row",E="",M;if(M=_.match(/^(.*): (ON|OFF)$/))E=`<span class="nm">${n(i(M[1]))}</span><span class="sw ${M[2]==="ON"?"on":""}"><i></i></span>`;else if(M=_.match(/^(.*): (\d+)%$/))E=`<span class="nm">${n(i(M[1]))}</span><span class="sl"><b style="width:${M[2]}%"></b></span><span class="vl">${M[2]}%</span>`;else if(M=_.match(/^([^:]+): (.*)$/)){let C=M[2].split("  -  ");E=`<span class="nm">${n(i(M[1]))}${C[1]?`<small>${n(C[1])}</small>`:""}</span><span class="vl">${n(C[0])}</span><span class="chev">&#8250;</span>`}else/^BACK/.test(_)?(y+=" back",E=`<span class="nm">&#8249; ${n(i(_))}</span>`):(/^(START|RESUME)$/.test(_)&&(y+=" primary"),/RESET|ERASE|^YES|QUIT/.test(_)&&(y+=" danger"),E=`<span class="nm">${n(i(_))}</span>${/^(START|RESUME)$/.test(_)?"":'<span class="chev">&#8250;</span>'}`);return`<div data-i="${v}" class="${y}${v===this.menuIdx?" sel":""}">${E}</div>`}),a=g=>/^[^:>]{1,24}: /.test(g)&&!e,o=this.menuLines.filter(a),l=this.menuLines.filter(g=>!a(g)&&!g.startsWith("> ")&&g),c=this.menuLines.filter(g=>g.startsWith("> ")),h=l.map((g,v)=>`<p class="cap${v===0&&e?" tag":""}">${n(g)}</p>`).join("")+(o.length?`<div class="group info">${o.map(g=>{let v=g.indexOf(": ");return`<div class="row"><span class="nm">${n(i(g.slice(0,v)))}</span><span class="vl">${n(g.slice(v+2))}</span></div>`}).join("")}</div>`:"")+c.map(g=>`<p class="cap hintline">${n(g.slice(2))}</p>`).join(""),u=new Date,d=`${u.getHours()%12||12}:${String(u.getMinutes()).padStart(2,"0")}`,p=Bt?"Tap an option":"<kbd>&uarr;</kbd><kbd>&darr;</kbd> select &nbsp; <kbd>Enter</kbd> confirm &nbsp; <kbd>Esc</kbd> back &nbsp; <kbd>&larr;</kbd><kbd>&rarr;</kbd> adjust",f=(r.length>1&&!this.menu[0],0),x=this.overlay.querySelector(".sheet")?.scrollTop??0;this.overlay.innerHTML=`<div class="sheet${e?" hero":""}"><div class="status"><b>${d}</b><span class="sig"><i></i><i></i><i></i><i></i></span><span class="bat"><i></i></span></div><div class="nav">${this.menuBack?'<span class="navbtn" data-back="1">&#8249; Back</span>':"<span></span>"}<span class="navtitle">${n(i(this.menuTitle))}</span><span></span></div>${e?'<div class="icon">&#9731;</div>':""}<h1>${n(i(this.menuTitle))}</h1>${h}<div class="group">${r.join("")}</div><p class="foot">${p}</p></div>`;let m=this.overlay.querySelector(".sheet");m&&(m.scrollTop=x,m.querySelector(".sel")?.scrollIntoView({block:"nearest"})),this.overlay.classList.remove("hidden")}closeOverlay(){this.menu=[],this.overlay.classList.add("hidden"),this.overlay.innerHTML=""}openTitle(){this.state="title";let e=this.save.levels,t=["candy","chimney","factory"].filter(n=>e[n]?.done).length,i=["candy","chimney","factory","boss"].filter(n=>e[n]?.star).length;this.showMenu("FROSTBITE FRENZY",["A snowman. A stolen Christmas. One big spin.",`Levels cleared ${t}/3 \xB7 Golden stars ${i}/4${e.boss?.done?" \xB7 Baron defeated":""}`,`${pm} \xB7 sound starts on your first key press`,"Produced by Jack Orville Rose Jr"],[{label:()=>"START",act:()=>{this.audio.sfx("select"),this.state="hub",this.closeOverlay(),this.save.tutorialDone?this.ev.msg("Welcome back! Walk into a portal.",3):this.guide.startTutorial()}},{label:()=>"CONTROLS",act:()=>this.openControls(()=>this.openTitle())},{label:()=>"SETTINGS",act:()=>this.openSettings(()=>this.openTitle())},{label:()=>"CREDITS",act:()=>this.openCredits()}])}openCredits(){this.showMenu("CREDITS",["Frostbite Frenzy - an original game","Produced by Jack Orville Rose Jr","Design, code, art and music: generated with Claude","Built with TypeScript, Vite and Three.js","Every sound and texture is made in code","Merry Christmas!"],[{label:()=>"BACK",act:()=>this.openTitle()}],()=>this.openTitle())}openControls(e){this.showMenu("CONTROLS",mm,[{label:()=>"BACK",act:e}],e)}openSettings(e){let t=this.save.settings,i=()=>{this.applySettings(),this.persist(),this.renderMenu()};this.showMenu("SETTINGS",["PS1 effects are optional. Change them to taste."],[{label:()=>`MUSIC: ${t.music?"ON":"OFF"}`,act:()=>{t.music=!t.music,i()},adj:()=>{t.music=!t.music,i()}},{label:()=>`VOLUME: ${Math.round(t.volume*100)}%`,adj:n=>{t.volume=Math.max(0,Math.min(1,+(t.volume+n*.1).toFixed(2))),i()},act:()=>{t.volume=t.volume>=1?0:Math.min(1,t.volume+.2),i()}},{label:()=>`GRAPHICS: ${Ni[t.quality].name}  -  ${Ni[t.quality].blurry}`,act:()=>{t.quality=(t.quality+1)%Ni.length,i()},adj:n=>{t.quality=(t.quality+n+Ni.length)%Ni.length,i()}},{label:()=>`VISUAL STYLE: ${t.style==="hd"?"HD":"RETRO PS1"}`,act:()=>{t.style=t.style==="hd"?"ps1":"hd",i()},adj:()=>{t.style=t.style==="hd"?"ps1":"hd",i()}},{label:()=>`UNLOCK ALL: ${t.unlockAll?"ON":"OFF"}`,act:()=>{t.unlockAll=!t.unlockAll,i(),this.ev.msg(t.unlockAll?"All levels, boss and scarves unlocked":"Unlock all off",2)},adj:()=>{t.unlockAll=!t.unlockAll,i()}},{label:()=>`CLAYMATION MODE: ${t.clay?"ON":"OFF"}`,act:()=>{t.clay=!t.clay,i()},adj:()=>{t.clay=!t.clay,i()}},{label:()=>`STOP-MOTION: ${t.stopMotion?"ON":"OFF"}`,act:()=>{t.stopMotion=!t.stopMotion,i()},adj:()=>{t.stopMotion=!t.stopMotion,i()}},{label:()=>`RETRO: VERTEX WOBBLE: ${t.wobble?"ON":"OFF"}`,act:()=>{t.wobble=!t.wobble,i()},adj:()=>{t.wobble=!t.wobble,i()}},{label:()=>`RETRO: DITHER + 15-BIT COLOR: ${t.dither?"ON":"OFF"}`,act:()=>{t.dither=!t.dither,i()},adj:()=>{t.dither=!t.dither,i()}},{label:()=>`SCREEN SHAKE: ${t.shake?"ON":"OFF"}`,act:()=>{t.shake=!t.shake,i()},adj:()=>{t.shake=!t.shake,i()}},{label:()=>`REDUCE MOTION: ${t.reduceMotion?"ON":"OFF"}`,act:()=>{t.reduceMotion=!t.reduceMotion,i()},adj:()=>{t.reduceMotion=!t.reduceMotion,i()}},{label:()=>`SCANLINES: ${t.scanlines?"ON":"OFF"}`,act:()=>{t.scanlines=!t.scanlines,i()},adj:()=>{t.scanlines=!t.scanlines,i()}},{label:()=>`OBJECTIVE MARKER: ${t.marker?"ON":"OFF"}`,act:()=>{t.marker=!t.marker,i()},adj:()=>{t.marker=!t.marker,i()}},{label:()=>`FPS COUNTER: ${t.fps?"ON":"OFF"}`,act:()=>{t.fps=!t.fps,i()},adj:()=>{t.fps=!t.fps,i()}},{label:()=>{let n=this.save.scarf??0;return`SCARF: ${Tn[n].name}`},act:()=>{let n=this.unlockedScarves(),r=this.save.scarf??0;for(let o=0;o<Tn.length&&(r=(r+1)%Tn.length,!n[r]);o++);this.save.scarf=r,this.applyScarf();let a=Tn.find((o,l)=>!n[l]);a&&this.ev.msg(`Next scarf: ${a.name}. ${a.hint}.`,3),this.persist(),this.renderMenu()}},{label:()=>`DIFFICULTY: ${Qu[t.difficulty]} (next level)`,act:()=>{t.difficulty=(t.difficulty+1)%3,i()},adj:n=>{t.difficulty=(t.difficulty+n+3)%3,i()}},{label:()=>"RESET PROGRESS",act:()=>this.confirmReset(e)},{label:()=>"BACK",act:e}],e)}confirmReset(e){this.showMenu("RESET PROGRESS?",["This erases cleared levels, stars and best times."],[{label:()=>"NO, KEEP IT",act:()=>this.openSettings(e)},{label:()=>"YES, ERASE",act:()=>{this.save.levels={},this.persist(),this.ev.msg("Progress reset",1.5),this.openSettings(e)}}],()=>this.openSettings(e))}flash(e){this.save.settings.reduceMotion||(this.hud.flash.style.background=e,this.flashT=.28)}rumble(e){if(!(this.save.settings.reduceMotion||!navigator.getGamepads))for(let t of navigator.getGamepads())t?.vibrationActuator?.playEffect?.("dual-rumble",{duration:180,strongMagnitude:Math.min(1,e),weakMagnitude:Math.min(1,e*.7)})}openPause(){this.prevState=this.state,this.state="pause",this.audio.muffle(!0);let e=()=>{this.audio.muffle(!1),this.state=this.prevState,this.closeOverlay()};this.showMenu("PAUSED",this.pauseLines(),[{label:()=>"RESUME",act:e},{label:()=>"CONTROLS",act:()=>this.openControls(()=>this.openPause2(e))},...this.levelId==="hub"?[{label:()=>"REPLAY TUTORIAL",act:()=>{e(),this.guide.startTutorial()}}]:[],{label:()=>"SETTINGS",act:()=>this.openSettings(()=>this.openPause2(e))},...this.levelId!=="hub"?[{label:()=>"RESTART LEVEL",act:()=>{this.state=this.prevState,this.enterLevel(this.levelId)}}]:[],...this.levelId!=="hub"?[{label:()=>"QUIT TO HUB",act:()=>{this.state="hub",this.enterLevel("hub")}}]:[]],e)}pauseLines(){let e=this.world,t=this.save.levels,i=["candy","chimney","factory"].filter(n=>t[n]?.done).length;return this.levelId==="hub"?[e.meta.name,`Goal: ${i>=3?"Face the Frost Baron!":"Clear all 3 levels ("+i+"/3 done)"}`,`Difficulty: ${Qu[this.save.settings.difficulty]}`,"> Walk into a glowing portal to enter a level. The Frost Baron portal opens after all three."]:[e.meta.name,`Goal: ${e.meta.boss?"Defeat the Frost Baron":"Reach the finish gate"}`,`Time: ${Qs(this.levelTime)}`,`Deaths: ${this.levelDeaths}`,`Lights: ${e.lights}/${e.totalLights}`,`Crates: ${e.crates}/${e.totalCrates}`,`Gifts: ${e.gifts}/${e.totalGifts}`,`Golden star: ${e.star?"Found":"Not yet"}`,"> Bonus: break crates, find gifts and the golden star for 100% completion."]}openPause2(e){this.showMenu("PAUSED",this.pauseLines(),[{label:()=>"RESUME",act:e},{label:()=>"CONTROLS",act:()=>this.openControls(()=>this.openPause2(e))},...this.levelId==="hub"?[{label:()=>"REPLAY TUTORIAL",act:()=>{e(),this.guide.startTutorial()}}]:[],{label:()=>"SETTINGS",act:()=>this.openSettings(()=>this.openPause2(e))},...this.levelId!=="hub"?[{label:()=>"RESTART LEVEL",act:()=>{this.state=this.prevState,this.enterLevel(this.levelId)}}]:[],...this.levelId!=="hub"?[{label:()=>"QUIT TO HUB",act:()=>{this.state="hub",this.enterLevel("hub")}}]:[]],e)}finishLevel(){let e=this.world,t=(c,h)=>h?Math.min(1,c/h):1,i=this.levelDeaths===0,n=t(e.lights,e.totalLights)*40+t(e.crates,e.totalCrates)*30+t(e.gifts,e.totalGifts)*20+(e.star?10:0),r=Math.min(100,Math.floor(n*.95)+(i?5:0)),a=this.unlockedScarves().filter(Boolean).length,o=this.save.levels[e.meta.id]??{done:!1,pct:0,star:!1},l=o.best===void 0||this.levelTime<o.best;this.save.levels[e.meta.id]={done:!0,pct:Math.max(o.pct,r),star:o.star||e.star,best:l?+this.levelTime.toFixed(2):o.best},this.persist(),this.audio.sfx("clear"),this.audio.music(null),e.confetti(this.player.pos),this.state="clear",this.showMenu("LEVEL CLEAR!",[e.meta.name,`Rating: ${"\u2605".repeat(r>=90?3:r>=60?2:1)}${"\u2606".repeat(r>=90?0:r>=60?1:2)}`,`Time: ${Qs(this.levelTime)}${l?" (new record!)":` (best ${Qs(o.best??0)})`}`,`Lights: ${e.lights}/${e.totalLights}`,`Crates: ${e.crates}/${e.totalCrates}`,`Gifts: ${e.gifts}/${e.totalGifts}`,`Golden star: ${e.star?"Found":"Not found"}`,`Deaths: ${this.levelDeaths}${i?" (flawless +5%)":""}`,`Completion: ${r}%`,...e.gifts<e.totalGifts?[`> ${e.totalGifts-e.gifts} gift${e.totalGifts-e.gifts>1?"s":""} missed. They hide off the main path, in corners and on high ledges.`]:[],...!e.star&&e.hasStar?["> The golden star is hidden somewhere in this level. Look for a side path or a high ledge."]:[],...e.crates<e.totalCrates?["> Break every crate: spin (J), roll (K) or jump on them."]:[],...this.unlockedScarves().filter(Boolean).length>a?[`> New scarf unlocked: ${Tn[this.unlockedScarves().lastIndexOf(!0)].name}! Pick it in Settings.`]:[],...r>=90?["> Amazing run!"]:["> Replay for a better rating: collect more lights and avoid deaths."]],[{label:()=>"BACK TO PLAZA",act:()=>{this.state="hub",this.enterLevel("hub")}}])}onBossDefeated(){let e=this.unlockedScarves()[4];this.save.levels.boss={done:!0,pct:100,star:!0},this.persist(),this.audio.sfx("clear"),this.audio.music(null),this.state="victory",this.showMenu("CHRISTMAS IS SAVED!",["The Frost Baron melted and the lights are back on.","Merry Christmas from Sir Flurry!",...e?[]:["> New scarf unlocked: Frost violet! Pick it in Settings."]],[{label:()=>"BACK TO PLAZA",act:()=>{this.state="hub",this.enterLevel("hub")}}])}gameOver(){this.state="over",this.audio.music(null),this.showMenu("OUT OF LIVES",["The snow melts away... but not for long."],[{label:()=>"TRY AGAIN IN THE PLAZA",act:()=>{this.lives=Ku[this.save.settings.difficulty],this.state="hub",this.enterLevel("hub")}}])}step(e){let t=this.world,i=this.player;this.state==="level"&&!i.dead&&(this.levelTime+=e),t.update(e),i.update(e,this.input);let n=Vu(t,i,e);if(this.guide.update(e),this.lives=i.lives,this.levelId==="hub")n.portal&&!this.trans?this.enterLevel(n.portal):n.lockedPortal&&this.lockedMsgT<=0&&(this.ev.msg("Locked! Clear all three levels first.",2),this.audio.sfx("locked"),this.lockedMsgT=2.2);else if(n.finished&&this.state==="level"&&!i.dead)this.finishLevel();else if(this.state==="level"&&!i.dead&&t.goal&&!t.meta.boss){let r=t.meta.spawn,a=t.goal.pos,o=a.x-r.x,l=a.z-r.z,c=dt.clamp(((i.pos.x-r.x)*o+(i.pos.z-r.z)*l)/(o*o+l*l),0,1),h=Math.floor(c*4);if(h>this.autoBand&&h<4&&i.ground&&!i.ground.move&&!i.ground.crumble&&!i.ground.crate&&!t.enemies.some(u=>u.state!=="dead"&&Math.hypot(u.pos.x-i.pos.x,u.pos.z-i.pos.z)<5)&&!t.hazards.some(u=>Math.hypot(u.c.x-i.pos.x,u.c.z-i.pos.z)<5)){this.autoBand=h,t.checkpoint.set(i.pos.x,i.pos.y+.3,i.pos.z);let u=!i.hat||i.melt>0;i.melt=0,i.hat=!0,this.ev.msg(u?"Checkpoint saved - warmed up!":"Checkpoint saved",1.6),this.audio.sfx(u?"cocoa":"bell")}}if(i.dead&&i.deadT<=0){if(i.lives--,this.lives=i.lives,this.levelDeaths++,i.lives<=0){this.gameOver();return}i.respawn(t.checkpoint),t.resetBoulder(),t.boss?.reset(t),i.tailsVisible();let r={fall:"You fell",crush:"Crushed by the snowball",fire:"Melted by fire",enemy:"Caught by an enemy",spike:"Hit by ice spikes",piston:"Squashed by a piston",hit:"Ouch"},a="";(this.save.settings.difficulty===0&&this.levelDeaths>=3||this.levelDeaths>=6)&&(i.shield=!0,a="  Here is a shield, you can do it!"),this.ev.msg(`${r[i.deathWhy]??"Ouch"}. Lives left: ${i.lives}.${a}`,2.6)}i.lives=this.lives}updateCamera(e){let t=this.world,i=this.player,n=t.zoneAt(i.pos),r,a;t.meta.boss?(r=new b(0,7,13),a=new b(0,1.2,-3)):n.mode==="side"?(r=new b(0,3.6,13),a=new b(3,1.2,0)):n.mode==="chase"?(r=new b(0,6.2,11.5),a=new b(0,.6,-1.5)):(r=new b(0,4.8,9),a=new b(0,1.2,-3.5));let o=1-Math.exp(-4*e);this.camOff.lerp(r,o),this.camLook.lerp(a,o),(i.ground||i.pos.y<this.camFocusY)&&(this.camFocusY+=(i.lastGroundY-this.camFocusY)*(1-Math.exp(-5*e)));let l=this.camFocusY+(i.pos.y-i.lastGroundY)*.35,c=this.save.settings.reduceMotion,h=c?0:dt.clamp(i.vel.x*.12,-1.2,1.2),u=(n.mode==="side"?i.pos.x:i.pos.x*(t.meta.boss?.6:.85))+h,d=62+(i.rolling&&!c?7:0)+(i.pounding&&!c?-4:0);this.camera.fov+=(d-this.camera.fov)*(1-Math.exp(-6*e));let p=new b(u+this.camOff.x,l+this.camOff.y,i.pos.z+this.camOff.z);this.camPos.lerp(p,1-Math.exp(-9*e)),this.camera.position.copy(this.camPos),this.shake>.01&&(this.camera.position.x+=(Math.random()-.5)*this.shake,this.camera.position.y+=(Math.random()-.5)*this.shake,this.shake*=Math.exp(-5*e)),this.camera.lookAt(u+this.camLook.x,l+this.camLook.y,i.pos.z+this.camLook.z),t.followCamera(this.camera.position),t.updateShadow(i.pos)}updateHud(){let e=this.player,t=this.hud,i=this.world;this.guide.updateMarker();let n=this.state==="level"||this.state==="hub"||this.state==="pause",r=this.levelId!=="hub";for(let u of[t.lights,t.lives,t.hat,t.level,t.stars])u.style.visibility=n?"visible":"hidden";t.lights.textContent=`LIGHTS ${String(e.lightsTotal%100).padStart(2,"0")}/100`,t.lives.textContent=`LIVES x${this.lives}`;let a=Math.round(e.melt*100);t.hat.textContent=`HAT ${e.hat?"ON":"OFF!"}${e.shield?" +SHIELD":""}${a>5?`  MELT ${a}%`:""}`,t.hat.className=e.hat?"":"blink";let o=["candy","chimney","factory","boss"].filter(u=>this.save.levels[u]?.star).length;t.stars.textContent=`STARS ${o}/4`,t.level.textContent=r?`${i.meta.name}  ${i.lights}/${i.totalLights}`:i.meta.name,t.msg.textContent=this.msgT>0?this.msgText:"";let l=i.boss;t.boss.textContent=l&&!l.dead&&n?`FROST BARON  ${"\u2588".repeat(Math.max(0,l.hp))}${"\u2591".repeat(Math.max(0,l.maxHp-l.hp))}`:"",t.boss.style.color=l?l.hp>4?"#bff0ff":l.hp>2?"#ffd23f":"#ff5a5a":"",t.time.textContent=n&&r?`TIME ${Qs(this.levelTime)}`:"";{let u=document.getElementById("h-coll");u.textContent=n&&r&&!i.meta.boss?`Gifts ${i.gifts}/${i.totalGifts} \xB7 Crates ${i.crates}/${i.totalCrates}`:""}t.melt.style.width=`${Math.round(e.melt*100)}%`,t.melt.parentElement.style.visibility=n&&e.melt>.02?"visible":"hidden";let c=0;if(r&&i.goal){let u=i.meta.spawn,d=i.goal.pos,p=d.x-u.x,f=d.z-u.z;c=dt.clamp(((e.pos.x-u.x)*p+(e.pos.z-u.z)*f)/(p*p+f*f),0,1)}t.prog.style.width=`${Math.round(c*100)}%`,t.prog.parentElement.style.visibility=n&&r&&i.goal?"visible":"hidden",this.touch?.show(n&&!this.menu.length);{let u=t.time.parentElement,d=!!t.time.textContent||t.melt.parentElement.style.visibility==="visible"||t.prog.parentElement.style.visibility==="visible";u.style.display=d?"":"none"}t.hint.textContent=n&&!Bt?"SPACE jump (x2) \xB7 J spin \xB7 K roll \xB7 ROLL in air = ground pound \xB7 R retry \xB7 Esc pause":"";let h=this.save.levels[this.levelId]?.best;n&&r&&h&&(t.time.textContent+=`  (BEST ${Qs(h)})`)}menuInput(){let e=this.input;if(!this.menu.length)return;e.pressed("down")&&(this.menuIdx=(this.menuIdx+1)%this.menu.length,this.audio.sfx("menu"),this.renderMenu()),e.pressed("up")&&(this.menuIdx=(this.menuIdx+this.menu.length-1)%this.menu.length,this.audio.sfx("menu"),this.renderMenu());let t=this.menu[this.menuIdx];e.pressed("left")&&t.adj?.(-1),e.pressed("right")&&t.adj?.(1),e.pressed("confirm")?(this.audio.sfx("select"),t.act?.()):e.pressed("pause")&&this.menuBack&&this.menuBack()}frame(e){let t=Math.min(.05,(e-this.last)/1e3);if(this.last=e,this.timeAll+=t,this.input.update(),this.msgT>0&&(this.msgT-=t),this.cardT>0&&(this.cardT-=t),this.hud.card.style.opacity=this.cardT>0?"1":"0",this.flashT>0&&(this.flashT-=t,this.hud.flash.style.opacity=String(Math.max(0,this.flashT/.28))),this.fpsN++,this.fpsT+=t,this.fpsT>=.5){let n=this.fpsN/this.fpsT;(this.state==="level"||this.state==="hub")&&n<24?this.lowFpsT+=.5:this.lowFpsT=Math.max(0,this.lowFpsT-.25),this.lowFpsT>=6&&!this.advised&&this.save.settings.quality>0&&(this.advised=!0,this.ev.msg("Running slowly? Lower GRAPHICS in Settings (Esc).",5)),this.hud.fps.textContent=`${Math.round(this.fpsN/this.fpsT)} FPS`,this.fpsN=0,this.fpsT=0}this.state==="level"&&!this.trans&&this.input.pressed("retry")&&this.enterLevel(this.levelId),this.lockedMsgT-=t;let i=!1;if(this.trans){let n=this.trans;n.t+=t,i=!0;let r=Math.min(1,n.t/.35);this.hud.fade.style.opacity=String(n.phase==="out"?r:1-r),n.t>=.35&&(n.phase==="out"?(n.cb(),n.phase="in",n.t=0):(this.trans=null,this.hud.fade.style.opacity="0"))}if(!i){if(this.state==="level"||this.state==="hub")if(this.input.pressed("pause"))this.input.consume(),this.openPause();else{this.acc+=t;let n=0;for(;this.acc>=Ha&&n++<12&&(this.step(Ha),this.input.consume(),this.acc-=Ha,!(this.state!=="level"&&this.state!=="hub")););this.acc>Ha*12&&(this.acc=0)}else this.menuInput(),this.state==="title"&&(this.world.update(t),this.player.setVisible(!1));(this.state==="level"||this.state==="hub")&&this.player.setVisible(!this.player.dead)}if(this.player.syncMesh(t,this.world.time),this.world.particles.update(t,this.camera.position,this.world.time),this.state!=="title")this.updateCamera(t);else{let n=this.timeAll*.15;this.camera.position.set(Math.sin(n)*18,7,18*Math.cos(n)-4),this.camera.lookAt(0,2,-8),this.world.followCamera(this.camera.position),this.world.updateShadow(new b(0,0,-2))}this.updateHud(),this.rend.render(this.world.scene,this.camera,this.timeAll),requestAnimationFrame(n=>this.frame(n))}};try{let s=new Mc;window.game=s}catch(s){console.error(s),document.body.innerHTML='<div style="color:#fff;font:20px monospace;padding:40px;text-align:center">Frostbite Frenzy needs a browser with WebGL 2 enabled.<br>Please try a recent Chrome, Edge, Firefox or Safari.</div>'}export{Mc as Game};
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
