var Xh=0,bc=1,Yh=2;var To=1,Zh=2,ui=3,Ci=0,xn=1,Ve=2;var Ti=0,Is=1,Mc=2,Sc=3,wc=4,ic=5,Wi=100,Jh=101,$h=102,Ec=103,Tc=104,Kh=200,sc=201,jh=202,Qh=203,ga=204,sr=205,tu=206,eu=207,nu=208,iu=209,su=210,ru=211,ou=212,au=213,cu=214,lu=0,rc=1,hu=2,Qr=3,uu=4,fu=5,du=6,pu=7,jl=0,mu=1,gu=2,Ai=0,xu=1,vu=2,_u=3,oc=4,yu=5,bu=6;var Ql=300,Us=301,Ns=302,xa=303,va=304,Ao=306,_a=1e3,Yn=1001,ya=1002,un=1003,Ac=1004;var zo=1005;var Tn=1006,Mu=1007;var Li=1008;var Ri=1009,Su=1010,wu=1011,ac=1012,th=1013,ei=1014,Ei=1015,Ii=1016,eh=1017,nh=1018,qi=1020,Eu=1021,Zn=1023,Tu=1024,Au=1025,Xi=1026,Os=1027,Ru=1028,ih=1029,Cu=1030,sh=1031,rh=1033,Bo=33776,ko=33777,Ho=33778,Vo=33779,Rc=35840,Cc=35841,Lc=35842,Ic=35843,oh=36196,Dc=37492,Pc=37496,Uc=37808,Nc=37809,Oc=37810,Fc=37811,zc=37812,Bc=37813,kc=37814,Hc=37815,Vc=37816,Wc=37817,Gc=37818,qc=37819,Xc=37820,Yc=37821,Wo=36492,Zc=36494,Jc=36495,Lu=36283,$c=36284,Kc=36285,jc=36286;var to=2300,eo=2301,Go=2302,Qc=2400,tl=2401,el=2402;var ah=3e3,Yi=3001,Iu=3200,Du=3201,Pu=0,Uu=1,zn="",Ke="srgb",pi="srgb-linear",cc="display-p3",Ro="display-p3-linear",no="linear",Ue="srgb",io="rec709",so="p3";var hs=7680;var nl=519,Nu=512,Ou=513,Fu=514,ch=515,zu=516,Bu=517,ku=518,Hu=519,il=35044,lh=35048;var sl="300 es",ba=1035,di=2e3,ro=2001,Di=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var qo=Math.PI/180,Ma=180/Math.PI;function dr(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(mn[n&255]+mn[n>>8&255]+mn[n>>16&255]+mn[n>>24&255]+"-"+mn[t&255]+mn[t>>8&255]+"-"+mn[t>>16&15|64]+mn[t>>24&255]+"-"+mn[e&63|128]+mn[e>>8&255]+"-"+mn[e>>16&255]+mn[e>>24&255]+mn[i&255]+mn[i>>8&255]+mn[i>>16&255]+mn[i>>24&255]).toLowerCase()}function An(n,t,e){return Math.max(t,Math.min(e,n))}function Vu(n,t){return(n%t+t)%t}function Xo(n,t,e){return(1-e)*n+e*t}function rl(n){return(n&n-1)===0&&n!==0}function Sa(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Js(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function En(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var ae=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(An(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},re=class n{constructor(t,e,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],h=i[7],f=i[2],m=i[5],g=i[8],x=s[0],d=s[3],p=s[6],M=s[1],_=s[4],b=s[7],R=s[2],T=s[5],y=s[8];return r[0]=o*x+a*M+l*R,r[3]=o*d+a*_+l*T,r[6]=o*p+a*b+l*y,r[1]=c*x+u*M+h*R,r[4]=c*d+u*_+h*T,r[7]=c*p+u*b+h*y,r[2]=f*x+m*M+g*R,r[5]=f*d+m*_+g*T,r[8]=f*p+m*b+g*y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-i*r*u+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=u*o-a*c,f=a*l-u*r,m=c*r-o*l,g=e*h+i*f+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=h*x,t[1]=(s*c-u*i)*x,t[2]=(a*i-s*o)*x,t[3]=f*x,t[4]=(u*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=m*x,t[7]=(i*l-c*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Yo.makeScale(t,e)),this}rotate(t){return this.premultiply(Yo.makeRotation(-t)),this}translate(t,e){return this.premultiply(Yo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Yo=new re;function hh(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function oo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Wu(){let n=oo("canvas");return n.style.display="block",n}var ol={};function nr(n){n in ol||(ol[n]=!0,console.warn(n))}var al=new re().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),cl=new re().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Er={[pi]:{transfer:no,primaries:io,toReference:n=>n,fromReference:n=>n},[Ke]:{transfer:Ue,primaries:io,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[Ro]:{transfer:no,primaries:so,toReference:n=>n.applyMatrix3(cl),fromReference:n=>n.applyMatrix3(al)},[cc]:{transfer:Ue,primaries:so,toReference:n=>n.convertSRGBToLinear().applyMatrix3(cl),fromReference:n=>n.applyMatrix3(al).convertLinearToSRGB()}},Gu=new Set([pi,Ro]),Te={enabled:!0,_workingColorSpace:pi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!Gu.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,t,e){if(this.enabled===!1||t===e||!t||!e)return n;let i=Er[t].toReference,s=Er[e].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,t){return this.convert(n,this._workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this._workingColorSpace)},getPrimaries:function(n){return Er[n].primaries},getTransfer:function(n){return n===zn?no:Er[n].transfer}};function Ds(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Zo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var us,ao=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{us===void 0&&(us=oo("canvas")),us.width=t.width,us.height=t.height;let i=us.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=us}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=oo("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ds(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ds(e[i]/255)*255):e[i]=Ds(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},qu=0,co=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:qu++}),this.uuid=dr(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Jo(s[o].image)):r.push(Jo(s[o]))}else r=Jo(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Jo(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ao.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Xu=0,kn=class n extends Di{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Yn,s=Yn,r=Tn,o=Li,a=Zn,l=Ri,c=n.DEFAULT_ANISOTROPY,u=zn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xu++}),this.uuid=dr(),this.name="",this.source=new co(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ae(0,0),this.repeat=new ae(1,1),this.center=new ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new re,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof u=="string"?this.colorSpace=u:(nr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=u===Yi?Ke:zn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ql)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case _a:t.x=t.x-Math.floor(t.x);break;case Yn:t.x=t.x<0?0:1;break;case ya:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case _a:t.y=t.y-Math.floor(t.y);break;case Yn:t.y=t.y<0?0:1;break;case ya:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return nr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Ke?Yi:ah}set encoding(t){nr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===Yi?Ke:zn}};kn.DEFAULT_IMAGE=null;kn.DEFAULT_MAPPING=Ql;kn.DEFAULT_ANISOTROPY=1;var Ye=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],u=l[4],h=l[8],f=l[1],m=l[5],g=l[9],x=l[2],d=l[6],p=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-x)<.01&&Math.abs(g-d)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+x)<.1&&Math.abs(g+d)<.1&&Math.abs(c+m+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,b=(m+1)/2,R=(p+1)/2,T=(u+f)/4,y=(h+x)/4,D=(g+d)/4;return _>b&&_>R?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=T/i,r=y/i):b>R?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=T/s,r=D/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=y/r,s=D/r),this.set(i,s,r,e),this}let M=Math.sqrt((d-g)*(d-g)+(h-x)*(h-x)+(f-u)*(f-u));return Math.abs(M)<.001&&(M=1),this.x=(d-g)/M,this.y=(h-x)/M,this.z=(f-u)/M,this.w=Math.acos((c+m+p-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},wa=class extends Di{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ye(0,0,t,e),this.scissorTest=!1,this.viewport=new Ye(0,0,t,e);let s={width:t,height:e,depth:1};i.encoding!==void 0&&(nr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===Yi?Ke:zn),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Tn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new kn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(t,e,i=1){(this.width!==t||this.height!==e||this.depth!==i)&&(this.width=t,this.height=e,this.depth=i,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new co(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rn=class extends wa{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},lo=class extends kn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ea=class extends kn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Jn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],u=i[s+2],h=i[s+3],f=r[o+0],m=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h;return}if(a===1){t[e+0]=f,t[e+1]=m,t[e+2]=g,t[e+3]=x;return}if(h!==x||l!==f||c!==m||u!==g){let d=1-a,p=l*f+c*m+u*g+h*x,M=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let R=Math.sqrt(_),T=Math.atan2(R,p*M);d=Math.sin(d*T)/R,a=Math.sin(a*T)/R}let b=a*M;if(l=l*d+f*b,c=c*d+m*b,u=u*d+g*b,h=h*d+x*b,d===1-a){let R=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=R,c*=R,u*=R,h*=R}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],u=i[s+3],h=r[o],f=r[o+1],m=r[o+2],g=r[o+3];return t[e]=a*g+u*h+l*m-c*f,t[e+1]=l*g+u*f+c*h-a*m,t[e+2]=c*g+u*m+a*f-l*h,t[e+3]=u*g-a*h-l*f-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(s/2),h=a(r/2),f=l(i/2),m=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*u*h+c*m*g,this._y=c*m*h-f*u*g,this._z=c*u*g+f*m*h,this._w=c*u*h-f*m*g;break;case"YXZ":this._x=f*u*h+c*m*g,this._y=c*m*h-f*u*g,this._z=c*u*g-f*m*h,this._w=c*u*h+f*m*g;break;case"ZXY":this._x=f*u*h-c*m*g,this._y=c*m*h+f*u*g,this._z=c*u*g+f*m*h,this._w=c*u*h-f*m*g;break;case"ZYX":this._x=f*u*h-c*m*g,this._y=c*m*h+f*u*g,this._z=c*u*g-f*m*h,this._w=c*u*h+f*m*g;break;case"YZX":this._x=f*u*h+c*m*g,this._y=c*m*h+f*u*g,this._z=c*u*g-f*m*h,this._w=c*u*h-f*m*g;break;case"XZY":this._x=f*u*h-c*m*g,this._y=c*m*h-f*u*g,this._z=c*u*g+f*m*h,this._w=c*u*h+f*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],h=e[10],f=i+a+h;if(f>0){let m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(u-l)*m,this._y=(r-c)*m,this._z=(o-s)*m}else if(i>a&&i>h){let m=2*Math.sqrt(1+i-a-h);this._w=(u-l)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+c)/m}else if(a>h){let m=2*Math.sqrt(1+a-i-h);this._w=(r-c)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(l+u)/m}else{let m=2*Math.sqrt(1+h-i-a);this._w=(o-s)/m,this._x=(r+c)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(An(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=i*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-i*c,this._z=r*u+o*c+i*l-s*a,this._w=o*u-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let m=1-e;return this._w=m*o+e*this._w,this._x=m*i+e*this._x,this._y=m*s+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-e)*u)/c,f=Math.sin(e*u)/c;return this._w=o*h+this._w*f,this._x=i*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=Math.random(),e=Math.sqrt(1-t),i=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(s),i*Math.sin(r),i*Math.cos(r),e*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},q=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ll.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ll.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),u=2*(a*e-r*s),h=2*(r*i-o*e);return this.x=e+l*c+o*h-a*u,this.y=i+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return $o.copy(this).projectOnVector(t),this.sub($o)}reflect(t){return this.sub($o.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(An(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,i=Math.sqrt(1-t**2);return this.x=i*Math.cos(e),this.y=i*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},$o=new q,ll=new Jn,mi=class{constructor(t=new q(1/0,1/0,1/0),e=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Gn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Gn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Gn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Gn):Gn.fromBufferAttribute(r,o),Gn.applyMatrix4(t.matrixWorld),this.expandByPoint(Gn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Tr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Tr.copy(i.boundingBox)),Tr.applyMatrix4(t.matrixWorld),this.union(Tr)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,Gn),Gn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter($s),Ar.subVectors(this.max,$s),fs.subVectors(t.a,$s),ds.subVectors(t.b,$s),ps.subVectors(t.c,$s),yi.subVectors(ds,fs),bi.subVectors(ps,ds),zi.subVectors(fs,ps);let e=[0,-yi.z,yi.y,0,-bi.z,bi.y,0,-zi.z,zi.y,yi.z,0,-yi.x,bi.z,0,-bi.x,zi.z,0,-zi.x,-yi.y,yi.x,0,-bi.y,bi.x,0,-zi.y,zi.x,0];return!Ko(e,fs,ds,ps,Ar)||(e=[1,0,0,0,1,0,0,0,1],!Ko(e,fs,ds,ps,Ar))?!1:(Rr.crossVectors(yi,bi),e=[Rr.x,Rr.y,Rr.z],Ko(e,fs,ds,ps,Ar))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Gn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Gn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(oi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},oi=[new q,new q,new q,new q,new q,new q,new q,new q],Gn=new q,Tr=new mi,fs=new q,ds=new q,ps=new q,yi=new q,bi=new q,zi=new q,$s=new q,Ar=new q,Rr=new q,Bi=new q;function Ko(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Bi.fromArray(n,r);let a=s.x*Math.abs(Bi.x)+s.y*Math.abs(Bi.y)+s.z*Math.abs(Bi.z),l=t.dot(Bi),c=e.dot(Bi),u=i.dot(Bi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Yu=new mi,Ks=new q,jo=new q,ni=class{constructor(t=new q,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Yu.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ks.subVectors(t,this.center);let e=Ks.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Ks,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(jo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ks.copy(t.center).add(jo)),this.expandByPoint(Ks.copy(t.center).sub(jo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},ai=new q,Qo=new q,Cr=new q,Mi=new q,ta=new q,Lr=new q,ea=new q,ho=class{constructor(t=new q,e=new q(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ai)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ai.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ai.copy(this.origin).addScaledVector(this.direction,e),ai.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Qo.copy(t).add(e).multiplyScalar(.5),Cr.copy(e).sub(t).normalize(),Mi.copy(this.origin).sub(Qo);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Cr),a=Mi.dot(this.direction),l=-Mi.dot(Cr),c=Mi.lengthSq(),u=Math.abs(1-o*o),h,f,m,g;if(u>0)if(h=o*l-a,f=o*a-l,g=r*u,h>=0)if(f>=-g)if(f<=g){let x=1/u;h*=x,f*=x,m=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=r,h=Math.max(0,-(o*f+a)),m=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(o*f+a)),m=-h*h+f*(f+2*l)+c;else f<=-g?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-l),r),m=-h*h+f*(f+2*l)+c):f<=g?(h=0,f=Math.min(Math.max(-r,-l),r),m=f*(f+2*l)+c):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-l),r),m=-h*h+f*(f+2*l)+c);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),m=-h*h+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Qo).addScaledVector(Cr,f),m}intersectSphere(t,e){ai.subVectors(t.center,this.origin);let i=ai.dot(this.direction),s=ai.dot(ai)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),u>=0?(r=(t.min.y-f.y)*u,o=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,o=(t.min.y-f.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-f.z)*h,l=(t.max.z-f.z)*h):(a=(t.max.z-f.z)*h,l=(t.min.z-f.z)*h),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,ai)!==null}intersectTriangle(t,e,i,s,r){ta.subVectors(e,t),Lr.subVectors(i,t),ea.crossVectors(ta,Lr);let o=this.direction.dot(ea),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Mi.subVectors(this.origin,t);let l=a*this.direction.dot(Lr.crossVectors(Mi,Lr));if(l<0)return null;let c=a*this.direction.dot(ta.cross(Mi));if(c<0||l+c>o)return null;let u=-a*Mi.dot(ea);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Me=class n{constructor(t,e,i,s,r,o,a,l,c,u,h,f,m,g,x,d){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,u,h,f,m,g,x,d)}set(t,e,i,s,r,o,a,l,c,u,h,f,m,g,x,d){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=f,p[3]=m,p[7]=g,p[11]=x,p[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/ms.setFromMatrixColumn(t,0).length(),r=1/ms.setFromMatrixColumn(t,1).length(),o=1/ms.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let f=o*u,m=o*h,g=a*u,x=a*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=m+g*c,e[5]=f-x*c,e[9]=-a*l,e[2]=x-f*c,e[6]=g+m*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*u,m=l*h,g=c*u,x=c*h;e[0]=f+x*a,e[4]=g*a-m,e[8]=o*c,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=m*a-g,e[6]=x+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*u,m=l*h,g=c*u,x=c*h;e[0]=f-x*a,e[4]=-o*h,e[8]=g+m*a,e[1]=m+g*a,e[5]=o*u,e[9]=x-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*u,m=o*h,g=a*u,x=a*h;e[0]=l*u,e[4]=g*c-m,e[8]=f*c+x,e[1]=l*h,e[5]=x*c+f,e[9]=m*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,m=o*c,g=a*l,x=a*c;e[0]=l*u,e[4]=x-f*h,e[8]=g*h+m,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=m*h+g,e[10]=f-x*h}else if(t.order==="XZY"){let f=o*l,m=o*c,g=a*l,x=a*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=f*h+x,e[5]=o*u,e[9]=m*h-g,e[2]=g*h-m,e[6]=a*u,e[10]=x*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Zu,t,Ju)}lookAt(t,e,i){let s=this.elements;return In.subVectors(t,e),In.lengthSq()===0&&(In.z=1),In.normalize(),Si.crossVectors(i,In),Si.lengthSq()===0&&(Math.abs(i.z)===1?In.x+=1e-4:In.z+=1e-4,In.normalize(),Si.crossVectors(i,In)),Si.normalize(),Ir.crossVectors(In,Si),s[0]=Si.x,s[4]=Ir.x,s[8]=In.x,s[1]=Si.y,s[5]=Ir.y,s[9]=In.y,s[2]=Si.z,s[6]=Ir.z,s[10]=In.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],h=i[5],f=i[9],m=i[13],g=i[2],x=i[6],d=i[10],p=i[14],M=i[3],_=i[7],b=i[11],R=i[15],T=s[0],y=s[4],D=s[8],v=s[12],S=s[1],O=s[5],Z=s[9],et=s[13],I=s[2],U=s[6],J=s[10],j=s[14],Y=s[3],G=s[7],rt=s[11],at=s[15];return r[0]=o*T+a*S+l*I+c*Y,r[4]=o*y+a*O+l*U+c*G,r[8]=o*D+a*Z+l*J+c*rt,r[12]=o*v+a*et+l*j+c*at,r[1]=u*T+h*S+f*I+m*Y,r[5]=u*y+h*O+f*U+m*G,r[9]=u*D+h*Z+f*J+m*rt,r[13]=u*v+h*et+f*j+m*at,r[2]=g*T+x*S+d*I+p*Y,r[6]=g*y+x*O+d*U+p*G,r[10]=g*D+x*Z+d*J+p*rt,r[14]=g*v+x*et+d*j+p*at,r[3]=M*T+_*S+b*I+R*Y,r[7]=M*y+_*O+b*U+R*G,r[11]=M*D+_*Z+b*J+R*rt,r[15]=M*v+_*et+b*j+R*at,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],h=t[6],f=t[10],m=t[14],g=t[3],x=t[7],d=t[11],p=t[15];return g*(+r*l*h-s*c*h-r*a*f+i*c*f+s*a*m-i*l*m)+x*(+e*l*m-e*c*f+r*o*f-s*o*m+s*c*u-r*l*u)+d*(+e*c*h-e*a*m-r*o*h+i*o*m+r*a*u-i*c*u)+p*(-s*a*u-e*l*h+e*a*f+s*o*h-i*o*f+i*l*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=t[9],f=t[10],m=t[11],g=t[12],x=t[13],d=t[14],p=t[15],M=h*d*c-x*f*c+x*l*m-a*d*m-h*l*p+a*f*p,_=g*f*c-u*d*c-g*l*m+o*d*m+u*l*p-o*f*p,b=u*x*c-g*h*c+g*a*m-o*x*m-u*a*p+o*h*p,R=g*h*l-u*x*l-g*a*f+o*x*f+u*a*d-o*h*d,T=e*M+i*_+s*b+r*R;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let y=1/T;return t[0]=M*y,t[1]=(x*f*r-h*d*r-x*s*m+i*d*m+h*s*p-i*f*p)*y,t[2]=(a*d*r-x*l*r+x*s*c-i*d*c-a*s*p+i*l*p)*y,t[3]=(h*l*r-a*f*r-h*s*c+i*f*c+a*s*m-i*l*m)*y,t[4]=_*y,t[5]=(u*d*r-g*f*r+g*s*m-e*d*m-u*s*p+e*f*p)*y,t[6]=(g*l*r-o*d*r-g*s*c+e*d*c+o*s*p-e*l*p)*y,t[7]=(o*f*r-u*l*r+u*s*c-e*f*c-o*s*m+e*l*m)*y,t[8]=b*y,t[9]=(g*h*r-u*x*r-g*i*m+e*x*m+u*i*p-e*h*p)*y,t[10]=(o*x*r-g*a*r+g*i*c-e*x*c-o*i*p+e*a*p)*y,t[11]=(u*a*r-o*h*r-u*i*c+e*h*c+o*i*m-e*a*m)*y,t[12]=R*y,t[13]=(u*x*s-g*h*s+g*i*f-e*x*f-u*i*d+e*h*d)*y,t[14]=(g*a*s-o*x*s-g*i*l+e*x*l+o*i*d-e*a*d)*y,t[15]=(o*h*s-u*a*s+u*i*l-e*h*l-o*i*f+e*a*f)*y,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+i,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,h=a+a,f=r*c,m=r*u,g=r*h,x=o*u,d=o*h,p=a*h,M=l*c,_=l*u,b=l*h,R=i.x,T=i.y,y=i.z;return s[0]=(1-(x+p))*R,s[1]=(m+b)*R,s[2]=(g-_)*R,s[3]=0,s[4]=(m-b)*T,s[5]=(1-(f+p))*T,s[6]=(d+M)*T,s[7]=0,s[8]=(g+_)*y,s[9]=(d-M)*y,s[10]=(1-(f+x))*y,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=ms.set(s[0],s[1],s[2]).length(),o=ms.set(s[4],s[5],s[6]).length(),a=ms.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],qn.copy(this);let c=1/r,u=1/o,h=1/a;return qn.elements[0]*=c,qn.elements[1]*=c,qn.elements[2]*=c,qn.elements[4]*=u,qn.elements[5]*=u,qn.elements[6]*=u,qn.elements[8]*=h,qn.elements[9]*=h,qn.elements[10]*=h,e.setFromRotationMatrix(qn),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=di){let l=this.elements,c=2*r/(e-t),u=2*r/(i-s),h=(e+t)/(e-t),f=(i+s)/(i-s),m,g;if(a===di)m=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===ro)m=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=di){let l=this.elements,c=1/(e-t),u=1/(i-s),h=1/(o-r),f=(e+t)*c,m=(i+s)*u,g,x;if(a===di)g=(o+r)*h,x=-2*h;else if(a===ro)g=r*h,x=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},ms=new q,qn=new Me,Zu=new q(0,0,0),Ju=new q(1,1,1),Si=new q,Ir=new q,In=new q,hl=new Me,ul=new Jn,Zi=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(An(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-An(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(An(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-An(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(An(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-An(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return hl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(hl,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ul.setFromEuler(this),this.setFromQuaternion(ul,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Zi.DEFAULT_ORDER="XYZ";var uo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},$u=0,fl=new q,gs=new Jn,ci=new Me,Dr=new q,js=new q,Ku=new q,ju=new Jn,dl=new q(1,0,0),pl=new q(0,1,0),ml=new q(0,0,1),Qu={type:"added"},tf={type:"removed"},Mn=class n extends Di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$u++}),this.uuid=dr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new q,e=new Zi,i=new Jn,s=new q(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Me},normalMatrix:{value:new re}}),this.matrix=new Me,this.matrixWorld=new Me,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new uo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return gs.setFromAxisAngle(t,e),this.quaternion.multiply(gs),this}rotateOnWorldAxis(t,e){return gs.setFromAxisAngle(t,e),this.quaternion.premultiply(gs),this}rotateX(t){return this.rotateOnAxis(dl,t)}rotateY(t){return this.rotateOnAxis(pl,t)}rotateZ(t){return this.rotateOnAxis(ml,t)}translateOnAxis(t,e){return fl.copy(t).applyQuaternion(this.quaternion),this.position.add(fl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(dl,t)}translateY(t){return this.translateOnAxis(pl,t)}translateZ(t){return this.translateOnAxis(ml,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ci.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Dr.copy(t):Dr.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),js.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ci.lookAt(js,Dr,this.up):ci.lookAt(Dr,js,this.up),this.quaternion.setFromRotationMatrix(ci),s&&(ci.extractRotation(s.matrixWorld),gs.setFromRotationMatrix(ci),this.quaternion.premultiply(gs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(Qu)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(tf)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ci.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ci.multiply(t.parent.matrixWorld)),t.applyMatrix4(ci),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,t,Ku),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,ju,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++){let r=e[i];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++){let a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),h=o(t.shapes),f=o(t.skeletons),m=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),m.length>0&&(i.animations=m),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Mn.DEFAULT_UP=new q(0,1,0);Mn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Xn=new q,li=new q,na=new q,hi=new q,xs=new q,vs=new q,gl=new q,ia=new q,sa=new q,ra=new q,Pr=!1,As=class n{constructor(t=new q,e=new q,i=new q){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Xn.subVectors(t,e),s.cross(Xn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Xn.subVectors(s,e),li.subVectors(i,e),na.subVectors(t,e);let o=Xn.dot(Xn),a=Xn.dot(li),l=Xn.dot(na),c=li.dot(li),u=li.dot(na),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,m=(c*l-a*u)*f,g=(o*u-a*l)*f;return r.set(1-m-g,g,m)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,hi)===null?!1:hi.x>=0&&hi.y>=0&&hi.x+hi.y<=1}static getUV(t,e,i,s,r,o,a,l){return Pr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Pr=!0),this.getInterpolation(t,e,i,s,r,o,a,l)}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,hi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,hi.x),l.addScaledVector(o,hi.y),l.addScaledVector(a,hi.z),l)}static isFrontFacing(t,e,i,s){return Xn.subVectors(i,e),li.subVectors(t,e),Xn.cross(li).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Xn.subVectors(this.c,this.b),li.subVectors(this.a,this.b),Xn.cross(li).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,i,s,r){return Pr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Pr=!0),n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;xs.subVectors(s,i),vs.subVectors(r,i),ia.subVectors(t,i);let l=xs.dot(ia),c=vs.dot(ia);if(l<=0&&c<=0)return e.copy(i);sa.subVectors(t,s);let u=xs.dot(sa),h=vs.dot(sa);if(u>=0&&h<=u)return e.copy(s);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return o=l/(l-u),e.copy(i).addScaledVector(xs,o);ra.subVectors(t,r);let m=xs.dot(ra),g=vs.dot(ra);if(g>=0&&m<=g)return e.copy(r);let x=m*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(vs,a);let d=u*g-m*h;if(d<=0&&h-u>=0&&m-g>=0)return gl.subVectors(r,s),a=(h-u)/(h-u+(m-g)),e.copy(s).addScaledVector(gl,a);let p=1/(d+x+f);return o=x*p,a=f*p,e.copy(i).addScaledVector(xs,o).addScaledVector(vs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},uh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wi={h:0,s:0,l:0},Ur={h:0,s:0,l:0};function oa(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var fe=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ke){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Te.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=Te.workingColorSpace){return this.r=t,this.g=e,this.b=i,Te.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=Te.workingColorSpace){if(t=Vu(t,1),e=An(e,0,1),i=An(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=oa(o,r,t+1/3),this.g=oa(o,r,t),this.b=oa(o,r,t-1/3)}return Te.toWorkingColorSpace(this,s),this}setStyle(t,e=Ke){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ke){let i=uh[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ds(t.r),this.g=Ds(t.g),this.b=Ds(t.b),this}copyLinearToSRGB(t){return this.r=Zo(t.r),this.g=Zo(t.g),this.b=Zo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ke){return Te.fromWorkingColorSpace(gn.copy(this),t),Math.round(An(gn.r*255,0,255))*65536+Math.round(An(gn.g*255,0,255))*256+Math.round(An(gn.b*255,0,255))}getHexString(t=Ke){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Te.workingColorSpace){Te.fromWorkingColorSpace(gn.copy(this),e);let i=gn.r,s=gn.g,r=gn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=Te.workingColorSpace){return Te.fromWorkingColorSpace(gn.copy(this),e),t.r=gn.r,t.g=gn.g,t.b=gn.b,t}getStyle(t=Ke){Te.fromWorkingColorSpace(gn.copy(this),t);let e=gn.r,i=gn.g,s=gn.b;return t!==Ke?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(wi),this.setHSL(wi.h+t,wi.s+e,wi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(wi),t.getHSL(Ur);let i=Xo(wi.h,Ur.h,e),s=Xo(wi.s,Ur.s,e),r=Xo(wi.l,Ur.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},gn=new fe;fe.NAMES=uh;var ef=0,Ji=class extends Di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ef++}),this.uuid=dr(),this.name="",this.type="Material",this.blending=Is,this.side=Ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ga,this.blendDst=sr,this.blendEquation=Wi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new fe(0,0,0),this.blendAlpha=0,this.depthFunc=Qr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=hs,this.stencilZFail=hs,this.stencilZPass=hs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Is&&(i.blending=this.blending),this.side!==Ci&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ga&&(i.blendSrc=this.blendSrc),this.blendDst!==sr&&(i.blendDst=this.blendDst),this.blendEquation!==Wi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Qr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==nl&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==hs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==hs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==hs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Fs=class extends Ji{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=jl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Xe=new q,Nr=new ae,sn=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=il,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Ei,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Nr.fromBufferAttribute(this,e),Nr.applyMatrix3(t),this.setXY(e,Nr.x,Nr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix3(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix4(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Xe.fromBufferAttribute(this,e),Xe.applyNormalMatrix(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Xe.fromBufferAttribute(this,e),Xe.transformDirection(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Js(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=En(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Js(e,this.array)),e}setX(t,e){return this.normalized&&(e=En(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Js(e,this.array)),e}setY(t,e){return this.normalized&&(e=En(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Js(e,this.array)),e}setZ(t,e){return this.normalized&&(e=En(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Js(e,this.array)),e}setW(t,e){return this.normalized&&(e=En(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=En(e,this.array),i=En(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=En(e,this.array),i=En(i,this.array),s=En(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=En(e,this.array),i=En(i,this.array),s=En(s,this.array),r=En(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==il&&(t.usage=this.usage),t}};var fo=class extends sn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var po=class extends sn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ge=class extends sn{constructor(t,e,i){super(new Float32Array(t),e,i)}};var nf=0,Fn=new Me,aa=new Mn,_s=new q,Dn=new mi,Qs=new mi,nn=new q,De=class n extends Di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:nf++}),this.uuid=dr(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(hh(t)?po:fo)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new re().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Fn.makeRotationFromQuaternion(t),this.applyMatrix4(Fn),this}rotateX(t){return Fn.makeRotationX(t),this.applyMatrix4(Fn),this}rotateY(t){return Fn.makeRotationY(t),this.applyMatrix4(Fn),this}rotateZ(t){return Fn.makeRotationZ(t),this.applyMatrix4(Fn),this}translate(t,e,i){return Fn.makeTranslation(t,e,i),this.applyMatrix4(Fn),this}scale(t,e,i){return Fn.makeScale(t,e,i),this.applyMatrix4(Fn),this}lookAt(t){return aa.lookAt(t),aa.updateMatrix(),this.applyMatrix4(aa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_s).negate(),this.translate(_s.x,_s.y,_s.z),this}setFromPoints(t){let e=[];for(let i=0,s=t.length;i<s;i++){let r=t[i];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new ge(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Dn.setFromBufferAttribute(r),this.morphTargetsRelative?(nn.addVectors(this.boundingBox.min,Dn.min),this.boundingBox.expandByPoint(nn),nn.addVectors(this.boundingBox.max,Dn.max),this.boundingBox.expandByPoint(nn)):(this.boundingBox.expandByPoint(Dn.min),this.boundingBox.expandByPoint(Dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ni);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new q,1/0);return}if(t){let i=this.boundingSphere.center;if(Dn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Qs.setFromBufferAttribute(a),this.morphTargetsRelative?(nn.addVectors(Dn.min,Qs.min),Dn.expandByPoint(nn),nn.addVectors(Dn.max,Qs.max),Dn.expandByPoint(nn)):(Dn.expandByPoint(Qs.min),Dn.expandByPoint(Qs.max))}Dn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)nn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(nn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)nn.fromBufferAttribute(a,c),l&&(_s.fromBufferAttribute(t,c),nn.add(_s)),s=Math.max(s,i.distanceToSquared(nn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.array,s=e.position.array,r=e.normal.array,o=e.uv.array,a=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new sn(new Float32Array(4*a),4));let l=this.getAttribute("tangent").array,c=[],u=[];for(let S=0;S<a;S++)c[S]=new q,u[S]=new q;let h=new q,f=new q,m=new q,g=new ae,x=new ae,d=new ae,p=new q,M=new q;function _(S,O,Z){h.fromArray(s,S*3),f.fromArray(s,O*3),m.fromArray(s,Z*3),g.fromArray(o,S*2),x.fromArray(o,O*2),d.fromArray(o,Z*2),f.sub(h),m.sub(h),x.sub(g),d.sub(g);let et=1/(x.x*d.y-d.x*x.y);isFinite(et)&&(p.copy(f).multiplyScalar(d.y).addScaledVector(m,-x.y).multiplyScalar(et),M.copy(m).multiplyScalar(x.x).addScaledVector(f,-d.x).multiplyScalar(et),c[S].add(p),c[O].add(p),c[Z].add(p),u[S].add(M),u[O].add(M),u[Z].add(M))}let b=this.groups;b.length===0&&(b=[{start:0,count:i.length}]);for(let S=0,O=b.length;S<O;++S){let Z=b[S],et=Z.start,I=Z.count;for(let U=et,J=et+I;U<J;U+=3)_(i[U+0],i[U+1],i[U+2])}let R=new q,T=new q,y=new q,D=new q;function v(S){y.fromArray(r,S*3),D.copy(y);let O=c[S];R.copy(O),R.sub(y.multiplyScalar(y.dot(O))).normalize(),T.crossVectors(D,O);let et=T.dot(u[S])<0?-1:1;l[S*4]=R.x,l[S*4+1]=R.y,l[S*4+2]=R.z,l[S*4+3]=et}for(let S=0,O=b.length;S<O;++S){let Z=b[S],et=Z.start,I=Z.count;for(let U=et,J=et+I;U<J;U+=3)v(i[U+0]),v(i[U+1]),v(i[U+2])}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new sn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,m=i.count;f<m;f++)i.setXYZ(f,0,0,0);let s=new q,r=new q,o=new q,a=new q,l=new q,c=new q,u=new q,h=new q;if(t)for(let f=0,m=t.count;f<m;f+=3){let g=t.getX(f+0),x=t.getX(f+1),d=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,d),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,d),a.add(u),l.add(u),c.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(d,c.x,c.y,c.z)}else for(let f=0,m=e.count;f<m;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)nn.fromBufferAttribute(t,e),nn.normalize(),t.setXYZ(e,nn.x,nn.y,nn.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u),m=0,g=0;for(let x=0,d=l.length;x<d;x++){a.isInterleavedBufferAttribute?m=l[x]*a.data.stride+a.offset:m=l[x]*u;for(let p=0;p<u;p++)f[g++]=c[m++]}return new sn(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let f=c[u],m=t(f,i);l.push(m)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let m=c[h];u.push(m.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,m=h.length;f<m;f++)u.push(h[f].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},xl=new Me,ki=new ho,Or=new ni,vl=new q,ys=new q,bs=new q,Ms=new q,ca=new q,Fr=new q,zr=new ae,Br=new ae,kr=new ae,_l=new q,yl=new q,bl=new q,Hr=new q,Vr=new q,Ie=class extends Mn{constructor(t=new De,e=new Fs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Fr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&(ca.fromBufferAttribute(h,t),o?Fr.addScaledVector(ca,u):Fr.addScaledVector(ca.sub(e),u))}e.add(Fr)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Or.copy(i.boundingSphere),Or.applyMatrix4(r),ki.copy(t.ray).recast(t.near),!(Or.containsPoint(ki.origin)===!1&&(ki.intersectSphere(Or,vl)===null||ki.origin.distanceToSquared(vl)>(t.far-t.near)**2))&&(xl.copy(r).invert(),ki.copy(t.ray).applyMatrix4(xl),!(i.boundingBox!==null&&ki.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ki)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let d=f[g],p=o[d.materialIndex],M=Math.max(d.start,m.start),_=Math.min(a.count,Math.min(d.start+d.count,m.start+m.count));for(let b=M,R=_;b<R;b+=3){let T=a.getX(b),y=a.getX(b+1),D=a.getX(b+2);s=Wr(this,p,t,i,c,u,h,T,y,D),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let g=Math.max(0,m.start),x=Math.min(a.count,m.start+m.count);for(let d=g,p=x;d<p;d+=3){let M=a.getX(d),_=a.getX(d+1),b=a.getX(d+2);s=Wr(this,o,t,i,c,u,h,M,_,b),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let d=f[g],p=o[d.materialIndex],M=Math.max(d.start,m.start),_=Math.min(l.count,Math.min(d.start+d.count,m.start+m.count));for(let b=M,R=_;b<R;b+=3){let T=b,y=b+1,D=b+2;s=Wr(this,p,t,i,c,u,h,T,y,D),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let g=Math.max(0,m.start),x=Math.min(l.count,m.start+m.count);for(let d=g,p=x;d<p;d+=3){let M=d,_=d+1,b=d+2;s=Wr(this,o,t,i,c,u,h,M,_,b),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}}};function sf(n,t,e,i,s,r,o,a){let l;if(t.side===xn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Ci,a),l===null)return null;Vr.copy(a),Vr.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Vr);return c<e.near||c>e.far?null:{distance:c,point:Vr.clone(),object:n}}function Wr(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,ys),n.getVertexPosition(l,bs),n.getVertexPosition(c,Ms);let u=sf(n,t,e,i,ys,bs,Ms,Hr);if(u){s&&(zr.fromBufferAttribute(s,a),Br.fromBufferAttribute(s,l),kr.fromBufferAttribute(s,c),u.uv=As.getInterpolation(Hr,ys,bs,Ms,zr,Br,kr,new ae)),r&&(zr.fromBufferAttribute(r,a),Br.fromBufferAttribute(r,l),kr.fromBufferAttribute(r,c),u.uv1=As.getInterpolation(Hr,ys,bs,Ms,zr,Br,kr,new ae),u.uv2=u.uv1),o&&(_l.fromBufferAttribute(o,a),yl.fromBufferAttribute(o,l),bl.fromBufferAttribute(o,c),u.normal=As.getInterpolation(Hr,ys,bs,Ms,_l,yl,bl,new q),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new q,materialIndex:0};As.getNormal(ys,bs,Ms,h.normal),u.face=h}return u}var rr=class n extends De{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],f=0,m=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ge(c,3)),this.setAttribute("normal",new ge(u,3)),this.setAttribute("uv",new ge(h,2));function g(x,d,p,M,_,b,R,T,y,D,v){let S=b/y,O=R/D,Z=b/2,et=R/2,I=T/2,U=y+1,J=D+1,j=0,Y=0,G=new q;for(let rt=0;rt<J;rt++){let at=rt*O-et;for(let gt=0;gt<U;gt++){let tt=gt*S-Z;G[x]=tt*M,G[d]=at*_,G[p]=I,c.push(G.x,G.y,G.z),G[x]=0,G[d]=0,G[p]=T>0?1:-1,u.push(G.x,G.y,G.z),h.push(gt/y),h.push(1-rt/D),j+=1}}for(let rt=0;rt<D;rt++)for(let at=0;at<y;at++){let gt=f+at+U*rt,tt=f+at+U*(rt+1),ot=f+(at+1)+U*(rt+1),mt=f+(at+1)+U*rt;l.push(gt,tt,mt),l.push(tt,ot,mt),Y+=6}a.addGroup(m,Y,v),m+=Y,f+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function zs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function yn(n){let t={};for(let e=0;e<n.length;e++){let i=zs(n[e]);for(let s in i)t[s]=i[s]}return t}function rf(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function fh(n){return n.getRenderTarget()===null?n.outputColorSpace:Te.workingColorSpace}var of={clone:zs,merge:yn},af=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Pn=class extends Ji{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=af,this.fragmentShader=cf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=zs(t.uniforms),this.uniformsGroups=rf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},mo=class extends Mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Me,this.projectionMatrix=new Me,this.projectionMatrixInverse=new Me,this.coordinateSystem=di}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},bn=class extends mo{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ma*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(qo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ma*2*Math.atan(Math.tan(qo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(qo*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ss=-90,ws=1,Ta=class extends Mn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new bn(Ss,ws,t,e);s.layers=this.layers,this.add(s);let r=new bn(Ss,ws,t,e);r.layers=this.layers,this.add(r);let o=new bn(Ss,ws,t,e);o.layers=this.layers,this.add(o);let a=new bn(Ss,ws,t,e);a.layers=this.layers,this.add(a);let l=new bn(Ss,ws,t,e);l.layers=this.layers,this.add(l);let c=new bn(Ss,ws,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===di)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ro)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,u),t.setRenderTarget(h,f,m),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},go=class extends kn{constructor(t,e,i,s,r,o,a,l,c,u){t=t!==void 0?t:[],e=e!==void 0?e:Us,super(t,e,i,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Aa=class extends Rn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];e.encoding!==void 0&&(nr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===Yi?Ke:zn),this.texture=new go(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Tn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new rr(5,5,5),r=new Pn({name:"CubemapFromEquirect",uniforms:zs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:xn,blending:Ti});r.uniforms.tEquirect.value=e;let o=new Ie(s,r),a=e.minFilter;return e.minFilter===Li&&(e.minFilter=Tn),new Ta(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},la=new q,lf=new q,hf=new re,fi=class{constructor(t=new q(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=la.subVectors(i,e).cross(lf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(la),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||hf.getNormalMatrix(t),s=this.coplanarPoint(la).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Hi=new ni,Gr=new q,or=class{constructor(t=new fi,e=new fi,i=new fi,s=new fi,r=new fi,o=new fi){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=di){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],u=s[5],h=s[6],f=s[7],m=s[8],g=s[9],x=s[10],d=s[11],p=s[12],M=s[13],_=s[14],b=s[15];if(i[0].setComponents(l-r,f-c,d-m,b-p).normalize(),i[1].setComponents(l+r,f+c,d+m,b+p).normalize(),i[2].setComponents(l+o,f+u,d+g,b+M).normalize(),i[3].setComponents(l-o,f-u,d-g,b-M).normalize(),i[4].setComponents(l-a,f-h,d-x,b-_).normalize(),e===di)i[5].setComponents(l+a,f+h,d+x,b+_).normalize();else if(e===ro)i[5].setComponents(a,h,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Hi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Hi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Hi)}intersectsSprite(t){return Hi.center.set(0,0,0),Hi.radius=.7071067811865476,Hi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Hi)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Gr.x=s.normal.x>0?t.max.x:t.min.x,Gr.y=s.normal.y>0?t.max.y:t.min.y,Gr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Gr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function dh(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function uf(n,t){let e=t.isWebGL2,i=new WeakMap;function s(c,u){let h=c.array,f=c.usage,m=h.byteLength,g=n.createBuffer();n.bindBuffer(u,g),n.bufferData(u,h,f),c.onUploadCallback();let x;if(h instanceof Float32Array)x=n.FLOAT;else if(h instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(e)x=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else x=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)x=n.SHORT;else if(h instanceof Uint32Array)x=n.UNSIGNED_INT;else if(h instanceof Int32Array)x=n.INT;else if(h instanceof Int8Array)x=n.BYTE;else if(h instanceof Uint8Array)x=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)x=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:g,type:x,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:m}}function r(c,u,h){let f=u.array,m=u._updateRange,g=u.updateRanges;if(n.bindBuffer(h,c),m.count===-1&&g.length===0&&n.bufferSubData(h,0,f),g.length!==0){for(let x=0,d=g.length;x<d;x++){let p=g[x];e?n.bufferSubData(h,p.start*f.BYTES_PER_ELEMENT,f,p.start,p.count):n.bufferSubData(h,p.start*f.BYTES_PER_ELEMENT,f.subarray(p.start,p.start+p.count))}u.clearUpdateRanges()}m.count!==-1&&(e?n.bufferSubData(h,m.offset*f.BYTES_PER_ELEMENT,f,m.offset,m.count):n.bufferSubData(h,m.offset*f.BYTES_PER_ELEMENT,f.subarray(m.offset,m.offset+m.count)),m.count=-1),u.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),i.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let u=i.get(c);u&&(n.deleteBuffer(u.buffer),i.delete(c))}function l(c,u){if(c.isGLBufferAttribute){let f=i.get(c);(!f||f.version<c.version)&&i.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let h=i.get(c);if(h===void 0)i.set(c,s(c,u));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(h.buffer,c,u),h.version=c.version}}return{get:o,remove:a,update:l}}var Bs=class n extends De{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,u=l+1,h=t/a,f=e/l,m=[],g=[],x=[],d=[];for(let p=0;p<u;p++){let M=p*f-o;for(let _=0;_<c;_++){let b=_*h-r;g.push(b,-M,0),x.push(0,0,1),d.push(_/a),d.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<a;M++){let _=M+c*p,b=M+c*(p+1),R=M+1+c*(p+1),T=M+1+c*p;m.push(_,b,T),m.push(b,R,T)}this.setIndex(m),this.setAttribute("position",new ge(g,3)),this.setAttribute("normal",new ge(x,3)),this.setAttribute("uv",new ge(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},ff=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,df=`#ifdef USE_ALPHAHASH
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
#endif`,pf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,mf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gf=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,xf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vf=`#ifdef USE_AOMAP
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
#endif`,_f=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,yf=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,bf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Mf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,wf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ef=`#ifdef USE_IRIDESCENCE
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
#endif`,Tf=`#ifdef USE_BUMPMAP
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
#endif`,Af=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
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
#endif`,Rf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Cf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Lf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,If=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Df=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Pf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Uf=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Nf=`#define PI 3.141592653589793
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,Of=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ff=`vec3 transformedNormal = objectNormal;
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
#endif`,zf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Bf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,kf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Vf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Wf=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,Gf=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,qf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Xf=`#ifdef USE_ENVMAP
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
#endif`,Yf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zf=`#ifdef USE_ENVMAP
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
#endif`,Jf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$f=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Kf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qf=`#ifdef USE_GRADIENTMAP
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
}`,td=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,ed=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,nd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,id=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,sd=`uniform bool receiveShadow;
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
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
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
#endif`,rd=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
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
#endif`,od=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ad=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,cd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ld=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hd=`PhysicalMaterial material;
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
#endif`,ud=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
}`,fd=`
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,dd=`#if defined( RE_IndirectDiffuse )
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
#endif`,pd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,md=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gd=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xd=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,vd=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,_d=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,yd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,bd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Md=`#if defined( USE_POINTS_UV )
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
#endif`,Sd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ed=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Td=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,Ad=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,Rd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,Cd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ld=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Id=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ud=`#ifdef USE_NORMALMAP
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
#endif`,Nd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Od=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Fd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,zd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Bd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,kd=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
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
}`,Hd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Vd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Wd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Gd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Xd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Yd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,Zd=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Jd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$d=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Kd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,jd=`#ifdef USE_SKINNING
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
#endif`,Qd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,tp=`#ifdef USE_SKINNING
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
#endif`,ep=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,np=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ip=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sp=`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,rp=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,op=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,ap=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,up=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,fp=`uniform sampler2D t2D;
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
}`,dp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pp=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xp=`#include <common>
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
}`,vp=`#if DEPTH_PACKING == 3200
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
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
	#endif
}`,_p=`#define DISTANCE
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
}`,yp=`#define DISTANCE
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,bp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Mp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sp=`uniform float scale;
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
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,wp=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ep=`#include <common>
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
}`,Tp=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Ap=`#define LAMBERT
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
}`,Rp=`#define LAMBERT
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Cp=`#define MATCAP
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
}`,Lp=`#define MATCAP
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Ip=`#define NORMAL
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
}`,Dp=`#define NORMAL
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
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Pp=`#define PHONG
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
}`,Up=`#define PHONG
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Np=`#define STANDARD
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
}`,Op=`#define STANDARD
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Fp=`#define TOON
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
}`,zp=`#define TOON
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Bp=`uniform float size;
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
}`,kp=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Hp=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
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
}`,Vp=`uniform vec3 color;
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
}`,Wp=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,Gp=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,se={alphahash_fragment:ff,alphahash_pars_fragment:df,alphamap_fragment:pf,alphamap_pars_fragment:mf,alphatest_fragment:gf,alphatest_pars_fragment:xf,aomap_fragment:vf,aomap_pars_fragment:_f,batching_pars_vertex:yf,batching_vertex:bf,begin_vertex:Mf,beginnormal_vertex:Sf,bsdfs:wf,iridescence_fragment:Ef,bumpmap_pars_fragment:Tf,clipping_planes_fragment:Af,clipping_planes_pars_fragment:Rf,clipping_planes_pars_vertex:Cf,clipping_planes_vertex:Lf,color_fragment:If,color_pars_fragment:Df,color_pars_vertex:Pf,color_vertex:Uf,common:Nf,cube_uv_reflection_fragment:Of,defaultnormal_vertex:Ff,displacementmap_pars_vertex:zf,displacementmap_vertex:Bf,emissivemap_fragment:kf,emissivemap_pars_fragment:Hf,colorspace_fragment:Vf,colorspace_pars_fragment:Wf,envmap_fragment:Gf,envmap_common_pars_fragment:qf,envmap_pars_fragment:Xf,envmap_pars_vertex:Yf,envmap_physical_pars_fragment:rd,envmap_vertex:Zf,fog_vertex:Jf,fog_pars_vertex:$f,fog_fragment:Kf,fog_pars_fragment:jf,gradientmap_pars_fragment:Qf,lightmap_fragment:td,lightmap_pars_fragment:ed,lights_lambert_fragment:nd,lights_lambert_pars_fragment:id,lights_pars_begin:sd,lights_toon_fragment:od,lights_toon_pars_fragment:ad,lights_phong_fragment:cd,lights_phong_pars_fragment:ld,lights_physical_fragment:hd,lights_physical_pars_fragment:ud,lights_fragment_begin:fd,lights_fragment_maps:dd,lights_fragment_end:pd,logdepthbuf_fragment:md,logdepthbuf_pars_fragment:gd,logdepthbuf_pars_vertex:xd,logdepthbuf_vertex:vd,map_fragment:_d,map_pars_fragment:yd,map_particle_fragment:bd,map_particle_pars_fragment:Md,metalnessmap_fragment:Sd,metalnessmap_pars_fragment:wd,morphcolor_vertex:Ed,morphnormal_vertex:Td,morphtarget_pars_vertex:Ad,morphtarget_vertex:Rd,normal_fragment_begin:Cd,normal_fragment_maps:Ld,normal_pars_fragment:Id,normal_pars_vertex:Dd,normal_vertex:Pd,normalmap_pars_fragment:Ud,clearcoat_normal_fragment_begin:Nd,clearcoat_normal_fragment_maps:Od,clearcoat_pars_fragment:Fd,iridescence_pars_fragment:zd,opaque_fragment:Bd,packing:kd,premultiplied_alpha_fragment:Hd,project_vertex:Vd,dithering_fragment:Wd,dithering_pars_fragment:Gd,roughnessmap_fragment:qd,roughnessmap_pars_fragment:Xd,shadowmap_pars_fragment:Yd,shadowmap_pars_vertex:Zd,shadowmap_vertex:Jd,shadowmask_pars_fragment:$d,skinbase_vertex:Kd,skinning_pars_vertex:jd,skinning_vertex:Qd,skinnormal_vertex:tp,specularmap_fragment:ep,specularmap_pars_fragment:np,tonemapping_fragment:ip,tonemapping_pars_fragment:sp,transmission_fragment:rp,transmission_pars_fragment:op,uv_pars_fragment:ap,uv_pars_vertex:cp,uv_vertex:lp,worldpos_vertex:hp,background_vert:up,background_frag:fp,backgroundCube_vert:dp,backgroundCube_frag:pp,cube_vert:mp,cube_frag:gp,depth_vert:xp,depth_frag:vp,distanceRGBA_vert:_p,distanceRGBA_frag:yp,equirect_vert:bp,equirect_frag:Mp,linedashed_vert:Sp,linedashed_frag:wp,meshbasic_vert:Ep,meshbasic_frag:Tp,meshlambert_vert:Ap,meshlambert_frag:Rp,meshmatcap_vert:Cp,meshmatcap_frag:Lp,meshnormal_vert:Ip,meshnormal_frag:Dp,meshphong_vert:Pp,meshphong_frag:Up,meshphysical_vert:Np,meshphysical_frag:Op,meshtoon_vert:Fp,meshtoon_frag:zp,points_vert:Bp,points_frag:kp,shadow_vert:Hp,shadow_frag:Vp,sprite_vert:Wp,sprite_frag:Gp},_t={common:{diffuse:{value:new fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new re}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new re}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new re}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new re},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new re},normalScale:{value:new ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new re},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new re}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new re}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new re}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new fe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0},uvTransform:{value:new re}},sprite:{diffuse:{value:new fe(16777215)},opacity:{value:1},center:{value:new ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}}},ti={basic:{uniforms:yn([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.fog]),vertexShader:se.meshbasic_vert,fragmentShader:se.meshbasic_frag},lambert:{uniforms:yn([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new fe(0)}}]),vertexShader:se.meshlambert_vert,fragmentShader:se.meshlambert_frag},phong:{uniforms:yn([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new fe(0)},specular:{value:new fe(1118481)},shininess:{value:30}}]),vertexShader:se.meshphong_vert,fragmentShader:se.meshphong_frag},standard:{uniforms:yn([_t.common,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.roughnessmap,_t.metalnessmap,_t.fog,_t.lights,{emissive:{value:new fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag},toon:{uniforms:yn([_t.common,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.gradientmap,_t.fog,_t.lights,{emissive:{value:new fe(0)}}]),vertexShader:se.meshtoon_vert,fragmentShader:se.meshtoon_frag},matcap:{uniforms:yn([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,{matcap:{value:null}}]),vertexShader:se.meshmatcap_vert,fragmentShader:se.meshmatcap_frag},points:{uniforms:yn([_t.points,_t.fog]),vertexShader:se.points_vert,fragmentShader:se.points_frag},dashed:{uniforms:yn([_t.common,_t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:se.linedashed_vert,fragmentShader:se.linedashed_frag},depth:{uniforms:yn([_t.common,_t.displacementmap]),vertexShader:se.depth_vert,fragmentShader:se.depth_frag},normal:{uniforms:yn([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,{opacity:{value:1}}]),vertexShader:se.meshnormal_vert,fragmentShader:se.meshnormal_frag},sprite:{uniforms:yn([_t.sprite,_t.fog]),vertexShader:se.sprite_vert,fragmentShader:se.sprite_frag},background:{uniforms:{uvTransform:{value:new re},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:se.background_vert,fragmentShader:se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:se.backgroundCube_vert,fragmentShader:se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:se.cube_vert,fragmentShader:se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:se.equirect_vert,fragmentShader:se.equirect_frag},distanceRGBA:{uniforms:yn([_t.common,_t.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:se.distanceRGBA_vert,fragmentShader:se.distanceRGBA_frag},shadow:{uniforms:yn([_t.lights,_t.fog,{color:{value:new fe(0)},opacity:{value:1}}]),vertexShader:se.shadow_vert,fragmentShader:se.shadow_frag}};ti.physical={uniforms:yn([ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new re},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new re},clearcoatNormalScale:{value:new ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new re},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new re},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new re},sheen:{value:0},sheenColor:{value:new fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new re},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new re},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new re},transmissionSamplerSize:{value:new ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new re},attenuationDistance:{value:0},attenuationColor:{value:new fe(0)},specularColor:{value:new fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new re},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new re},anisotropyVector:{value:new ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new re}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag};var qr={r:0,b:0,g:0};function qp(n,t,e,i,s,r,o){let a=new fe(0),l=r===!0?0:1,c,u,h=null,f=0,m=null;function g(d,p){let M=!1,_=p.isScene===!0?p.background:null;_&&_.isTexture&&(_=(p.backgroundBlurriness>0?e:t).get(_)),_===null?x(a,l):_&&_.isColor&&(x(_,1),M=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?i.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||M)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),_&&(_.isCubeTexture||_.mapping===Ao)?(u===void 0&&(u=new Ie(new rr(1,1,1),new Pn({name:"BackgroundCubeMaterial",uniforms:zs(ti.backgroundCube.uniforms),vertexShader:ti.backgroundCube.vertexShader,fragmentShader:ti.backgroundCube.fragmentShader,side:xn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(R,T,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),u.material.uniforms.envMap.value=_,u.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,u.material.toneMapped=Te.getTransfer(_.colorSpace)!==Ue,(h!==_||f!==_.version||m!==n.toneMapping)&&(u.material.needsUpdate=!0,h=_,f=_.version,m=n.toneMapping),u.layers.enableAll(),d.unshift(u,u.geometry,u.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new Ie(new Bs(2,2),new Pn({name:"BackgroundMaterial",uniforms:zs(ti.background.uniforms),vertexShader:ti.background.vertexShader,fragmentShader:ti.background.fragmentShader,side:Ci,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,c.material.toneMapped=Te.getTransfer(_.colorSpace)!==Ue,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||f!==_.version||m!==n.toneMapping)&&(c.material.needsUpdate=!0,h=_,f=_.version,m=n.toneMapping),c.layers.enableAll(),d.unshift(c,c.geometry,c.material,0,0,null))}function x(d,p){d.getRGB(qr,fh(n)),i.buffers.color.setClear(qr.r,qr.g,qr.b,p,o)}return{getClearColor:function(){return a},setClearColor:function(d,p=1){a.set(d),l=p,x(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(d){l=d,x(a,l)},render:g}}function Xp(n,t,e,i){let s=n.getParameter(n.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:t.get("OES_vertex_array_object"),o=i.isWebGL2||r!==null,a={},l=d(null),c=l,u=!1;function h(I,U,J,j,Y){let G=!1;if(o){let rt=x(j,J,U);c!==rt&&(c=rt,m(c.object)),G=p(I,j,J,Y),G&&M(I,j,J,Y)}else{let rt=U.wireframe===!0;(c.geometry!==j.id||c.program!==J.id||c.wireframe!==rt)&&(c.geometry=j.id,c.program=J.id,c.wireframe=rt,G=!0)}Y!==null&&e.update(Y,n.ELEMENT_ARRAY_BUFFER),(G||u)&&(u=!1,D(I,U,J,j),Y!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(Y).buffer))}function f(){return i.isWebGL2?n.createVertexArray():r.createVertexArrayOES()}function m(I){return i.isWebGL2?n.bindVertexArray(I):r.bindVertexArrayOES(I)}function g(I){return i.isWebGL2?n.deleteVertexArray(I):r.deleteVertexArrayOES(I)}function x(I,U,J){let j=J.wireframe===!0,Y=a[I.id];Y===void 0&&(Y={},a[I.id]=Y);let G=Y[U.id];G===void 0&&(G={},Y[U.id]=G);let rt=G[j];return rt===void 0&&(rt=d(f()),G[j]=rt),rt}function d(I){let U=[],J=[],j=[];for(let Y=0;Y<s;Y++)U[Y]=0,J[Y]=0,j[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:J,attributeDivisors:j,object:I,attributes:{},index:null}}function p(I,U,J,j){let Y=c.attributes,G=U.attributes,rt=0,at=J.getAttributes();for(let gt in at)if(at[gt].location>=0){let ot=Y[gt],mt=G[gt];if(mt===void 0&&(gt==="instanceMatrix"&&I.instanceMatrix&&(mt=I.instanceMatrix),gt==="instanceColor"&&I.instanceColor&&(mt=I.instanceColor)),ot===void 0||ot.attribute!==mt||mt&&ot.data!==mt.data)return!0;rt++}return c.attributesNum!==rt||c.index!==j}function M(I,U,J,j){let Y={},G=U.attributes,rt=0,at=J.getAttributes();for(let gt in at)if(at[gt].location>=0){let ot=G[gt];ot===void 0&&(gt==="instanceMatrix"&&I.instanceMatrix&&(ot=I.instanceMatrix),gt==="instanceColor"&&I.instanceColor&&(ot=I.instanceColor));let mt={};mt.attribute=ot,ot&&ot.data&&(mt.data=ot.data),Y[gt]=mt,rt++}c.attributes=Y,c.attributesNum=rt,c.index=j}function _(){let I=c.newAttributes;for(let U=0,J=I.length;U<J;U++)I[U]=0}function b(I){R(I,0)}function R(I,U){let J=c.newAttributes,j=c.enabledAttributes,Y=c.attributeDivisors;J[I]=1,j[I]===0&&(n.enableVertexAttribArray(I),j[I]=1),Y[I]!==U&&((i.isWebGL2?n:t.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](I,U),Y[I]=U)}function T(){let I=c.newAttributes,U=c.enabledAttributes;for(let J=0,j=U.length;J<j;J++)U[J]!==I[J]&&(n.disableVertexAttribArray(J),U[J]=0)}function y(I,U,J,j,Y,G,rt){rt===!0?n.vertexAttribIPointer(I,U,J,Y,G):n.vertexAttribPointer(I,U,J,j,Y,G)}function D(I,U,J,j){if(i.isWebGL2===!1&&(I.isInstancedMesh||j.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;_();let Y=j.attributes,G=J.getAttributes(),rt=U.defaultAttributeValues;for(let at in G){let gt=G[at];if(gt.location>=0){let tt=Y[at];if(tt===void 0&&(at==="instanceMatrix"&&I.instanceMatrix&&(tt=I.instanceMatrix),at==="instanceColor"&&I.instanceColor&&(tt=I.instanceColor)),tt!==void 0){let ot=tt.normalized,mt=tt.itemSize,It=e.get(tt);if(It===void 0)continue;let Ot=It.buffer,Dt=It.type,Vt=It.bytesPerElement,qt=i.isWebGL2===!0&&(Dt===n.INT||Dt===n.UNSIGNED_INT||tt.gpuType===th);if(tt.isInterleavedBufferAttribute){let ce=tt.data,V=ce.stride,de=tt.offset;if(ce.isInstancedInterleavedBuffer){for(let Wt=0;Wt<gt.locationSize;Wt++)R(gt.location+Wt,ce.meshPerAttribute);I.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let Wt=0;Wt<gt.locationSize;Wt++)b(gt.location+Wt);n.bindBuffer(n.ARRAY_BUFFER,Ot);for(let Wt=0;Wt<gt.locationSize;Wt++)y(gt.location+Wt,mt/gt.locationSize,Dt,ot,V*Vt,(de+mt/gt.locationSize*Wt)*Vt,qt)}else{if(tt.isInstancedBufferAttribute){for(let ce=0;ce<gt.locationSize;ce++)R(gt.location+ce,tt.meshPerAttribute);I.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let ce=0;ce<gt.locationSize;ce++)b(gt.location+ce);n.bindBuffer(n.ARRAY_BUFFER,Ot);for(let ce=0;ce<gt.locationSize;ce++)y(gt.location+ce,mt/gt.locationSize,Dt,ot,mt*Vt,mt/gt.locationSize*ce*Vt,qt)}}else if(rt!==void 0){let ot=rt[at];if(ot!==void 0)switch(ot.length){case 2:n.vertexAttrib2fv(gt.location,ot);break;case 3:n.vertexAttrib3fv(gt.location,ot);break;case 4:n.vertexAttrib4fv(gt.location,ot);break;default:n.vertexAttrib1fv(gt.location,ot)}}}}T()}function v(){Z();for(let I in a){let U=a[I];for(let J in U){let j=U[J];for(let Y in j)g(j[Y].object),delete j[Y];delete U[J]}delete a[I]}}function S(I){if(a[I.id]===void 0)return;let U=a[I.id];for(let J in U){let j=U[J];for(let Y in j)g(j[Y].object),delete j[Y];delete U[J]}delete a[I.id]}function O(I){for(let U in a){let J=a[U];if(J[I.id]===void 0)continue;let j=J[I.id];for(let Y in j)g(j[Y].object),delete j[Y];delete J[I.id]}}function Z(){et(),u=!0,c!==l&&(c=l,m(c.object))}function et(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:h,reset:Z,resetDefaultState:et,dispose:v,releaseStatesOfGeometry:S,releaseStatesOfProgram:O,initAttributes:_,enableAttribute:b,disableUnusedAttributes:T}}function Yp(n,t,e,i){let s=i.isWebGL2,r;function o(u){r=u}function a(u,h){n.drawArrays(r,u,h),e.update(h,r,1)}function l(u,h,f){if(f===0)return;let m,g;if(s)m=n,g="drawArraysInstanced";else if(m=t.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",m===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[g](r,u,h,f),e.update(h,r,f)}function c(u,h,f){if(f===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<f;g++)this.render(u[g],h[g]);else{m.multiDrawArraysWEBGL(r,u,0,h,0,f);let g=0;for(let x=0;x<f;x++)g+=h[x];e.update(g,r,1)}}this.setMode=o,this.render=a,this.renderInstances=l,this.renderMultiDraw=c}function Zp(n,t,e){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");i=n.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(y){if(y==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&n.constructor.name==="WebGL2RenderingContext",a=e.precision!==void 0?e.precision:"highp",l=r(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);let c=o||t.has("WEBGL_draw_buffers"),u=e.logarithmicDepthBuffer===!0,h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),f=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),x=n.getParameter(n.MAX_VERTEX_ATTRIBS),d=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),p=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),_=f>0,b=o||t.has("OES_texture_float"),R=_&&b,T=o?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:u,maxTextures:h,maxVertexTextures:f,maxTextureSize:m,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:d,maxVaryings:p,maxFragmentUniforms:M,vertexTextures:_,floatFragmentTextures:b,floatVertexTextures:R,maxSamples:T}}function Jp(n){let t=this,e=null,i=0,s=!1,r=!1,o=new fi,a=new re,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let m=h.length!==0||f||i!==0||s;return s=f,i=h.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,m){let g=h.clippingPlanes,x=h.clipIntersection,d=h.clipShadows,p=n.get(h);if(!s||g===null||g.length===0||r&&!d)r?u(null):c();else{let M=r?0:i,_=M*4,b=p.clippingState||null;l.value=b,b=u(g,f,_,m);for(let R=0;R!==_;++R)b[R]=e[R];p.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(h,f,m,g){let x=h!==null?h.length:0,d=null;if(x!==0){if(d=l.value,g!==!0||d===null){let p=m+x*4,M=f.matrixWorldInverse;a.getNormalMatrix(M),(d===null||d.length<p)&&(d=new Float32Array(p));for(let _=0,b=m;_!==x;++_,b+=4)o.copy(h[_]).applyMatrix4(M,a),o.normal.toArray(d,b),d[b+3]=o.constant}l.value=d,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,d}}function $p(n){let t=new WeakMap;function e(o,a){return a===xa?o.mapping=Us:a===va&&(o.mapping=Ns),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===xa||a===va)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Aa(l.height/2);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var $i=class extends mo{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Rs=4,Ml=[.125,.215,.35,.446,.526,.582],Gi=20,ha=new $i,Sl=new fe,ua=null,fa=0,da=0,Vi=(1+Math.sqrt(5))/2,Es=1/Vi,wl=[new q(1,1,1),new q(-1,1,1),new q(1,1,-1),new q(-1,1,-1),new q(0,Vi,Es),new q(0,Vi,-Es),new q(Es,0,Vi),new q(-Es,0,Vi),new q(Vi,Es,0),new q(-Vi,Es,0)],xo=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){ua=this._renderer.getRenderTarget(),fa=this._renderer.getActiveCubeFace(),da=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Al(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Tl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ua,fa,da),t.scissorTest=!1,Xr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Us||t.mapping===Ns?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ua=this._renderer.getRenderTarget(),fa=this._renderer.getActiveCubeFace(),da=this._renderer.getActiveMipmapLevel();let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Tn,minFilter:Tn,generateMipmaps:!1,type:Ii,format:Zn,colorSpace:pi,depthBuffer:!1},s=El(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=El(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Kp(r)),this._blurMaterial=jp(r,t,e)}return s}_compileMaterial(t){let e=new Ie(this._lodPlanes[0],t);this._renderer.compile(e,ha)}_sceneToCubeUV(t,e,i,s){let a=new bn(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,f=u.toneMapping;u.getClearColor(Sl),u.toneMapping=Ai,u.autoClear=!1;let m=new Fs({name:"PMREM.Background",side:xn,depthWrite:!1,depthTest:!1}),g=new Ie(new rr,m),x=!1,d=t.background;d?d.isColor&&(m.color.copy(d),t.background=null,x=!0):(m.color.copy(Sl),x=!0);for(let p=0;p<6;p++){let M=p%3;M===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):M===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let _=this._cubeSize;Xr(s,M*_,p>2?_:0,_,_),u.setRenderTarget(s),x&&u.render(g,a),u.render(t,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=h,t.background=d}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Us||t.mapping===Ns;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Al()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Tl());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ie(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Xr(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,ha)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=wl[(s-1)%wl.length];this._blur(t,s-1,s,r,o)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Ie(this._lodPlanes[s],c),f=c.uniforms,m=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Gi-1),x=r/g,d=isFinite(r)?1+Math.floor(u*x):Gi;d>Gi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${d} samples when the maximum is set to ${Gi}`);let p=[],M=0;for(let y=0;y<Gi;++y){let D=y/x,v=Math.exp(-D*D/2);p.push(v),y===0?M+=v:y<d&&(M+=2*v)}for(let y=0;y<p.length;y++)p[y]=p[y]/M;f.envMap.value=t.texture,f.samples.value=d,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:_}=this;f.dTheta.value=g,f.mipInt.value=_-i;let b=this._sizeLods[s],R=3*b*(s>_-Rs?s-_+Rs:0),T=4*(this._cubeSize-b);Xr(e,R,T,3*b,2*b),l.setRenderTarget(e),l.render(h,ha)}};function Kp(n){let t=[],e=[],i=[],s=n,r=n-Rs+1+Ml.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>n-Rs?l=Ml[o-n+Rs-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],m=6,g=6,x=3,d=2,p=1,M=new Float32Array(x*g*m),_=new Float32Array(d*g*m),b=new Float32Array(p*g*m);for(let T=0;T<m;T++){let y=T%3*2/3-1,D=T>2?0:-1,v=[y,D,0,y+2/3,D,0,y+2/3,D+1,0,y,D,0,y+2/3,D+1,0,y,D+1,0];M.set(v,x*g*T),_.set(f,d*g*T);let S=[T,T,T,T,T,T];b.set(S,p*g*T)}let R=new De;R.setAttribute("position",new sn(M,x)),R.setAttribute("uv",new sn(_,d)),R.setAttribute("faceIndex",new sn(b,p)),t.push(R),s>Rs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function El(n,t,e){let i=new Rn(n,t,e);return i.texture.mapping=Ao,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Xr(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function jp(n,t,e){let i=new Float32Array(Gi),s=new q(0,1,0);return new Pn({name:"SphericalGaussianBlur",defines:{n:Gi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:lc(),fragmentShader:`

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
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function Tl(){return new Pn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:lc(),fragmentShader:`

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
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function Al(){return new Pn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:lc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function lc(){return`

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
	`}function Qp(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===xa||l===va,u=l===Us||l===Ns;if(c||u)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let h=t.get(a);return e===null&&(e=new xo(n)),h=c?e.fromEquirectangular(a,h):e.fromCubemap(a,h),t.set(a,h),h.texture}else{if(t.has(a))return t.get(a).texture;{let h=a.image;if(c&&h&&h.height>0||u&&h&&s(h)){e===null&&(e=new xo(n));let f=c?e.fromEquirectangular(a):e.fromCubemap(a);return t.set(a,f),a.addEventListener("dispose",r),f.texture}else return null}}}return a}function s(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function tm(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(i){i.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(i){let s=e(i);return s===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function em(n,t,e,i){let s={},r=new WeakMap;function o(h){let f=h.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);for(let g in f.morphAttributes){let x=f.morphAttributes[g];for(let d=0,p=x.length;d<p;d++)t.remove(x[d])}f.removeEventListener("dispose",o),delete s[f.id];let m=r.get(f);m&&(t.remove(m),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(h){let f=h.attributes;for(let g in f)t.update(f[g],n.ARRAY_BUFFER);let m=h.morphAttributes;for(let g in m){let x=m[g];for(let d=0,p=x.length;d<p;d++)t.update(x[d],n.ARRAY_BUFFER)}}function c(h){let f=[],m=h.index,g=h.attributes.position,x=0;if(m!==null){let M=m.array;x=m.version;for(let _=0,b=M.length;_<b;_+=3){let R=M[_+0],T=M[_+1],y=M[_+2];f.push(R,T,T,y,y,R)}}else if(g!==void 0){let M=g.array;x=g.version;for(let _=0,b=M.length/3-1;_<b;_+=3){let R=_+0,T=_+1,y=_+2;f.push(R,T,T,y,y,R)}}else return;let d=new(hh(f)?po:fo)(f,1);d.version=x;let p=r.get(h);p&&t.remove(p),r.set(h,d)}function u(h){let f=r.get(h);if(f){let m=h.index;m!==null&&f.version<m.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function nm(n,t,e,i){let s=i.isWebGL2,r;function o(m){r=m}let a,l;function c(m){a=m.type,l=m.bytesPerElement}function u(m,g){n.drawElements(r,g,a,m*l),e.update(g,r,1)}function h(m,g,x){if(x===0)return;let d,p;if(s)d=n,p="drawElementsInstanced";else if(d=t.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",d===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}d[p](r,g,a,m*l,x),e.update(g,r,x)}function f(m,g,x){if(x===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<x;p++)this.render(m[p]/l,g[p]);else{d.multiDrawElementsWEBGL(r,g,0,a,m,0,x);let p=0;for(let M=0;M<x;M++)p+=g[M];e.update(p,r,1)}}this.setMode=o,this.setIndex=c,this.render=u,this.renderInstances=h,this.renderMultiDraw=f}function im(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function sm(n,t){return n[0]-t[0]}function rm(n,t){return Math.abs(t[1])-Math.abs(n[1])}function om(n,t,e){let i={},s=new Float32Array(8),r=new WeakMap,o=new Ye,a=[];for(let c=0;c<8;c++)a[c]=[c,0];function l(c,u,h){let f=c.morphTargetInfluences;if(t.isWebGL2===!0){let m=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,g=m!==void 0?m.length:0,x=r.get(u);if(x===void 0||x.count!==g){let I=function(){Z.dispose(),r.delete(u),u.removeEventListener("dispose",I)};x!==void 0&&x.texture.dispose();let M=u.morphAttributes.position!==void 0,_=u.morphAttributes.normal!==void 0,b=u.morphAttributes.color!==void 0,R=u.morphAttributes.position||[],T=u.morphAttributes.normal||[],y=u.morphAttributes.color||[],D=0;M===!0&&(D=1),_===!0&&(D=2),b===!0&&(D=3);let v=u.attributes.position.count*D,S=1;v>t.maxTextureSize&&(S=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let O=new Float32Array(v*S*4*g),Z=new lo(O,v,S,g);Z.type=Ei,Z.needsUpdate=!0;let et=D*4;for(let U=0;U<g;U++){let J=R[U],j=T[U],Y=y[U],G=v*S*4*U;for(let rt=0;rt<J.count;rt++){let at=rt*et;M===!0&&(o.fromBufferAttribute(J,rt),O[G+at+0]=o.x,O[G+at+1]=o.y,O[G+at+2]=o.z,O[G+at+3]=0),_===!0&&(o.fromBufferAttribute(j,rt),O[G+at+4]=o.x,O[G+at+5]=o.y,O[G+at+6]=o.z,O[G+at+7]=0),b===!0&&(o.fromBufferAttribute(Y,rt),O[G+at+8]=o.x,O[G+at+9]=o.y,O[G+at+10]=o.z,O[G+at+11]=Y.itemSize===4?o.w:1)}}x={count:g,texture:Z,size:new ae(v,S)},r.set(u,x),u.addEventListener("dispose",I)}let d=0;for(let M=0;M<f.length;M++)d+=f[M];let p=u.morphTargetsRelative?1:1-d;h.getUniforms().setValue(n,"morphTargetBaseInfluence",p),h.getUniforms().setValue(n,"morphTargetInfluences",f),h.getUniforms().setValue(n,"morphTargetsTexture",x.texture,e),h.getUniforms().setValue(n,"morphTargetsTextureSize",x.size)}else{let m=f===void 0?0:f.length,g=i[u.id];if(g===void 0||g.length!==m){g=[];for(let _=0;_<m;_++)g[_]=[_,0];i[u.id]=g}for(let _=0;_<m;_++){let b=g[_];b[0]=_,b[1]=f[_]}g.sort(rm);for(let _=0;_<8;_++)_<m&&g[_][1]?(a[_][0]=g[_][0],a[_][1]=g[_][1]):(a[_][0]=Number.MAX_SAFE_INTEGER,a[_][1]=0);a.sort(sm);let x=u.morphAttributes.position,d=u.morphAttributes.normal,p=0;for(let _=0;_<8;_++){let b=a[_],R=b[0],T=b[1];R!==Number.MAX_SAFE_INTEGER&&T?(x&&u.getAttribute("morphTarget"+_)!==x[R]&&u.setAttribute("morphTarget"+_,x[R]),d&&u.getAttribute("morphNormal"+_)!==d[R]&&u.setAttribute("morphNormal"+_,d[R]),s[_]=T,p+=T):(x&&u.hasAttribute("morphTarget"+_)===!0&&u.deleteAttribute("morphTarget"+_),d&&u.hasAttribute("morphNormal"+_)===!0&&u.deleteAttribute("morphNormal"+_),s[_]=0)}let M=u.morphTargetsRelative?1:1-p;h.getUniforms().setValue(n,"morphTargetBaseInfluence",M),h.getUniforms().setValue(n,"morphTargetInfluences",s)}}return{update:l}}function am(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,u=l.geometry,h=t.get(l,u);if(s.get(h)!==c&&(t.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return h}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var ks=class extends kn{constructor(t,e,i,s,r,o,a,l,c,u){if(u=u!==void 0?u:Xi,u!==Xi&&u!==Os)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===Xi&&(i=ei),i===void 0&&u===Os&&(i=qi),super(null,s,r,o,a,l,u,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:un,this.minFilter=l!==void 0?l:un,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},ph=new kn,mh=new ks(1,1);mh.compareFunction=ch;var gh=new lo,xh=new Ea,vh=new go,Rl=[],Cl=[],Ll=new Float32Array(16),Il=new Float32Array(9),Dl=new Float32Array(4);function Ws(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Rl[s];if(r===void 0&&(r=new Float32Array(s),Rl[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function je(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Qe(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Co(n,t){let e=Cl[t];e===void 0&&(e=new Int32Array(t),Cl[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function cm(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function lm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;n.uniform2fv(this.addr,t),Qe(e,t)}}function hm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(je(e,t))return;n.uniform3fv(this.addr,t),Qe(e,t)}}function um(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;n.uniform4fv(this.addr,t),Qe(e,t)}}function fm(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(je(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Qe(e,t)}else{if(je(e,i))return;Dl.set(i),n.uniformMatrix2fv(this.addr,!1,Dl),Qe(e,i)}}function dm(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(je(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Qe(e,t)}else{if(je(e,i))return;Il.set(i),n.uniformMatrix3fv(this.addr,!1,Il),Qe(e,i)}}function pm(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(je(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Qe(e,t)}else{if(je(e,i))return;Ll.set(i),n.uniformMatrix4fv(this.addr,!1,Ll),Qe(e,i)}}function mm(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function gm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;n.uniform2iv(this.addr,t),Qe(e,t)}}function xm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;n.uniform3iv(this.addr,t),Qe(e,t)}}function vm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;n.uniform4iv(this.addr,t),Qe(e,t)}}function _m(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function ym(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;n.uniform2uiv(this.addr,t),Qe(e,t)}}function bm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;n.uniform3uiv(this.addr,t),Qe(e,t)}}function Mm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;n.uniform4uiv(this.addr,t),Qe(e,t)}}function Sm(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r=this.type===n.SAMPLER_2D_SHADOW?mh:ph;e.setTexture2D(t||r,s)}function wm(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||xh,s)}function Em(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||vh,s)}function Tm(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||gh,s)}function Am(n){switch(n){case 5126:return cm;case 35664:return lm;case 35665:return hm;case 35666:return um;case 35674:return fm;case 35675:return dm;case 35676:return pm;case 5124:case 35670:return mm;case 35667:case 35671:return gm;case 35668:case 35672:return xm;case 35669:case 35673:return vm;case 5125:return _m;case 36294:return ym;case 36295:return bm;case 36296:return Mm;case 35678:case 36198:case 36298:case 36306:case 35682:return Sm;case 35679:case 36299:case 36307:return wm;case 35680:case 36300:case 36308:case 36293:return Em;case 36289:case 36303:case 36311:case 36292:return Tm}}function Rm(n,t){n.uniform1fv(this.addr,t)}function Cm(n,t){let e=Ws(t,this.size,2);n.uniform2fv(this.addr,e)}function Lm(n,t){let e=Ws(t,this.size,3);n.uniform3fv(this.addr,e)}function Im(n,t){let e=Ws(t,this.size,4);n.uniform4fv(this.addr,e)}function Dm(n,t){let e=Ws(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Pm(n,t){let e=Ws(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Um(n,t){let e=Ws(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Nm(n,t){n.uniform1iv(this.addr,t)}function Om(n,t){n.uniform2iv(this.addr,t)}function Fm(n,t){n.uniform3iv(this.addr,t)}function zm(n,t){n.uniform4iv(this.addr,t)}function Bm(n,t){n.uniform1uiv(this.addr,t)}function km(n,t){n.uniform2uiv(this.addr,t)}function Hm(n,t){n.uniform3uiv(this.addr,t)}function Vm(n,t){n.uniform4uiv(this.addr,t)}function Wm(n,t,e){let i=this.cache,s=t.length,r=Co(e,s);je(i,r)||(n.uniform1iv(this.addr,r),Qe(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||ph,r[o])}function Gm(n,t,e){let i=this.cache,s=t.length,r=Co(e,s);je(i,r)||(n.uniform1iv(this.addr,r),Qe(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||xh,r[o])}function qm(n,t,e){let i=this.cache,s=t.length,r=Co(e,s);je(i,r)||(n.uniform1iv(this.addr,r),Qe(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||vh,r[o])}function Xm(n,t,e){let i=this.cache,s=t.length,r=Co(e,s);je(i,r)||(n.uniform1iv(this.addr,r),Qe(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||gh,r[o])}function Ym(n){switch(n){case 5126:return Rm;case 35664:return Cm;case 35665:return Lm;case 35666:return Im;case 35674:return Dm;case 35675:return Pm;case 35676:return Um;case 5124:case 35670:return Nm;case 35667:case 35671:return Om;case 35668:case 35672:return Fm;case 35669:case 35673:return zm;case 5125:return Bm;case 36294:return km;case 36295:return Hm;case 36296:return Vm;case 35678:case 36198:case 36298:case 36306:case 35682:return Wm;case 35679:case 36299:case 36307:return Gm;case 35680:case 36300:case 36308:case 36293:return qm;case 36289:case 36303:case 36311:case 36292:return Xm}}var Ra=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Am(e.type)}},Ca=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ym(e.type)}},La=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},pa=/(\w+)(\])?(\[|\.)?/g;function Pl(n,t){n.seq.push(t),n.map[t.id]=t}function Zm(n,t,e){let i=n.name,s=i.length;for(pa.lastIndex=0;;){let r=pa.exec(i),o=pa.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Pl(e,c===void 0?new Ra(a,n,t):new Ca(a,n,t));break}else{let h=e.map[a];h===void 0&&(h=new La(a),Pl(e,h)),e=h}}}var Ps=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Zm(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Ul(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Jm=37297,$m=0;function Km(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}function jm(n){let t=Te.getPrimaries(Te.workingColorSpace),e=Te.getPrimaries(n),i;switch(t===e?i="":t===so&&e===io?i="LinearDisplayP3ToLinearSRGB":t===io&&e===so&&(i="LinearSRGBToLinearDisplayP3"),n){case pi:case Ro:return[i,"LinearTransferOETF"];case Ke:case cc:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function Nl(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Km(n.getShaderSource(t),o)}else return s}function Qm(n,t){let e=jm(t);return`vec4 ${n}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function t0(n,t){let e;switch(t){case xu:e="Linear";break;case vu:e="Reinhard";break;case _u:e="OptimizedCineon";break;case oc:e="ACESFilmic";break;case bu:e="AgX";break;case yu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function e0(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Cs).join(`
`)}function n0(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Cs).join(`
`)}function i0(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function s0(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Cs(n){return n!==""}function Ol(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Fl(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var r0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ia(n){return n.replace(r0,a0)}var o0=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function a0(n,t){let e=se[t];if(e===void 0){let i=o0.get(t);if(i!==void 0)e=se[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Ia(e)}var c0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zl(n){return n.replace(c0,l0)}function l0(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Bl(n){let t="precision "+n.precision+` float;
precision `+n.precision+" int;";return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function h0(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===To?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Zh?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ui&&(t="SHADOWMAP_TYPE_VSM"),t}function u0(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Us:case Ns:t="ENVMAP_TYPE_CUBE";break;case Ao:t="ENVMAP_TYPE_CUBE_UV";break}return t}function f0(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Ns&&(t="ENVMAP_MODE_REFRACTION"),t}function d0(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case jl:t="ENVMAP_BLENDING_MULTIPLY";break;case mu:t="ENVMAP_BLENDING_MIX";break;case gu:t="ENVMAP_BLENDING_ADD";break}return t}function p0(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function m0(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=h0(e),c=u0(e),u=f0(e),h=d0(e),f=p0(e),m=e.isWebGL2?"":e0(e),g=n0(e),x=i0(r),d=s.createProgram(),p,M,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Cs).join(`
`),p.length>0&&(p+=`
`),M=[m,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Cs).join(`
`),M.length>0&&(M+=`
`)):(p=[Bl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Cs).join(`
`),M=[m,Bl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ai?"#define TONE_MAPPING":"",e.toneMapping!==Ai?se.tonemapping_pars_fragment:"",e.toneMapping!==Ai?t0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",se.colorspace_pars_fragment,Qm("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Cs).join(`
`)),o=Ia(o),o=Ol(o,e),o=Fl(o,e),a=Ia(a),a=Ol(a,e),a=Fl(a,e),o=zl(o),a=zl(a),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,p=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,M=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===sl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===sl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+M);let b=_+p+o,R=_+M+a,T=Ul(s,s.VERTEX_SHADER,b),y=Ul(s,s.FRAGMENT_SHADER,R);s.attachShader(d,T),s.attachShader(d,y),e.index0AttributeName!==void 0?s.bindAttribLocation(d,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d);function D(Z){if(n.debug.checkShaderErrors){let et=s.getProgramInfoLog(d).trim(),I=s.getShaderInfoLog(T).trim(),U=s.getShaderInfoLog(y).trim(),J=!0,j=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(J=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,d,T,y);else{let Y=Nl(s,T,"vertex"),G=Nl(s,y,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Program Info Log: `+et+`
`+Y+`
`+G)}else et!==""?console.warn("THREE.WebGLProgram: Program Info Log:",et):(I===""||U==="")&&(j=!1);j&&(Z.diagnostics={runnable:J,programLog:et,vertexShader:{log:I,prefix:p},fragmentShader:{log:U,prefix:M}})}s.deleteShader(T),s.deleteShader(y),v=new Ps(s,d),S=s0(s,d)}let v;this.getUniforms=function(){return v===void 0&&D(this),v};let S;this.getAttributes=function(){return S===void 0&&D(this),S};let O=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=s.getProgramParameter(d,Jm)),O},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=$m++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=T,this.fragmentShader=y,this}var g0=0,Da=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Pa(t),e.set(t,i)),i}},Pa=class{constructor(t){this.id=g0++,this.code=t,this.usedTimes=0}};function x0(n,t,e,i,s,r,o){let a=new uo,l=new Da,c=[],u=s.isWebGL2,h=s.logarithmicDepthBuffer,f=s.vertexTextures,m=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(v){return v===0?"uv":`uv${v}`}function d(v,S,O,Z,et){let I=Z.fog,U=et.geometry,J=v.isMeshStandardMaterial?Z.environment:null,j=(v.isMeshStandardMaterial?e:t).get(v.envMap||J),Y=j&&j.mapping===Ao?j.image.height:null,G=g[v.type];v.precision!==null&&(m=s.getMaxPrecision(v.precision),m!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",m,"instead."));let rt=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,at=rt!==void 0?rt.length:0,gt=0;U.morphAttributes.position!==void 0&&(gt=1),U.morphAttributes.normal!==void 0&&(gt=2),U.morphAttributes.color!==void 0&&(gt=3);let tt,ot,mt,It;if(G){let Je=ti[G];tt=Je.vertexShader,ot=Je.fragmentShader}else tt=v.vertexShader,ot=v.fragmentShader,l.update(v),mt=l.getVertexShaderID(v),It=l.getFragmentShaderID(v);let Ot=n.getRenderTarget(),Dt=et.isInstancedMesh===!0,Vt=et.isBatchedMesh===!0,qt=!!v.map,ce=!!v.matcap,V=!!j,de=!!v.aoMap,Wt=!!v.lightMap,jt=!!v.bumpMap,Pt=!!v.normalMap,oe=!!v.displacementMap,$t=!!v.emissiveMap,C=!!v.metalnessMap,w=!!v.roughnessMap,X=v.anisotropy>0,ft=v.clearcoat>0,lt=v.iridescence>0,dt=v.sheen>0,Ft=v.transmission>0,yt=X&&!!v.anisotropyMap,Ct=ft&&!!v.clearcoatMap,Xt=ft&&!!v.clearcoatNormalMap,ne=ft&&!!v.clearcoatRoughnessMap,ct=lt&&!!v.iridescenceMap,ve=lt&&!!v.iridescenceThicknessMap,ee=dt&&!!v.sheenColorMap,Kt=dt&&!!v.sheenRoughnessMap,Bt=!!v.specularMap,At=!!v.specularColorMap,Gt=!!v.specularIntensityMap,_e=Ft&&!!v.transmissionMap,pe=Ft&&!!v.thicknessMap,ie=!!v.gradientMap,xt=!!v.alphaMap,P=v.alphaTest>0,bt=!!v.alphaHash,Mt=!!v.extensions,Ht=!!U.attributes.uv1,zt=!!U.attributes.uv2,Ee=!!U.attributes.uv3,xe=Ai;return v.toneMapped&&(Ot===null||Ot.isXRRenderTarget===!0)&&(xe=n.toneMapping),{isWebGL2:u,shaderID:G,shaderType:v.type,shaderName:v.name,vertexShader:tt,fragmentShader:ot,defines:v.defines,customVertexShaderID:mt,customFragmentShaderID:It,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:m,batching:Vt,instancing:Dt,instancingColor:Dt&&et.instanceColor!==null,supportsVertexTextures:f,outputColorSpace:Ot===null?n.outputColorSpace:Ot.isXRRenderTarget===!0?Ot.texture.colorSpace:pi,map:qt,matcap:ce,envMap:V,envMapMode:V&&j.mapping,envMapCubeUVHeight:Y,aoMap:de,lightMap:Wt,bumpMap:jt,normalMap:Pt,displacementMap:f&&oe,emissiveMap:$t,normalMapObjectSpace:Pt&&v.normalMapType===Uu,normalMapTangentSpace:Pt&&v.normalMapType===Pu,metalnessMap:C,roughnessMap:w,anisotropy:X,anisotropyMap:yt,clearcoat:ft,clearcoatMap:Ct,clearcoatNormalMap:Xt,clearcoatRoughnessMap:ne,iridescence:lt,iridescenceMap:ct,iridescenceThicknessMap:ve,sheen:dt,sheenColorMap:ee,sheenRoughnessMap:Kt,specularMap:Bt,specularColorMap:At,specularIntensityMap:Gt,transmission:Ft,transmissionMap:_e,thicknessMap:pe,gradientMap:ie,opaque:v.transparent===!1&&v.blending===Is,alphaMap:xt,alphaTest:P,alphaHash:bt,combine:v.combine,mapUv:qt&&x(v.map.channel),aoMapUv:de&&x(v.aoMap.channel),lightMapUv:Wt&&x(v.lightMap.channel),bumpMapUv:jt&&x(v.bumpMap.channel),normalMapUv:Pt&&x(v.normalMap.channel),displacementMapUv:oe&&x(v.displacementMap.channel),emissiveMapUv:$t&&x(v.emissiveMap.channel),metalnessMapUv:C&&x(v.metalnessMap.channel),roughnessMapUv:w&&x(v.roughnessMap.channel),anisotropyMapUv:yt&&x(v.anisotropyMap.channel),clearcoatMapUv:Ct&&x(v.clearcoatMap.channel),clearcoatNormalMapUv:Xt&&x(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ne&&x(v.clearcoatRoughnessMap.channel),iridescenceMapUv:ct&&x(v.iridescenceMap.channel),iridescenceThicknessMapUv:ve&&x(v.iridescenceThicknessMap.channel),sheenColorMapUv:ee&&x(v.sheenColorMap.channel),sheenRoughnessMapUv:Kt&&x(v.sheenRoughnessMap.channel),specularMapUv:Bt&&x(v.specularMap.channel),specularColorMapUv:At&&x(v.specularColorMap.channel),specularIntensityMapUv:Gt&&x(v.specularIntensityMap.channel),transmissionMapUv:_e&&x(v.transmissionMap.channel),thicknessMapUv:pe&&x(v.thicknessMap.channel),alphaMapUv:xt&&x(v.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(Pt||X),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,vertexUv1s:Ht,vertexUv2s:zt,vertexUv3s:Ee,pointsUvs:et.isPoints===!0&&!!U.attributes.uv&&(qt||xt),fog:!!I,useFog:v.fog===!0,fogExp2:I&&I.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,skinning:et.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:at,morphTextureStride:gt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&O.length>0,shadowMapType:n.shadowMap.type,toneMapping:xe,useLegacyLights:n._useLegacyLights,decodeVideoTexture:qt&&v.map.isVideoTexture===!0&&Te.getTransfer(v.map.colorSpace)===Ue,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Ve,flipSided:v.side===xn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionDerivatives:Mt&&v.extensions.derivatives===!0,extensionFragDepth:Mt&&v.extensions.fragDepth===!0,extensionDrawBuffers:Mt&&v.extensions.drawBuffers===!0,extensionShaderTextureLOD:Mt&&v.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Mt&&v.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:u||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:u||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:u||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()}}function p(v){let S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(let O in v.defines)S.push(O),S.push(v.defines[O]);return v.isRawShaderMaterial===!1&&(M(S,v),_(S,v),S.push(n.outputColorSpace)),S.push(v.customProgramCacheKey),S.join()}function M(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapCubeUVHeight),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.morphAttributeCount),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbes),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function _(v,S){a.disableAll(),S.isWebGL2&&a.enable(0),S.supportsVertexTextures&&a.enable(1),S.instancing&&a.enable(2),S.instancingColor&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),v.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.skinning&&a.enable(4),S.morphTargets&&a.enable(5),S.morphNormals&&a.enable(6),S.morphColors&&a.enable(7),S.premultipliedAlpha&&a.enable(8),S.shadowMapEnabled&&a.enable(9),S.useLegacyLights&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),v.push(a.mask)}function b(v){let S=g[v.type],O;if(S){let Z=ti[S];O=of.clone(Z.uniforms)}else O=v.uniforms;return O}function R(v,S){let O;for(let Z=0,et=c.length;Z<et;Z++){let I=c[Z];if(I.cacheKey===S){O=I,++O.usedTimes;break}}return O===void 0&&(O=new m0(n,S,v,r),c.push(O)),O}function T(v){if(--v.usedTimes===0){let S=c.indexOf(v);c[S]=c[c.length-1],c.pop(),v.destroy()}}function y(v){l.remove(v)}function D(){l.dispose()}return{getParameters:d,getProgramCacheKey:p,getUniforms:b,acquireProgram:R,releaseProgram:T,releaseShaderCache:y,programs:c,dispose:D}}function v0(){let n=new WeakMap;function t(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function e(r){n.delete(r)}function i(r,o,a){n.get(r)[o]=a}function s(){n=new WeakMap}return{get:t,remove:e,update:i,dispose:s}}function _0(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function kl(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Hl(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(h,f,m,g,x,d){let p=n[t];return p===void 0?(p={id:h.id,object:h,geometry:f,material:m,groupOrder:g,renderOrder:h.renderOrder,z:x,group:d},n[t]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=m,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=x,p.group=d),t++,p}function a(h,f,m,g,x,d){let p=o(h,f,m,g,x,d);m.transmission>0?i.push(p):m.transparent===!0?s.push(p):e.push(p)}function l(h,f,m,g,x,d){let p=o(h,f,m,g,x,d);m.transmission>0?i.unshift(p):m.transparent===!0?s.unshift(p):e.unshift(p)}function c(h,f){e.length>1&&e.sort(h||_0),i.length>1&&i.sort(f||kl),s.length>1&&s.sort(f||kl)}function u(){for(let h=t,f=n.length;h<f;h++){let m=n[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function y0(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Hl,n.set(i,[o])):s>=r.length?(o=new Hl,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function b0(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new q,color:new fe};break;case"SpotLight":e={position:new q,direction:new q,color:new fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new q,color:new fe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new q,skyColor:new fe,groundColor:new fe};break;case"RectAreaLight":e={color:new fe,position:new q,halfWidth:new q,halfHeight:new q};break}return n[t.id]=e,e}}}function M0(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var S0=0;function w0(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function E0(n,t){let e=new b0,i=M0(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)s.probe.push(new q);let r=new q,o=new Me,a=new Me;function l(u,h){let f=0,m=0,g=0;for(let Z=0;Z<9;Z++)s.probe[Z].set(0,0,0);let x=0,d=0,p=0,M=0,_=0,b=0,R=0,T=0,y=0,D=0,v=0;u.sort(w0);let S=h===!0?Math.PI:1;for(let Z=0,et=u.length;Z<et;Z++){let I=u[Z],U=I.color,J=I.intensity,j=I.distance,Y=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)f+=U.r*J*S,m+=U.g*J*S,g+=U.b*J*S;else if(I.isLightProbe){for(let G=0;G<9;G++)s.probe[G].addScaledVector(I.sh.coefficients[G],J);v++}else if(I.isDirectionalLight){let G=e.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity*S),I.castShadow){let rt=I.shadow,at=i.get(I);at.shadowBias=rt.bias,at.shadowNormalBias=rt.normalBias,at.shadowRadius=rt.radius,at.shadowMapSize=rt.mapSize,s.directionalShadow[x]=at,s.directionalShadowMap[x]=Y,s.directionalShadowMatrix[x]=I.shadow.matrix,b++}s.directional[x]=G,x++}else if(I.isSpotLight){let G=e.get(I);G.position.setFromMatrixPosition(I.matrixWorld),G.color.copy(U).multiplyScalar(J*S),G.distance=j,G.coneCos=Math.cos(I.angle),G.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),G.decay=I.decay,s.spot[p]=G;let rt=I.shadow;if(I.map&&(s.spotLightMap[y]=I.map,y++,rt.updateMatrices(I),I.castShadow&&D++),s.spotLightMatrix[p]=rt.matrix,I.castShadow){let at=i.get(I);at.shadowBias=rt.bias,at.shadowNormalBias=rt.normalBias,at.shadowRadius=rt.radius,at.shadowMapSize=rt.mapSize,s.spotShadow[p]=at,s.spotShadowMap[p]=Y,T++}p++}else if(I.isRectAreaLight){let G=e.get(I);G.color.copy(U).multiplyScalar(J),G.halfWidth.set(I.width*.5,0,0),G.halfHeight.set(0,I.height*.5,0),s.rectArea[M]=G,M++}else if(I.isPointLight){let G=e.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity*S),G.distance=I.distance,G.decay=I.decay,I.castShadow){let rt=I.shadow,at=i.get(I);at.shadowBias=rt.bias,at.shadowNormalBias=rt.normalBias,at.shadowRadius=rt.radius,at.shadowMapSize=rt.mapSize,at.shadowCameraNear=rt.camera.near,at.shadowCameraFar=rt.camera.far,s.pointShadow[d]=at,s.pointShadowMap[d]=Y,s.pointShadowMatrix[d]=I.shadow.matrix,R++}s.point[d]=G,d++}else if(I.isHemisphereLight){let G=e.get(I);G.skyColor.copy(I.color).multiplyScalar(J*S),G.groundColor.copy(I.groundColor).multiplyScalar(J*S),s.hemi[_]=G,_++}}M>0&&(t.isWebGL2?n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=_t.LTC_FLOAT_1,s.rectAreaLTC2=_t.LTC_FLOAT_2):(s.rectAreaLTC1=_t.LTC_HALF_1,s.rectAreaLTC2=_t.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=_t.LTC_FLOAT_1,s.rectAreaLTC2=_t.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=_t.LTC_HALF_1,s.rectAreaLTC2=_t.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=f,s.ambient[1]=m,s.ambient[2]=g;let O=s.hash;(O.directionalLength!==x||O.pointLength!==d||O.spotLength!==p||O.rectAreaLength!==M||O.hemiLength!==_||O.numDirectionalShadows!==b||O.numPointShadows!==R||O.numSpotShadows!==T||O.numSpotMaps!==y||O.numLightProbes!==v)&&(s.directional.length=x,s.spot.length=p,s.rectArea.length=M,s.point.length=d,s.hemi.length=_,s.directionalShadow.length=b,s.directionalShadowMap.length=b,s.pointShadow.length=R,s.pointShadowMap.length=R,s.spotShadow.length=T,s.spotShadowMap.length=T,s.directionalShadowMatrix.length=b,s.pointShadowMatrix.length=R,s.spotLightMatrix.length=T+y-D,s.spotLightMap.length=y,s.numSpotLightShadowsWithMaps=D,s.numLightProbes=v,O.directionalLength=x,O.pointLength=d,O.spotLength=p,O.rectAreaLength=M,O.hemiLength=_,O.numDirectionalShadows=b,O.numPointShadows=R,O.numSpotShadows=T,O.numSpotMaps=y,O.numLightProbes=v,s.version=S0++)}function c(u,h){let f=0,m=0,g=0,x=0,d=0,p=h.matrixWorldInverse;for(let M=0,_=u.length;M<_;M++){let b=u[M];if(b.isDirectionalLight){let R=s.directional[f];R.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(p),f++}else if(b.isSpotLight){let R=s.spot[g];R.position.setFromMatrixPosition(b.matrixWorld),R.position.applyMatrix4(p),R.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(p),g++}else if(b.isRectAreaLight){let R=s.rectArea[x];R.position.setFromMatrixPosition(b.matrixWorld),R.position.applyMatrix4(p),a.identity(),o.copy(b.matrixWorld),o.premultiply(p),a.extractRotation(o),R.halfWidth.set(b.width*.5,0,0),R.halfHeight.set(0,b.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),x++}else if(b.isPointLight){let R=s.point[m];R.position.setFromMatrixPosition(b.matrixWorld),R.position.applyMatrix4(p),m++}else if(b.isHemisphereLight){let R=s.hemi[d];R.direction.setFromMatrixPosition(b.matrixWorld),R.direction.transformDirection(p),d++}}}return{setup:l,setupView:c,state:s}}function Vl(n,t){let e=new E0(n,t),i=[],s=[];function r(){i.length=0,s.length=0}function o(h){i.push(h)}function a(h){s.push(h)}function l(h){e.setup(i,h)}function c(h){e.setupView(i,h)}return{init:r,state:{lightsArray:i,shadowsArray:s,lights:e},setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function T0(n,t){let e=new WeakMap;function i(r,o=0){let a=e.get(r),l;return a===void 0?(l=new Vl(n,t),e.set(r,[l])):o>=a.length?(l=new Vl(n,t),a.push(l)):l=a[o],l}function s(){e=new WeakMap}return{get:i,dispose:s}}var Ua=class extends Ji{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Iu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Na=class extends Ji{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},A0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,R0=`uniform sampler2D shadow_pass;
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
}`;function C0(n,t,e){let i=new or,s=new ae,r=new ae,o=new Ye,a=new Ua({depthPacking:Du}),l=new Na,c={},u=e.maxTextureSize,h={[Ci]:xn,[xn]:Ci,[Ve]:Ve},f=new Pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ae},radius:{value:4}},vertexShader:A0,fragmentShader:R0}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let g=new De;g.setAttribute("position",new sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ie(g,f),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=To;let p=this.type;this.render=function(T,y,D){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||T.length===0)return;let v=n.getRenderTarget(),S=n.getActiveCubeFace(),O=n.getActiveMipmapLevel(),Z=n.state;Z.setBlending(Ti),Z.buffers.color.setClear(1,1,1,1),Z.buffers.depth.setTest(!0),Z.setScissorTest(!1);let et=p!==ui&&this.type===ui,I=p===ui&&this.type!==ui;for(let U=0,J=T.length;U<J;U++){let j=T[U],Y=j.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);let G=Y.getFrameExtents();if(s.multiply(G),r.copy(Y.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/G.x),s.x=r.x*G.x,Y.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/G.y),s.y=r.y*G.y,Y.mapSize.y=r.y)),Y.map===null||et===!0||I===!0){let at=this.type!==ui?{minFilter:un,magFilter:un}:{};Y.map!==null&&Y.map.dispose(),Y.map=new Rn(s.x,s.y,at),Y.map.texture.name=j.name+".shadowMap",Y.camera.updateProjectionMatrix()}n.setRenderTarget(Y.map),n.clear();let rt=Y.getViewportCount();for(let at=0;at<rt;at++){let gt=Y.getViewport(at);o.set(r.x*gt.x,r.y*gt.y,r.x*gt.z,r.y*gt.w),Z.viewport(o),Y.updateMatrices(j,at),i=Y.getFrustum(),b(y,D,Y.camera,j,this.type)}Y.isPointLightShadow!==!0&&this.type===ui&&M(Y,D),Y.needsUpdate=!1}p=this.type,d.needsUpdate=!1,n.setRenderTarget(v,S,O)};function M(T,y){let D=t.update(x);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,m.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Rn(s.x,s.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(y,null,D,f,x,null),m.uniforms.shadow_pass.value=T.mapPass.texture,m.uniforms.resolution.value=T.mapSize,m.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(y,null,D,m,x,null)}function _(T,y,D,v){let S=null,O=D.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(O!==void 0)S=O;else if(S=D.isPointLight===!0?l:a,n.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0){let Z=S.uuid,et=y.uuid,I=c[Z];I===void 0&&(I={},c[Z]=I);let U=I[et];U===void 0&&(U=S.clone(),I[et]=U,y.addEventListener("dispose",R)),S=U}if(S.visible=y.visible,S.wireframe=y.wireframe,v===ui?S.side=y.shadowSide!==null?y.shadowSide:y.side:S.side=y.shadowSide!==null?y.shadowSide:h[y.side],S.alphaMap=y.alphaMap,S.alphaTest=y.alphaTest,S.map=y.map,S.clipShadows=y.clipShadows,S.clippingPlanes=y.clippingPlanes,S.clipIntersection=y.clipIntersection,S.displacementMap=y.displacementMap,S.displacementScale=y.displacementScale,S.displacementBias=y.displacementBias,S.wireframeLinewidth=y.wireframeLinewidth,S.linewidth=y.linewidth,D.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let Z=n.properties.get(S);Z.light=D}return S}function b(T,y,D,v,S){if(T.visible===!1)return;if(T.layers.test(y.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&S===ui)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,T.matrixWorld);let et=t.update(T),I=T.material;if(Array.isArray(I)){let U=et.groups;for(let J=0,j=U.length;J<j;J++){let Y=U[J],G=I[Y.materialIndex];if(G&&G.visible){let rt=_(T,G,v,S);T.onBeforeShadow(n,T,y,D,et,rt,Y),n.renderBufferDirect(D,null,et,rt,T,Y),T.onAfterShadow(n,T,y,D,et,rt,Y)}}}else if(I.visible){let U=_(T,I,v,S);T.onBeforeShadow(n,T,y,D,et,U,null),n.renderBufferDirect(D,null,et,U,T,null),T.onAfterShadow(n,T,y,D,et,U,null)}}let Z=T.children;for(let et=0,I=Z.length;et<I;et++)b(Z[et],y,D,v,S)}function R(T){T.target.removeEventListener("dispose",R);for(let D in c){let v=c[D],S=T.target.uuid;S in v&&(v[S].dispose(),delete v[S])}}}function L0(n,t,e){let i=e.isWebGL2;function s(){let P=!1,bt=new Ye,Mt=null,Ht=new Ye(0,0,0,0);return{setMask:function(zt){Mt!==zt&&!P&&(n.colorMask(zt,zt,zt,zt),Mt=zt)},setLocked:function(zt){P=zt},setClear:function(zt,Ee,xe,qe,Je){Je===!0&&(zt*=qe,Ee*=qe,xe*=qe),bt.set(zt,Ee,xe,qe),Ht.equals(bt)===!1&&(n.clearColor(zt,Ee,xe,qe),Ht.copy(bt))},reset:function(){P=!1,Mt=null,Ht.set(-1,0,0,0)}}}function r(){let P=!1,bt=null,Mt=null,Ht=null;return{setTest:function(zt){zt?Vt(n.DEPTH_TEST):qt(n.DEPTH_TEST)},setMask:function(zt){bt!==zt&&!P&&(n.depthMask(zt),bt=zt)},setFunc:function(zt){if(Mt!==zt){switch(zt){case lu:n.depthFunc(n.NEVER);break;case rc:n.depthFunc(n.ALWAYS);break;case hu:n.depthFunc(n.LESS);break;case Qr:n.depthFunc(n.LEQUAL);break;case uu:n.depthFunc(n.EQUAL);break;case fu:n.depthFunc(n.GEQUAL);break;case du:n.depthFunc(n.GREATER);break;case pu:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Mt=zt}},setLocked:function(zt){P=zt},setClear:function(zt){Ht!==zt&&(n.clearDepth(zt),Ht=zt)},reset:function(){P=!1,bt=null,Mt=null,Ht=null}}}function o(){let P=!1,bt=null,Mt=null,Ht=null,zt=null,Ee=null,xe=null,qe=null,Je=null;return{setTest:function(ye){P||(ye?Vt(n.STENCIL_TEST):qt(n.STENCIL_TEST))},setMask:function(ye){bt!==ye&&!P&&(n.stencilMask(ye),bt=ye)},setFunc:function(ye,Ne,Sn){(Mt!==ye||Ht!==Ne||zt!==Sn)&&(n.stencilFunc(ye,Ne,Sn),Mt=ye,Ht=Ne,zt=Sn)},setOp:function(ye,Ne,Sn){(Ee!==ye||xe!==Ne||qe!==Sn)&&(n.stencilOp(ye,Ne,Sn),Ee=ye,xe=Ne,qe=Sn)},setLocked:function(ye){P=ye},setClear:function(ye){Je!==ye&&(n.clearStencil(ye),Je=ye)},reset:function(){P=!1,bt=null,Mt=null,Ht=null,zt=null,Ee=null,xe=null,qe=null,Je=null}}}let a=new s,l=new r,c=new o,u=new WeakMap,h=new WeakMap,f={},m={},g=new WeakMap,x=[],d=null,p=!1,M=null,_=null,b=null,R=null,T=null,y=null,D=null,v=new fe(0,0,0),S=0,O=!1,Z=null,et=null,I=null,U=null,J=null,j=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,G=0,rt=n.getParameter(n.VERSION);rt.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(rt)[1]),Y=G>=1):rt.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(rt)[1]),Y=G>=2);let at=null,gt={},tt=n.getParameter(n.SCISSOR_BOX),ot=n.getParameter(n.VIEWPORT),mt=new Ye().fromArray(tt),It=new Ye().fromArray(ot);function Ot(P,bt,Mt,Ht){let zt=new Uint8Array(4),Ee=n.createTexture();n.bindTexture(P,Ee),n.texParameteri(P,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(P,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let xe=0;xe<Mt;xe++)i&&(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)?n.texImage3D(bt,0,n.RGBA,1,1,Ht,0,n.RGBA,n.UNSIGNED_BYTE,zt):n.texImage2D(bt+xe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,zt);return Ee}let Dt={};Dt[n.TEXTURE_2D]=Ot(n.TEXTURE_2D,n.TEXTURE_2D,1),Dt[n.TEXTURE_CUBE_MAP]=Ot(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(Dt[n.TEXTURE_2D_ARRAY]=Ot(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Dt[n.TEXTURE_3D]=Ot(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),Vt(n.DEPTH_TEST),l.setFunc(Qr),$t(!1),C(bc),Vt(n.CULL_FACE),Pt(Ti);function Vt(P){f[P]!==!0&&(n.enable(P),f[P]=!0)}function qt(P){f[P]!==!1&&(n.disable(P),f[P]=!1)}function ce(P,bt){return m[P]!==bt?(n.bindFramebuffer(P,bt),m[P]=bt,i&&(P===n.DRAW_FRAMEBUFFER&&(m[n.FRAMEBUFFER]=bt),P===n.FRAMEBUFFER&&(m[n.DRAW_FRAMEBUFFER]=bt)),!0):!1}function V(P,bt){let Mt=x,Ht=!1;if(P)if(Mt=g.get(bt),Mt===void 0&&(Mt=[],g.set(bt,Mt)),P.isWebGLMultipleRenderTargets){let zt=P.texture;if(Mt.length!==zt.length||Mt[0]!==n.COLOR_ATTACHMENT0){for(let Ee=0,xe=zt.length;Ee<xe;Ee++)Mt[Ee]=n.COLOR_ATTACHMENT0+Ee;Mt.length=zt.length,Ht=!0}}else Mt[0]!==n.COLOR_ATTACHMENT0&&(Mt[0]=n.COLOR_ATTACHMENT0,Ht=!0);else Mt[0]!==n.BACK&&(Mt[0]=n.BACK,Ht=!0);Ht&&(e.isWebGL2?n.drawBuffers(Mt):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(Mt))}function de(P){return d!==P?(n.useProgram(P),d=P,!0):!1}let Wt={[Wi]:n.FUNC_ADD,[Jh]:n.FUNC_SUBTRACT,[$h]:n.FUNC_REVERSE_SUBTRACT};if(i)Wt[Ec]=n.MIN,Wt[Tc]=n.MAX;else{let P=t.get("EXT_blend_minmax");P!==null&&(Wt[Ec]=P.MIN_EXT,Wt[Tc]=P.MAX_EXT)}let jt={[Kh]:n.ZERO,[sc]:n.ONE,[jh]:n.SRC_COLOR,[ga]:n.SRC_ALPHA,[su]:n.SRC_ALPHA_SATURATE,[nu]:n.DST_COLOR,[tu]:n.DST_ALPHA,[Qh]:n.ONE_MINUS_SRC_COLOR,[sr]:n.ONE_MINUS_SRC_ALPHA,[iu]:n.ONE_MINUS_DST_COLOR,[eu]:n.ONE_MINUS_DST_ALPHA,[ru]:n.CONSTANT_COLOR,[ou]:n.ONE_MINUS_CONSTANT_COLOR,[au]:n.CONSTANT_ALPHA,[cu]:n.ONE_MINUS_CONSTANT_ALPHA};function Pt(P,bt,Mt,Ht,zt,Ee,xe,qe,Je,ye){if(P===Ti){p===!0&&(qt(n.BLEND),p=!1);return}if(p===!1&&(Vt(n.BLEND),p=!0),P!==ic){if(P!==M||ye!==O){if((_!==Wi||T!==Wi)&&(n.blendEquation(n.FUNC_ADD),_=Wi,T=Wi),ye)switch(P){case Is:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Mc:n.blendFunc(n.ONE,n.ONE);break;case Sc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case wc:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}else switch(P){case Is:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Mc:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Sc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case wc:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}b=null,R=null,y=null,D=null,v.set(0,0,0),S=0,M=P,O=ye}return}zt=zt||bt,Ee=Ee||Mt,xe=xe||Ht,(bt!==_||zt!==T)&&(n.blendEquationSeparate(Wt[bt],Wt[zt]),_=bt,T=zt),(Mt!==b||Ht!==R||Ee!==y||xe!==D)&&(n.blendFuncSeparate(jt[Mt],jt[Ht],jt[Ee],jt[xe]),b=Mt,R=Ht,y=Ee,D=xe),(qe.equals(v)===!1||Je!==S)&&(n.blendColor(qe.r,qe.g,qe.b,Je),v.copy(qe),S=Je),M=P,O=!1}function oe(P,bt){P.side===Ve?qt(n.CULL_FACE):Vt(n.CULL_FACE);let Mt=P.side===xn;bt&&(Mt=!Mt),$t(Mt),P.blending===Is&&P.transparent===!1?Pt(Ti):Pt(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),l.setFunc(P.depthFunc),l.setTest(P.depthTest),l.setMask(P.depthWrite),a.setMask(P.colorWrite);let Ht=P.stencilWrite;c.setTest(Ht),Ht&&(c.setMask(P.stencilWriteMask),c.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),c.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),X(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?Vt(n.SAMPLE_ALPHA_TO_COVERAGE):qt(n.SAMPLE_ALPHA_TO_COVERAGE)}function $t(P){Z!==P&&(P?n.frontFace(n.CW):n.frontFace(n.CCW),Z=P)}function C(P){P!==Xh?(Vt(n.CULL_FACE),P!==et&&(P===bc?n.cullFace(n.BACK):P===Yh?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):qt(n.CULL_FACE),et=P}function w(P){P!==I&&(Y&&n.lineWidth(P),I=P)}function X(P,bt,Mt){P?(Vt(n.POLYGON_OFFSET_FILL),(U!==bt||J!==Mt)&&(n.polygonOffset(bt,Mt),U=bt,J=Mt)):qt(n.POLYGON_OFFSET_FILL)}function ft(P){P?Vt(n.SCISSOR_TEST):qt(n.SCISSOR_TEST)}function lt(P){P===void 0&&(P=n.TEXTURE0+j-1),at!==P&&(n.activeTexture(P),at=P)}function dt(P,bt,Mt){Mt===void 0&&(at===null?Mt=n.TEXTURE0+j-1:Mt=at);let Ht=gt[Mt];Ht===void 0&&(Ht={type:void 0,texture:void 0},gt[Mt]=Ht),(Ht.type!==P||Ht.texture!==bt)&&(at!==Mt&&(n.activeTexture(Mt),at=Mt),n.bindTexture(P,bt||Dt[P]),Ht.type=P,Ht.texture=bt)}function Ft(){let P=gt[at];P!==void 0&&P.type!==void 0&&(n.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function yt(){try{n.compressedTexImage2D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Ct(){try{n.compressedTexImage3D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Xt(){try{n.texSubImage2D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ne(){try{n.texSubImage3D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ct(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ve(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ee(){try{n.texStorage2D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Kt(){try{n.texStorage3D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Bt(){try{n.texImage2D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function At(){try{n.texImage3D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Gt(P){mt.equals(P)===!1&&(n.scissor(P.x,P.y,P.z,P.w),mt.copy(P))}function _e(P){It.equals(P)===!1&&(n.viewport(P.x,P.y,P.z,P.w),It.copy(P))}function pe(P,bt){let Mt=h.get(bt);Mt===void 0&&(Mt=new WeakMap,h.set(bt,Mt));let Ht=Mt.get(P);Ht===void 0&&(Ht=n.getUniformBlockIndex(bt,P.name),Mt.set(P,Ht))}function ie(P,bt){let Ht=h.get(bt).get(P);u.get(bt)!==Ht&&(n.uniformBlockBinding(bt,Ht,P.__bindingPointIndex),u.set(bt,Ht))}function xt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),f={},at=null,gt={},m={},g=new WeakMap,x=[],d=null,p=!1,M=null,_=null,b=null,R=null,T=null,y=null,D=null,v=new fe(0,0,0),S=0,O=!1,Z=null,et=null,I=null,U=null,J=null,mt.set(0,0,n.canvas.width,n.canvas.height),It.set(0,0,n.canvas.width,n.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:Vt,disable:qt,bindFramebuffer:ce,drawBuffers:V,useProgram:de,setBlending:Pt,setMaterial:oe,setFlipSided:$t,setCullFace:C,setLineWidth:w,setPolygonOffset:X,setScissorTest:ft,activeTexture:lt,bindTexture:dt,unbindTexture:Ft,compressedTexImage2D:yt,compressedTexImage3D:Ct,texImage2D:Bt,texImage3D:At,updateUBOMapping:pe,uniformBlockBinding:ie,texStorage2D:ee,texStorage3D:Kt,texSubImage2D:Xt,texSubImage3D:ne,compressedTexSubImage2D:ct,compressedTexSubImage3D:ve,scissor:Gt,viewport:_e,reset:xt}}function I0(n,t,e,i,s,r,o){let a=s.isWebGL2,l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new WeakMap,h,f=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,w){return m?new OffscreenCanvas(C,w):oo("canvas")}function x(C,w,X,ft){let lt=1;if((C.width>ft||C.height>ft)&&(lt=ft/Math.max(C.width,C.height)),lt<1||w===!0)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap){let dt=w?Sa:Math.floor,Ft=dt(lt*C.width),yt=dt(lt*C.height);h===void 0&&(h=g(Ft,yt));let Ct=X?g(Ft,yt):h;return Ct.width=Ft,Ct.height=yt,Ct.getContext("2d").drawImage(C,0,0,Ft,yt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+C.width+"x"+C.height+") to ("+Ft+"x"+yt+")."),Ct}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+C.width+"x"+C.height+")."),C;return C}function d(C){return rl(C.width)&&rl(C.height)}function p(C){return a?!1:C.wrapS!==Yn||C.wrapT!==Yn||C.minFilter!==un&&C.minFilter!==Tn}function M(C,w){return C.generateMipmaps&&w&&C.minFilter!==un&&C.minFilter!==Tn}function _(C){n.generateMipmap(C)}function b(C,w,X,ft,lt=!1){if(a===!1)return w;if(C!==null){if(n[C]!==void 0)return n[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let dt=w;if(w===n.RED&&(X===n.FLOAT&&(dt=n.R32F),X===n.HALF_FLOAT&&(dt=n.R16F),X===n.UNSIGNED_BYTE&&(dt=n.R8)),w===n.RED_INTEGER&&(X===n.UNSIGNED_BYTE&&(dt=n.R8UI),X===n.UNSIGNED_SHORT&&(dt=n.R16UI),X===n.UNSIGNED_INT&&(dt=n.R32UI),X===n.BYTE&&(dt=n.R8I),X===n.SHORT&&(dt=n.R16I),X===n.INT&&(dt=n.R32I)),w===n.RG&&(X===n.FLOAT&&(dt=n.RG32F),X===n.HALF_FLOAT&&(dt=n.RG16F),X===n.UNSIGNED_BYTE&&(dt=n.RG8)),w===n.RGBA){let Ft=lt?no:Te.getTransfer(ft);X===n.FLOAT&&(dt=n.RGBA32F),X===n.HALF_FLOAT&&(dt=n.RGBA16F),X===n.UNSIGNED_BYTE&&(dt=Ft===Ue?n.SRGB8_ALPHA8:n.RGBA8),X===n.UNSIGNED_SHORT_4_4_4_4&&(dt=n.RGBA4),X===n.UNSIGNED_SHORT_5_5_5_1&&(dt=n.RGB5_A1)}return(dt===n.R16F||dt===n.R32F||dt===n.RG16F||dt===n.RG32F||dt===n.RGBA16F||dt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),dt}function R(C,w,X){return M(C,X)===!0||C.isFramebufferTexture&&C.minFilter!==un&&C.minFilter!==Tn?Math.log2(Math.max(w.width,w.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?w.mipmaps.length:1}function T(C){return C===un||C===Ac||C===zo?n.NEAREST:n.LINEAR}function y(C){let w=C.target;w.removeEventListener("dispose",y),v(w),w.isVideoTexture&&u.delete(w)}function D(C){let w=C.target;w.removeEventListener("dispose",D),O(w)}function v(C){let w=i.get(C);if(w.__webglInit===void 0)return;let X=C.source,ft=f.get(X);if(ft){let lt=ft[w.__cacheKey];lt.usedTimes--,lt.usedTimes===0&&S(C),Object.keys(ft).length===0&&f.delete(X)}i.remove(C)}function S(C){let w=i.get(C);n.deleteTexture(w.__webglTexture);let X=C.source,ft=f.get(X);delete ft[w.__cacheKey],o.memory.textures--}function O(C){let w=C.texture,X=i.get(C),ft=i.get(w);if(ft.__webglTexture!==void 0&&(n.deleteTexture(ft.__webglTexture),o.memory.textures--),C.depthTexture&&C.depthTexture.dispose(),C.isWebGLCubeRenderTarget)for(let lt=0;lt<6;lt++){if(Array.isArray(X.__webglFramebuffer[lt]))for(let dt=0;dt<X.__webglFramebuffer[lt].length;dt++)n.deleteFramebuffer(X.__webglFramebuffer[lt][dt]);else n.deleteFramebuffer(X.__webglFramebuffer[lt]);X.__webglDepthbuffer&&n.deleteRenderbuffer(X.__webglDepthbuffer[lt])}else{if(Array.isArray(X.__webglFramebuffer))for(let lt=0;lt<X.__webglFramebuffer.length;lt++)n.deleteFramebuffer(X.__webglFramebuffer[lt]);else n.deleteFramebuffer(X.__webglFramebuffer);if(X.__webglDepthbuffer&&n.deleteRenderbuffer(X.__webglDepthbuffer),X.__webglMultisampledFramebuffer&&n.deleteFramebuffer(X.__webglMultisampledFramebuffer),X.__webglColorRenderbuffer)for(let lt=0;lt<X.__webglColorRenderbuffer.length;lt++)X.__webglColorRenderbuffer[lt]&&n.deleteRenderbuffer(X.__webglColorRenderbuffer[lt]);X.__webglDepthRenderbuffer&&n.deleteRenderbuffer(X.__webglDepthRenderbuffer)}if(C.isWebGLMultipleRenderTargets)for(let lt=0,dt=w.length;lt<dt;lt++){let Ft=i.get(w[lt]);Ft.__webglTexture&&(n.deleteTexture(Ft.__webglTexture),o.memory.textures--),i.remove(w[lt])}i.remove(w),i.remove(C)}let Z=0;function et(){Z=0}function I(){let C=Z;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),Z+=1,C}function U(C){let w=[];return w.push(C.wrapS),w.push(C.wrapT),w.push(C.wrapR||0),w.push(C.magFilter),w.push(C.minFilter),w.push(C.anisotropy),w.push(C.internalFormat),w.push(C.format),w.push(C.type),w.push(C.generateMipmaps),w.push(C.premultiplyAlpha),w.push(C.flipY),w.push(C.unpackAlignment),w.push(C.colorSpace),w.join()}function J(C,w){let X=i.get(C);if(C.isVideoTexture&&oe(C),C.isRenderTargetTexture===!1&&C.version>0&&X.__version!==C.version){let ft=C.image;if(ft===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ft.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{mt(X,C,w);return}}e.bindTexture(n.TEXTURE_2D,X.__webglTexture,n.TEXTURE0+w)}function j(C,w){let X=i.get(C);if(C.version>0&&X.__version!==C.version){mt(X,C,w);return}e.bindTexture(n.TEXTURE_2D_ARRAY,X.__webglTexture,n.TEXTURE0+w)}function Y(C,w){let X=i.get(C);if(C.version>0&&X.__version!==C.version){mt(X,C,w);return}e.bindTexture(n.TEXTURE_3D,X.__webglTexture,n.TEXTURE0+w)}function G(C,w){let X=i.get(C);if(C.version>0&&X.__version!==C.version){It(X,C,w);return}e.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+w)}let rt={[_a]:n.REPEAT,[Yn]:n.CLAMP_TO_EDGE,[ya]:n.MIRRORED_REPEAT},at={[un]:n.NEAREST,[Ac]:n.NEAREST_MIPMAP_NEAREST,[zo]:n.NEAREST_MIPMAP_LINEAR,[Tn]:n.LINEAR,[Mu]:n.LINEAR_MIPMAP_NEAREST,[Li]:n.LINEAR_MIPMAP_LINEAR},gt={[Nu]:n.NEVER,[Hu]:n.ALWAYS,[Ou]:n.LESS,[ch]:n.LEQUAL,[Fu]:n.EQUAL,[ku]:n.GEQUAL,[zu]:n.GREATER,[Bu]:n.NOTEQUAL};function tt(C,w,X){if(X?(n.texParameteri(C,n.TEXTURE_WRAP_S,rt[w.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,rt[w.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,rt[w.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,at[w.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,at[w.minFilter])):(n.texParameteri(C,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(C,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(w.wrapS!==Yn||w.wrapT!==Yn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(C,n.TEXTURE_MAG_FILTER,T(w.magFilter)),n.texParameteri(C,n.TEXTURE_MIN_FILTER,T(w.minFilter)),w.minFilter!==un&&w.minFilter!==Tn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),w.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,gt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let ft=t.get("EXT_texture_filter_anisotropic");if(w.magFilter===un||w.minFilter!==zo&&w.minFilter!==Li||w.type===Ei&&t.has("OES_texture_float_linear")===!1||a===!1&&w.type===Ii&&t.has("OES_texture_half_float_linear")===!1)return;(w.anisotropy>1||i.get(w).__currentAnisotropy)&&(n.texParameterf(C,ft.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy)}}function ot(C,w){let X=!1;C.__webglInit===void 0&&(C.__webglInit=!0,w.addEventListener("dispose",y));let ft=w.source,lt=f.get(ft);lt===void 0&&(lt={},f.set(ft,lt));let dt=U(w);if(dt!==C.__cacheKey){lt[dt]===void 0&&(lt[dt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,X=!0),lt[dt].usedTimes++;let Ft=lt[C.__cacheKey];Ft!==void 0&&(lt[C.__cacheKey].usedTimes--,Ft.usedTimes===0&&S(w)),C.__cacheKey=dt,C.__webglTexture=lt[dt].texture}return X}function mt(C,w,X){let ft=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ft=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ft=n.TEXTURE_3D);let lt=ot(C,w),dt=w.source;e.bindTexture(ft,C.__webglTexture,n.TEXTURE0+X);let Ft=i.get(dt);if(dt.version!==Ft.__version||lt===!0){e.activeTexture(n.TEXTURE0+X);let yt=Te.getPrimaries(Te.workingColorSpace),Ct=w.colorSpace===zn?null:Te.getPrimaries(w.colorSpace),Xt=w.colorSpace===zn||yt===Ct?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xt);let ne=p(w)&&d(w.image)===!1,ct=x(w.image,ne,!1,s.maxTextureSize);ct=$t(w,ct);let ve=d(ct)||a,ee=r.convert(w.format,w.colorSpace),Kt=r.convert(w.type),Bt=b(w.internalFormat,ee,Kt,w.colorSpace,w.isVideoTexture);tt(ft,w,ve);let At,Gt=w.mipmaps,_e=a&&w.isVideoTexture!==!0&&Bt!==oh,pe=Ft.__version===void 0||lt===!0,ie=R(w,ct,ve);if(w.isDepthTexture)Bt=n.DEPTH_COMPONENT,a?w.type===Ei?Bt=n.DEPTH_COMPONENT32F:w.type===ei?Bt=n.DEPTH_COMPONENT24:w.type===qi?Bt=n.DEPTH24_STENCIL8:Bt=n.DEPTH_COMPONENT16:w.type===Ei&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),w.format===Xi&&Bt===n.DEPTH_COMPONENT&&w.type!==ac&&w.type!==ei&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),w.type=ei,Kt=r.convert(w.type)),w.format===Os&&Bt===n.DEPTH_COMPONENT&&(Bt=n.DEPTH_STENCIL,w.type!==qi&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),w.type=qi,Kt=r.convert(w.type))),pe&&(_e?e.texStorage2D(n.TEXTURE_2D,1,Bt,ct.width,ct.height):e.texImage2D(n.TEXTURE_2D,0,Bt,ct.width,ct.height,0,ee,Kt,null));else if(w.isDataTexture)if(Gt.length>0&&ve){_e&&pe&&e.texStorage2D(n.TEXTURE_2D,ie,Bt,Gt[0].width,Gt[0].height);for(let xt=0,P=Gt.length;xt<P;xt++)At=Gt[xt],_e?e.texSubImage2D(n.TEXTURE_2D,xt,0,0,At.width,At.height,ee,Kt,At.data):e.texImage2D(n.TEXTURE_2D,xt,Bt,At.width,At.height,0,ee,Kt,At.data);w.generateMipmaps=!1}else _e?(pe&&e.texStorage2D(n.TEXTURE_2D,ie,Bt,ct.width,ct.height),e.texSubImage2D(n.TEXTURE_2D,0,0,0,ct.width,ct.height,ee,Kt,ct.data)):e.texImage2D(n.TEXTURE_2D,0,Bt,ct.width,ct.height,0,ee,Kt,ct.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){_e&&pe&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ie,Bt,Gt[0].width,Gt[0].height,ct.depth);for(let xt=0,P=Gt.length;xt<P;xt++)At=Gt[xt],w.format!==Zn?ee!==null?_e?e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,xt,0,0,0,At.width,At.height,ct.depth,ee,At.data,0,0):e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,xt,Bt,At.width,At.height,ct.depth,0,At.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_e?e.texSubImage3D(n.TEXTURE_2D_ARRAY,xt,0,0,0,At.width,At.height,ct.depth,ee,Kt,At.data):e.texImage3D(n.TEXTURE_2D_ARRAY,xt,Bt,At.width,At.height,ct.depth,0,ee,Kt,At.data)}else{_e&&pe&&e.texStorage2D(n.TEXTURE_2D,ie,Bt,Gt[0].width,Gt[0].height);for(let xt=0,P=Gt.length;xt<P;xt++)At=Gt[xt],w.format!==Zn?ee!==null?_e?e.compressedTexSubImage2D(n.TEXTURE_2D,xt,0,0,At.width,At.height,ee,At.data):e.compressedTexImage2D(n.TEXTURE_2D,xt,Bt,At.width,At.height,0,At.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_e?e.texSubImage2D(n.TEXTURE_2D,xt,0,0,At.width,At.height,ee,Kt,At.data):e.texImage2D(n.TEXTURE_2D,xt,Bt,At.width,At.height,0,ee,Kt,At.data)}else if(w.isDataArrayTexture)_e?(pe&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ie,Bt,ct.width,ct.height,ct.depth),e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ct.width,ct.height,ct.depth,ee,Kt,ct.data)):e.texImage3D(n.TEXTURE_2D_ARRAY,0,Bt,ct.width,ct.height,ct.depth,0,ee,Kt,ct.data);else if(w.isData3DTexture)_e?(pe&&e.texStorage3D(n.TEXTURE_3D,ie,Bt,ct.width,ct.height,ct.depth),e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ct.width,ct.height,ct.depth,ee,Kt,ct.data)):e.texImage3D(n.TEXTURE_3D,0,Bt,ct.width,ct.height,ct.depth,0,ee,Kt,ct.data);else if(w.isFramebufferTexture){if(pe)if(_e)e.texStorage2D(n.TEXTURE_2D,ie,Bt,ct.width,ct.height);else{let xt=ct.width,P=ct.height;for(let bt=0;bt<ie;bt++)e.texImage2D(n.TEXTURE_2D,bt,Bt,xt,P,0,ee,Kt,null),xt>>=1,P>>=1}}else if(Gt.length>0&&ve){_e&&pe&&e.texStorage2D(n.TEXTURE_2D,ie,Bt,Gt[0].width,Gt[0].height);for(let xt=0,P=Gt.length;xt<P;xt++)At=Gt[xt],_e?e.texSubImage2D(n.TEXTURE_2D,xt,0,0,ee,Kt,At):e.texImage2D(n.TEXTURE_2D,xt,Bt,ee,Kt,At);w.generateMipmaps=!1}else _e?(pe&&e.texStorage2D(n.TEXTURE_2D,ie,Bt,ct.width,ct.height),e.texSubImage2D(n.TEXTURE_2D,0,0,0,ee,Kt,ct)):e.texImage2D(n.TEXTURE_2D,0,Bt,ee,Kt,ct);M(w,ve)&&_(ft),Ft.__version=dt.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function It(C,w,X){if(w.image.length!==6)return;let ft=ot(C,w),lt=w.source;e.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+X);let dt=i.get(lt);if(lt.version!==dt.__version||ft===!0){e.activeTexture(n.TEXTURE0+X);let Ft=Te.getPrimaries(Te.workingColorSpace),yt=w.colorSpace===zn?null:Te.getPrimaries(w.colorSpace),Ct=w.colorSpace===zn||Ft===yt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);let Xt=w.isCompressedTexture||w.image[0].isCompressedTexture,ne=w.image[0]&&w.image[0].isDataTexture,ct=[];for(let xt=0;xt<6;xt++)!Xt&&!ne?ct[xt]=x(w.image[xt],!1,!0,s.maxCubemapSize):ct[xt]=ne?w.image[xt].image:w.image[xt],ct[xt]=$t(w,ct[xt]);let ve=ct[0],ee=d(ve)||a,Kt=r.convert(w.format,w.colorSpace),Bt=r.convert(w.type),At=b(w.internalFormat,Kt,Bt,w.colorSpace),Gt=a&&w.isVideoTexture!==!0,_e=dt.__version===void 0||ft===!0,pe=R(w,ve,ee);tt(n.TEXTURE_CUBE_MAP,w,ee);let ie;if(Xt){Gt&&_e&&e.texStorage2D(n.TEXTURE_CUBE_MAP,pe,At,ve.width,ve.height);for(let xt=0;xt<6;xt++){ie=ct[xt].mipmaps;for(let P=0;P<ie.length;P++){let bt=ie[P];w.format!==Zn?Kt!==null?Gt?e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,P,0,0,bt.width,bt.height,Kt,bt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,P,At,bt.width,bt.height,0,bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Gt?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,P,0,0,bt.width,bt.height,Kt,Bt,bt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,P,At,bt.width,bt.height,0,Kt,Bt,bt.data)}}}else{ie=w.mipmaps,Gt&&_e&&(ie.length>0&&pe++,e.texStorage2D(n.TEXTURE_CUBE_MAP,pe,At,ct[0].width,ct[0].height));for(let xt=0;xt<6;xt++)if(ne){Gt?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,ct[xt].width,ct[xt].height,Kt,Bt,ct[xt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,At,ct[xt].width,ct[xt].height,0,Kt,Bt,ct[xt].data);for(let P=0;P<ie.length;P++){let Mt=ie[P].image[xt].image;Gt?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,P+1,0,0,Mt.width,Mt.height,Kt,Bt,Mt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,P+1,At,Mt.width,Mt.height,0,Kt,Bt,Mt.data)}}else{Gt?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,Kt,Bt,ct[xt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,At,Kt,Bt,ct[xt]);for(let P=0;P<ie.length;P++){let bt=ie[P];Gt?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,P+1,0,0,Kt,Bt,bt.image[xt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xt,P+1,At,Kt,Bt,bt.image[xt])}}}M(w,ee)&&_(n.TEXTURE_CUBE_MAP),dt.__version=lt.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function Ot(C,w,X,ft,lt,dt){let Ft=r.convert(X.format,X.colorSpace),yt=r.convert(X.type),Ct=b(X.internalFormat,Ft,yt,X.colorSpace);if(!i.get(w).__hasExternalTextures){let ne=Math.max(1,w.width>>dt),ct=Math.max(1,w.height>>dt);lt===n.TEXTURE_3D||lt===n.TEXTURE_2D_ARRAY?e.texImage3D(lt,dt,Ct,ne,ct,w.depth,0,Ft,yt,null):e.texImage2D(lt,dt,Ct,ne,ct,0,Ft,yt,null)}e.bindFramebuffer(n.FRAMEBUFFER,C),Pt(w)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ft,lt,i.get(X).__webglTexture,0,jt(w)):(lt===n.TEXTURE_2D||lt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&lt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ft,lt,i.get(X).__webglTexture,dt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Dt(C,w,X){if(n.bindRenderbuffer(n.RENDERBUFFER,C),w.depthBuffer&&!w.stencilBuffer){let ft=a===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(X||Pt(w)){let lt=w.depthTexture;lt&&lt.isDepthTexture&&(lt.type===Ei?ft=n.DEPTH_COMPONENT32F:lt.type===ei&&(ft=n.DEPTH_COMPONENT24));let dt=jt(w);Pt(w)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,dt,ft,w.width,w.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,dt,ft,w.width,w.height)}else n.renderbufferStorage(n.RENDERBUFFER,ft,w.width,w.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,C)}else if(w.depthBuffer&&w.stencilBuffer){let ft=jt(w);X&&Pt(w)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ft,n.DEPTH24_STENCIL8,w.width,w.height):Pt(w)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ft,n.DEPTH24_STENCIL8,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,C)}else{let ft=w.isWebGLMultipleRenderTargets===!0?w.texture:[w.texture];for(let lt=0;lt<ft.length;lt++){let dt=ft[lt],Ft=r.convert(dt.format,dt.colorSpace),yt=r.convert(dt.type),Ct=b(dt.internalFormat,Ft,yt,dt.colorSpace),Xt=jt(w);X&&Pt(w)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Xt,Ct,w.width,w.height):Pt(w)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Xt,Ct,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,Ct,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Vt(C,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,C),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(w.depthTexture).__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),J(w.depthTexture,0);let ft=i.get(w.depthTexture).__webglTexture,lt=jt(w);if(w.depthTexture.format===Xi)Pt(w)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ft,0,lt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ft,0);else if(w.depthTexture.format===Os)Pt(w)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ft,0,lt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ft,0);else throw new Error("Unknown depthTexture format")}function qt(C){let w=i.get(C),X=C.isWebGLCubeRenderTarget===!0;if(C.depthTexture&&!w.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");Vt(w.__webglFramebuffer,C)}else if(X){w.__webglDepthbuffer=[];for(let ft=0;ft<6;ft++)e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[ft]),w.__webglDepthbuffer[ft]=n.createRenderbuffer(),Dt(w.__webglDepthbuffer[ft],C,!1)}else e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer=n.createRenderbuffer(),Dt(w.__webglDepthbuffer,C,!1);e.bindFramebuffer(n.FRAMEBUFFER,null)}function ce(C,w,X){let ft=i.get(C);w!==void 0&&Ot(ft.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),X!==void 0&&qt(C)}function V(C){let w=C.texture,X=i.get(C),ft=i.get(w);C.addEventListener("dispose",D),C.isWebGLMultipleRenderTargets!==!0&&(ft.__webglTexture===void 0&&(ft.__webglTexture=n.createTexture()),ft.__version=w.version,o.memory.textures++);let lt=C.isWebGLCubeRenderTarget===!0,dt=C.isWebGLMultipleRenderTargets===!0,Ft=d(C)||a;if(lt){X.__webglFramebuffer=[];for(let yt=0;yt<6;yt++)if(a&&w.mipmaps&&w.mipmaps.length>0){X.__webglFramebuffer[yt]=[];for(let Ct=0;Ct<w.mipmaps.length;Ct++)X.__webglFramebuffer[yt][Ct]=n.createFramebuffer()}else X.__webglFramebuffer[yt]=n.createFramebuffer()}else{if(a&&w.mipmaps&&w.mipmaps.length>0){X.__webglFramebuffer=[];for(let yt=0;yt<w.mipmaps.length;yt++)X.__webglFramebuffer[yt]=n.createFramebuffer()}else X.__webglFramebuffer=n.createFramebuffer();if(dt)if(s.drawBuffers){let yt=C.texture;for(let Ct=0,Xt=yt.length;Ct<Xt;Ct++){let ne=i.get(yt[Ct]);ne.__webglTexture===void 0&&(ne.__webglTexture=n.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&C.samples>0&&Pt(C)===!1){let yt=dt?w:[w];X.__webglMultisampledFramebuffer=n.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let Ct=0;Ct<yt.length;Ct++){let Xt=yt[Ct];X.__webglColorRenderbuffer[Ct]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,X.__webglColorRenderbuffer[Ct]);let ne=r.convert(Xt.format,Xt.colorSpace),ct=r.convert(Xt.type),ve=b(Xt.internalFormat,ne,ct,Xt.colorSpace,C.isXRRenderTarget===!0),ee=jt(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,ee,ve,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ct,n.RENDERBUFFER,X.__webglColorRenderbuffer[Ct])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(X.__webglDepthRenderbuffer=n.createRenderbuffer(),Dt(X.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(lt){e.bindTexture(n.TEXTURE_CUBE_MAP,ft.__webglTexture),tt(n.TEXTURE_CUBE_MAP,w,Ft);for(let yt=0;yt<6;yt++)if(a&&w.mipmaps&&w.mipmaps.length>0)for(let Ct=0;Ct<w.mipmaps.length;Ct++)Ot(X.__webglFramebuffer[yt][Ct],C,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Ct);else Ot(X.__webglFramebuffer[yt],C,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0);M(w,Ft)&&_(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(dt){let yt=C.texture;for(let Ct=0,Xt=yt.length;Ct<Xt;Ct++){let ne=yt[Ct],ct=i.get(ne);e.bindTexture(n.TEXTURE_2D,ct.__webglTexture),tt(n.TEXTURE_2D,ne,Ft),Ot(X.__webglFramebuffer,C,ne,n.COLOR_ATTACHMENT0+Ct,n.TEXTURE_2D,0),M(ne,Ft)&&_(n.TEXTURE_2D)}e.unbindTexture()}else{let yt=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(a?yt=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(yt,ft.__webglTexture),tt(yt,w,Ft),a&&w.mipmaps&&w.mipmaps.length>0)for(let Ct=0;Ct<w.mipmaps.length;Ct++)Ot(X.__webglFramebuffer[Ct],C,w,n.COLOR_ATTACHMENT0,yt,Ct);else Ot(X.__webglFramebuffer,C,w,n.COLOR_ATTACHMENT0,yt,0);M(w,Ft)&&_(yt),e.unbindTexture()}C.depthBuffer&&qt(C)}function de(C){let w=d(C)||a,X=C.isWebGLMultipleRenderTargets===!0?C.texture:[C.texture];for(let ft=0,lt=X.length;ft<lt;ft++){let dt=X[ft];if(M(dt,w)){let Ft=C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,yt=i.get(dt).__webglTexture;e.bindTexture(Ft,yt),_(Ft),e.unbindTexture()}}}function Wt(C){if(a&&C.samples>0&&Pt(C)===!1){let w=C.isWebGLMultipleRenderTargets?C.texture:[C.texture],X=C.width,ft=C.height,lt=n.COLOR_BUFFER_BIT,dt=[],Ft=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,yt=i.get(C),Ct=C.isWebGLMultipleRenderTargets===!0;if(Ct)for(let Xt=0;Xt<w.length;Xt++)e.bindFramebuffer(n.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Xt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,yt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Xt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,yt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let Xt=0;Xt<w.length;Xt++){dt.push(n.COLOR_ATTACHMENT0+Xt),C.depthBuffer&&dt.push(Ft);let ne=yt.__ignoreDepthValues!==void 0?yt.__ignoreDepthValues:!1;if(ne===!1&&(C.depthBuffer&&(lt|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&(lt|=n.STENCIL_BUFFER_BIT)),Ct&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,yt.__webglColorRenderbuffer[Xt]),ne===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[Ft]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[Ft])),Ct){let ct=i.get(w[Xt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ct,0)}n.blitFramebuffer(0,0,X,ft,0,0,X,ft,lt,n.NEAREST),c&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,dt)}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Ct)for(let Xt=0;Xt<w.length;Xt++){e.bindFramebuffer(n.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Xt,n.RENDERBUFFER,yt.__webglColorRenderbuffer[Xt]);let ne=i.get(w[Xt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,yt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Xt,n.TEXTURE_2D,ne,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,yt.__webglMultisampledFramebuffer)}}function jt(C){return Math.min(s.maxSamples,C.samples)}function Pt(C){let w=i.get(C);return a&&C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function oe(C){let w=o.render.frame;u.get(C)!==w&&(u.set(C,w),C.update())}function $t(C,w){let X=C.colorSpace,ft=C.format,lt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||C.format===ba||X!==pi&&X!==zn&&(Te.getTransfer(X)===Ue?a===!1?t.has("EXT_sRGB")===!0&&ft===Zn?(C.format=ba,C.minFilter=Tn,C.generateMipmaps=!1):w=ao.sRGBToLinear(w):(ft!==Zn||lt!==Ri)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),w}this.allocateTextureUnit=I,this.resetTextureUnits=et,this.setTexture2D=J,this.setTexture2DArray=j,this.setTexture3D=Y,this.setTextureCube=G,this.rebindTextures=ce,this.setupRenderTarget=V,this.updateRenderTargetMipmap=de,this.updateMultisampleRenderTarget=Wt,this.setupDepthRenderbuffer=qt,this.setupFrameBufferTexture=Ot,this.useMultisampledRTT=Pt}function D0(n,t,e){let i=e.isWebGL2;function s(r,o=zn){let a,l=Te.getTransfer(o);if(r===Ri)return n.UNSIGNED_BYTE;if(r===eh)return n.UNSIGNED_SHORT_4_4_4_4;if(r===nh)return n.UNSIGNED_SHORT_5_5_5_1;if(r===Su)return n.BYTE;if(r===wu)return n.SHORT;if(r===ac)return n.UNSIGNED_SHORT;if(r===th)return n.INT;if(r===ei)return n.UNSIGNED_INT;if(r===Ei)return n.FLOAT;if(r===Ii)return i?n.HALF_FLOAT:(a=t.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===Eu)return n.ALPHA;if(r===Zn)return n.RGBA;if(r===Tu)return n.LUMINANCE;if(r===Au)return n.LUMINANCE_ALPHA;if(r===Xi)return n.DEPTH_COMPONENT;if(r===Os)return n.DEPTH_STENCIL;if(r===ba)return a=t.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===Ru)return n.RED;if(r===ih)return n.RED_INTEGER;if(r===Cu)return n.RG;if(r===sh)return n.RG_INTEGER;if(r===rh)return n.RGBA_INTEGER;if(r===Bo||r===ko||r===Ho||r===Vo)if(l===Ue)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===Bo)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===ko)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Ho)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Vo)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===Bo)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===ko)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Ho)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Vo)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Rc||r===Cc||r===Lc||r===Ic)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===Rc)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Cc)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Lc)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Ic)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===oh)return a=t.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Dc||r===Pc)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(r===Dc)return l===Ue?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===Pc)return l===Ue?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Uc||r===Nc||r===Oc||r===Fc||r===zc||r===Bc||r===kc||r===Hc||r===Vc||r===Wc||r===Gc||r===qc||r===Xc||r===Yc)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(r===Uc)return l===Ue?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Nc)return l===Ue?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Oc)return l===Ue?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Fc)return l===Ue?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===zc)return l===Ue?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Bc)return l===Ue?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===kc)return l===Ue?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Hc)return l===Ue?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Vc)return l===Ue?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Wc)return l===Ue?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Gc)return l===Ue?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===qc)return l===Ue?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Xc)return l===Ue?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Yc)return l===Ue?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Wo||r===Zc||r===Jc)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(r===Wo)return l===Ue?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Zc)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Jc)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Lu||r===$c||r===Kc||r===jc)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(r===Wo)return a.COMPRESSED_RED_RGTC1_EXT;if(r===$c)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Kc)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===jc)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===qi?i?n.UNSIGNED_INT_24_8:(a=t.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):n[r]!==void 0?n[r]:null}return{convert:s}}var Oa=class extends bn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Bn=class extends Mn{constructor(){super(),this.isGroup=!0,this.type="Group"}},P0={type:"move"},ir=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Bn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Bn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Bn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let d=e.getJointPose(x,i),p=this._getHandJoint(c,x);d!==null&&(p.matrix.fromArray(d.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=d.radius),p.visible=d!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),m=.02,g=.005;c.inputState.pinching&&f>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(P0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Bn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Fa=class extends Di{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,m=null,g=null,x=e.getContextAttributes(),d=null,p=null,M=[],_=[],b=new ae,R=null,T=new bn;T.layers.enable(1),T.viewport=new Ye;let y=new bn;y.layers.enable(2),y.viewport=new Ye;let D=[T,y],v=new Oa;v.layers.enable(1),v.layers.enable(2);let S=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let ot=M[tt];return ot===void 0&&(ot=new ir,M[tt]=ot),ot.getTargetRaySpace()},this.getControllerGrip=function(tt){let ot=M[tt];return ot===void 0&&(ot=new ir,M[tt]=ot),ot.getGripSpace()},this.getHand=function(tt){let ot=M[tt];return ot===void 0&&(ot=new ir,M[tt]=ot),ot.getHandSpace()};function Z(tt){let ot=_.indexOf(tt.inputSource);if(ot===-1)return;let mt=M[ot];mt!==void 0&&(mt.update(tt.inputSource,tt.frame,c||o),mt.dispatchEvent({type:tt.type,data:tt.inputSource}))}function et(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",et),s.removeEventListener("inputsourceschange",I);for(let tt=0;tt<M.length;tt++){let ot=_[tt];ot!==null&&(_[tt]=null,M[tt].disconnect(ot))}S=null,O=null,t.setRenderTarget(d),m=null,f=null,h=null,s=null,p=null,gt.stop(),i.isPresenting=!1,t.setPixelRatio(R),t.setSize(b.width,b.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(tt){r=tt,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){a=tt,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(tt){c=tt},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(tt){if(s=tt,s!==null){if(d=t.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",et),s.addEventListener("inputsourceschange",I),x.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(b),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let ot={antialias:s.renderState.layers===void 0?x.antialias:!0,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,ot),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),p=new Rn(m.framebufferWidth,m.framebufferHeight,{format:Zn,type:Ri,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil})}else{let ot=null,mt=null,It=null;x.depth&&(It=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ot=x.stencil?Os:Xi,mt=x.stencil?qi:ei);let Ot={colorFormat:e.RGBA8,depthFormat:It,scaleFactor:r};h=new XRWebGLBinding(s,e),f=h.createProjectionLayer(Ot),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),p=new Rn(f.textureWidth,f.textureHeight,{format:Zn,type:Ri,depthTexture:new ks(f.textureWidth,f.textureHeight,mt,void 0,void 0,void 0,void 0,void 0,void 0,ot),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0});let Dt=t.properties.get(p);Dt.__ignoreDepthValues=f.ignoreDepthValues}p.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),gt.setContext(s),gt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function I(tt){for(let ot=0;ot<tt.removed.length;ot++){let mt=tt.removed[ot],It=_.indexOf(mt);It>=0&&(_[It]=null,M[It].disconnect(mt))}for(let ot=0;ot<tt.added.length;ot++){let mt=tt.added[ot],It=_.indexOf(mt);if(It===-1){for(let Dt=0;Dt<M.length;Dt++)if(Dt>=_.length){_.push(mt),It=Dt;break}else if(_[Dt]===null){_[Dt]=mt,It=Dt;break}if(It===-1)break}let Ot=M[It];Ot&&Ot.connect(mt)}}let U=new q,J=new q;function j(tt,ot,mt){U.setFromMatrixPosition(ot.matrixWorld),J.setFromMatrixPosition(mt.matrixWorld);let It=U.distanceTo(J),Ot=ot.projectionMatrix.elements,Dt=mt.projectionMatrix.elements,Vt=Ot[14]/(Ot[10]-1),qt=Ot[14]/(Ot[10]+1),ce=(Ot[9]+1)/Ot[5],V=(Ot[9]-1)/Ot[5],de=(Ot[8]-1)/Ot[0],Wt=(Dt[8]+1)/Dt[0],jt=Vt*de,Pt=Vt*Wt,oe=It/(-de+Wt),$t=oe*-de;ot.matrixWorld.decompose(tt.position,tt.quaternion,tt.scale),tt.translateX($t),tt.translateZ(oe),tt.matrixWorld.compose(tt.position,tt.quaternion,tt.scale),tt.matrixWorldInverse.copy(tt.matrixWorld).invert();let C=Vt+oe,w=qt+oe,X=jt-$t,ft=Pt+(It-$t),lt=ce*qt/w*C,dt=V*qt/w*C;tt.projectionMatrix.makePerspective(X,ft,lt,dt,C,w),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert()}function Y(tt,ot){ot===null?tt.matrixWorld.copy(tt.matrix):tt.matrixWorld.multiplyMatrices(ot.matrixWorld,tt.matrix),tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}this.updateCamera=function(tt){if(s===null)return;v.near=y.near=T.near=tt.near,v.far=y.far=T.far=tt.far,(S!==v.near||O!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),S=v.near,O=v.far);let ot=tt.parent,mt=v.cameras;Y(v,ot);for(let It=0;It<mt.length;It++)Y(mt[It],ot);mt.length===2?j(v,T,y):v.projectionMatrix.copy(T.projectionMatrix),G(tt,v,ot)};function G(tt,ot,mt){mt===null?tt.matrix.copy(ot.matrixWorld):(tt.matrix.copy(mt.matrixWorld),tt.matrix.invert(),tt.matrix.multiply(ot.matrixWorld)),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy(ot.projectionMatrix),tt.projectionMatrixInverse.copy(ot.projectionMatrixInverse),tt.isPerspectiveCamera&&(tt.fov=Ma*2*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(f===null&&m===null))return l},this.setFoveation=function(tt){l=tt,f!==null&&(f.fixedFoveation=tt),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=tt)};let rt=null;function at(tt,ot){if(u=ot.getViewerPose(c||o),g=ot,u!==null){let mt=u.views;m!==null&&(t.setRenderTargetFramebuffer(p,m.framebuffer),t.setRenderTarget(p));let It=!1;mt.length!==v.cameras.length&&(v.cameras.length=0,It=!0);for(let Ot=0;Ot<mt.length;Ot++){let Dt=mt[Ot],Vt=null;if(m!==null)Vt=m.getViewport(Dt);else{let ce=h.getViewSubImage(f,Dt);Vt=ce.viewport,Ot===0&&(t.setRenderTargetTextures(p,ce.colorTexture,f.ignoreDepthValues?void 0:ce.depthStencilTexture),t.setRenderTarget(p))}let qt=D[Ot];qt===void 0&&(qt=new bn,qt.layers.enable(Ot),qt.viewport=new Ye,D[Ot]=qt),qt.matrix.fromArray(Dt.transform.matrix),qt.matrix.decompose(qt.position,qt.quaternion,qt.scale),qt.projectionMatrix.fromArray(Dt.projectionMatrix),qt.projectionMatrixInverse.copy(qt.projectionMatrix).invert(),qt.viewport.set(Vt.x,Vt.y,Vt.width,Vt.height),Ot===0&&(v.matrix.copy(qt.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),It===!0&&v.cameras.push(qt)}}for(let mt=0;mt<M.length;mt++){let It=_[mt],Ot=M[mt];It!==null&&Ot!==void 0&&Ot.update(It,ot,c||o)}rt&&rt(tt,ot),ot.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ot}),g=null}let gt=new dh;gt.setAnimationLoop(at),this.setAnimationLoop=function(tt){rt=tt},this.dispose=function(){}}};function U0(n,t){function e(d,p){d.matrixAutoUpdate===!0&&d.updateMatrix(),p.value.copy(d.matrix)}function i(d,p){p.color.getRGB(d.fogColor.value,fh(n)),p.isFog?(d.fogNear.value=p.near,d.fogFar.value=p.far):p.isFogExp2&&(d.fogDensity.value=p.density)}function s(d,p,M,_,b){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(d,p):p.isMeshToonMaterial?(r(d,p),h(d,p)):p.isMeshPhongMaterial?(r(d,p),u(d,p)):p.isMeshStandardMaterial?(r(d,p),f(d,p),p.isMeshPhysicalMaterial&&m(d,p,b)):p.isMeshMatcapMaterial?(r(d,p),g(d,p)):p.isMeshDepthMaterial?r(d,p):p.isMeshDistanceMaterial?(r(d,p),x(d,p)):p.isMeshNormalMaterial?r(d,p):p.isLineBasicMaterial?(o(d,p),p.isLineDashedMaterial&&a(d,p)):p.isPointsMaterial?l(d,p,M,_):p.isSpriteMaterial?c(d,p):p.isShadowMaterial?(d.color.value.copy(p.color),d.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(d,p){d.opacity.value=p.opacity,p.color&&d.diffuse.value.copy(p.color),p.emissive&&d.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(d.map.value=p.map,e(p.map,d.mapTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,e(p.alphaMap,d.alphaMapTransform)),p.bumpMap&&(d.bumpMap.value=p.bumpMap,e(p.bumpMap,d.bumpMapTransform),d.bumpScale.value=p.bumpScale,p.side===xn&&(d.bumpScale.value*=-1)),p.normalMap&&(d.normalMap.value=p.normalMap,e(p.normalMap,d.normalMapTransform),d.normalScale.value.copy(p.normalScale),p.side===xn&&d.normalScale.value.negate()),p.displacementMap&&(d.displacementMap.value=p.displacementMap,e(p.displacementMap,d.displacementMapTransform),d.displacementScale.value=p.displacementScale,d.displacementBias.value=p.displacementBias),p.emissiveMap&&(d.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,d.emissiveMapTransform)),p.specularMap&&(d.specularMap.value=p.specularMap,e(p.specularMap,d.specularMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest);let M=t.get(p).envMap;if(M&&(d.envMap.value=M,d.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,d.reflectivity.value=p.reflectivity,d.ior.value=p.ior,d.refractionRatio.value=p.refractionRatio),p.lightMap){d.lightMap.value=p.lightMap;let _=n._useLegacyLights===!0?Math.PI:1;d.lightMapIntensity.value=p.lightMapIntensity*_,e(p.lightMap,d.lightMapTransform)}p.aoMap&&(d.aoMap.value=p.aoMap,d.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,d.aoMapTransform))}function o(d,p){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,p.map&&(d.map.value=p.map,e(p.map,d.mapTransform))}function a(d,p){d.dashSize.value=p.dashSize,d.totalSize.value=p.dashSize+p.gapSize,d.scale.value=p.scale}function l(d,p,M,_){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,d.size.value=p.size*M,d.scale.value=_*.5,p.map&&(d.map.value=p.map,e(p.map,d.uvTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,e(p.alphaMap,d.alphaMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest)}function c(d,p){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,d.rotation.value=p.rotation,p.map&&(d.map.value=p.map,e(p.map,d.mapTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,e(p.alphaMap,d.alphaMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest)}function u(d,p){d.specular.value.copy(p.specular),d.shininess.value=Math.max(p.shininess,1e-4)}function h(d,p){p.gradientMap&&(d.gradientMap.value=p.gradientMap)}function f(d,p){d.metalness.value=p.metalness,p.metalnessMap&&(d.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,d.metalnessMapTransform)),d.roughness.value=p.roughness,p.roughnessMap&&(d.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,d.roughnessMapTransform)),t.get(p).envMap&&(d.envMapIntensity.value=p.envMapIntensity)}function m(d,p,M){d.ior.value=p.ior,p.sheen>0&&(d.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),d.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(d.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,d.sheenColorMapTransform)),p.sheenRoughnessMap&&(d.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,d.sheenRoughnessMapTransform))),p.clearcoat>0&&(d.clearcoat.value=p.clearcoat,d.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(d.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,d.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(d.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===xn&&d.clearcoatNormalScale.value.negate())),p.iridescence>0&&(d.iridescence.value=p.iridescence,d.iridescenceIOR.value=p.iridescenceIOR,d.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],d.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(d.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,d.iridescenceMapTransform)),p.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),p.transmission>0&&(d.transmission.value=p.transmission,d.transmissionSamplerMap.value=M.texture,d.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(d.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,d.transmissionMapTransform)),d.thickness.value=p.thickness,p.thicknessMap&&(d.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=p.attenuationDistance,d.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(d.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(d.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=p.specularIntensity,d.specularColor.value.copy(p.specularColor),p.specularColorMap&&(d.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,d.specularColorMapTransform)),p.specularIntensityMap&&(d.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,d.specularIntensityMapTransform))}function g(d,p){p.matcap&&(d.matcap.value=p.matcap)}function x(d,p){let M=t.get(p).light;d.referencePosition.value.setFromMatrixPosition(M.matrixWorld),d.nearDistance.value=M.shadow.camera.near,d.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function N0(n,t,e,i){let s={},r={},o=[],a=e.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(M,_){let b=_.program;i.uniformBlockBinding(M,b)}function c(M,_){let b=s[M.id];b===void 0&&(g(M),b=u(M),s[M.id]=b,M.addEventListener("dispose",d));let R=_.program;i.updateUBOMapping(M,R);let T=t.render.frame;r[M.id]!==T&&(f(M),r[M.id]=T)}function u(M){let _=h();M.__bindingPointIndex=_;let b=n.createBuffer(),R=M.__size,T=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,R,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,b),b}function h(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){let _=s[M.id],b=M.uniforms,R=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let T=0,y=b.length;T<y;T++){let D=Array.isArray(b[T])?b[T]:[b[T]];for(let v=0,S=D.length;v<S;v++){let O=D[v];if(m(O,T,v,R)===!0){let Z=O.__offset,et=Array.isArray(O.value)?O.value:[O.value],I=0;for(let U=0;U<et.length;U++){let J=et[U],j=x(J);typeof J=="number"||typeof J=="boolean"?(O.__data[0]=J,n.bufferSubData(n.UNIFORM_BUFFER,Z+I,O.__data)):J.isMatrix3?(O.__data[0]=J.elements[0],O.__data[1]=J.elements[1],O.__data[2]=J.elements[2],O.__data[3]=0,O.__data[4]=J.elements[3],O.__data[5]=J.elements[4],O.__data[6]=J.elements[5],O.__data[7]=0,O.__data[8]=J.elements[6],O.__data[9]=J.elements[7],O.__data[10]=J.elements[8],O.__data[11]=0):(J.toArray(O.__data,I),I+=j.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,Z,O.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(M,_,b,R){let T=M.value,y=_+"_"+b;if(R[y]===void 0)return typeof T=="number"||typeof T=="boolean"?R[y]=T:R[y]=T.clone(),!0;{let D=R[y];if(typeof T=="number"||typeof T=="boolean"){if(D!==T)return R[y]=T,!0}else if(D.equals(T)===!1)return D.copy(T),!0}return!1}function g(M){let _=M.uniforms,b=0,R=16;for(let y=0,D=_.length;y<D;y++){let v=Array.isArray(_[y])?_[y]:[_[y]];for(let S=0,O=v.length;S<O;S++){let Z=v[S],et=Array.isArray(Z.value)?Z.value:[Z.value];for(let I=0,U=et.length;I<U;I++){let J=et[I],j=x(J),Y=b%R;Y!==0&&R-Y<j.boundary&&(b+=R-Y),Z.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),Z.__offset=b,b+=j.storage}}}let T=b%R;return T>0&&(b+=R-T),M.__size=b,M.__cache={},this}function x(M){let _={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(_.boundary=4,_.storage=4):M.isVector2?(_.boundary=8,_.storage=8):M.isVector3||M.isColor?(_.boundary=16,_.storage=12):M.isVector4?(_.boundary=16,_.storage=16):M.isMatrix3?(_.boundary=48,_.storage=48):M.isMatrix4?(_.boundary=64,_.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),_}function d(M){let _=M.target;_.removeEventListener("dispose",d);let b=o.indexOf(_.__bindingPointIndex);o.splice(b,1),n.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function p(){for(let M in s)n.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var ar=class{constructor(t={}){let{canvas:e=Wu(),context:i=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1}=t;this.isWebGLRenderer=!0;let f;i!==null?f=i.getContextAttributes().alpha:f=o;let m=new Uint32Array(4),g=new Int32Array(4),x=null,d=null,p=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ke,this._useLegacyLights=!1,this.toneMapping=Ai,this.toneMappingExposure=1;let _=this,b=!1,R=0,T=0,y=null,D=-1,v=null,S=new Ye,O=new Ye,Z=null,et=new fe(0),I=0,U=e.width,J=e.height,j=1,Y=null,G=null,rt=new Ye(0,0,U,J),at=new Ye(0,0,U,J),gt=!1,tt=new or,ot=!1,mt=!1,It=null,Ot=new Me,Dt=new ae,Vt=new q,qt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function ce(){return y===null?j:1}let V=i;function de(A,F){for(let $=0;$<A.length;$++){let Q=A[$],W=e.getContext(Q,F);if(W!==null)return W}return null}try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r160"),e.addEventListener("webglcontextlost",xt,!1),e.addEventListener("webglcontextrestored",P,!1),e.addEventListener("webglcontextcreationerror",bt,!1),V===null){let F=["webgl2","webgl","experimental-webgl"];if(_.isWebGL1Renderer===!0&&F.shift(),V=de(F,A),V===null)throw de(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&V instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),V.getShaderPrecisionFormat===void 0&&(V.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let Wt,jt,Pt,oe,$t,C,w,X,ft,lt,dt,Ft,yt,Ct,Xt,ne,ct,ve,ee,Kt,Bt,At,Gt,_e;function pe(){Wt=new tm(V),jt=new Zp(V,Wt,t),Wt.init(jt),At=new D0(V,Wt,jt),Pt=new L0(V,Wt,jt),oe=new im(V),$t=new v0,C=new I0(V,Wt,Pt,$t,jt,At,oe),w=new $p(_),X=new Qp(_),ft=new uf(V,jt),Gt=new Xp(V,Wt,ft,jt),lt=new em(V,ft,oe,Gt),dt=new am(V,lt,ft,oe),ee=new om(V,jt,C),ne=new Jp($t),Ft=new x0(_,w,X,Wt,jt,Gt,ne),yt=new U0(_,$t),Ct=new y0,Xt=new T0(Wt,jt),ve=new qp(_,w,X,Pt,dt,f,l),ct=new C0(_,dt,jt),_e=new N0(V,oe,jt,Pt),Kt=new Yp(V,Wt,oe,jt),Bt=new nm(V,Wt,oe,jt),oe.programs=Ft.programs,_.capabilities=jt,_.extensions=Wt,_.properties=$t,_.renderLists=Ct,_.shadowMap=ct,_.state=Pt,_.info=oe}pe();let ie=new Fa(_,V);this.xr=ie,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let A=Wt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Wt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(A){A!==void 0&&(j=A,this.setSize(U,J,!1))},this.getSize=function(A){return A.set(U,J)},this.setSize=function(A,F,$=!0){if(ie.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=A,J=F,e.width=Math.floor(A*j),e.height=Math.floor(F*j),$===!0&&(e.style.width=A+"px",e.style.height=F+"px"),this.setViewport(0,0,A,F)},this.getDrawingBufferSize=function(A){return A.set(U*j,J*j).floor()},this.setDrawingBufferSize=function(A,F,$){U=A,J=F,j=$,e.width=Math.floor(A*$),e.height=Math.floor(F*$),this.setViewport(0,0,A,F)},this.getCurrentViewport=function(A){return A.copy(S)},this.getViewport=function(A){return A.copy(rt)},this.setViewport=function(A,F,$,Q){A.isVector4?rt.set(A.x,A.y,A.z,A.w):rt.set(A,F,$,Q),Pt.viewport(S.copy(rt).multiplyScalar(j).floor())},this.getScissor=function(A){return A.copy(at)},this.setScissor=function(A,F,$,Q){A.isVector4?at.set(A.x,A.y,A.z,A.w):at.set(A,F,$,Q),Pt.scissor(O.copy(at).multiplyScalar(j).floor())},this.getScissorTest=function(){return gt},this.setScissorTest=function(A){Pt.setScissorTest(gt=A)},this.setOpaqueSort=function(A){Y=A},this.setTransparentSort=function(A){G=A},this.getClearColor=function(A){return A.copy(ve.getClearColor())},this.setClearColor=function(){ve.setClearColor.apply(ve,arguments)},this.getClearAlpha=function(){return ve.getClearAlpha()},this.setClearAlpha=function(){ve.setClearAlpha.apply(ve,arguments)},this.clear=function(A=!0,F=!0,$=!0){let Q=0;if(A){let W=!1;if(y!==null){let Et=y.texture.format;W=Et===rh||Et===sh||Et===ih}if(W){let Et=y.texture.type,Ut=Et===Ri||Et===ei||Et===ac||Et===qi||Et===eh||Et===nh,Yt=ve.getClearColor(),Zt=ve.getClearAlpha(),Lt=Yt.r,Jt=Yt.g,Qt=Yt.b;Ut?(m[0]=Lt,m[1]=Jt,m[2]=Qt,m[3]=Zt,V.clearBufferuiv(V.COLOR,0,m)):(g[0]=Lt,g[1]=Jt,g[2]=Qt,g[3]=Zt,V.clearBufferiv(V.COLOR,0,g))}else Q|=V.COLOR_BUFFER_BIT}F&&(Q|=V.DEPTH_BUFFER_BIT),$&&(Q|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",xt,!1),e.removeEventListener("webglcontextrestored",P,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),Ct.dispose(),Xt.dispose(),$t.dispose(),w.dispose(),X.dispose(),dt.dispose(),Gt.dispose(),_e.dispose(),Ft.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",Je),ie.removeEventListener("sessionend",ye),It&&(It.dispose(),It=null),Ne.stop()};function xt(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function P(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let A=oe.autoReset,F=ct.enabled,$=ct.autoUpdate,Q=ct.needsUpdate,W=ct.type;pe(),oe.autoReset=A,ct.enabled=F,ct.autoUpdate=$,ct.needsUpdate=Q,ct.type=W}function bt(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Mt(A){let F=A.target;F.removeEventListener("dispose",Mt),Ht(F)}function Ht(A){zt(A),$t.remove(A)}function zt(A){let F=$t.get(A).programs;F!==void 0&&(F.forEach(function($){Ft.releaseProgram($)}),A.isShaderMaterial&&Ft.releaseShaderCache(A))}this.renderBufferDirect=function(A,F,$,Q,W,Et){F===null&&(F=qt);let Ut=W.isMesh&&W.matrixWorld.determinant()<0,Yt=os(A,F,$,Q,W);Pt.setMaterial(Q,Ut);let Zt=$.index,Lt=1;if(Q.wireframe===!0){if(Zt=lt.getWireframeAttribute($),Zt===void 0)return;Lt=2}let Jt=$.drawRange,Qt=$.attributes.position,ze=Jt.start*Lt,_n=(Jt.start+Jt.count)*Lt;Et!==null&&(ze=Math.max(ze,Et.start*Lt),_n=Math.min(_n,(Et.start+Et.count)*Lt)),Zt!==null?(ze=Math.max(ze,0),_n=Math.min(_n,Zt.count)):Qt!=null&&(ze=Math.max(ze,0),_n=Math.min(_n,Qt.count));let He=_n-ze;if(He<0||He===1/0)return;Gt.setup(W,Q,Yt,$,Zt);let L,k=Kt;if(Zt!==null&&(L=ft.get(Zt),k=Bt,k.setIndex(L)),W.isMesh)Q.wireframe===!0?(Pt.setLineWidth(Q.wireframeLinewidth*ce()),k.setMode(V.LINES)):k.setMode(V.TRIANGLES);else if(W.isLine){let st=Q.linewidth;st===void 0&&(st=1),Pt.setLineWidth(st*ce()),W.isLineSegments?k.setMode(V.LINES):W.isLineLoop?k.setMode(V.LINE_LOOP):k.setMode(V.LINE_STRIP)}else W.isPoints?k.setMode(V.POINTS):W.isSprite&&k.setMode(V.TRIANGLES);if(W.isBatchedMesh)k.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else if(W.isInstancedMesh)k.renderInstances(ze,He,W.count);else if($.isInstancedBufferGeometry){let st=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,H=Math.min($.instanceCount,st);k.renderInstances(ze,He,H)}else k.render(ze,He)};function Ee(A,F,$){A.transparent===!0&&A.side===Ve&&A.forceSinglePass===!1?(A.side=xn,A.needsUpdate=!0,ss(A,F,$),A.side=Ci,A.needsUpdate=!0,ss(A,F,$),A.side=Ve):ss(A,F,$)}this.compile=function(A,F,$=null){$===null&&($=A),d=Xt.get($),d.init(),M.push(d),$.traverseVisible(function(W){W.isLight&&W.layers.test(F.layers)&&(d.pushLight(W),W.castShadow&&d.pushShadow(W))}),A!==$&&A.traverseVisible(function(W){W.isLight&&W.layers.test(F.layers)&&(d.pushLight(W),W.castShadow&&d.pushShadow(W))}),d.setupLights(_._useLegacyLights);let Q=new Set;return A.traverse(function(W){let Et=W.material;if(Et)if(Array.isArray(Et))for(let Ut=0;Ut<Et.length;Ut++){let Yt=Et[Ut];Ee(Yt,$,W),Q.add(Yt)}else Ee(Et,$,W),Q.add(Et)}),M.pop(),d=null,Q},this.compileAsync=function(A,F,$=null){let Q=this.compile(A,F,$);return new Promise(W=>{function Et(){if(Q.forEach(function(Ut){$t.get(Ut).currentProgram.isReady()&&Q.delete(Ut)}),Q.size===0){W(A);return}setTimeout(Et,10)}Wt.get("KHR_parallel_shader_compile")!==null?Et():setTimeout(Et,10)})};let xe=null;function qe(A){xe&&xe(A)}function Je(){Ne.stop()}function ye(){Ne.start()}let Ne=new dh;Ne.setAnimationLoop(qe),typeof self<"u"&&Ne.setContext(self),this.setAnimationLoop=function(A){xe=A,ie.setAnimationLoop(A),A===null?Ne.stop():Ne.start()},ie.addEventListener("sessionstart",Je),ie.addEventListener("sessionend",ye),this.render=function(A,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(F),F=ie.getCamera()),A.isScene===!0&&A.onBeforeRender(_,A,F,y),d=Xt.get(A,M.length),d.init(),M.push(d),Ot.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),tt.setFromProjectionMatrix(Ot),mt=this.localClippingEnabled,ot=ne.init(this.clippingPlanes,mt),x=Ct.get(A,p.length),x.init(),p.push(x),Sn(A,F,0,_.sortObjects),x.finish(),_.sortObjects===!0&&x.sort(Y,G),this.info.render.frame++,ot===!0&&ne.beginShadows();let $=d.state.shadowsArray;if(ct.render($,A,F),ot===!0&&ne.endShadows(),this.info.autoReset===!0&&this.info.reset(),ve.render(x,A),d.setupLights(_._useLegacyLights),F.isArrayCamera){let Q=F.cameras;for(let W=0,Et=Q.length;W<Et;W++){let Ut=Q[W];Fe(x,A,Ut,Ut.viewport)}}else Fe(x,A,F);y!==null&&(C.updateMultisampleRenderTarget(y),C.updateRenderTargetMipmap(y)),A.isScene===!0&&A.onAfterRender(_,A,F),Gt.resetDefaultState(),D=-1,v=null,M.pop(),M.length>0?d=M[M.length-1]:d=null,p.pop(),p.length>0?x=p[p.length-1]:x=null};function Sn(A,F,$,Q){if(A.visible===!1)return;if(A.layers.test(F.layers)){if(A.isGroup)$=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(F);else if(A.isLight)d.pushLight(A),A.castShadow&&d.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||tt.intersectsSprite(A)){Q&&Vt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Ot);let Ut=dt.update(A),Yt=A.material;Yt.visible&&x.push(A,Ut,Yt,$,Vt.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||tt.intersectsObject(A))){let Ut=dt.update(A),Yt=A.material;if(Q&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Vt.copy(A.boundingSphere.center)):(Ut.boundingSphere===null&&Ut.computeBoundingSphere(),Vt.copy(Ut.boundingSphere.center)),Vt.applyMatrix4(A.matrixWorld).applyMatrix4(Ot)),Array.isArray(Yt)){let Zt=Ut.groups;for(let Lt=0,Jt=Zt.length;Lt<Jt;Lt++){let Qt=Zt[Lt],ze=Yt[Qt.materialIndex];ze&&ze.visible&&x.push(A,Ut,ze,$,Vt.z,Qt)}}else Yt.visible&&x.push(A,Ut,Yt,$,Vt.z,null)}}let Et=A.children;for(let Ut=0,Yt=Et.length;Ut<Yt;Ut++)Sn(Et[Ut],F,$,Q)}function Fe(A,F,$,Q){let W=A.opaque,Et=A.transmissive,Ut=A.transparent;d.setupLightsView($),ot===!0&&ne.setGlobalState(_.clippingPlanes,$),Et.length>0&&qs(W,Et,F,$),Q&&Pt.viewport(S.copy(Q)),W.length>0&&ns(W,F,$),Et.length>0&&ns(Et,F,$),Ut.length>0&&ns(Ut,F,$),Pt.buffers.depth.setTest(!0),Pt.buffers.depth.setMask(!0),Pt.buffers.color.setMask(!0),Pt.setPolygonOffset(!1)}function qs(A,F,$,Q){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;let Et=jt.isWebGL2;It===null&&(It=new Rn(1,1,{generateMipmaps:!0,type:Wt.has("EXT_color_buffer_half_float")?Ii:Ri,minFilter:Li,samples:Et?4:0})),_.getDrawingBufferSize(Dt),Et?It.setSize(Dt.x,Dt.y):It.setSize(Sa(Dt.x),Sa(Dt.y));let Ut=_.getRenderTarget();_.setRenderTarget(It),_.getClearColor(et),I=_.getClearAlpha(),I<1&&_.setClearColor(16777215,.5),_.clear();let Yt=_.toneMapping;_.toneMapping=Ai,ns(A,$,Q),C.updateMultisampleRenderTarget(It),C.updateRenderTargetMipmap(It);let Zt=!1;for(let Lt=0,Jt=F.length;Lt<Jt;Lt++){let Qt=F[Lt],ze=Qt.object,_n=Qt.geometry,He=Qt.material,L=Qt.group;if(He.side===Ve&&ze.layers.test(Q.layers)){let k=He.side;He.side=xn,He.needsUpdate=!0,is(ze,$,Q,_n,He,L),He.side=k,He.needsUpdate=!0,Zt=!0}}Zt===!0&&(C.updateMultisampleRenderTarget(It),C.updateRenderTargetMipmap(It)),_.setRenderTarget(Ut),_.setClearColor(et,I),_.toneMapping=Yt}function ns(A,F,$){let Q=F.isScene===!0?F.overrideMaterial:null;for(let W=0,Et=A.length;W<Et;W++){let Ut=A[W],Yt=Ut.object,Zt=Ut.geometry,Lt=Q===null?Ut.material:Q,Jt=Ut.group;Yt.layers.test($.layers)&&is(Yt,F,$,Zt,Lt,Jt)}}function is(A,F,$,Q,W,Et){A.onBeforeRender(_,F,$,Q,W,Et),A.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),W.onBeforeRender(_,F,$,Q,A,Et),W.transparent===!0&&W.side===Ve&&W.forceSinglePass===!1?(W.side=xn,W.needsUpdate=!0,_.renderBufferDirect($,F,Q,W,A,Et),W.side=Ci,W.needsUpdate=!0,_.renderBufferDirect($,F,Q,W,A,Et),W.side=Ve):_.renderBufferDirect($,F,Q,W,A,Et),A.onAfterRender(_,F,$,Q,W,Et)}function ss(A,F,$){F.isScene!==!0&&(F=qt);let Q=$t.get(A),W=d.state.lights,Et=d.state.shadowsArray,Ut=W.state.version,Yt=Ft.getParameters(A,W.state,Et,F,$),Zt=Ft.getProgramCacheKey(Yt),Lt=Q.programs;Q.environment=A.isMeshStandardMaterial?F.environment:null,Q.fog=F.fog,Q.envMap=(A.isMeshStandardMaterial?X:w).get(A.envMap||Q.environment),Lt===void 0&&(A.addEventListener("dispose",Mt),Lt=new Map,Q.programs=Lt);let Jt=Lt.get(Zt);if(Jt!==void 0){if(Q.currentProgram===Jt&&Q.lightsStateVersion===Ut)return xi(A,Yt),Jt}else Yt.uniforms=Ft.getUniforms(A),A.onBuild($,Yt,_),A.onBeforeCompile(Yt,_),Jt=Ft.acquireProgram(Yt,Zt),Lt.set(Zt,Jt),Q.uniforms=Yt.uniforms;let Qt=Q.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Qt.clippingPlanes=ne.uniform),xi(A,Yt),Q.needsLights=as(A),Q.lightsStateVersion=Ut,Q.needsLights&&(Qt.ambientLightColor.value=W.state.ambient,Qt.lightProbe.value=W.state.probe,Qt.directionalLights.value=W.state.directional,Qt.directionalLightShadows.value=W.state.directionalShadow,Qt.spotLights.value=W.state.spot,Qt.spotLightShadows.value=W.state.spotShadow,Qt.rectAreaLights.value=W.state.rectArea,Qt.ltc_1.value=W.state.rectAreaLTC1,Qt.ltc_2.value=W.state.rectAreaLTC2,Qt.pointLights.value=W.state.point,Qt.pointLightShadows.value=W.state.pointShadow,Qt.hemisphereLights.value=W.state.hemi,Qt.directionalShadowMap.value=W.state.directionalShadowMap,Qt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Qt.spotShadowMap.value=W.state.spotShadowMap,Qt.spotLightMatrix.value=W.state.spotLightMatrix,Qt.spotLightMap.value=W.state.spotLightMap,Qt.pointShadowMap.value=W.state.pointShadowMap,Qt.pointShadowMatrix.value=W.state.pointShadowMatrix),Q.currentProgram=Jt,Q.uniformsList=null,Jt}function rs(A){if(A.uniformsList===null){let F=A.currentProgram.getUniforms();A.uniformsList=Ps.seqWithValue(F.seq,A.uniforms)}return A.uniformsList}function xi(A,F){let $=$t.get(A);$.outputColorSpace=F.outputColorSpace,$.batching=F.batching,$.instancing=F.instancing,$.instancingColor=F.instancingColor,$.skinning=F.skinning,$.morphTargets=F.morphTargets,$.morphNormals=F.morphNormals,$.morphColors=F.morphColors,$.morphTargetsCount=F.morphTargetsCount,$.numClippingPlanes=F.numClippingPlanes,$.numIntersection=F.numClipIntersection,$.vertexAlphas=F.vertexAlphas,$.vertexTangents=F.vertexTangents,$.toneMapping=F.toneMapping}function os(A,F,$,Q,W){F.isScene!==!0&&(F=qt),C.resetTextureUnits();let Et=F.fog,Ut=Q.isMeshStandardMaterial?F.environment:null,Yt=y===null?_.outputColorSpace:y.isXRRenderTarget===!0?y.texture.colorSpace:pi,Zt=(Q.isMeshStandardMaterial?X:w).get(Q.envMap||Ut),Lt=Q.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Jt=!!$.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Qt=!!$.morphAttributes.position,ze=!!$.morphAttributes.normal,_n=!!$.morphAttributes.color,He=Ai;Q.toneMapped&&(y===null||y.isXRRenderTarget===!0)&&(He=_.toneMapping);let L=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,k=L!==void 0?L.length:0,st=$t.get(Q),H=d.state.lights;if(ot===!0&&(mt===!0||A!==v)){let vt=A===v&&Q.id===D;ne.setState(Q,A,vt)}let K=!1;Q.version===st.__version?(st.needsLights&&st.lightsStateVersion!==H.state.version||st.outputColorSpace!==Yt||W.isBatchedMesh&&st.batching===!1||!W.isBatchedMesh&&st.batching===!0||W.isInstancedMesh&&st.instancing===!1||!W.isInstancedMesh&&st.instancing===!0||W.isSkinnedMesh&&st.skinning===!1||!W.isSkinnedMesh&&st.skinning===!0||W.isInstancedMesh&&st.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&st.instancingColor===!1&&W.instanceColor!==null||st.envMap!==Zt||Q.fog===!0&&st.fog!==Et||st.numClippingPlanes!==void 0&&(st.numClippingPlanes!==ne.numPlanes||st.numIntersection!==ne.numIntersection)||st.vertexAlphas!==Lt||st.vertexTangents!==Jt||st.morphTargets!==Qt||st.morphNormals!==ze||st.morphColors!==_n||st.toneMapping!==He||jt.isWebGL2===!0&&st.morphTargetsCount!==k)&&(K=!0):(K=!0,st.__version=Q.version);let B=st.currentProgram;K===!0&&(B=ss(Q,F,W));let ht=!1,z=!1,it=!1,ut=B.getUniforms(),nt=st.uniforms;if(Pt.useProgram(B.program)&&(ht=!0,z=!0,it=!0),Q.id!==D&&(D=Q.id,z=!0),ht||v!==A){ut.setValue(V,"projectionMatrix",A.projectionMatrix),ut.setValue(V,"viewMatrix",A.matrixWorldInverse);let vt=ut.map.cameraPosition;vt!==void 0&&vt.setValue(V,Vt.setFromMatrixPosition(A.matrixWorld)),jt.logarithmicDepthBuffer&&ut.setValue(V,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&ut.setValue(V,"isOrthographic",A.isOrthographicCamera===!0),v!==A&&(v=A,z=!0,it=!0)}if(W.isSkinnedMesh){ut.setOptional(V,W,"bindMatrix"),ut.setOptional(V,W,"bindMatrixInverse");let vt=W.skeleton;vt&&(jt.floatVertexTextures?(vt.boneTexture===null&&vt.computeBoneTexture(),ut.setValue(V,"boneTexture",vt.boneTexture,C)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}W.isBatchedMesh&&(ut.setOptional(V,W,"batchingTexture"),ut.setValue(V,"batchingTexture",W._matricesTexture,C));let pt=$.morphAttributes;if((pt.position!==void 0||pt.normal!==void 0||pt.color!==void 0&&jt.isWebGL2===!0)&&ee.update(W,$,B),(z||st.receiveShadow!==W.receiveShadow)&&(st.receiveShadow=W.receiveShadow,ut.setValue(V,"receiveShadow",W.receiveShadow)),Q.isMeshGouraudMaterial&&Q.envMap!==null&&(nt.envMap.value=Zt,nt.flipEnvMap.value=Zt.isCubeTexture&&Zt.isRenderTargetTexture===!1?-1:1),z&&(ut.setValue(V,"toneMappingExposure",_.toneMappingExposure),st.needsLights&&Xs(nt,it),Et&&Q.fog===!0&&yt.refreshFogUniforms(nt,Et),yt.refreshMaterialUniforms(nt,Q,j,J,It),Ps.upload(V,rs(st),nt,C)),Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(Ps.upload(V,rs(st),nt,C),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&ut.setValue(V,"center",W.center),ut.setValue(V,"modelViewMatrix",W.modelViewMatrix),ut.setValue(V,"normalMatrix",W.normalMatrix),ut.setValue(V,"modelMatrix",W.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){let vt=Q.uniformsGroups;for(let te=0,Rt=vt.length;te<Rt;te++)if(jt.isWebGL2){let St=vt[te];_e.update(St,B),_e.bind(St,B)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return B}function Xs(A,F){A.ambientLightColor.needsUpdate=F,A.lightProbe.needsUpdate=F,A.directionalLights.needsUpdate=F,A.directionalLightShadows.needsUpdate=F,A.pointLights.needsUpdate=F,A.pointLightShadows.needsUpdate=F,A.spotLights.needsUpdate=F,A.spotLightShadows.needsUpdate=F,A.rectAreaLights.needsUpdate=F,A.hemisphereLights.needsUpdate=F}function as(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return y},this.setRenderTargetTextures=function(A,F,$){$t.get(A.texture).__webglTexture=F,$t.get(A.depthTexture).__webglTexture=$;let Q=$t.get(A);Q.__hasExternalTextures=!0,Q.__hasExternalTextures&&(Q.__autoAllocateDepthBuffer=$===void 0,Q.__autoAllocateDepthBuffer||Wt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Q.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(A,F){let $=$t.get(A);$.__webglFramebuffer=F,$.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(A,F=0,$=0){y=A,R=F,T=$;let Q=!0,W=null,Et=!1,Ut=!1;if(A){let Zt=$t.get(A);Zt.__useDefaultFramebuffer!==void 0?(Pt.bindFramebuffer(V.FRAMEBUFFER,null),Q=!1):Zt.__webglFramebuffer===void 0?C.setupRenderTarget(A):Zt.__hasExternalTextures&&C.rebindTextures(A,$t.get(A.texture).__webglTexture,$t.get(A.depthTexture).__webglTexture);let Lt=A.texture;(Lt.isData3DTexture||Lt.isDataArrayTexture||Lt.isCompressedArrayTexture)&&(Ut=!0);let Jt=$t.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Jt[F])?W=Jt[F][$]:W=Jt[F],Et=!0):jt.isWebGL2&&A.samples>0&&C.useMultisampledRTT(A)===!1?W=$t.get(A).__webglMultisampledFramebuffer:Array.isArray(Jt)?W=Jt[$]:W=Jt,S.copy(A.viewport),O.copy(A.scissor),Z=A.scissorTest}else S.copy(rt).multiplyScalar(j).floor(),O.copy(at).multiplyScalar(j).floor(),Z=gt;if(Pt.bindFramebuffer(V.FRAMEBUFFER,W)&&jt.drawBuffers&&Q&&Pt.drawBuffers(A,W),Pt.viewport(S),Pt.scissor(O),Pt.setScissorTest(Z),Et){let Zt=$t.get(A.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+F,Zt.__webglTexture,$)}else if(Ut){let Zt=$t.get(A.texture),Lt=F||0;V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,Zt.__webglTexture,$||0,Lt)}D=-1},this.readRenderTargetPixels=function(A,F,$,Q,W,Et,Ut){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Yt=$t.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ut!==void 0&&(Yt=Yt[Ut]),Yt){Pt.bindFramebuffer(V.FRAMEBUFFER,Yt);try{let Zt=A.texture,Lt=Zt.format,Jt=Zt.type;if(Lt!==Zn&&At.convert(Lt)!==V.getParameter(V.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Qt=Jt===Ii&&(Wt.has("EXT_color_buffer_half_float")||jt.isWebGL2&&Wt.has("EXT_color_buffer_float"));if(Jt!==Ri&&At.convert(Jt)!==V.getParameter(V.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Jt===Ei&&(jt.isWebGL2||Wt.has("OES_texture_float")||Wt.has("WEBGL_color_buffer_float")))&&!Qt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=A.width-Q&&$>=0&&$<=A.height-W&&V.readPixels(F,$,Q,W,At.convert(Lt),At.convert(Jt),Et)}finally{let Zt=y!==null?$t.get(y).__webglFramebuffer:null;Pt.bindFramebuffer(V.FRAMEBUFFER,Zt)}}},this.copyFramebufferToTexture=function(A,F,$=0){let Q=Math.pow(2,-$),W=Math.floor(F.image.width*Q),Et=Math.floor(F.image.height*Q);C.setTexture2D(F,0),V.copyTexSubImage2D(V.TEXTURE_2D,$,0,0,A.x,A.y,W,Et),Pt.unbindTexture()},this.copyTextureToTexture=function(A,F,$,Q=0){let W=F.image.width,Et=F.image.height,Ut=At.convert($.format),Yt=At.convert($.type);C.setTexture2D($,0),V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,$.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,$.unpackAlignment),F.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,Q,A.x,A.y,W,Et,Ut,Yt,F.image.data):F.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,Q,A.x,A.y,F.mipmaps[0].width,F.mipmaps[0].height,Ut,F.mipmaps[0].data):V.texSubImage2D(V.TEXTURE_2D,Q,A.x,A.y,Ut,Yt,F.image),Q===0&&$.generateMipmaps&&V.generateMipmap(V.TEXTURE_2D),Pt.unbindTexture()},this.copyTextureToTexture3D=function(A,F,$,Q,W=0){if(_.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Et=A.max.x-A.min.x+1,Ut=A.max.y-A.min.y+1,Yt=A.max.z-A.min.z+1,Zt=At.convert(Q.format),Lt=At.convert(Q.type),Jt;if(Q.isData3DTexture)C.setTexture3D(Q,0),Jt=V.TEXTURE_3D;else if(Q.isDataArrayTexture||Q.isCompressedArrayTexture)C.setTexture2DArray(Q,0),Jt=V.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,Q.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,Q.unpackAlignment);let Qt=V.getParameter(V.UNPACK_ROW_LENGTH),ze=V.getParameter(V.UNPACK_IMAGE_HEIGHT),_n=V.getParameter(V.UNPACK_SKIP_PIXELS),He=V.getParameter(V.UNPACK_SKIP_ROWS),L=V.getParameter(V.UNPACK_SKIP_IMAGES),k=$.isCompressedTexture?$.mipmaps[W]:$.image;V.pixelStorei(V.UNPACK_ROW_LENGTH,k.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,k.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,A.min.x),V.pixelStorei(V.UNPACK_SKIP_ROWS,A.min.y),V.pixelStorei(V.UNPACK_SKIP_IMAGES,A.min.z),$.isDataTexture||$.isData3DTexture?V.texSubImage3D(Jt,W,F.x,F.y,F.z,Et,Ut,Yt,Zt,Lt,k.data):$.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),V.compressedTexSubImage3D(Jt,W,F.x,F.y,F.z,Et,Ut,Yt,Zt,k.data)):V.texSubImage3D(Jt,W,F.x,F.y,F.z,Et,Ut,Yt,Zt,Lt,k),V.pixelStorei(V.UNPACK_ROW_LENGTH,Qt),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,ze),V.pixelStorei(V.UNPACK_SKIP_PIXELS,_n),V.pixelStorei(V.UNPACK_SKIP_ROWS,He),V.pixelStorei(V.UNPACK_SKIP_IMAGES,L),W===0&&Q.generateMipmaps&&V.generateMipmap(Jt),Pt.unbindTexture()},this.initTexture=function(A){A.isCubeTexture?C.setTextureCube(A,0):A.isData3DTexture?C.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?C.setTexture2DArray(A,0):C.setTexture2D(A,0),Pt.unbindTexture()},this.resetState=function(){R=0,T=0,y=null,Pt.reset(),Gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===cc?"display-p3":"srgb",e.unpackColorSpace=Te.workingColorSpace===Ro?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Ke?Yi:ah}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===Yi?Ke:pi}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},za=class extends ar{};za.prototype.isWebGL1Renderer=!0;var Hs=class extends Mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}};var vo=class extends kn{constructor(t=null,e=1,i=1,s,r,o,a,l,c=un,u=un,h,f){super(null,o,a,l,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var _o=class extends sn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ts=new Me,Wl=new Me,Yr=[],Gl=new mi,O0=new Me,tr=new Ie,er=new ni,yo=class extends Ie{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new _o(new Float32Array(i*16),16),this.instanceColor=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,O0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new mi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ts),Gl.copy(t.boundingBox).applyMatrix4(Ts),this.boundingBox.union(Gl)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ni),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ts),er.copy(t.boundingSphere).applyMatrix4(Ts),this.boundingSphere.union(er)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}raycast(t,e){let i=this.matrixWorld,s=this.count;if(tr.geometry=this.geometry,tr.material=this.material,tr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),er.copy(this.boundingSphere),er.applyMatrix4(i),t.ray.intersectsSphere(er)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ts),Wl.multiplyMatrices(i,Ts),tr.matrixWorld=Wl,tr.raycast(t,Yr);for(let o=0,a=Yr.length;o<a;o++){let l=Yr[o];l.instanceId=r,l.object=this,e.push(l)}Yr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new _o(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var Ba=class extends Ji{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new fe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ql=new Me,ka=new ho,Zr=new ni,Jr=new q,cr=class extends Mn{constructor(t=new De,e=new Ba){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Zr.copy(i.boundingSphere),Zr.applyMatrix4(s),Zr.radius+=r,t.ray.intersectsSphere(Zr)===!1)return;ql.copy(s).invert(),ka.copy(t.ray).applyMatrix4(ql);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,h=i.attributes.position;if(c!==null){let f=Math.max(0,o.start),m=Math.min(c.count,o.start+o.count);for(let g=f,x=m;g<x;g++){let d=c.getX(g);Jr.fromBufferAttribute(h,d),Xl(Jr,d,l,s,t,e,this)}}else{let f=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let g=f,x=m;g<x;g++)Jr.fromBufferAttribute(h,g),Xl(Jr,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Xl(n,t,e,i,s,r,o){let a=ka.distanceSqToPoint(n);if(a<e){let l=new q;ka.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,object:o})}}var Ha=class n extends De{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),u(),this.setAttribute("position",new ge(r,3)),this.setAttribute("normal",new ge(r.slice(),3)),this.setAttribute("uv",new ge(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let _=new q,b=new q,R=new q;for(let T=0;T<e.length;T+=3)m(e[T+0],_),m(e[T+1],b),m(e[T+2],R),l(_,b,R,M)}function l(M,_,b,R){let T=R+1,y=[];for(let D=0;D<=T;D++){y[D]=[];let v=M.clone().lerp(b,D/T),S=_.clone().lerp(b,D/T),O=T-D;for(let Z=0;Z<=O;Z++)Z===0&&D===T?y[D][Z]=v:y[D][Z]=v.clone().lerp(S,Z/O)}for(let D=0;D<T;D++)for(let v=0;v<2*(T-D)-1;v++){let S=Math.floor(v/2);v%2===0?(f(y[D][S+1]),f(y[D+1][S]),f(y[D][S])):(f(y[D][S+1]),f(y[D+1][S+1]),f(y[D+1][S]))}}function c(M){let _=new q;for(let b=0;b<r.length;b+=3)_.x=r[b+0],_.y=r[b+1],_.z=r[b+2],_.normalize().multiplyScalar(M),r[b+0]=_.x,r[b+1]=_.y,r[b+2]=_.z}function u(){let M=new q;for(let _=0;_<r.length;_+=3){M.x=r[_+0],M.y=r[_+1],M.z=r[_+2];let b=d(M)/2/Math.PI+.5,R=p(M)/Math.PI+.5;o.push(b,1-R)}g(),h()}function h(){for(let M=0;M<o.length;M+=6){let _=o[M+0],b=o[M+2],R=o[M+4],T=Math.max(_,b,R),y=Math.min(_,b,R);T>.9&&y<.1&&(_<.2&&(o[M+0]+=1),b<.2&&(o[M+2]+=1),R<.2&&(o[M+4]+=1))}}function f(M){r.push(M.x,M.y,M.z)}function m(M,_){let b=M*3;_.x=t[b+0],_.y=t[b+1],_.z=t[b+2]}function g(){let M=new q,_=new q,b=new q,R=new q,T=new ae,y=new ae,D=new ae;for(let v=0,S=0;v<r.length;v+=9,S+=6){M.set(r[v+0],r[v+1],r[v+2]),_.set(r[v+3],r[v+4],r[v+5]),b.set(r[v+6],r[v+7],r[v+8]),T.set(o[S+0],o[S+1]),y.set(o[S+2],o[S+3]),D.set(o[S+4],o[S+5]),R.copy(M).add(_).add(b).divideScalar(3);let O=d(R);x(T,S+0,M,O),x(y,S+2,_,O),x(D,S+4,b,O)}}function x(M,_,b,R){R<0&&M.x===1&&(o[_]=M.x-1),b.x===0&&b.z===0&&(o[_]=R/2/Math.PI+.5)}function d(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}};var F0={triangulate:function(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=_h(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,u,h,f,m;if(i&&(r=V0(n,t,r,e)),n.length>80*e){a=c=n[0],l=u=n[1];for(let g=e;g<s;g+=e)h=n[g],f=n[g+1],h<a&&(a=h),f<l&&(l=f),h>c&&(c=h),f>u&&(u=f);m=Math.max(c-a,u-l),m=m!==0?32767/m:0}return lr(r,o,e,a,l,m,0),o}};function _h(n,t,e,i,s){let r,o;if(s===Q0(n,t,e,i)>0)for(r=t;r<e;r+=i)o=Yl(r,n[r],n[r+1],o);else for(r=e-i;r>=t;r-=i)o=Yl(r,n[r],n[r+1],o);return o&&Lo(o,o.next)&&(ur(o),o=o.next),o}function Ki(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Lo(e,e.next)||ke(e.prev,e,e.next)===0)){if(ur(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function lr(n,t,e,i,s,r,o){if(!n)return;!o&&r&&Y0(n,i,s,r);let a=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,r?B0(n,i,s,r):z0(n)){t.push(l.i/e|0),t.push(n.i/e|0),t.push(c.i/e|0),ur(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=k0(Ki(n),t,e),lr(n,t,e,i,s,r,2)):o===2&&H0(n,t,e,i,s,r):lr(Ki(n),t,e,i,s,r,1);break}}}function z0(n){let t=n.prev,e=n,i=n.next;if(ke(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,u=s<r?s<o?s:o:r<o?r:o,h=a<l?a<c?a:c:l<c?l:c,f=s>r?s>o?s:o:r>o?r:o,m=a>l?a>c?a:c:l>c?l:c,g=i.next;for(;g!==t;){if(g.x>=u&&g.x<=f&&g.y>=h&&g.y<=m&&Ls(s,a,r,l,o,c,g.x,g.y)&&ke(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function B0(n,t,e,i){let s=n.prev,r=n,o=n.next;if(ke(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,u=s.y,h=r.y,f=o.y,m=a<l?a<c?a:c:l<c?l:c,g=u<h?u<f?u:f:h<f?h:f,x=a>l?a>c?a:c:l>c?l:c,d=u>h?u>f?u:f:h>f?h:f,p=Va(m,g,t,e,i),M=Va(x,d,t,e,i),_=n.prevZ,b=n.nextZ;for(;_&&_.z>=p&&b&&b.z<=M;){if(_.x>=m&&_.x<=x&&_.y>=g&&_.y<=d&&_!==s&&_!==o&&Ls(a,u,l,h,c,f,_.x,_.y)&&ke(_.prev,_,_.next)>=0||(_=_.prevZ,b.x>=m&&b.x<=x&&b.y>=g&&b.y<=d&&b!==s&&b!==o&&Ls(a,u,l,h,c,f,b.x,b.y)&&ke(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;_&&_.z>=p;){if(_.x>=m&&_.x<=x&&_.y>=g&&_.y<=d&&_!==s&&_!==o&&Ls(a,u,l,h,c,f,_.x,_.y)&&ke(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;b&&b.z<=M;){if(b.x>=m&&b.x<=x&&b.y>=g&&b.y<=d&&b!==s&&b!==o&&Ls(a,u,l,h,c,f,b.x,b.y)&&ke(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function k0(n,t,e){let i=n;do{let s=i.prev,r=i.next.next;!Lo(s,r)&&yh(s,i,i.next,r)&&hr(s,r)&&hr(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),ur(i),ur(i.next),i=n=r),i=i.next}while(i!==n);return Ki(i)}function H0(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&$0(o,a)){let l=bh(o,a);o=Ki(o,o.next),l=Ki(l,l.next),lr(o,t,e,i,s,r,0),lr(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function V0(n,t,e,i){let s=[],r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=_h(n,a,l,i,!1),c===c.next&&(c.steiner=!0),s.push(J0(c));for(s.sort(W0),r=0;r<s.length;r++)e=G0(s[r],e);return e}function W0(n,t){return n.x-t.x}function G0(n,t){let e=q0(n,t);if(!e)return t;let i=bh(e,n);return Ki(i,i.next),Ki(e,e.next)}function q0(n,t){let e=t,i=-1/0,s,r=n.x,o=n.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let f=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>i&&(i=f,s=e.x<e.next.x?e:e.next,f===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,c=s.y,u=1/0,h;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&Ls(o<c?r:i,o,l,c,o<c?i:r,o,e.x,e.y)&&(h=Math.abs(o-e.y)/(r-e.x),hr(e,n)&&(h<u||h===u&&(e.x>s.x||e.x===s.x&&X0(s,e)))&&(s=e,u=h)),e=e.next;while(e!==a);return s}function X0(n,t){return ke(n.prev,n,t.prev)<0&&ke(t.next,n,n.next)<0}function Y0(n,t,e,i){let s=n;do s.z===0&&(s.z=Va(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Z0(s)}function Z0(n){let t,e,i,s,r,o,a,l,c=1;do{for(e=n,n=null,r=null,o=0;e;){for(o++,i=e,a=0,t=0;t<c&&(a++,i=i.nextZ,!!i);t++);for(l=c;a>0||l>0&&i;)a!==0&&(l===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,a--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,c*=2}while(o>1);return n}function Va(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function J0(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Ls(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function $0(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!K0(n,t)&&(hr(n,t)&&hr(t,n)&&j0(n,t)&&(ke(n.prev,n,t.prev)||ke(n,t.prev,t))||Lo(n,t)&&ke(n.prev,n,n.next)>0&&ke(t.prev,t,t.next)>0)}function ke(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Lo(n,t){return n.x===t.x&&n.y===t.y}function yh(n,t,e,i){let s=Kr(ke(n,t,e)),r=Kr(ke(n,t,i)),o=Kr(ke(e,i,n)),a=Kr(ke(e,i,t));return!!(s!==r&&o!==a||s===0&&$r(n,e,t)||r===0&&$r(n,i,t)||o===0&&$r(e,n,i)||a===0&&$r(e,t,i))}function $r(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Kr(n){return n>0?1:n<0?-1:0}function K0(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&yh(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function hr(n,t){return ke(n.prev,n,n.next)<0?ke(n,t,n.next)>=0&&ke(n,n.prev,t)>=0:ke(n,t,n.prev)<0||ke(n,n.next,t)<0}function j0(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function bh(n,t){let e=new Wa(n.i,n.x,n.y),i=new Wa(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Yl(n,t,e,i){let s=new Wa(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function ur(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Wa(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Q0(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var bo=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Zl(t),Jl(i,t);let o=t.length;e.forEach(Zl);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Jl(i,e[l]);let a=F0.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Zl(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Jl(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Mo=class n extends Ha{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var So=class n extends De{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new q,f=new q,m=[],g=[],x=[],d=[];for(let p=0;p<=i;p++){let M=[],_=p/i,b=0;p===0&&o===0?b=.5/e:p===i&&l===Math.PI&&(b=-.5/e);for(let R=0;R<=e;R++){let T=R/e;h.x=-t*Math.cos(s+T*r)*Math.sin(o+_*a),h.y=t*Math.cos(o+_*a),h.z=t*Math.sin(s+T*r)*Math.sin(o+_*a),g.push(h.x,h.y,h.z),f.copy(h).normalize(),x.push(f.x,f.y,f.z),d.push(T+b,1-_),M.push(c++)}u.push(M)}for(let p=0;p<i;p++)for(let M=0;M<e;M++){let _=u[p][M+1],b=u[p][M],R=u[p+1][M],T=u[p+1][M+1];(p!==0||o>0)&&m.push(_,b,T),(p!==i-1||l<Math.PI)&&m.push(b,R,T)}this.setIndex(m),this.setAttribute("position",new ge(g,3)),this.setAttribute("normal",new ge(x,3)),this.setAttribute("uv",new ge(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function jr(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function tg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Vs=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ga=class extends Vs{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Qc,endingEnd:Qc}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case tl:r=t,a=2*e-i;break;case el:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case tl:o=t,l=2*i-e;break;case el:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,m=this._weightNext,g=(i-e)/(s-e),x=g*g,d=x*g,p=-f*d+2*f*x-f*g,M=(1+f)*d+(-1.5-2*f)*x+(-.5+f)*g+1,_=(-1-m)*d+(1.5+m)*x+.5*g,b=m*d-m*x;for(let R=0;R!==a;++R)r[R]=p*o[u+R]+M*o[c+R]+_*o[l+R]+b*o[h+R];return r}},qa=class extends Vs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(i-e)/(s-e),h=1-u;for(let f=0;f!==a;++f)r[f]=o[c+f]*h+o[l+f]*u;return r}},Xa=class extends Vs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},$n=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=jr(e,this.TimeBufferType),this.values=jr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:jr(t.times,Array),values:jr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Xa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new qa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ga(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case to:e=this.InterpolantFactoryMethodDiscrete;break;case eo:e=this.InterpolantFactoryMethodLinear;break;case Go:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return to;case this.InterpolantFactoryMethodLinear:return eo;case this.InterpolantFactoryMethodSmooth:return Go}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&tg(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Go,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(s)l=!0;else{let h=a*i,f=h-i,m=h+i;for(let g=0;g!==i;++g){let x=e[h+g];if(x!==e[f+g]||x!==e[m+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let h=a*i,f=o*i;for(let m=0;m!==i;++m)e[f+m]=e[h+m]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};$n.prototype.TimeBufferType=Float32Array;$n.prototype.ValueBufferType=Float32Array;$n.prototype.DefaultInterpolation=eo;var ji=class extends $n{};ji.prototype.ValueTypeName="bool";ji.prototype.ValueBufferType=Array;ji.prototype.DefaultInterpolation=to;ji.prototype.InterpolantFactoryMethodLinear=void 0;ji.prototype.InterpolantFactoryMethodSmooth=void 0;var Ya=class extends $n{};Ya.prototype.ValueTypeName="color";var Za=class extends $n{};Za.prototype.ValueTypeName="number";var Ja=class extends Vs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let u=c+a;c!==u;c+=4)Jn.slerpFlat(r,0,o,c-a,o,c,l);return r}},fr=class extends $n{InterpolantFactoryMethodLinear(t){return new Ja(this.times,this.values,this.getValueSize(),t)}};fr.prototype.ValueTypeName="quaternion";fr.prototype.DefaultInterpolation=eo;fr.prototype.InterpolantFactoryMethodSmooth=void 0;var Qi=class extends $n{};Qi.prototype.ValueTypeName="string";Qi.prototype.ValueBufferType=Array;Qi.prototype.DefaultInterpolation=to;Qi.prototype.InterpolantFactoryMethodLinear=void 0;Qi.prototype.InterpolantFactoryMethodSmooth=void 0;var $a=class extends $n{};$a.prototype.ValueTypeName="vector";var Ka=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let m=c[h],g=c[h+1];if(m.global&&(m.lastIndex=0),m.test(u))return g}return null}}},eg=new Ka,ja=class{constructor(t){this.manager=t!==void 0?t:eg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};ja.DEFAULT_MATERIAL_NAME="__DEFAULT";var Qa=class extends Mn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new fe(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}};var ma=new Me,$l=new q,Kl=new q,tc=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ae(512,512),this.map=null,this.mapPass=null,this.matrix=new Me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new or,this._frameExtents=new ae(1,1),this._viewportCount=1,this._viewports=[new Ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;$l.setFromMatrixPosition(t.matrixWorld),e.position.copy($l),Kl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Kl),e.updateMatrixWorld(),ma.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ma),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(ma)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var ec=class extends tc{constructor(){super(new $i(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},wo=class extends Qa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Mn.DEFAULT_UP),this.updateMatrix(),this.target=new Mn,this.shadow=new ec}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Eo=class extends De{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var hc="\\[\\]\\.:\\/",ng=new RegExp("["+hc+"]","g"),uc="[^"+hc+"]",ig="[^"+hc.replace("\\.","")+"]",sg=/((?:WC+[\/:])*)/.source.replace("WC",uc),rg=/(WCOD+)?/.source.replace("WCOD",ig),og=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",uc),ag=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",uc),cg=new RegExp("^"+sg+rg+og+ag+"$"),lg=["material","materials","bones","map"],nc=class{constructor(t,e,i){let s=i||Oe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Oe=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ng,"")}static parseTrackName(t){let e=cg.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);lg.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Oe.Composite=nc;Oe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Oe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Oe.prototype.GetterByBindingType=[Oe.prototype._getValue_direct,Oe.prototype._getValue_array,Oe.prototype._getValue_arrayElement,Oe.prototype._getValue_toArray];Oe.prototype.SetterByBindingTypeAndVersioning=[[Oe.prototype._setValue_direct,Oe.prototype._setValue_direct_setNeedsUpdate,Oe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_array,Oe.prototype._setValue_array_setNeedsUpdate,Oe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_arrayElement,Oe.prototype._setValue_arrayElement_setNeedsUpdate,Oe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_fromArray,Oe.prototype._setValue_fromArray_setNeedsUpdate,Oe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Pg=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var fc=n=>(n/=255,n<=.04045?n/12.92:Math.pow((n+.055)/1.055,2.4)),E=n=>[fc(parseInt(n.slice(1,3),16)),fc(parseInt(n.slice(3,5),16)),fc(parseInt(n.slice(5,7),16))],Se=(n,t)=>[n[0]*t,n[1]*t,n[2]*t],ug=(n,t,e)=>n.map((i,s)=>i+(t[s]-i)*e);var mr=n=>()=>{n|=0,n=n+1831565813|0;let t=Math.imul(n^n>>>15,1|n);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},Mh=n=>{let t=2166136261;for(let e of String(n))t=Math.imul(t^e.charCodeAt(0),16777619);return t>>>0},Sh=[["#a9713f","#6d4022"],["#8a5630","#4a2a18"],["#b98a55","#83552c"],["#6f4427","#3c2315"],["#9c5f36","#5a2f1b"]],wh=[["#6f7f5c","#c9b98c","#b0683c"],["#9c4f35","#d8c39a","#3f5a63"],["#40566a","#d9cdb4","#b98638"],["#b6853a","#e4d8bd","#5c4a3a"],["#8d8372","#a6543a","#3d5249"],["#5b4a5c","#cbb7a0","#a4783c"],["#4f6b66","#d6c4a6","#a85a3c"]],dc=["#ece5d6","#e2ddd2","#f1ede3","#dcd3c1"],Uo=["#7c2f28","#2f4a43","#30415c","#b08a3f","#6a4a34","#d8cdb2","#4e5b3b","#8d5a3a","#26282c","#94473a"],vn=class{constructor(t){this.FT=t,this.p=[],this.n=[],this.c=[],this.k=[],this.at()}at(t=(i,s)=>[i,s],e=0){this.f=t,this.y0=e;let i=t(0,0),s=t(1,0),r=t(0,1);return this.m=[s[0]-i[0],s[1]-i[1],r[0]-i[0],r[1]-i[1]],this}v(t,e,i,s,r,o,a,l){let c=this.f(t,i),u=this.FT,h=this.m;this.p.push(c[0]*u,(e+this.y0)*u,-c[1]*u),this.n.push(h[0]*s+h[2]*o,r,-(h[1]*s+h[3]*o)),this.c.push(a[0],a[1],a[2]),this.k.push(l)}tri3(t,e,i,s,r){for(let o of[t,e,i])this.v(o[0],o[1],o[2],o[3],o[4],o[5],o[6]||s,r)}quad(t,e,i=24,s){if(!s){let r=[0,1,2].map(c=>t[1][c]-t[0][c]),o=[0,1,2].map(c=>t[3][c]-t[0][c]),a=[r[1]*o[2]-r[2]*o[1],r[2]*o[0]-r[0]*o[2],r[0]*o[1]-r[1]*o[0]],l=Math.hypot(...a)||1;s=a.map(c=>c/l)}for(let r of[0,1,2,0,2,3])this.v(t[r][0],t[r][1],t[r][2],s[0],s[1],s[2],t[r][3]||e,i)}box(t,e,i,s,r,o,a,l=16,c=.05,u=0){let h=[t,e,i],f=[s,r,o],m=h.map((d,p)=>f[p]-d);c=Math.min(c,...m.map(d=>d*.49));let g=h.map((d,p)=>u?[d,d+c*.3,d+c,d+m[p]*.3,d+m[p]*.5,d+m[p]*.7,f[p]-c,f[p]-c*.3,f[p]]:c>.12?[d,d+c*.3,d+c,f[p]-c,f[p]-c*.3,f[p]]:[d,d+c,f[p]-c,f[p]]),x=d=>{let p=d.map((R,T)=>R-Math.min(Math.max(R,h[T]+c),f[T]-c)),M=Math.hypot(...p)||1,_=p.map(R=>R/M),b=d.map((R,T)=>R-p[T]+_[T]*c);if(u){let R=b.map((T,y)=>(T-h[y])/m[y]);for(let T=0;T<3;T++)if(Math.abs(_[T])>.5){let y=(T+1)%3,D=(T+2)%3,v=Math.sin(Math.PI*Math.min(1,Math.max(0,R[y])))*Math.sin(Math.PI*Math.min(1,Math.max(0,R[D])));b[T]+=_[T]*v*u;let S=_[T]*u*2.2;_[y]-=Math.cos(Math.PI*R[y])*S/m[y]*Math.sign(_[T]),_[D]-=Math.cos(Math.PI*R[D])*S/m[D]*Math.sign(_[T]);let O=Math.hypot(..._);for(let Z=0;Z<3;Z++)_[Z]/=O;break}}return[...b,..._]};for(let d=0;d<3;d++){let p=(d+1)%3,M=(d+2)%3,_=g[p],b=g[M];for(let R of[h[d],f[d]]){let T=_.map(y=>b.map(D=>{let v=[0,0,0];return v[d]=R,v[p]=y,v[M]=D,x(v)}));for(let y=0;y<_.length-1;y++)for(let D=0;D<b.length-1;D++)this.tri3(T[y][D],T[y+1][D],T[y+1][D+1],a,l),this.tri3(T[y][D],T[y+1][D+1],T[y][D+1],a,l)}}}turn(t,e,i,s,r=16,o=14,a=1,l=1){let c=[];for(let h=0;h<i.length;h++){let f=i[Math.max(0,h-1)],m=i[Math.min(i.length-1,h+1)],g=m[0]-f[0],x=m[1]-f[1],d=Math.hypot(g,x)||1;c.push([i[h][0],i[h][1],x/d,-g/d])}let u=(h,f)=>{let m=f/o*6.28319,g=Math.cos(m),x=Math.sin(m),d=c[h];return[t+g*d[0]*a,d[1],e+x*d[0]*l,g*d[2],d[3],x*d[2]]};for(let h=0;h<i.length-1;h++)for(let f=0;f<o;f++){let m=u(h,f),g=u(h,f+1),x=u(h+1,f+1),d=u(h+1,f);this.tri3(m,g,x,s,r),this.tri3(m,x,d,s,r)}}disc(t,e,i,s,r,o=24,a=14,l=1){for(let c=0;c<a;c++){let u=c/a*6.28319,h=(c+1)/a*6.28319;this.tri3([t,e,i,0,1,0],[t+Math.cos(u)*s,e,i+Math.sin(u)*s*l,0,1,0],[t+Math.cos(h)*s,e,i+Math.sin(h)*s*l,0,1,0],r,o)}}rod(t,e,i,s,r=19,o=7,a=i){let l=e.map((p,M)=>p-t[M]),c=Math.hypot(...l)||1,u=l.map(p=>p/c),h=Math.abs(u[1])>.9?[1,0,0]:[0,1,0],f=[h[1]*u[2]-h[2]*u[1],h[2]*u[0]-h[0]*u[2],h[0]*u[1]-h[1]*u[0]],m=Math.hypot(...f),g=f.map(p=>p/m),x=[u[1]*g[2]-u[2]*g[1],u[2]*g[0]-u[0]*g[2],u[0]*g[1]-u[1]*g[0]],d=(p,M,_)=>{let b=_/o*6.28319,R=g.map((T,y)=>T*Math.cos(b)+x[y]*Math.sin(b));return[p[0]+R[0]*M,p[1]+R[1]*M,p[2]+R[2]*M,...R]};for(let p=0;p<o;p++){let M=d(t,i,p),_=d(t,i,p+1),b=d(e,a,p+1),R=d(e,a,p);this.tri3(M,_,b,s,r),this.tri3(M,b,R,s,r)}}blob(t,e,i,s,r,o,a,l=24,c=10){let u=Math.max(5,c*.6|0),h=(f,m)=>{let g=f/u*Math.PI,x=m/c*6.28319,d=[Math.sin(g)*Math.cos(x),Math.cos(g),Math.sin(g)*Math.sin(x)],p=[d[0]/s,d[1]/r,d[2]/o],M=Math.hypot(...p);return[t+d[0]*s,e+d[1]*r,i+d[2]*o,...p.map(_=>_/M)]};for(let f=0;f<u;f++)for(let m=0;m<c;m++){let g=h(f,m),x=h(f,m+1),d=h(f+1,m+1),p=h(f+1,m);this.tri3(g,x,d,a,l),this.tri3(g,d,p,a,l)}}drape(t,e,i,s,r,o,a,l,c=1){let u=a*6,h=5,f=(t+e)/2,m=(g,x)=>{let d=g/u,p=x/h,M=1-(1-c)*Math.sin(p*Math.PI),_=d*a*6.28319,b=o*(.6+.4*(1-p)),R=f+(t+(e-t)*d-f)*M,T=Math.cos(_)*b*a*6.28319/Math.max(.2,e-t),y=Math.hypot(1,T);return[R,i+(s-i)*p,r+Math.sin(_)*b,-T/y,0,1/y]};for(let g=0;g<u;g++)for(let x=0;x<h;x++){let d=m(g,x),p=m(g+1,x),M=m(g+1,x+1),_=m(g,x+1);this.tri3(d,p,M,l,20),this.tri3(d,M,_,l,20)}}legs(t,e,i,s,r,o,a=0){for(let l of[-t,t])for(let c of[e,i])this.turn(l,c,[[r*.55,a],[r*.7,a+.25],[r*.62,a+.32],[r,a+(s-a)*.55],[r*.75,s-.5],[r*1.05,s-.42],[r*1.05,s]],o,29,9)}door(t,e,i,s,r,o,a,l){this.box(t,e,r,i,s,r+.07,o,l,.02);let c=.16*Math.min(1,(i-t)/1.1),u=Se(o,.72);this.quad([[t+c,e+c,r+.072],[i-c,e+c,r+.072],[i-c,s-c,r+.072],[t+c,s-c,r+.072]],u,l,[0,0,1]),i-t>.5&&s-e>.5&&this.box(t+c*1.45,e+c*1.45,r+.05,i-c*1.45,s-c*1.45,r+.095,o,l,.03),a!==void 0&&this.blob(a,(e+s)/2,r+.13,.055,.055,.055,E("#b9954f"),31,8)}},Io=(n,t,e,i,s,r,o,a)=>{let l=e;for(;l<i-.1;){if(t()<.08){l+=.18+t()*.3;continue}let c=.07+t()*.11,u=a*(.66+t()*.3),h=Se(E(Uo[t()*Uo.length|0]),.8+t()*.5),f=o-t()*.1;if(l+c>i)break;n.box(l,s,r,l+c*.94,s+u,f,h,32,.012),t()<.5&&n.quad([[l+.008,s+u*.72,f+.003],[l+c*.93-.008,s+u*.72,f+.003],[l+c*.93-.008,s+u*.77,f+.003],[l+.008,s+u*.77,f+.003]],E("#c9a95c"),31,[0,0,1]),l+=c}},pr=(n,t,e,i,s,r)=>n.turn(t,e,[[s*.16,i],[s*.3,i+s*.22],[s*.32,i+s*.42],[s*.14,i+s*.78],[s*.12,i+s*.86],[s*.19,i+s],[s*.16,i+s],[s*.09,i+s*.85]],r,30,14),pc=(n,t,e,i,s,r="#f3dfb2",o=1)=>{n.turn(t,e,[[.2*o,i],[.21*o,i+.05*o],[.07*o,i+.12*o],[.17*o,i+.36*o],[.16*o,i+.5*o],[.05*o,i+.74*o],[.03*o,i+1*o]],s,30,12),n.turn(t,e,[[.44*o,i+.84*o],[.3*o,i+1.5*o]],E(r),2,16),n.turn(t,e,[[.3*o,i+1.5*o],[.285*o,i+1.5*o]],E("#b9954f"),31,16)},Eh=(n,t,e,i,s,r)=>n.turn(t,e,[[s*.5,i],[s*.62,i+.02],[s,i+.05],[s*.97,i+.06],[s*.6,i+.032],[.001,i+.032]],r,30,16),Pi=(n,t,e,i,s,r)=>n.turn(t,e,[[s*.4,i],[s*.5,i+.03],[s*.92,i+s*.38],[s,i+s*.52],[s*.93,i+s*.5],[s*.4,i+s*.1],[.001,i+s*.08]],r,30,16),Gs=(n,t,e,i,s=.8)=>{n.turn(t,e,[[.15,i],[.14,i+.05],[.04,i+.12],[.07,i+s*.3],[.035,i+s*.5],[.09,i+s*.55],[.06,i+s*.6]],E("#b9954f"),31,10),n.turn(t,e,[[.045,i+s*.56],[.04,i+s],[.001,i+s]],E("#f2e8d0"),24,8),n.blob(t,i+s+.07,e,.025,.075,.025,E("#ffd27a"),2,6)},Do=(n,t,e,i,s)=>{let r=n.f,o=n.y0,a=(c,u)=>r(e+c*s[0]-u*s[1],i+c*s[1]+u*s[0]);n.at((c,u)=>a(c,u),o);let l=t.dark;for(let c of[-.62,.62])n.rod([c*.95,0,.62],[c*.9,1.42,.55],.06,l,29,7,.075),n.rod([c*1.02,0,-.68],[c*.92,1.45,-.58],.065,l,29,7,.075),n.rod([c*.92,1.45,-.58],[c*.98,3.2,-.76],.07,l,29,7,.055);n.box(-.72,1.38,-.66,.72,1.5,.7,t.wood,16,.05),n.box(-.62,1.5,-.56,.62,1.6,.6,t.soft[0],20,.05,.04);for(let[c,u,h]of[[-.6,.6,.6],[-.6,.6,-.62]])n.rod([c,.6,h],[u,.6,h],.035,l,29,6);for(let c=-2;c<=2;c++)n.rod([c*.22,1.5,-.6],[c*.235,3,-.74],.032,l,29,6);n.box(-.72,2.92,-.82,.72,3.28,-.7,l,16,.05),n.at(r,o)},gr={bed(n,t,e,i,s=5.2,r=6.9){let o=s/2,a=t.dark;for(let h of[-o+.1,o-.1])n.turn(h,.15,[[.1,0],[.13,.3],[.11,.5],[.13,1.5],[.1,3.6],[.13,3.9],[.06,4],[.14,4.16],[.12,4.32],[.001,4.42]],a,29,10),n.turn(h,r-.12,[[.1,0],[.13,.3],[.1,.5],[.13,1.4],[.1,2.2],[.14,2.42],[.11,2.6],[.001,2.68]],a,29,10);n.box(-o+.15,1.4,.06,o-.15,3.7,.2,a,16,.04),n.box(-o+.05,3.55,.02,o-.05,3.85,.26,t.wood,16,.08);let l=(s-.7)/3;for(let h=0;h<3;h++)n.box(-o+.35+h*l+.08,2.5,.15,-o+.35+(h+1)*l-.08,3.4,.26,t.wood,16,.04);n.box(-o+.15,.7,r-.2,o-.15,2,r-.06,a,16,.04);for(let h of[-o+.06,o-.16])n.box(h,.8,.2,h+.1,1.35,r-.15,a,16,.03);n.box(-o+.16,1.1,.3,o-.16,1.95,r-.25,E(dc[1]),20,.16);let c=t.soft[0];n.box(-o-.03,1,1.95,o+.03,2.32,r-.2,c,20,.2,.05),n.box(-o-.05,1.55,1.6,o+.05,2.38,2.3,E(dc[0]),20,.14,.02),n.box(-o-.06,.95,r-2.1,o+.06,2.42,r-1.1,t.soft[1],20,.14,.02);for(let h=0;h<4;h++)n.quad([[-o-.064+h*0,1,r-2.1+.12+h*.24],[-o-.064,1,r-2.1+.2+h*.24],[-o-.064,2.3,r-2.1+.2+h*.24],[-o-.064,2.3,r-2.1+.12+h*.24]],t.soft[2],20,[-1,0,0]);let u=s>4?2:1;for(let h=0;h<u;h++){let f=u===1?0:(h-.5)*s*.46;n.box(f-.95,2,.42,f+.95,2.55,1.6,E(dc[2]),20,.24,.1),u>1,n.box(f-.6,2.4,.95,f+.6,2.95,1.45,t.soft[(h+1)%3],20,.2,.08)}},bedS(n,t,e){gr.bed(n,t,e,null,3.4,6.6)},chest(n,t){n.box(-1.8,.15,.02,1.8,1.2,1.7,t.dark,16,.05),n.box(-1.86,1.2,0,1.86,1.86,1.76,t.wood,16,.22);for(let e of[-1.1,1.1])n.box(e-.1,.16,1.68,e+.1,1.86,1.79,E("#3a3632"),19,.02),n.box(e-.1,1.82,.1,e+.1,1.885,1.7,E("#3a3632"),19,.02);n.box(-.16,1,1.68,.16,1.36,1.8,E("#b9954f"),31,.03);for(let e of[-1.6,1.6])for(let i of[.2,1.5])n.blob(e,.1,i,.15,.12,.15,t.dark,29,8)},armoire(n,t){let e=t.dark;n.box(-2,.3,0,2,6.5,1.7,e,29,.05),n.box(-2.08,0,0,2.08,.34,1.78,t.wood,16,.05),n.box(-2.1,6.45,0,2.1,6.62,1.86,t.wood,16,.04),n.box(-2.2,6.6,0,2.2,6.9,1.98,t.wood,16,.1);for(let i of[-1,1]){let s=i<0?-1.86:.03,r=i<0?-.03:1.86;n.door(s,2.2,r,6.35,1.7,t.wood,i*.14,29),n.door(s,.45,r,2.1,1.7,t.wood,void 0,29)}},settee(n,t,e){let i=t.soft[0],s=Se(i,.86);for(let r of[-2.75,2.75])for(let o of[.25,2.15])n.turn(r,o,[[.07,0],[.12,.4]],t.dark,29,8);n.box(-3,.38,.05,3,1.05,2.35,s,20,.1);for(let r of[-1,1])n.box(r*3-(r>0?.5:0),.4,.05,r*3+(r>0?0:.5),2.02,2.38,i,20,.16),n.rod([r*2.76,2.02,.1],[r*2.76,2.02,2.42],.28,i,20,14),n.blob(r*2.76,2.02,2.42,.28,.28,.06,s,20,14);n.box(-2.9,1,.02,2.9,3.1,.6,i,20,.24);for(let r=0;r<2;r++){let o=-2.48+r*2.49;n.box(o,1,.5,o+2.46,1.56,2.42,i,20,.16,.06),n.box(o+.02,1.5,.42,o+2.44,2.95,.98,i,20,.2,.09)}n.box(-2.3,1.55,.9,-1.35,2.45,1.3,t.soft[1],20,.16,.09),n.box(1.4,1.55,.9,2.3,2.42,1.3,t.soft[2],20,.16,.09),n.box(.2,2.86,-.02,1.25,3.2,1.14,t.soft[1],20,.1),n.drape(.2,1.25,1.72,3.1,1.12,.018,3,t.soft[1])},armchair(n,t,e){let i=t.soft[2],s=Se(i,.86);for(let r of[-1.05,1.05])for(let o of[.25,2.15])n.turn(r,o,[[.07,0],[.12,.42]],t.dark,29,8);n.box(-1.22,.4,.05,1.22,1.05,2.32,s,20,.1);for(let r of[-1,1])n.box(r>0?.82:-1.25,.4,.1,r>0?1.25:-.82,2,2.35,i,20,.16),n.rod([r*1.04,2,.2],[r*1.04,2,2.38],.23,i,20,12),n.blob(r*1.04,2,2.38,.23,.23,.05,s,20,12),n.box(r>0?.85:-1.22,2,.06,r>0?1.22:-.85,3,.85,i,20,.15);n.box(-1.18,1,.02,1.18,3.25,.55,i,20,.26),n.box(-.82,1,.5,.82,1.6,2.42,i,20,.16,.07),n.box(-.8,1.55,.4,.8,3.05,.82,i,20,.2,.08),n.box(-.45,1.6,.85,.45,2.35,1.2,t.soft[0],20,.15,.08)},chair(n,t){Do(n,t,0,.85,[1,0])},sideboard(n,t,e){n.box(-2.5,.35,.02,2.5,3,1.62,t.dark,29,.05),n.box(-2.62,2.98,0,2.62,3.15,1.8,t.wood,16,.06),n.box(-2.55,0,0,2.55,.36,1.68,t.wood,16,.06);for(let i=0;i<4;i++){let s=-2.42+i*1.22;n.door(s,.48,s+1.18,2.05,1.62,t.wood,s+(i%2?.12:1.06),29),n.door(s,2.15,s+1.18,2.88,1.62,t.wood,s+.59,16)}Gs(n,-1.6,.8,3.15,.95),Gs(n,1.6,.8,3.15,.95),Pi(n,0,.85,3.15,.55,E("#5f7f86")),Po(n,0,.85,3.3,.3,e)},cupboard(n,t,e){n.box(-1.8,0,.02,1.8,2.7,1.42,t.dark,29,.05),n.box(-1.9,2.68,0,1.9,2.82,1.55,t.wood,16,.05),n.box(-1.8,2.8,.02,1.8,6.3,.1,Se(t.dark,.7),29,.02);for(let s of[-1.8,1.68])n.box(s,2.8,.02,s+.12,6.3,1.2,t.dark,29,.03);for(let s of[3.95,5.1])n.box(-1.7,s,.05,1.7,s+.09,1.12,t.wood,16,.02);n.box(-1.96,6.28,0,1.96,6.55,1.62,t.wood,16,.09);for(let s of[-1,1])n.door(s<0?-1.68:.03,.35,s<0?-.03:1.68,2.55,1.42,t.wood,s*.14,29);let i=["#dfe3dc","#6f8f97","#e8ddc4","#a45f45"];for(let[s,r]of[[2.82,0],[4.04,1],[5.19,2]])for(let o=0;o<4;o++){let a=-1.25+o*.83;r===1?Th(n,a,s,.25,.36,E(i[(o+1)%4])):(o+r)%2?pr(n,a,.6,s,.55+e()*.25,E(i[o])):Pi(n,a,.6,s,.28,E(i[(o+r)%4]))}},bookcase(n,t,e){n.box(-2,0,.02,-1.84,6.55,1.08,t.dark,29,.03),n.box(1.84,0,.02,2,6.55,1.08,t.dark,29,.03),n.box(-1.9,.1,.02,1.9,6.5,.08,Se(t.dark,.65),29,.02),n.box(-2.1,6.45,0,2.1,6.7,1.2,t.wood,16,.07),n.box(-2.02,0,0,2.02,.32,1.12,t.wood,16,.04);for(let i=0;i<5;i++){let s=.3+i*1.23;n.box(-1.86,s,.05,1.86,s+.09,1.02,t.wood,16,.02),i===2?(Io(n,e,-1.78,-.2,s+.09,.2,.92,1),pr(n,.5,.55,s+.09,.75,E("#7a9a94")),Io(n,e,.95,1.78,s+.09,.2,.92,1)):Io(n,e,-1.78,1.78,s+.09,.2,.92,1.02)}},desk(n,t,e){n.box(-2.2,2.4,0,2.2,2.6,2.3,t.wood,16,.05);for(let i of[-1,1]){n.box(i>0?.95:-2.08,.25,.1,i>0?2.08:-.95,2.42,2.12,t.dark,29,.04),n.box(i>0?.9:-2.13,0,.06,i>0?2.13:-.9,.28,2.17,t.wood,16,.04);for(let s=0;s<3;s++)n.door(i>0?1.03:-2,.4+s*.66,i>0?2:-1.03,1+s*.66,2.12,t.wood,i*1.515,16)}n.box(-.92,2.05,.1,.92,2.42,2.05,t.dark,16,.03),n.quad([[-.85,2.605,.75],[.85,2.605,.75],[.85,2.605,1.95],[-.85,2.605,1.95]],E("#31483c"),32,[0,1,0]),n.box(-.35,2.61,1,.3,2.63,1.75,E("#f1ead9"),24,.005),pc(n,-1.7,.6,2.6,E("#3c5a4e"),"#f3dfb2",.95),Io(n,e,.95,1.95,2.6,.15,.7,.85),Do(n,t,0,3.1,[-1,0])},washstand(n,t){n.box(-1.2,.3,.02,1.2,2.55,1.42,E("#d9d6cb"),24,.04),n.box(-1.26,0,0,1.26,.3,1.36,E("#b9b5a8"),24,.03),n.box(-1.3,2.52,0,1.3,2.7,1.55,E("#ece9e2"),30,.05);for(let e of[-1,1])n.door(e<0?-1.1:.03,.42,e<0?-.03:1.1,2.42,1.42,E("#d9d6cb"),e*.14,24);n.turn(0,.8,[[.3,2.66],[.5,2.76],[.62,2.95],[.6,3],[.52,2.94],[.3,2.78],[.001,2.76]],E("#f4f3ee"),30,20,1.1,.82),n.rod([0,2.7,.16],[0,3.3,.16],.045,E("#c9b27a"),31),n.rod([0,3.3,.16],[0,3.22,.52],.04,E("#c9b27a"),31),n.box(-1.24,4,-.1,1.24,6.3,-.02,t.wood,29,.04),n.quad([[-1.08,4.16,-.01],[1.08,4.16,-.01],[1.08,6.14,-.01],[-1.08,6.14,-.01]],E("#aebbbd"),33,[0,0,1]),n.turn(-.95,.6,[[.1,2.7],[.11,3],[.04,3.08],[.05,3.2]],E("#7f9f86"),30,8),n.box(.72,2.7,.3,1.12,2.86,.8,E("#e9e2d2"),20,.07)},tub(n,t){let e=E("#f3f2ed");n.turn(0,1.25,[[.55,.42],[.82,.5],[1.02,.9],[1.1,1.5],[1.14,1.86],[1.22,1.92],[1.2,1.98],[1.08,1.94],[1,1.4],[.86,.8],[.5,.62],[.001,.6]],e,30,32,2.2,1),n.disc(0,1.42,1.25,1,E("#a9cdd0"),1,28,1);for(let i of[-1.7,1.7])for(let s of[.65,1.85])n.blob(i,.12,s,.16,.12,.16,E("#b9954f"),31,8),n.rod([i,.15,s],[i*.92,.62,1.25+(s-1.25)*.75],.07,E("#b9954f"),31);n.rod([2.35,0,1],[2.35,2.5,1],.045,E("#c9b27a"),31),n.rod([2.35,2.5,1],[2,2.45,1.15],.05,E("#c9b27a"),31),n.rod([2.35,0,1.5],[2.35,2.5,1.5],.045,E("#c9b27a"),31),n.rod([2.35,2.35,.9],[2.35,2.35,1.6],.04,E("#c9b27a"),31),n.box(-1.6,1.92,.1,-.5,2,2.4,t.soft[1],20,.03),n.drape(-1.6,-.5,1,1.98,2.46,.03,4,t.soft[1])},shelf(n,t,e){for(let r of[-2,1.85])for(let o of[.03,.95])n.box(r,0,o,r+.15,6,o+.13,t.wood,29,.02);for(let r of[.2,2.1,4,5.8])n.box(-1.95,r,.02,1.95,r+.13,1.1,t.wood,16,.02);let i=(r,o)=>{let a=.5+e()*.25;n.turn(r,.55,[[.2,o],[.22,o+.06],[.22,o+a*.8],[.15,o+a*.9],[.15,o+a]],E(["#a86a3a","#8f9f58","#b83f34","#d9b45c","#c8c0ab"][e()*5|0]),30,10),n.turn(r,.55,[[.17,o+a],[.17,o+a+.08],[.001,o+a+.08]],E("#b9954f"),31,10)},s=(r,o,a)=>{n.box(r-a/2,o,.15,r+a/2,o+.75,.98,E("#a77f4b"),20,.1),n.box(r-a/2-.03,o+.66,.12,r+a/2+.03,o+.78,1.01,E("#8a6538"),20,.05)};for(let r=0;r<7;r++)i(-1.6+r*.53,4.13);s(-1.1,2.23,1.1),i(-.2,2.23),i(.3,2.23),s(1.15,2.23,1.1),n.turn(-1.2,.55,[[.4,.33],[.5,.7],[.44,1.25],[.3,1.4],[.34,1.5]],E("#9c6240"),30,14),n.box(-.4,.33,.15,1.6,1.3,1,E("#9a7446"),16,.04),n.box(-1.3,5.93,.15,-.2,6.35,.95,E("#7c6a50"),20,.06)},barrel(n,t){n.turn(0,1,[[.76,0],[.86,.35],[.96,1.1],[.98,1.55],[.95,2.05],[.86,2.75],[.78,3.02],[.7,3.02],[.7,2.92],[.001,2.92]],t.wood,29,22);for(let[e,i]of[[.25,.85],[.85,.94],[2.15,.95],[2.72,.88]])n.turn(0,1,[[i,e],[i+.035,e+.02],[i+.03,e+.17],[i,e+.19]],E("#45413c"),19,22)},dresser(n,t,e){n.box(-2.5,.3,.02,2.5,2.9,1.62,E("#6d8078"),24,.04),n.box(-2.5,0,.02,2.5,.3,1.5,E("#4d5b55"),24,.03),n.box(-2.6,2.88,0,2.6,3.04,1.75,t.wood,16,.05);for(let s=0;s<3;s++){let r=-2.4+s*1.62;n.door(r,2.12,r+1.56,2.8,1.62,E("#7b9087"),r+.78,24),n.door(r,.42,r+1.56,2.02,1.62,E("#7b9087"),r+1.42,24)}n.box(-2.45,3,.02,2.45,6.3,.1,E("#5f7169"),24,.02);for(let s of[-2.5,2.38])n.box(s,3,.02,s+.12,6.35,.9,E("#6d8078"),24,.03);for(let s of[4.1,5.25])n.box(-2.4,s,.05,2.4,s+.09,.85,t.wood,16,.02);n.box(-2.65,6.32,0,2.65,6.55,1.08,E("#6d8078"),24,.07);let i=["#e9e6db","#7fa0a8","#e9e6db","#c9a14e","#e9e6db","#7fa0a8"];for(let s=0;s<6;s++)Th(n,-1.95+s*.78,4.19,.2,.36,E(i[s])),s%2?Pi(n,-1.95+s*.78,.48,5.34,.3,E(i[(s+1)%6])):pr(n,-1.95+s*.78,.48,5.34,.62,E(i[(s+3)%6])),s<5&&(n.rod([-1.55+s*.78,4.1,.8],[-1.55+s*.78,3.98,.8],.015,E("#b9954f"),31,5),n.turn(-1.55+s*.78,.8,[[.1,3.72],[.13,3.8],[.13,3.96]],E(i[(s+2)%6]),30,9));Pi(n,-1.6,.8,3.04,.4,E("#d8cfb8")),n.box(.8,3.04,.5,1.9,3.12,1.3,E("#c29a62"),16,.03),n.blob(1.3,3.3,.9,.42,.24,.26,E("#b9783c"),20,12)},range(n,t){let e=E("#26282b"),i=E("#b8b2a4");n.box(-1.6,.45,.1,1.6,2.72,2.15,e,19,.06),n.box(-1.68,2.7,.05,1.68,2.9,2.32,Se(e,1.3),19,.06);for(let s of[-1.4,1.4])for(let r of[.3,1.95])n.turn(s,r,[[.1,0],[.14,.1],[.08,.25],[.13,.5]],i,31,8);n.box(-1.4,.75,2.12,.35,2.2,2.22,Se(e,1.5),19,.05),n.rod([-1.2,2.32,2.34],[.2,2.32,2.34],.045,i,31),n.box(.55,1.55,2.12,1.42,2.3,2.22,Se(e,1.5),19,.05),n.box(.68,1.7,2.2,1.29,2.1,2.235,E("#ff8a35"),2,.02),n.box(.55,.75,2.12,1.42,1.42,2.22,Se(e,1.5),19,.05);for(let[s,r]of[[-.9,.75],[-.9,1.65],[.9,.95],[.1,1.65]])n.turn(s,r,[[.36,2.9],[.36,2.93],[.001,2.93]],Se(e,1.7),19,16);n.turn(0,.5,[[.3,2.9],[.3,7.6]],e,19,14),n.turn(-.9,1.65,[[.34,2.93],[.4,3.05],[.38,3.45],[.2,3.6],[.05,3.65],[.07,3.75],[.001,3.78]],E("#a34b35"),30,16),n.rod([-.55,3.25,1.75],[-.25,3.5,1.85],.05,E("#a34b35"),30),n.turn(.9,.95,[[.36,2.93],[.38,3.4],[.36,3.4],[.34,3]],E("#8a5a36"),31,16)},console(n,t,e){n.box(-1.8,2.52,0,1.8,2.7,1.3,t.wood,16,.05),n.box(-1.65,2.05,.08,1.65,2.54,1.15,t.dark,16,.03),n.door(-.75,2.1,.75,2.48,1.15,t.wood,0,16),n.legs(1.52,.2,1.05,2.1,.1,t.dark),n.box(-1.5,.45,.15,1.5,.55,1.1,t.wood,16,.03),pc(n,.95,.62,2.7,E("#6f8f97")),Pi(n,-.7,.62,2.7,.42,E("#b9954f")),n.box(-1.2,.55,.3,-.1,1.2,1,E("#a77f4b"),20,.1)},coatrack(n,t){let e=t.dark;n.turn(0,.7,[[.1,.2],[.08,1],[.1,3],[.07,5.7],[.11,5.82],[.001,5.98]],e,29,10);for(let i=0;i<4;i++){let s=i*1.5708+.78,r=Math.cos(s),o=Math.sin(s);n.rod([r*.06,.35,.7+o*.06],[r*.6,.04,.7+o*.6],.06,e,29),n.rod([0,5.25,.7],[r*.4,5.55,.7+o*.4],.035,e,29),n.blob(r*.4,5.57,.7+o*.4,.05,.05,.05,e,29,6)}n.turn(.34,.98,[[.1,5.42],[.2,5.1],[.3,4.4],[.34,3.2],[.3,3.15]],t.soft[0],20,12,1,.7),n.turn(-.36,.5,[[.1,5.42],[.2,5.05],[.28,4.4],[.3,2.7],[.26,2.65]],E("#6b5a44"),20,12,1,.75),n.turn(-.3,1.02,[[.3,5.5],[.16,5.55],[.14,5.78],[.001,5.8]],E("#a88a5c"),20,12)},plant(n,t,e,i){Rh(n,0,.8,.55,1.15,e),i.plants.push([...n.f(0,.8),n.y0+1.1,2.9+e()*.6])},seat(n,t){n.box(-2,0,.02,2,1.45,1.72,t.wood,29,.04),n.box(-2.06,1.4,0,2.06,1.52,1.82,t.wood,16,.04);for(let e=0;e<3;e++)n.door(-1.92+e*1.3,.2,-1.92+e*1.3+1.24,1.32,1.72,t.dark,void 0,29);n.box(-1.94,1.5,.06,1.94,1.88,1.74,t.soft[1],20,.14,.04),n.box(-1.75,1.85,.05,-.75,2.75,.5,t.soft[0],20,.17,.09),n.box(.75,1.85,.05,1.75,2.75,.5,t.soft[2],20,.17,.09)},bench(n,t){n.box(-2.5,1.35,0,2.5,1.55,1.4,t.wood,16,.06);for(let e of[-2.2,2.1])n.box(e,0,.1,e+.14,1.36,1.3,t.dark,29,.04);n.box(-2.1,.55,.62,2.1,.85,.76,t.dark,16,.03),n.box(-1.5,1.55,.08,1.5,1.72,1.32,t.soft[0],20,.08,.02)},dtable(n,t,e,i,s=5.4,r=3.2,o=2){n.box(-s/2,2.42,-r/2,s/2,2.6,r/2,t.wood,16,.07),n.box(-s/2+.3,2.05,-r/2+.3,s/2-.3,2.44,r/2-.3,t.dark,16,.03),n.legs(s/2-.42,-r/2+.42,r/2-.42,2.1,.13,t.dark);let a=o===2?[-1.4,1.4]:[0];for(let l of a){Do(n,t,l,-r/2-.85,[1,0]),Do(n,t,l,r/2+.85,[-1,0]);for(let c of[-1,1]){let u=c*(r/2-.55);Eh(n,l,u,2.605,.42,E("#efece3")),Eh(n,l,u,2.645,.28,E(e()<2?"#7fa0a8":"#fff")),n.box(l-.62,2.6,u-.25,l-.56,2.62,u+.25,E("#c9ccc8"),31,.008),n.box(l+.56,2.6,u-.25,l+.61,2.62,u+.25,E("#c9ccc8"),31,.008),n.turn(l+.55,u-c*.42,[[.11,2.6],[.1,2.62],[.02,2.66],[.02,2.8],[.11,2.92],[.12,3.08]],E("#cfd8d6"),30,10)}}n.box(-s/2+.9,2.6,-.42,s/2-.9,2.615,.42,t.soft[1],20,.006),Pi(n,0,0,2.61,.5,E("#5f7f86")),Po(n,0,0,2.76,.28,e),Gs(n,-.95,0,2.61,.95),Gs(n,.95,0,2.61,.95)},dtableS(n,t,e,i){gr.dtable(n,t,e,i,3.8,2.6,1)},ctable(n,t,e,i){n.box(-1.5,1.42,-1,1.5,1.58,1,t.wood,16,.07),n.box(-1.25,1.15,-.78,1.25,1.44,.78,t.dark,16,.03),n.legs(1.2,-.72,.72,1.2,.1,t.dark),n.box(-1.2,.38,-.72,1.2,.46,.72,t.wood,16,.02),pr(n,.1,0,1.58,.75,E("#7a9a94")),i.flowers.push([...n.f(.1,0),n.y0+2.2,e()*3|0]),n.box(-1.15,1.58,-.4,-.5,1.68,.3,E("#7c2f28"),32,.02),n.box(-1.1,1.68,-.32,-.52,1.76,.24,E("#30415c"),32,.02),n.turn(.95,.35,[[.13,1.58],[.15,1.62],[.15,1.86],[.13,1.86],[.12,1.66]],E("#d9cdb4"),30,12)},wtable(n,t,e){n.box(-2.3,2.7,-1.3,2.3,2.9,1.3,t.wood,16,.05),n.box(-2.05,2.3,-1.08,2.05,2.72,1.08,E("#cfd2c6"),24,.03);for(let i of[-1.95,1.95])for(let s of[-.95,.95])n.turn(i,s,[[.09,0],[.13,.3],[.1,.42],[.15,1.4],[.11,2],[.15,2.1],[.15,2.4]],E("#cfd2c6"),24,10);n.box(-2,.5,-.95,2,.6,.95,t.wood,16,.03);for(let i of[-1,1])n.door(i<0?-1.8:.1,2.36,i<0?-.1:1.8,2.66,1.08,E("#dcdfd4"),i*.95,24);n.box(-1.6,2.9,-.55,-.3,2.99,.4,E("#c29a62"),16,.03),n.blob(-1.1,3.14,-.1,.38,.2,.24,E("#c08142"),20,12),n.blob(-.62,3.07,.12,.09,.09,.09,E("#b83428"),30,8),n.blob(-.55,3.07,-.12,.09,.09,.09,E("#c24a2c"),30,8),Pi(n,1.05,.1,2.9,.48,E("#e6e1d3")),Po(n,1.05,.1,3.03,.28,e),n.turn(-.9,0,[[.55,.6],[.62,.9],[.5,1.4],[.42,1.42]],E("#a77f4b"),20,16),n.turn(.9,0,[[.5,.6],[.52,1.35],[.48,1.35],[.47,.7]],E("#8a5a36"),31,16)},island(n,t,e){n.box(-2.9,.3,-1.3,2.9,2.9,1.25,E("#4c5f63"),24,.04),n.box(-2.8,0,-1.2,2.8,.3,1.15,E("#2c3638"),24,.02),n.box(-3.1,2.88,-1.5,3.1,3.1,1.5,E("#e9e7e1"),30,.05);for(let i of[-1.85,0,1.85]){n.turn(i,2.05,[[.42,2.2],[.46,2.3],[.44,2.42],[.001,2.44]],t.wood,16,16);for(let s=0;s<4;s++){let r=s*1.5708+.78;n.rod([i+Math.cos(r)*.3,2.25,2.05+Math.sin(r)*.3],[i+Math.cos(r)*.5,0,2.05+Math.sin(r)*.5],.045,t.dark,29)}}n.rod([1.6,3.1,-.6],[1.6,4.1,-.6],.04,E("#c9b27a"),31),n.rod([1.6,4.1,-.6],[1.6,4,-.1],.04,E("#c9b27a"),31),n.quad([[1,3.105,-.4],[2.2,3.105,-.4],[2.2,3.105,.6],[1,3.105,.6]],E("#5a6062"),31,[0,1,0]),Pi(n,-1.4,0,3.1,.55,E("#7f9a7a")),Po(n,-1.4,0,3.26,.32,e)},car(n,t,e){let i=E(["#8b2f28","#2f5560","#d3c7a6","#3c4a3a","#c98b3a","#5d6a72","#e4e0d6"][e()*7|0]),s=E("#cfd1cd");n.box(-2.95,1,-7.3,2.95,2.75,7.3,i,34,.5),n.box(-2.9,2.2,-7,2.9,3.15,7,i,34,.4),n.box(-2.45,3,-2.9,2.45,4.7,3.1,E("#1d2730"),3,.5),n.box(-2.4,4.45,-2.1,2.4,4.85,2.4,i,34,.2);for(let r of[-2.3,2.3])for(let[o,a]of[[-2.7,-2],[2.9,2.2]])n.rod([r*1.04,3.05,o],[r*.96,4.65,a],.09,i,34);for(let r of[-1,1])for(let o of[-4.6,4.6]){n.rod([r*2.45,1.05,o],[r*3.02,1.05,o],1.05,E("#17181a"),20,22);let a=r*3.03;n.rod([r*3,1.05,o],[a+r*.03,1.05,o],.6,s,31,18,.5),n.blob(a+r*.04,1.05,o,.05,.5,.5,s,31,14)}for(let r of[-7.45,7.45])n.box(-2.95,1,r-.16,2.95,1.55,r+.16,s,31,.14);for(let r of[-1,1])n.blob(r*2.15,2.35,-7.28,.42,.42,.14,E("#fbf4dc"),30,14),n.box(r*2.15-.4,2.1,7.24,r*2.15+.4,2.6,7.36,E("#b3281e"),30,.08);for(let r=0;r<5;r++)n.box(-1.3,1.85+r*.18,-7.36,1.3,1.94+r*.18,-7.26,s,31,.03)}};function Po(n,t,e,i,s,r){let o=["#b8382c","#d98a2b","#8f9f3a","#c2502c","#d9b13a"];for(let a=0;a<6;a++){let l=a*1.15+r(),c=a<5?s*.75:0;n.blob(t+Math.cos(l)*c,i+(a<5?0:.13),e+Math.sin(l)*c,.125,.118,.125,E(o[(a+(r()*3|0))%5]),30,9)}}function Th(n,t,e,i,s,r){let o=.34906611111111113,a=.2;for(let l=0;l<18;l++){let c=l*o,u=c+o,h=(d,p,M)=>[t+Math.cos(p)*d,e+s+Math.sin(p)*d,i+M-Math.sin(p)*d*a,0,.2,.98];n.tri3(h(0,c,.02),h(s*.66,c,.02),h(s*.66,u,.02),ug(r,[1,1,1],.35),30);let f=h(s*.66,c,.02),m=h(s,c,.07),g=h(s,u,.07),x=h(s*.66,u,.02);n.tri3(f,m,g,r,30),n.tri3(f,g,x,r,30)}}function Rh(n,t,e,i,s,r){let o=E(["#a55f3e","#6f8f97","#d8cfb8","#4d5b55"][r()*4|0]);n.turn(t,e,[[i*.66,0],[i*.72,.06],[i*.92,s*.78],[i*1.04,s*.8],[i*1.06,s],[i*.92,s],[i*.88,s*.86]],o,r()<.5?30:15,18),n.disc(t,s*.86,e,i*.9,E("#3a2a1c"),24,14)}function fg(n,t,e,i){let s=[["#9fc0c9","#e9c994","#5f7f6a","#3f5d50","#2c4038"],["#e3b27a","#f1d9a8","#a8633f","#6e3f33","#412a2c"],["#38506b","#e2a97b","#2b3d57","#1f2c42","#141d2e"],["#cfd8cf","#f1e7cd","#8fa58c","#5d7a68","#34504a"],["#ead9c0","#ead9c0","#b0563c","#c99a45","#31505a"]][t()*5|0].map(E),r=.012,o=(l,c,u)=>n.quad(l.map(([h,f,m])=>[h*e/2,f*i/2,r+u,m]),c,35,[0,0,1]),a=t()*4|0;if(a<2){o([[-1,-1,s[1]],[1,-1,s[1]],[1,1,s[0]],[-1,1,s[0]]],s[0],0);let l=(t()-.5)*1.1,c=.15+t()*.4,u=.13*i;for(let h=0;h<14;h++){let f=h/14*6.283,m=(h+1)/14*6.283,g=l*e/2,x=c*i/2;n.tri3([g,x,r+.002,0,0,1],[g+Math.cos(f)*u,x+Math.sin(f)*u,r+.002,0,0,1],[g+Math.cos(m)*u,x+Math.sin(m)*u,r+.002,0,0,1],E("#fbe9c0"),35)}for(let h=0;h<3;h++){let f=-.1-h*.3,m=t()*9,g=1.4+h*.8,x=d=>f+.2*Math.sin(d*g+m)+.09*Math.sin(d*g*2.7+m*2);for(let d=0;d<12;d++){let p=-1+d/6,M=p+1/6;o([[p,-1],[M,-1],[M,x(M)],[p,x(p)]],s[2+h],.004+h*.002)}}if(t()<.6)for(let h=0;h<5;h++){let f=-.9+t()*1.8,m=-.75+t()*.2,g=.3+t()*.3;o([[f-.07,m],[f+.07,m],[f,m+g],[f,m+g]],Se(s[4],.7),.012)}}else if(a===2){let l=E("#efe6d2");o([[-1,-1],[1,-1],[1,1],[-1,1]],l,0);let c=s[3];((h,f,m,g,x)=>o([[h-x,f],[h+x,f],[m+x*.5,g],[m-x*.5,g]],c,.003))(0,-.75,.03,.5,.025);for(let h=0;h<6;h++){let f=h%2?1:-1,m=-.5+h*.17,g=.46-h*.05;o([[0,m],[f*g*.55,m+.02],[f*g,m+.24],[f*g*.4,m+.2]],h%3?c:s[2],.004)}n.blob(.02*e,.3*i,r+.004,.09*e,.1*i,.004,s[2],35,12),n.blob(.02*e,.3*i,r+.008,.035*e,.04*i,.004,s[1],35,10)}else{o([[-1,-1],[1,-1],[1,1],[-1,1]],E("#e9dfc9"),0);for(let l=0;l<6;l++){let c=-.8+t()*1.1,u=-.8+t()*1.1,h=.2+t()*.6,f=.15+t()*.6;o([[c,u],[Math.min(.9,c+h),u],[Math.min(.9,c+h),Math.min(.9,u+f)],[c,Math.min(.9,u+f)]],s[(l+1)%5],.002+l*.0015)}n.blob((t()-.5)*e*.5,(t()-.5)*i*.5,r+.012,i*.17,i*.17,.003,s[2],35,18)}}var dg=/living|parlor|sala|salle|keeping|sitting|morning|salon|music|drawing|great room|family|bed|chamber|nursery|suite|dining|comedor|breakfast|study|library|den\b|sewing|guest/i;function Ch(n,t,e,i){let s=[],r=[],o={plants:[],flowers:[],bush:[]},a=Mh(n.key),l=mr(a),c=Sh[a%Sh.length].map(E),u=a>>>5;for(let h of Object.values(n.cells)){if(!Number.isFinite(h.x0+h.x1+h.z0+h.z1))continue;let f=new vn(t),m=mr(Mh(n.key+h.id)),g=h.lvl?n.UF:0,x={plants:[],flowers:[],bush:[]},d={wood:c[0],dark:c[1],soft:wh[(u+(h.n||0))%wh.length].map(E)},p=n.furn&&n.furn[h.id]||[];for(let y of p){let D=y.boxes,v=D[0];if(f.at(void 0,g),y.kit&&gr[y.kit]){let{side:et,pos:I,cx:U,cz:J}=y,j=et<0?(Y,G)=>[U+Y,J+G]:et===0?(Y,G)=>[I+Y,h.z0+.15+G]:et===1?(Y,G)=>[I-Y,h.z1-.15-G]:et===2?(Y,G)=>[h.x0+.15+G,I-Y]:(Y,G)=>[h.x1-.15-G,I+Y];f.at(j,g),gr[y.kit](f,d,m,x),f.at(void 0,g);continue}let S=v[2]-v[0]>v[3]-v[1],O=(v[0]+v[2])/2,Z=(v[1]+v[3])/2;if(D.length===1&&v[6]==="deerD"&&v[5]<.5){let et=E("#e6e0d2");f.box(v[0],0,v[1],v[2],.42,v[3],et,24,.015);continue}if(v[6]==="awning"&&v[5]<.1){pg(f,v,d,m);continue}if(y.rug&&D.length===2&&v[6]==="deerD"){let et=S?Z<(h.z0+h.z1)/2?1:-1:O<(h.x0+h.x1)/2?1:-1,I=S?et>0?v[3]:v[1]:et>0?v[2]:v[0],U=S?v[2]-v[0]:v[3]-v[1],J=v[5]-v[4],j=S?(at,gt)=>[O+at*et,I+gt*et]:(at,gt)=>[I+gt*et,Z-at*et],Y=m()<.35?[E("#b08d4a"),31]:m()<.5?[E("#efe9dc"),24]:[d.dark,29];f.at(j,g+(v[4]+v[5])/2);let G=.13;for(let[at,gt,tt,ot]of[[-U/2,-J/2,U/2,-J/2+G],[-U/2,J/2-G,U/2,J/2],[-U/2,-J/2,-U/2+G,J/2],[U/2-G,-J/2,U/2,J/2]])f.box(at,gt,-.1,tt,ot,.07,Y[0],Y[1],.03);let rt=U>2.8?.22:.14;f.quad([[-U/2+G,-J/2+G,.003],[U/2-G,-J/2+G,.003],[U/2-G,J/2-G,.003],[-U/2+G,J/2-G,.003]],E("#f1ecdf"),24,[0,0,1]),fg(f,m,U-2*(G+rt),J-2*(G+rt));continue}if(y.rug&&D.length===2&&D[1][6]==="win"){let et=S?Z<(h.z0+h.z1)/2?1:-1:O<(h.x0+h.x1)/2?1:-1,I=S?et>0?v[3]:v[1]:et>0?v[2]:v[0],U=S?v[2]-v[0]:v[3]-v[1],J=S?(j,Y)=>[O+j*et,I+Y*et]:(j,Y)=>[I+Y*et,Z-j*et];f.at(J,g),f.box(-U/2,v[4],-.1,U/2,v[5],.05,d.wood,29,.05),f.quad([[-U/2+.15,v[4]+.15,.055],[U/2-.15,v[4]+.15,.055],[U/2-.15,v[5]-.15,.055],[-U/2+.15,v[5]-.15,.055]],E("#aebbbd"),33,[0,0,1]);continue}if(y.rug&&v[4]>5&&v[6]==="light"){let et=S?Z<(h.z0+h.z1)/2?1:-1:O<(h.x0+h.x1)/2?1:-1,I=S?et>0?v[1]:v[3]:et>0?v[0]:v[2],U=S?v[2]-v[0]:v[3]-v[1],J=S?(rt,at)=>[O+rt*et,I+at*et]:(rt,at)=>[I+at*et,Z-rt*et],j=E(["#7b9087","#dcd8ca","#8d6a4a","#5f7480"][u%4]);f.at(J,g),f.box(-U/2,5.1,0,U/2,7.1,1.02,j,24,.03),f.box(-U/2-.06,7.08,0,U/2+.06,7.25,1.16,j,24,.05);let Y=Math.max(1,Math.round(U/1.6)),G=U/Y;for(let rt=0;rt<Y;rt++)f.door(-U/2+rt*G+.04,5.16,-U/2+(rt+1)*G-.04,7.02,1.02,j,-U/2+rt*G+(rt%2?.16:G-.16),24);continue}if(!y.rug&&D.length===3&&D[1][6]==="leaf"){f.at((et,I)=>[O+et,Z+I],g),Rh(f,0,0,.58,1.2,m),x.plants.push([O,Z,g+1.1,3.1+m()*.9]);continue}for(let et of D)Ah(f,et,d,i)}if(n.byCell&&n.byCell[h.id]&&!(n.custom&&n.custom[h.id])){f.at(void 0,g);let y=n.byCell[h.id].filter(D=>Array.isArray(D)&&D.slice(0,6).every(Number.isFinite));for(let D=0;D<y.length;D++){let v=y[D],S=y[D+1],O=v[2]-v[0],Z=v[5]-v[4],et=(v[0]+v[2])/2,I=(v[1]+v[3])/2,U=S&&Math.abs(S[4]-v[5])<.02&&Math.hypot((S[0]+S[2])/2-et,(S[1]+S[3])/2-I)<.2;if(U&&v[6]==="mapleD"&&S[6]==="light"&&Z<1&&O<.7){pc(f,et,I,v[4],E(["#a55f3e","#6f8f97","#4e6b52"][D%3])),D++;continue}if(U&&Z<.3&&O<1.2&&S[5]-S[4]<.25){let J=()=>Se(E(Uo[m()*Uo.length|0]),1.1);f.box(v[0],v[4],v[1],v[2],v[5]-.02,v[3],J(),32,.02),f.box(v[0]+.012,v[4]+.03,v[1]-.004,v[2]-.012,v[5]-.05,v[3]+.004,E("#efe8d6"),24,.005),f.box(S[0],S[4]-.02,S[1],S[2],S[5]-.02,S[3],J(),32,.02),D++;continue}if(U&&S[6]==="leaf"&&O<.6&&Z<1){pr(f,et,I,v[4],.75,E(["#7a9a94","#c9b98c","#a45f45"][D%3])),x.flowers.push([et,I,g+v[4]+.6,D%3]),D++;continue}if((v[6]==="leaf"||v[6]==="bush")&&Math.min(O,v[3]-v[1],Z)>.55){x.bush.push([et,I,g+v[4],O/2,Z,(v[3]-v[1])/2]);continue}Ah(f,[v[0],v[1],v[2],v[3],v[4],v[5],v[6],Math.abs(Math.round(v[0]*3+v[1]*5))%3,typeof v[7]=="number"?v[7]:0],d,i)}}let M=[0,0,0,0];try{M=e(n,h)}catch{}if(!h.bay&&!h.dorm&&dg.test(h.name||"")&&!(n.custom&&n.custom[h.id]))for(let y of n.open||[]){if(y.kind!=="win"||y.lvl!==h.lvl||y.a1-y.a0>9)continue;let D=y.ax==="x"&&(y.p===h.x0||y.p===h.x1)&&y.a0>=h.z0&&y.a1<=h.z1,v=y.ax==="z"&&(y.p===h.z0||y.p===h.z1)&&y.a0>=h.x0&&y.a1<=h.x1;if(!D&&!v)continue;let S=y.p===(D?h.x0:h.z0),O=S?1:-1,Z=y.p+O*M[D?S?2:3:S?0:1],et=(y.a0+y.a1)/2,I=(y.a1-y.a0)/2,U=D?h.z0:h.x0,J=D?h.z1:h.x1,j=Math.min(.95,et-I-U-.15,J-et-I-.15);if(j<.3)continue;let Y=y.y1+.4,G=D?(ot,mt)=>[Z+mt*O,et+ot]:(ot,mt)=>[et+ot,Z+mt*O],rt=p.filter(ot=>!ot.rug&&(D?Math.abs((S?ot.r[0]:ot.r[2])-Z)<1.4&&ot.r[1]<y.a1+1&&ot.r[3]>y.a0-1:Math.abs((S?ot.r[1]:ot.r[3])-Z)<1.4&&ot.r[0]<y.a1+1&&ot.r[2]>y.a0-1)),at=rt.length?Math.max(y.y0-.35,...rt.map(ot=>{let mt=Math.max(...ot.boxes.map(It=>It[5]));return mt<y.y1-1.5?mt+.06:0})):.12,gt=h.lvl&&n.hU&&v?n.hU(y.p):99;if(Y+.1>gt)continue;f.at(G,g);let tt=d.soft[1];for(let ot of[-1,1]){let mt=ot*(I+j*.5-.12);f.drape(mt-(j+.24)/2,mt+(j+.24)/2,at,Y,.24,.07,4,tt,.82)}f.rod([-I-j,Y+.02,.24],[I+j,Y+.02,.24],.045,E("#b9954f"),31);for(let ot of[-1,1])f.blob(ot*(I+j+.06),Y+.02,.24,.09,.09,.09,E("#b9954f"),31,8)}let _=h.x1-h.x0,b=h.z1-h.z0;if(!(h.bay||h.dorm||h.sky||h.open||h.floor==="none"||n.custom&&n.custom[h.id]||/garden|court|deck|porch|yard|aisle|terrace|patio/i.test(h.name||""))&&Math.min(_,b)>4&&!(n.stair&&!n.stair.none&&(h.id===n.stair.cell||h.id===n.stair.ucell))){let y=h.lvl?n.hU?n.hU((h.z0+h.z1)/2):n.H2:n.H1;if(y>6&&y<16)if(f.at((D,v)=>[(h.x0+h.x1)/2+D,(h.z0+h.z1)/2+v],g+y),y>9.4){let D=y-8;f.rod([0,0,0],[0,-D,0],.03,E("#b9954f"),31,6),f.turn(0,0,[[.22,-.02],[.2,-.1],[.03,-.16]],E("#b9954f"),31,14);for(let v=0;v<6;v++){let S=v*1.0472,O=Math.cos(S),Z=Math.sin(S);f.rod([O*.08,-D-.15,Z*.08],[O*.75,-D+.05,Z*.75],.025,E("#b9954f"),31,6),f.turn(O*.75,Z*.75,[[.09,-D+.05],[.12,-D+.1],[.16,-D+.38]],E("#fff0cf"),2,10)}f.blob(0,-D-.1,0,.13,.22,.13,E("#b9954f"),31,10)}else f.turn(0,0,[[.3,-.01],[.32,-.08],[.52,-.1],[.54,-.14]],E("#b9954f"),31,20),f.turn(0,0,[[.52,-.12],[.5,-.26],[.36,-.42],[.15,-.5],[.001,-.52]],E("#fff0cf"),2,20)}for(let y of n.breasts||[])if(y.cell===h.id&&y.fire){let D=y.fire,v=D==="W"||D==="E",S=D==="W"||D==="S",O=v?S?y.x0:y.x1:S?y.z0:y.z1,Z=v?(y.z0+y.z1)/2:(y.x0+y.x1)/2,et=S?-1:1,I=Math.min(1.7,(v?y.z1-y.z0:y.x1-y.x0)/2-.5),U=v?(at,gt)=>[O+gt*et,Z+at]:(at,gt)=>[Z+at,O+gt*et];f.at(U,g);let J=E("#8d867a"),j=E("#1b1917");for(let at of[-1,1])f.box(at>0?I-.02:-I-.32,0,-.05,at>0?I+.32:-I+.02,3,.34,J,27,.04);f.box(-I-.4,2.88,-.05,I+.4,3.3,.4,J,27,.04);let Y=(v?y.z1-y.z0:y.x1-y.x0)/2;f.box(-Y,4.28,-.05,Y,4.54,.82,d.wood,16,.06),f.box(-Y+.12,3.95,-.05,Y-.12,4.3,.5,d.dark,16,.06);for(let at of[-1,1])f.rod([at*I*.55,.06,.02],[at*I*.55,.3,.75],.035,j,19),f.rod([at*I*.55,.02,.75],[at*I*.55,.8,.75],.04,j,19),f.blob(at*I*.55,.86,.75,.07,.07,.07,E("#b9954f"),31,8);let G=E("#4a3222");f.rod([-I*.72,.38,.22],[I*.7,.4,.3],.17,G,28,10),f.rod([-I*.66,.38,.56],[I*.72,.36,.5],.15,G,28,10),f.rod([-I*.5,.66,.34],[I*.56,.62,.46],.14,Se(G,.8),28,10),f.box(-I*.7,.05,.08,I*.7,.17,.62,E("#ff5a18"),2,.04);let rt=U(0,.38);r.push([rt[0]*t,(g+.3)*t,-rt[1]*t,I*1.25*t,v?1:0]),Gs(f,-Y+.5,.35,4.54,.85),Gs(f,Y-.5,.35,4.54,.85),Y>1.4&&(f.box(-.42,4.54,.12,.42,5.31,.5,d.dark,16,.08),f.turn(0,0,[[.001,0]],j,19,3),f.blob(0,4.98,.5,.25,.25,.03,E("#f3ecd9"),24,16),f.box(-.012,4.98,.52,.012,5.16,.54,j,19,.004),f.box(0,4.97,.52,.13,4.995,.54,j,19,.004))}(f.p.length||x.plants.length||x.bush.length)&&s.push({id:h.id,lvl:h.lvl||0,y0:g*t,box:[h.x0*t,-h.z1*t,h.x1*t,-h.z0*t],p:f.p,n:f.n,c:f.c,k:f.k});let T=y=>[y[0]*t,y[2]*t,-y[1]*t,y[3]];o.plants.push(...x.plants.map(T)),o.flowers.push(...x.flowers.map(T)),o.bush.push(...x.bush.map(y=>[y[0]*t,y[2]*t,-y[1]*t,y[3]*t,y[4]*t,y[5]*t]))}return{cells:s,fires:r,plants:o.plants,flowers:o.flowers,bush:o.bush}}function Ah(n,t,e,i){let s=t[6],r=Math.min(t[0],t[2]),o=Math.max(t[0],t[2]),a=Math.min(t[1],t[3]),l=Math.max(t[1],t[3]),c=Math.min(t[4],t[5]),u=Math.max(t[4],t[5]),h=o-r,f=l-a,m=u-c,g=m>Math.max(h,f),x={deer:[e.wood,g?29:16],deerD:[e.dark,g?29:16],trunk:[e.dark,g?29:16],squirrel:[E("#a55f3e"),15],mapleD:[E("#9a4a32"),11],awning:[e.soft[(t[7]||0)%3],20],light:[E("#e9e5da"),24],wall:[E("#d9ccb0"),24],wallS:[E("#bfb399"),24],rock:[E("#a19d94"),15],rockD:[E("#6d6a65"),15],lamp:[E("#3a3b3d"),19],ink:[E("#1d1e20"),19],walk:[E("#c9c5ba"),30],win:[E("#9fb6bd"),33],water:[E("#9cc6cb"),1],leaf:[E("#4f7a36"),20],flower:[E("#d9a13a"),30],blossom:[E("#d58aa0"),20],pleaf:[E("#b9702f"),20],bfly:[E("#d98f35"),20],pine:[E("#3f5f46"),24],antler:[E("#d8c9a8"),15],path:[E("#c9a65e"),20],rabbit:[E("#cfc6b4"),15],winL:[E("#ffe9bd"),2],lampL:[E("#ffe9bd"),2],bulb:[E("#ffe9bd"),2],car:[E("#8b2f28"),34]}[s]||[i&&i(s,t[7]||0)||E("#a89a80"),24];if(!(h>.001&&f>.001&&m>.001)){h>.001&&f>.001&&n.quad([[r,u+.01,a],[o,u+.01,a],[o,u+.01,l],[r,u+.01,l]],x[0],x[1],[0,1,0]);return}let d=x[1]===20&&Math.min(h,f,m)>.2,p=Se(x[0],Math.max(.3,1+(Number(t[8])||0)*.5));n.box(r,c,a,o,u,l,p,x[1],d?Math.min(.16,m*.3):.035,d&&Math.max(h,f)<8?.04:0)}function pg(n,t,e,i){if(t[4]>=.03)return;let[s,r,o,a]=t,l=.045,c=e.soft,u=o-s,h=a-r,f=(R,T,y)=>n.quad([[s+R,y,r+R],[o-R,y,r+R],[o-R,y,a-R],[s+R,y,a-R]],T,20,[0,1,0]),m=Math.min(u,h);n.box(s,.005,r,o,l,a,Se(c[0],.8),20,.015),f(m*.05,c[1],l+.003),f(m*.075,Se(c[0],.8),l+.006),f(m*.14,c[2],l+.009),f(m*.16,Se(c[0],.95),l+.012);let g=(R,T,y,D,v)=>n.quad([[R-y,v,T],[R,v,T-y],[R+y,v,T],[R,v,T+y]],D,20,[0,1,0]),x=u>h,d=Math.max(1,Math.round((x?u:h)/m*1.6)),p=(s+o)/2,M=(r+a)/2,_=(x?u:h)*.7/d;for(let R=0;R<d;R++){let T=(R-(d-1)/2)*_,y=x?p+T:p,D=x?M:M+T,v=Math.min(_*.5,m*.26);g(y,D,v,c[1],l+.015),g(y,D,v*.76,c[2],l+.018),g(y,D,v*.45,c[1],l+.021),g(y,D,v*.22,Se(c[0],.7),l+.024)}let b=m*.107;for(let[R,T,y]of[[s,o,0],[r,a,1]]){let D=Math.round((T-R)/.55);for(let v=1;v<D;v++){let S=R+(T-R)*v/D;for(let O of[0,1]){let Z=y?O?o-b:s+b:O?a-b:r+b;y?g(Z,S,m*.022,c[1],l+.01):g(S,Z,m*.022,c[1],l+.01)}}}}function Lh(n,t){let e=new vn(t),i=mr((n||1)*104729);return gr.car(e,null,i),e}var We=6.28319;var No=["#b8412f","#3f6a8a","#5c8a5c","#d9a743"];var es=E("#7a5434"),vr=E("#4d3320"),fn=E("#2f3234"),_r=32,mg=(n,t,e,i,s,r,o,a,l=8)=>{for(let c=0;c<l;c++){let u=c/l*We,h=(c+1)/l*We,f=c%2?a:o,m=4,g=(_,b)=>{let R=b/m,T=Math.sin(R*1.45)/Math.sin(1.45),y=s*T;return[t+Math.cos(_)*y,e-r*R*R,i+Math.sin(_)*y,Math.cos(_)*.5*R,1-.4*R,Math.sin(_)*.5*R]};for(let _=0;_<m;_++){let b=g(u,_),R=g(h,_),T=g(h,_+1),y=g(u,_+1);n.tri3(b,R,T,f,20),n.tri3(b,T,y,f,20)}let x=g(u,m),d=g(h,m),p=[x[0],x[1]-.12,x[2],x[3],0,x[5]],M=[d[0],d[1]-.12,d[2],d[3],0,d[5]];n.tri3(x,d,M,Se(f,.9),20),n.tri3(x,M,p,Se(f,.9),20)}},Ih=(n,t,e,i,s,r="#1a1b1c",o="#d9a743")=>{n.rod([t,i,e-s/2],[t,i,e+s/2],i,E(r),20,24);for(let a of[-1,1])n.blob(t,i,e+a*s/2,i*.97,i*.97,.015,E(r),20,24),n.blob(t,i,e+a*(s/2+.01),i*.5,i*.5,.03,E(o),24,18),n.blob(t,i,e+a*(s/2+.03),i*.14,i*.14,.04,fn,19,10);for(let a=0;a<22;a++){let l=a/22*We;n.rod([t+Math.cos(l)*i,i+Math.sin(l)*i,e-s/2],[t+Math.cos(l+.14)*i,i+Math.sin(l+.14)*i,e+s/2],.022,Se(E(r),1.6),20,4)}},gc={palm(n,t,e,i){let s=e.h,r=e.lean||0,o=11,a=[0,0,0];for(let l=1;l<=o;l++){let c=l/o,u=[r*c*c*s*.3,c*s,Math.sin(e.id)*c*c*s*.06];n.rod(a,u,.17-.055*c+.025,E(l%2?"#8d7355":"#7b6246"),29,10,.15-.055*c),a=u}n.blob(0,.06,0,.3,.2,.3,E("#7b6246"),29,12);for(let l=0;l<5;l++){let c=l*1.257;n.blob(a[0]+Math.cos(c)*.16,a[1]-.16,a[2]+Math.sin(c)*.16,.11,.13,.11,E(l%2?"#6d5a2c":"#4f3a20"),29,8)}i.push(["palm",...a,t()*6,s*.19,s*.19,"leaf",e.lv||0])},cactus(n,t,e){let i=E("#5f8a56"),s=Se(i,.7),r=e.h,o=(l,c,u,h,f)=>{for(let g=0;g<9;g++){let x=g/9*We,d=Math.cos(x)*f*.62,p=Math.sin(x)*f*.62;n.rod([l+d,u,c+p],[l+d,h,c+p],f*.42,i,20,6),n.blob(l+d*.8,h,c+p*.8,f*.5,f*.55,f*.5,i,20,6)}n.turn(l,c,[[f*.8,u],[f*.8,h],[.001,h+f*.8]],s,20,12)};o(0,0,0,r-.1,.24);let a=(l,c,u)=>{n.rod([l*.1,c,0],[l*.52,c+.1,0],.15,i,20,10),n.blob(l*.53,c+.1,0,.17,.17,.17,i,20,10),o(l*.56,0,c+.1,u,.16)};e.arms&1&&a(-1,r*.42,r*.8),e.arms&2&&a(1,r*.52,r*.9);for(let l=0;l<4;l++){let c=l*1.6;n.blob(Math.cos(c)*.12,r+.08,Math.sin(c)*.12,.055,.05,.055,E("#e87f9a"),20,7)}},pear(n,t,e){let i=e.s,s=[E("#6f9a58"),E("#7ea764"),E("#638d50")],r=(o,a,l,c,u,h)=>{let f=n.f;if(n.at((m,g)=>[f(0,0)[0]+o+m*Math.cos(u)-g*Math.sin(u),f(0,0)[1]+l+m*Math.sin(u)+g*Math.cos(u)]),n.blob(0,a,0,c,c*1.2,c*.26,s[h%3],20,14),h>1)for(let m=0;m<3;m++)n.blob((m-1)*c*.5,a+c*(1.1-Math.abs(m-1)*.15),0,.04,.06,.04,E("#c0384a"),20,7);n.at(f)};r(0,.32*i,0,.3*i,.3,0),r(-.34*i,.66*i,.06,.24*i,.9,1),r(.32*i,.74*i,-.05,.24*i,-.5,2),r(.02*i,.98*i,.08,.22*i,.1,3),r(-.44*i,1.05*i,.1,.19*i,1.5,4)},yucca(n,t,e){let i=e.h;n.rod([0,0,0],[.1,i*.6,0],.1,E("#6a563e"),29,9),n.rod([.1,i*.6,0],[-.25,i,.1],.085,E("#6a563e"),29,9),n.rod([.1,i*.6,0],[.5,i*.95,-.1],.075,E("#6a563e"),29,9);for(let[s,r,o]of[[-.25,i,.1],[.5,i*.95,-.1]])for(let a=0;a<46;a++){let l=a*2.4,c=1.15-a/46*1.7,u=[Math.cos(l)*Math.cos(c),Math.sin(c),Math.sin(l)*Math.cos(c)];n.rod([s,r,o],[s+u[0]*.56,r+u[1]*.56,o+u[2]*.56],.022,E(a%3?"#7f9a58":"#96ab66"),20,3,.003)}},tumble(n,t){for(let e=0;e<40;e++){let i=t()*We,s=t()*3,r=i+1.4+t(),o=t()*3,a=(l,c)=>[Math.cos(l)*Math.sin(c)*.36,.36+Math.cos(c)*.34,Math.sin(l)*Math.sin(c)*.36];n.rod(a(i,s),a(r,o),.008,E("#a88a58"),29,3)}},skull(n){let t=E("#e5dcc6");n.blob(0,.15,0,.1,.1,.13,t,15,12),n.blob(0,.09,.14,.06,.055,.11,t,15,10);for(let e of[-1,1])n.rod([e*.07,.2,0],[e*.24,.24,0],.028,E("#cdbf9f"),15,7,.02),n.rod([e*.24,.24,0],[e*.34,.38,.03],.02,E("#8f7f62"),15,7,.004),n.blob(e*.06,.16,.1,.026,.03,.02,E("#1c1815"),24,7)},pole(n){n.rod([0,0,0],[0,6.3,0],.13,E("#6b5237"),29,10,.1),n.box(-1,5.42,-.06,1,5.56,.06,E("#6b5237"),16,.01),n.rod([-.5,5.45,0],[0,4.9,0],.02,fn),n.rod([.5,5.45,0],[0,4.9,0],.02,fn);for(let t of[-.8,0,.8])n.turn(t,0,[[.03,5.56],[.06,5.62],[.04,5.66],[.06,5.7],[.02,5.76]],E("#8fb0a8"),30,9)},sign(n){n.rod([0,0,0],[0,2.05,0],.035,E("#8d9294"),31,8);let t=(e,i,s)=>{n.quad([[0,2-e,i],[e,2,i],[0,2+e,i],[-e,2,i]],s,24,[0,0,-1])};t(.5,-.04,E("#f0bd2c")),t(.44,-.043,E("#1d1e20")),t(.42,-.046,E("#f0bd2c"));for(let[e,i]of[[[-.07,1.78],[.05,1.96]],[[.05,1.96],[-.05,2.08]],[[-.05,2.08],[.06,2.24]]])n.rod([e[0],e[1],-.055],[i[0],i[1],-.055],.03,E("#1d1e20"),24,5)},hay(n,t){n.rod([-.62,.66,0],[.62,.66,0],.66,E("#d2aa58"),20,30);for(let e of[-1,1])for(let i=0;i<6;i++)n.rod([e*(.62+.012*(6-i)),.66,0],[e*(.622+.012*(6-i)),.66,0],.64-i*.1,E(i%2?"#c29a4a":"#e0bd70"),20,26);for(let e=0;e<90;e++){let i=t()*We,s=(t()-.5)*1.2,r=.66;n.rod([s,.66+Math.sin(i)*r,Math.cos(i)*r],[s+(t()-.5)*.25,.66+Math.sin(i+.1)*(r+.05),Math.cos(i+.1)*(r+.05)],.007,E("#e8ca82"),20,3)}for(let e of[-.3,.3])n.rod([e-.008,.66,0],[e+.008,.66,0],.668,E("#8d6a2c"),20,30)},pumpkin(n,t){for(let e=0;e<9;e++){let i=e/9*We;n.blob(Math.cos(i)*.11,.16,Math.sin(i)*.11,.115,.16,.115,E(e%2?"#d87426":"#e58432"),30,9)}n.rod([0,.27,0],[.05,.4,.02],.032,E("#6f7a3c"),29,6,.02)},scarecrow(n,t,e){n.rod([0,0,0],[0,2,0],.035,es,29),n.rod([-.8,1.45,0],[.8,1.45,0],.03,es,29);let i=E(No[(e.lv||0)%4]);n.turn(0,0,[[.3,.78],[.26,1.1],[.24,1.4],[.14,1.56],[.06,1.6]],i,20,14,1,.65);for(let s of[-1,1]){n.rod([s*.16,1.47,0],[s*.66,1.44,0],.1,i,20,10,.12);for(let r=0;r<9;r++)n.rod([s*.66,1.44,0],[s*(.82+t()*.1),1.44+(t()-.6)*.25,(t()-.5)*.2],.009,E("#dcb45c"),20,3)}n.turn(0,0,[[.24,.8],[.22,.5],[.2,.3]],E("#4a5a74"),20,12,1,.7),n.blob(0,1.78,0,.17,.19,.17,E("#d8bb82"),20,14),n.turn(0,0,[[.34,1.86],[.33,1.88],[.16,1.92],[.12,2.14],[.001,2.18]],E("#8a6a34"),20,16);for(let s of[-1,1])n.blob(s*.06,1.8,-.155,.02,.025,.015,E("#1c1815"),24,6)},silo(n){n.turn(0,0,[[1.25,0],[1.25,7]],E("#b9bcb6"),14,32);for(let t=0;t<9;t++)n.turn(0,0,[[1.26,.5+t*.78],[1.29,.52+t*.78],[1.29,.57+t*.78],[1.26,.59+t*.78]],E("#6d7478"),19,32);n.turn(0,0,[[1.32,6.98],[1.3,7.06],[1.12,7.5],[.75,7.85],[.3,8.02],[.001,8.05]],E("#dcdedb"),31,32),n.turn(0,0,[[.16,8],[.18,8.18],[.001,8.3]],E("#8d9294"),31,12);for(let t of[-.18,.18])n.rod([t,.3,-1.36],[t,7.1,-1.36],.022,E("#8d9294"),19);for(let t=0;t<20;t++)n.rod([-.18,.5+t*.33,-1.36],[.18,.5+t*.33,-1.36],.015,E("#8d9294"),19,5)},windmill(n,t,e,i,s){n.turn(0,0,[[1.35,0],[1.28,.5],[.78,7],[.86,7.05],[.86,7.15]],E("#e8e2d2"),10,24),n.turn(0,0,[[.95,7.1],[.85,7.5],[.5,8.1],[.001,8.4]],E("#6b4a30"),12,20),n.door(-.36,0,.36,1.75,1.22,es,.2,29),n.at((r,o)=>[-r,-o]),n.door(-.36,0,.36,1.75,1.22,es,.2,29),n.at();for(let r of[3,5])n.box(-.22,r,-(1.31-r*.075),.22,r+.5,-(1.25-r*.075),E("#28343a"),3,.02);n.rod([0,7.45,-.7],[0,7.45,-1.35],.09,vr,29),s.spin=[0,7.45,-1.3,.7],s.spinPen=r=>{r.blob(0,0,0,.2,.2,.14,vr,29,12);for(let o=0;o<4;o++){let a=o*We/4,l=Math.cos(a),c=Math.sin(a),u=(h,f,m=0)=>[l*h-c*f,c*h+l*f,m];r.rod(u(0,0),u(3.6,0),.055,vr,29,6,.03);for(let h=0;h<9;h++)r.rod(u(.8+h*.33,-.06),u(.8+h*.33,.72,.05),.018,es,29,4);r.rod(u(.8,.72,.05),u(3.45,.72,.05),.02,es,29,4),r.quad([[...u(.85,.04,.03)],[...u(3.4,.04,.03)],[...u(3.4,.7,.06)],[...u(.85,.7,.06)]],E("#efe7d2"),20)}}},tractor(n,t,e){let i=E(e.lv?"#4c7a3c":"#b23b2a"),s=E("#d9a743");n.box(-.1,.75,-.32,1.5,1.3,.32,i,34,.12),n.box(1.42,.8,-.26,1.54,1.24,.26,fn,19,.03);for(let r=0;r<5;r++)n.box(1.53,.86+r*.075,-.2,1.555,.9+r*.075,.2,E("#8d9294"),31,.005);for(let r of[-1,1])n.blob(1.5,1.2,r*.24,.05,.08,.08,E("#fff3d0"),30,10),n.box(-1,1.32,r*.62-.17,-.15,1.42,r*.62+.17,i,34,.05),Ih(n,-.58,r*.66,.68,.32),Ih(n,1.08,r*.5,.38,.2);n.box(-1,.7,-.42,-.05,.92,.42,fn,19,.04),n.box(-.72,.95,-.24,-.3,1.06,.24,E("#2a2a2a"),20,.04),n.box(-.78,1,-.24,-.7,1.42,.24,E("#2a2a2a"),20,.04);for(let r of[-.92,-.06])for(let o of[-.42,.42])n.rod([r,.9,o],[r,2.2,o],.025,fn);n.box(-1.08,2.18,-.55,.08,2.27,.55,i,34,.04),n.rod([.9,1.28,.12],[.9,1.95,.12],.035,fn),n.rod([-.02,1.1,0],[-.16,1.42,0],.02,fn);for(let r=0;r<12;r++){let o=r/12*We,a=(r+1)/12*We;n.rod([-.16+Math.sin(o)*.06,1.42+Math.sin(o)*.13,Math.cos(o)*.16],[-.16+Math.sin(a)*.06,1.42+Math.sin(a)*.13,Math.cos(a)*.16],.014,fn,19,5)}},sunflower(n,t,e){let i=e.h,s=E("#5f8a3a"),r=Math.sin(e.id)*.08;n.rod([0,0,0],[r,i*.97,0],.022,s,20,6);for(let a=0;a<5;a++){let l=a*2.2,c=i*(.28+a*.13),u=Math.cos(l),h=Math.sin(l);n.quad([[u*.02,c,h*.02],[u*.16-h*.09,c+.07,h*.16+u*.09],[u*.34,c-.02,h*.34],[u*.16+h*.09,c+.07,h*.16-u*.09]],s,20,[u*.3,.9,h*.3])}let o=[r,i,-.05];for(let a=0;a<2;a++)for(let l=0;l<16;l++){let c=(l+a*.5)/16*We,u=.25-a*.04,h=.042,f=Math.cos(c),m=Math.sin(c),g=o[2]-a*.015;n.quad([[o[0]+f*.09,o[1]+m*.09,g],[o[0]+f*u*.7-m*h,o[1]+m*u*.7+f*h,g-.02],[o[0]+f*u,o[1]+m*u,g+.01],[o[0]+f*u*.7+m*h,o[1]+m*u*.7-f*h,g-.02]],E(a?"#f5c53a":"#e9a727"),20,[0,.1,-1])}n.blob(o[0],o[1],o[2]-.01,.11,.11,.04,E("#4a2f1c"),20,12),n.blob(o[0],o[1],o[2]+.03,.1,.1,.05,s,20,10)},umbrella(n,t,e){n.rod([0,0,0],[0,2.5,0],.025,E("#d9dcda"),31,8),mg(n,0,2.55,0,1.4,.52,E(No[(e.lv||0)%4]),E("#f3eee0"),10),n.blob(0,2.6,0,.04,.07,.04,E("#d9dcda"),31,8);let i=E(No[((e.lv||0)+1)%4]);for(let s of[-1,1]){for(let r of[-.3,.3]){n.rod([.45,.3,s*1.05+r],[1.55,.32,s*1.05+r],.025,E("#e9e4d6"),16),n.rod([1.4,.32,s*1.05+r],[1.95,.95,s*1.05+r],.025,E("#e9e4d6"),16);for(let o of[.55,1.35])n.rod([o,0,s*1.05+r],[o,.3,s*1.05+r],.025,E("#e9e4d6"),29)}for(let r=0;r<7;r++){let o=.47+r*.14;n.box(o,.32,s*1.05-.3,o+.13,.345,s*1.05+.3,r%2?E("#f3eee0"):i,20,.01)}n.quad([[1.42,.35,s*1.05-.29],[1.95,.97,s*1.05-.29],[1.95,.97,s*1.05+.29],[1.42,.35,s*1.05+.29]],i,20)}n.box(-.9,.005,-.45,.3,.03,.45,E("#f0e6d0"),20,.01),n.box(-.75,.03,-.45,-.6,.034,.45,i,20,.002),n.box(0,.03,-.45,.15,.034,.45,i,20,.002)},boat(n,t,e,i,s){let r=E(No[(e.lv||0)%4]),o=14,a=(c,u)=>{let h=c/o*2-1,f=.62*Math.sqrt(Math.max(0,1-Math.pow(Math.abs(h),2.6))),m=u/6*Math.PI,g=Math.sin(m);return[h*1.75,.62+Math.abs(h)*.12-g*.62*(1-.35*h*h),Math.cos(m)*f,0,-g,Math.cos(m)]};for(let c=0;c<o;c++)for(let u=0;u<6;u++){let h=a(c,u),f=a(c+1,u),m=a(c+1,u+1),g=a(c,u+1);n.tri3(h,f,m,r,34),n.tri3(h,m,g,r,34)}for(let c=0;c<o;c++){let u=a(c,0),h=a(c+1,0),f=a(c+1,6),m=a(c,6);n.quad([[u[0],u[1]-.05,u[2]],[h[0],h[1]-.05,h[2]],[f[0],f[1]-.05,f[2]],[m[0],m[1]-.05,m[2]]],E("#c29a62"),16,[0,1,0]);for(let g of[0,6])n.rod(a(c,g).slice(0,3),a(c+1,g).slice(0,3),.035,E("#efe9da"),24,6)}n.rod([0,.5,0],[0,3.7,0],.04,E("#b98a55"),29),n.rod([0,.95,0],[-1.2,.92,.1],.03,E("#b98a55"),29);let l=(c,u,h,f)=>{for(let g=0;g<6;g++)for(let x=0;x<6;x++){let d=(R,T)=>{let y=c[0]+(u[0]-c[0])*T+(h[0]-u[0])*R*T,D=c[1]+(u[1]-c[1])*T+(h[1]-u[1])*R*T;return[y,D,f*Math.sin(R*3.14)*T*(1.2-T),0,0,1]},p=d(g/6,x/6),M=d((g+1)/6,x/6),_=d((g+1)/6,(x+1)/6),b=d(g/6,(x+1)/6);n.tri3(p,M,_,E("#f4efe2"),20),n.tri3(p,_,b,E("#f4efe2"),20)}};l([.04,3.5],[.1,.95],[1.6,.95],.5),l([-.05,3.3],[-.06,1],[-1.15,1],.4),s.bob=1},starfish(n,t,e){let i=E(["#d9793a","#c9566a","#d9b36a"][(e.fc||0)%3]);for(let s=0;s<5;s++){let r=s/5*We+e.id;n.rod([0,.02,0],[Math.cos(r)*.13,.012,Math.sin(r)*.13],.032,i,15,7,.008)}n.blob(0,.02,0,.045,.028,.045,i,15,9)},castle(n,t){let e=E("#d8b478"),i=(s,r,o,a)=>{n.turn(s,r,[[o*1.15,0],[o,a*.8],[o*1.1,a*.82],[o*1.1,a]],e,15,14),n.disc(s,a*.97,r,o,e,15,14);for(let l=0;l<6;l++){let c=l/6*We;n.box(s+Math.cos(c)*o-.02,a*.98,r+Math.sin(c)*o-.02,s+Math.cos(c)*o+.02,a+.06,r+Math.sin(c)*o+.02,e,15,.005)}};n.box(-.3,0,-.28,.3,.3,.28,e,15,.03);for(let s of[-.32,.32])for(let r of[-.3,.3])i(s,r,.11,.5);i(0,0,.15,.62),n.box(-.07,0,-.3,.07,.15,-.275,E("#7d6238"),24,.01),n.rod([0,.6,0],[0,.92,0],.008,es,29,5),n.quad([[0,.92,0],[.17,.86,0],[0,.8,0],[0,.86,0]],E("#c0392f"),20),n.blob(0,0,0,.75,.06,.7,e,15,18)},tower(n){let t=E("#e9e4d6");for(let i of[-1,1])for(let s of[-1,1])n.rod([i*.8,0,s*.8],[i*.58,1.62,s*.58],.055,t,29);for(let i of[-1,1])n.rod([-.76,.25,i*.76],[.6,1.45,i*.6],.03,t,29),n.rod([.76,.25,i*.76],[-.6,1.45,i*.6],.03,t,29);n.box(-1.05,1.58,-1.05,1.05,1.68,1.05,E("#b98a55"),16,.01),n.box(-.75,1.68,-.55,.75,2.85,.75,E("#7fa9b8"),10,.02),n.box(-.55,2,-.58,.55,2.6,-.53,E("#28343a"),3,.01);for(let i of[-.58,0,.56])n.box(i-.02,1.95,-.6,i+.04,2.65,-.54,t,24,.005);for(let i of[-1,1])n.rod([i,1.68,-1],[i,2.35,-1],.025,t,29);n.rod([-1,2.35,-1],[1,2.35,-1],.025,t,16),n.rod([-1,2.02,-1],[1,2.02,-1],.018,t,16);let e=[[-1,2.85,-1],[1,2.85,-1],[1,2.85,1],[-1,2.85,1]];for(let i=0;i<4;i++){let s=e[i],r=e[(i+1)%4];n.quad([s,r,[0,3.45,0],[0,3.45,0]],E("#b8412f"),12)}n.rod([.75,3,.5],[.75,4.5,.5],.015,fn),n.quad([[.75,4.5,.5],[1.25,4.4,.52],[1.25,4.16,.52],[.75,4.14,.5]],E("#c0392f"),20);for(let i=0;i<6;i++)n.box(-.3,i*.27,-1.05-(6-i)*.17,.3,i*.27+.05,-.85-(6-i)*.17,E("#b98a55"),16,.01)},lamp(n){let t=fn;n.turn(0,0,[[.13,0],[.12,.25],[.07,.32],[.055,.6],[.045,4.1],[.07,4.14],[.05,4.2]],t,19,12),n.rod([0,4.15,0],[.2,4.42,0],.03,t,19),n.rod([.2,4.42,0],[.62,4.48,0],.028,t,19),n.turn(.75,0,[[.05,4.56],[.14,4.5],[.27,4.36],[.26,4.34]],t,19,16),n.blob(.75,4.34,0,.16,.09,.16,E("#fff0cc"),2,14)},hydrant(n){let t=E("#b8342a");n.turn(0,0,[[.17,0],[.17,.05],[.11,.07],[.11,.46],[.15,.48],[.15,.52],[.12,.58],[.05,.66],[.035,.72],[.001,.73]],t,30,16);for(let e of[-1,1])n.rod([e*.1,.34,0],[e*.2,.34,0],.05,t,30,10),n.rod([e*.2,.34,0],[e*.225,.34,0],.058,E("#d9b13a"),30,6);n.rod([0,.34,-.1],[0,.34,-.2],.068,t,30,10)},bin(n){n.turn(0,0,[[.27,0],[.31,.92],[.33,.94],[.33,.98],[.27,.98],[.25,.4]],E("#39463f"),19,18);for(let t=0;t<18;t++){let e=t/18*We;n.rod([Math.cos(e)*.285,.03,Math.sin(e)*.285],[Math.cos(e)*.325,.92,Math.sin(e)*.325],.013,E("#4d5d54"),19,4)}n.turn(0,0,[[.34,1.02],[.3,1.12],[.12,1.17],[.12,1.12]],E("#39463f"),19,18)},tlight(n,t,e,i,s){n.turn(0,0,[[.14,0],[.12,.2],[.06,.3],[.055,2.9]],fn,19,12),n.box(-.2,2.85,-.14,.2,3.9,.14,E("#2c3130"),19,.04);for(let r=0;r<3;r++)n.blob(0,3.7-r*.32,-.14,.11,.11,.03,E(["#4a1512","#4a3a10","#123f1e"][r]),30,12),n.turn(0,0,[[.001,0]],fn,19,3),n.box(-.14,3.8-r*.32,-.27,.14,3.82-r*.32,-.12,E("#2c3130"),19,.005);s.sig=1},mailbox(n){n.box(-.05,0,-.05,.05,1.02,.05,E("#efe9da"),29,.01),n.box(-.12,.98,-.28,.12,1.12,.28,E("#4b5a63"),24,.01),n.rod([0,1.12,-.28],[0,1.12,.28],.12,E("#4b5a63"),24,18),n.blob(0,1.12,-.28,.12,.12,.012,E("#5d6e78"),24,16),n.box(.125,1.12,0,.14,1.36,.03,E("#c0392f"),24,.003),n.box(.125,1.27,0,.14,1.36,.15,E("#c0392f"),24,.003)},snowman(n){let t=E("#f3f6fa");n.blob(0,.4,0,.47,.43,.47,t,15,20),n.blob(0,1.03,0,.33,.31,.33,t,15,18),n.blob(0,1.47,0,.23,.22,.23,t,15,16),n.turn(0,0,[[.25,1.2],[.29,1.25],[.25,1.32]],E("#b8342a"),20,18),n.box(.08,.82,-.36,.2,1.24,-.27,E("#b8342a"),20,.03),n.rod([0,1.47,-.2],[.02,1.44,-.46],.035,E("#e07f2c"),24,8,.004);for(let e of[-1,1])n.blob(e*.08,1.54,-.2,.026,.026,.02,E("#17181a"),24,7),n.rod([e*.28,1.08,0],[e*.78,1.38,.05],.018,vr,29,5),n.rod([e*.62,1.29,.03],[e*.7,1.45,0],.012,vr,29,4);for(let e of[.85,1,1.13])n.blob(0,e,-.33+(e-1)*(e-1),.028,.028,.02,E("#17181a"),24,7);n.turn(0,0,[[.3,1.64],[.3,1.67],[.18,1.67],[.17,1.98],[.001,1.98]],E("#22252b"),20,18),n.turn(0,0,[[.182,1.69],[.18,1.76]],E("#b8342a"),20,18)},sled(n){let t=E("#b23b2a");for(let e of[-.2,.2]){n.rod([-.62,.04,e],[.5,.04,e],.018,fn),n.rod([.5,.04,e],[.72,.3,e],.018,fn);for(let i of[-.4,.3])n.rod([i,.04,e],[i,.2,e],.016,fn)}for(let e=0;e<4;e++)n.box(-.58,.2,-.26+e*.135,.52,.235,-.14+e*.135,t,16,.01);n.rod([.72,.3,-.2],[.72,.3,.2],.018,fn)},xmas(n,t){for(let e=0;e<96;e++){let i=e/96,s=.9+i*5.1,r=1.45*(1-i)+.06,o=i*46;n.blob(Math.cos(o)*r,s,Math.sin(o)*r,.05,.06,.05,E(["#ff5a46","#ffd36a","#6ad0ff","#7dff9a","#ff9ad0"][e%5]),2,6),e%4===0&&n.blob(Math.cos(o+2)*r*.96,s-.1,Math.sin(o+2)*r*.96,.11,.11,.11,E(["#c0392f","#d9b13a","#e9e4d6"][e/4%3]),31,9)}for(let e=0;e<10;e++){let i=e/10*We,s=e%2?.12:.3,r=(e+1)/10*We,o=e%2?.3:.12,a=6.65;n.tri3([0,a,-.06,0,0,-1],[Math.sin(i)*s,a+Math.cos(i)*s,0,0,0,-1],[Math.sin(r)*o,a+Math.cos(r)*o,0,0,0,-1],E("#ffdf7a"),2),n.tri3([0,a,.06,0,0,1],[Math.sin(i)*s,a+Math.cos(i)*s,0,0,0,1],[Math.sin(r)*o,a+Math.cos(r)*o,0,0,0,1],E("#ffdf7a"),2)}for(let[e,i,s]of[[.9,-.7,"#b8412f"],[-.8,-.9,"#3f6a8a"],[.2,-1.15,"#5c8a5c"],[-1.2,.1,"#d9a743"]])n.box(e-.2,0,i-.18,e+.2,.32,i+.18,E(s),24,.02),n.box(e-.03,0,i-.185,e+.03,.325,i+.185,E("#f3eee0"),20,.004),n.box(e-.205,0,i-.03,e+.205,.325,i+.03,E("#f3eee0"),20,.004)},bamboo(n,t,e,i){for(let s=0;s<8;s++){let r=t()*We,o=.15+t()*.55,a=Math.cos(r)*o,l=Math.sin(r)*o,c=e.h*(.72+t()*.34),u=(t()-.5)*.7,h=(t()-.5)*.7,f=Math.round(c/.42),m=E(["#8aa84a","#a3b858","#7a9c44","#b7b860"][s%4]),g=[a,0,l];for(let x=1;x<=f;x++){let d=x/f,p=[a+u*d*d,c*d,l+h*d*d];n.rod(g,p,.042*(1-d*.5),m,30,8,.04*(1-d*.5)),n.rod([p[0],p[1]-.012,p[2]],[p[0],p[1]+.012,p[2]],.05*(1-d*.5),Se(m,.65),30,8),g=p}for(let x=0;x<4;x++){let d=.5+x*.16;i.push(["fern",a+u*d*d,c*d,l+h*d*d,t()*6,.62,.5,"leafL",e.lv||0])}}},lantern(n){let t=E("#9a968c"),e=Se(t,.8);n.turn(0,0,[[.3,0],[.3,.08],[.24,.16],[.13,.22],[.11,.4],[.13,.5],[.11,.62],[.13,.76],[.27,.82],[.3,.88],[.27,.9]],t,15,6);for(let i=0;i<6;i++){let s=i/6*We;n.rod([Math.cos(s)*.2,.9,Math.sin(s)*.2],[Math.cos(s)*.2,1.2,Math.sin(s)*.2],.03,e,15,6)}n.turn(0,0,[[.13,.9],[.13,1.2]],E("#ffdf9e"),2,6),n.turn(0,0,[[.24,1.19],[.46,1.22],[.44,1.27],[.24,1.4],[.1,1.5],[.08,1.54],[.12,1.6],[.08,1.7],[.001,1.76]],t,15,6),n.blob(.1,1.36,.12,.17,.04,.14,E("#6f8a45"),20,9)},lily(n,t,e){let i=E(["#5c8a48","#6d9a50","#4f7c42"][(e.id||0)%3]),s=16;for(let r=1;r<s;r++){let o=r/s*We,a=(r+1)/s*We;n.tri3([0,.012,0,0,1,0],[Math.cos(o)*.25,.022,Math.sin(o)*.25,0,1,0],[Math.cos(a)*.25,.022,Math.sin(a)*.25,0,1,0],i,30)}if(e.id%2)for(let r=0;r<2;r++)for(let o=0;o<8;o++){let a=(o+r*.5)/8*We,l=r?1.1:.55,c=Math.cos(a),u=Math.sin(a),h=.12-r*.03;n.quad([[.03,.03,0],[.03+c*h*.6*Math.cos(l)-u*.025,.03+h*.6*Math.sin(l),u*h*.6*Math.cos(l)+c*.025],[.03+c*h*Math.cos(l),.03+h*Math.sin(l),u*h*Math.cos(l)],[.03+c*h*.6*Math.cos(l)+u*.025,.03+h*.6*Math.sin(l),u*h*.6*Math.cos(l)-c*.025]],E(r?"#f7d3e0":"#eba9c2"),20,[0,1,0])}},birdbath(n){let t=E("#b5b1a6");n.turn(0,0,[[.22,0],[.22,.06],[.1,.12],[.07,.3],[.09,.5],[.07,.66],[.16,.74],[.38,.84],[.42,.92],[.38,.92],[.3,.86],[.001,.84]],t,15,22),n.disc(0,.89,0,.35,E("#9cc6cb"),1,20)}},mc=["#b8513a","#3f6a8a","#5c7d52","#c99a3e","#7a5470","#d9d2c0","#40505e","#a8465a"],gg=["#3b4656","#5a5044","#2f3336","#7a6a50"],xg=["#8d5a3c","#c98f68","#e3b48f","#6b432c","#d9a27c"],vg=["#2a1d15","#5a3a20","#a8783c","#1c1a1a","#8a8580"];function Dh(n,t){let e=mr((n||1)*7919),i=g=>E(g[e()*g.length|0]),s=i(mc),r=i(gg),o=i(xg),a=i(vg),l=e()<.45,c=e()<.3,u=new vn(t),h=new vn(t),f=new vn(t),m=new vn(t);u.turn(0,0,[[.001,.78],[.155,.8],[.165,.92],[.145,1.06],[.17,1.24],[.185,1.36],[.15,1.44],[.07,1.49],[.055,1.52]],s,20,16,1.12,.7),u.turn(0,0,[[.15,.76],[.166,.86],[.162,.94]],r,20,16,1.1,.74),u.turn(0,0,[[.052,1.46],[.05,1.58]],o,_r,10),c&&u.turn(0,0,[[.23,.62],[.19,.9],[.16,1.06],[.19,1.3],[.16,1.44]],Se(s,.7),20,16,1.1,.76),e()<.35&&u.box(-.14,1,-.27,.14,1.4,-.1,i(mc),20,.06),h.blob(0,.1,0,.092,.122,.105,o,_r,16),h.blob(0,.15,-.018,.1,.1,.108,a,20,14),l&&h.blob(0,.06,-.055,.1,.14,.07,a,20,12),h.blob(0,.09,.105,.016,.02,.02,o,_r,6);for(let g of[-1,1])h.blob(g*.036,.115,.092,.011,.012,.008,E("#1a1614"),24,6);return e()<.25&&h.turn(0,0,[[.16,.17],[.155,.185],[.1,.19],[.095,.27],[.001,.28]],i(mc),20,16),f.rod([0,0,0],[0,-.42,.01],.078,r,20,12,.058),f.rod([0,-.42,.01],[0,-.78,-.01],.058,r,20,12,.045),f.blob(0,-.42,.01,.058,.05,.058,r,20,10),f.box(-.045,-.86,-.07,.045,-.76,.15,E("#2b2522"),_r,.04),m.blob(0,0,0,.06,.06,.06,s,20,10),m.rod([0,0,0],[0,-.27,-.02],.055,s,20,10,.044),m.rod([0,-.27,-.02],[0,-.5,.05],.044,s,20,10,.034),m.blob(0,-.56,.065,.034,.05,.034,o,_r,8),{body:u,head:h,leg:f,arm:m}}var xc={duck:[.2,.06,.1,"#7d6a4e","#2f6a48","#e0a13a"],chicken:[.17,.13,.14,"#f1ece0","#f1ece0","#e0a13a"],pigeon:[.12,.05,.07,"#7d8791","#4f6b6a","#c9707a"],crane:[.34,.72,.5,"#f2f0ea","#f2f0ea","#3a3a3a"]};function Ph(n,t){let[e,i,s,r,o,a]=xc[n],l=E(r),c=E(o),u=E(a),h=new vn(t),f=new vn(t),m=new vn(t),g=i+e*.55;h.blob(0,g,0,e*.52,e*.5,e*.95,l,20,14),h.blob(0,g+e*.1,-e*.2,e*.56,e*.36,e*.8,Se(l,.82),20,12),h.rod([0,g+e*.1,-e*.7],[0,g+e*(n==="chicken"?.8:.25),-e*1.35],e*.3,n==="crane"?E("#2a2a2c"):Se(l,.75),20,8,e*.1),h.rod([0,g+e*.2,e*.6],[0,g+s+e*.2,e*.8],e*.24,n==="duck"?c:l,20,10,e*.16);let x=e*.24;f.blob(0,0,0,x,x,x*1.15,c,20,12),f.rod([0,-x*.1,x*.8],[0,-x*.25,x*(n==="crane"?3.4:2)],x*.42,u,30,7,x*.12);for(let d of[-1,1])f.blob(d*x*.8,x*.25,x*.45,x*.16,x*.16,x*.12,E("#141210"),24,6);if(n==="chicken"){for(let d=0;d<3;d++)f.blob(0,x*(1+.15*(d===1?1:0)),x*(.5-d*.5),x*.12,x*.4,x*.3,E("#c0392f"),20,7);f.blob(0,-x*.9,x*.8,x*.14,x*.35,x*.16,E("#c0392f"),20,6)}n==="crane"&&f.blob(0,x*.75,0,x*.6,x*.4,x*.8,E("#c0392f"),20,8),m.rod([0,0,0],[0,-g*.95,0],e*.05,u,24,5);for(let d of[-.5,0,.5])m.rod([0,-g*.95,0],[d*e*.3,-g*.98,e*.34],e*.035,u,24,4);return{body:h,head:f,leg:m,y:g,hy:g+s+e*.3,hz:e*.84,lx:e*.22}}var N=(n,t,e)=>new q(n,t,e),ii=(n,t,e)=>n+(t-n)*e,Ni=(n,t,e)=>Math.max(t,Math.min(e,n)),kh=new Float32Array(256);for(let n=0;n<256;n++){let t=n/255;kh[n]=t<=.04045?t/12.92:Math.pow((t+.055)/1.055,2.4)}var an=n=>kh[Ni(n|0,0,255)],Nn=n=>{let t=parseInt(n.slice(1),16);return N(an(t>>16),an(t>>8&255),an(t&255))},dn=n=>{let t=n|0||625341585;return()=>(t^=t<<13,t^=t>>>17,t^=t<<5,(t>>>0)/4294967296)},Uh=new Set(["ground","grass","lawn","meadow","pasture","field"]),Nh={xmas:"spruce",oak:"oak",maple:"maple",blossom:"blossom",citrus:"citrus",liveoak:"liveoak",willow:"willow",birch:"birch",dead:"dead",pine:"pine",spruce:"spruce",snowpine:"snowpine"},_g=new Set(Object.keys(gc)),Oh=new Set(["bush","berry","fern","flow","grass","mush","rock","stump","log","pleaf"]),_c={deer:{L:.92,leg:.74,r:.2,nu:.42,no:.3,hd:.115,ear:.13,tail:.1,sn:.15,c:["deer","deerD"],h:1,ant:1},fox:{L:.52,leg:.24,r:.1,nu:.1,no:.16,hd:.085,ear:.09,tail:.34,bush:.058,sn:.1,c:["fox","light"],fb:"#c8642a"},rabbit:{L:.22,leg:.08,r:.09,nu:.07,no:.1,hd:.062,ear:.15,tail:.05,bush:.035,sn:.035,c:["rabbit","light"],fb:"#9a8468"},squirrel:{L:.16,leg:.06,r:.055,nu:.05,no:.07,hd:.042,ear:.04,tail:.24,bush:.06,up:1,sn:.03,c:["squirrel","light"],fb:"#a4582c"},hedgehog:{L:.16,leg:.035,r:.085,nu:0,no:.09,hd:.045,ear:.02,tail:0,sn:.05,c:["hedgehog","trunk"],fb:"#6b5540",spk:1},boar:{L:.78,leg:.38,r:.27,nu:.03,no:.28,hd:.16,ear:.1,tail:.14,sn:.2,c:["boar","trunk"],fb:"#4c3c30"},bear:{L:.98,leg:.5,r:.38,nu:.08,no:.36,hd:.2,ear:.085,tail:.05,sn:.11,c:["bear","trunk"],fb:"#3b2a20"},cat:{L:.3,leg:.19,r:.07,nu:.08,no:.1,hd:.06,ear:.05,tail:.3,bush:.02,up:.6,sn:.035,c:["cat","light"],fb:"#8a7a6a"},cow:{L:1.35,leg:.72,r:.38,nu:.08,no:.42,hd:.17,ear:.13,tail:.5,sn:.24,c:["cow","light"],fb:"#6e4a34"},sheep:{L:.72,leg:.36,r:.3,nu:.05,no:.28,hd:.1,ear:.09,tail:.06,sn:.13,c:["sheep","trunk"],fb:"#e8e2d2",wool:1},pig:{L:.8,leg:.27,r:.26,nu:-.02,no:.26,hd:.15,ear:.1,tail:.08,sn:.13,c:["pig","light"],fb:"#dba08e"}},Ae={tS:{value:null},SM:{value:new Me},L:{value:N(0,1,0)},sunC:{value:N(1,1,1)},skyA:{value:N(1,1,1)},gndA:{value:N(1,1,1)},fogC:{value:N(1,1,1)},fogS:{value:N(1,1,1)},fogD:{value:60},fogM:{value:.9},mist:{value:0},eye:{value:N(0,0,0)},time:{value:0},wind:{value:1},snow:{value:0},forest:{value:1},tM:{value:null},mC:{value:N(0,0,0)},stx:{value:1/3072}},yg=`#include <packing>
uniform sampler2D tS;uniform mat4 SM;uniform vec3 L,sunC,skyA,gndA,fogC,fogS,eye;uniform float fogD,fogM,mist,time,wind,snow,forest,stx;
float h21(vec2 p){p=mod(p,2039.);vec3 q=fract(p.xyx*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){return vn(p)*.5+vn(p*2.03+7.1)*.27+vn(p*4.1+3.7)*.15+vn(p*8.3+1.9)*.08;}
float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
float px(float z){return 1.5*sin(z*.075)+.7*sin(z*.033+1.3)+7.*sin(z*.009);}
float shadow(vec3 w,vec3 n){vec4 c=SM*vec4(w+n*mix(.13,.045,clamp(dot(n,L),0.,1.)),1.);c.xyz/=c.w;vec2 e=abs(c.xy-.5);float o=max(e.x,e.y);if(o>.495||c.z>1.)return 1.;float a=ign(gl_FragCoord.xy)*6.283,s=0.;
 for(int i=0;i<9;i++){float r=sqrt((float(i)+.5)/9.)*1.9,b=a+float(i)*2.4;s+=step(c.z-.0009,unpackRGBAToDepth(texture2D(tS,c.xy+vec2(cos(b),sin(b))*r*stx*1.25)));}return mix(s/9.,1.,smoothstep(.4,.495,o));}
vec3 amb(vec3 n){return mix(gndA,skyA,n.y*.5+.5);}
vec3 air(vec3 c,vec3 w){vec3 d=w-eye;float l=length(d);vec3 rd=d/max(l,.001);float f=(1.-exp(-pow(l/fogD,1.6)))*fogM;f=max(f,mist*(1.-exp(-l/16.))*exp(-max(w.y,0.)*.42)*(.65+.35*vn(w.xz*.09+time*.05)));
 return mix(c,mix(fogC,fogS,pow(max(dot(rd,L),0.),4.)*.85),clamp(f,0.,1.));}
`,Hh="vec3 sway(vec3 w,float k,float ph){float g=sin(time*.7+w.x*.11+w.z*.13)*.5+.5;vec3 o=vec3(sin(time*1.7+ph+w.x*.4),sin(time*2.3+ph*1.7)*.4,cos(time*1.4+ph*1.3+w.z*.4));return w+o*k*wind*(.35+g);}",Un=(n,t,e={})=>{let{uniforms:i={},...s}=e;return new Pn({uniforms:{...Ae,...i},vertexShader:n,fragmentShader:yg+t,...s})},Vh=`
#ifdef USE_INSTANCING
 mat4 IM=instanceMatrix;
#else
 mat4 IM=mat4(1.);
#endif
#ifdef USE_INSTANCING_COLOR
 vec3 IC=instanceColor;
#else
 vec3 IC=vec3(1.);
#endif
`,Fh=`attribute vec3 aux;uniform float time,wind;varying vec2 vUv;varying vec3 vN,vW,vC;varying float vA;${Hh}
void main(){${Vh}vUv=uv;vec4 w=modelMatrix*IM*vec4(position,1.);float s=length(IM[1].xyz);w.xyz=sway(w.xyz,aux.y*min(s,12.)*.012,aux.z*6.28);vW=w.xyz;vN=normalize(mat3(modelMatrix)*mat3(IM)*normal);vC=IC*(1.+(aux.z-.5)*.34);vA=aux.x;gl_Position=projectionMatrix*viewMatrix*w;}`,bg="uniform sampler2D map;varying vec2 vUv;void main(){if(texture2D(map,vUv).a<.45)discard;gl_FragColor=packDepthToRGBA(gl_FragCoord.z);}",Vn=(n,t=1,e=0)=>{let i={map:{value:n},tr:{value:t},cap:{value:e}},s=Un(Fh,`uniform sampler2D map;uniform float tr,cap;varying vec2 vUv;varying vec3 vN,vW,vC;varying float vA;
  void main(){vec4 t=texture2D(map,vUv);float a=(t.a-.45)/max(fwidth(t.a),.0001)+.5;if(a<.25)discard;vec3 n=normalize(vN),v=normalize(eye-vW);float s=shadow(vW,n);
   vec3 al=vC*(.42+.78*t.r);float sn=max(cap,snow)*step(-.5,cap)*smoothstep(.25,.75,n.y+t.r*.35-.1);al=mix(al,vec3(.82,.87,.93),sn);
   float d=smoothstep(-.45,1.,dot(n,L)),b=pow(max(dot(-v,L),0.),2.5);
   vec3 c=al*(sunC*s*(d*.72+.06)+amb(n)*mix(.42,1.,vA))+pow(al,vec3(.8))*vec3(1.05,1.05,.6)*sunC*s*b*tr*.42*(1.-sn);
   gl_FragColor=vec4(air(c,vW),clamp(a,0.,1.));}`,{uniforms:i,side:Ve,alphaToCoverage:!0});return s.userData.depth=new Pn({uniforms:{...Ae,...i},vertexShader:Fh,fragmentShader:`#include <packing>
`+bg,side:Ve}),s},Mg=`attribute vec3 aux;uniform float time,wind;varying vec3 vN,vW,vC,vO;varying vec2 vUv;varying float vA;${Hh}
void main(){${Vh}vUv=uv;vO=position;vec4 w=modelMatrix*IM*vec4(position,1.);w.xyz=sway(w.xyz,aux.y*.03,aux.z*6.28);vW=w.xyz;vN=normalize(mat3(modelMatrix)*mat3(IM)*normal);vC=IC;
#ifdef USE_COLOR
 vC*=color;
#endif
 vA=aux.x;gl_Position=projectionMatrix*viewMatrix*w;}`,Ui=(n,t={})=>Un(Mg,`uniform vec3 tint;varying vec3 vN,vW,vC,vO;varying vec2 vUv;varying float vA;
  void main(){vec3 n=normalize(vN);if(!gl_FrontFacing)n=-n;vec3 al=vC*tint;
  #if KIND==1
   float q=vn(vec2(vUv.x*26.,vUv.y*3.2))*.6+vn(vec2(vUv.x*60.,vUv.y*9.))*.4;al*=.5+.85*q;float ms=smoothstep(.5,.75,vn(vW.xz*3.+vW.y*1.3)+max(0.,.35-vW.y*.18));al=mix(al,vec3(.10,.17,.045),ms*.55*(1.-snow));
  #elif KIND==2
   float dsh=smoothstep(.70,.76,vn(vec2(vUv.x*7.,vUv.y*46.)))*smoothstep(.3,.5,vn(vec2(vUv.x*3.+9.,vUv.y*11.)));al*=.86+.2*vn(vUv*vec2(20.,60.));al=mix(al,vec3(.035,.03,.028),dsh);al=mix(al,vec3(.06,.05,.045),smoothstep(.6,.0,vW.y)*.6);
  #elif KIND==3
   al*=.62+.75*fbm(vW.xz*2.6+vW.y*1.9);al=mix(al,vec3(.12,.19,.05),smoothstep(.35,.8,n.y)*smoothstep(.35,.6,vn(vW.xz*2.4+4.))*(1.-snow));
  #elif KIND==5
   float r=length(vO.xz)*46.+vn(vO.xz*9.)*3.;al*=abs(n.y)>.8?.8+.25*sin(r):.55+.7*vn(vec2(vUv.x*24.,vUv.y*4.));
  #else
   al*=.88+.24*vn(vW.xz*14.+vW.y*11.);
  #endif
  #ifndef NOSNOW
   al=mix(al,vec3(.82,.87,.93),snow*smoothstep(.35,.7,n.y));
  #endif
   float s=shadow(vW,n);vec3 v=normalize(eye-vW);float rim=pow(1.-max(dot(n,v),0.),3.)*max(dot(-v,L)*.5+.5,0.);
   vec3 c=al*(sunC*s*(max(dot(n,L),0.)+rim*.35)+amb(n)*mix(.35,1.,vA));gl_FragColor=vec4(air(c,vW),1.);}`,{uniforms:{tint:{value:N(1,1,1)}},defines:{KIND:n},...t}),Ze=class{constructor(){this.p=[],this.n=[],this.u=[],this.a=[],this.i=[],this.c=[]}v(t,e,i,s,r=1,o=0,a=.5,l){return this.p.push(t.x,t.y,t.z),this.n.push(e.x,e.y,e.z),this.u.push(i,s),this.a.push(r,o,a),l&&this.c.push(l.x,l.y,l.z),this.p.length/3-1}tri(t,e,i){this.i.push(t,e,i)}limb(t,e,i,s,r=7,o=0,a=1,l=1,c=.8,u=0,h){let f=e.clone().sub(t),m=f.length()||1;f.divideScalar(m);let g=Math.abs(f.y)>.9?N(1,0,0):N(0,1,0),x=g.cross(f).normalize(),d=f.clone().cross(x),p=[];for(let M=0;M<2;M++)for(let _=0;_<=r;_++){let b=_/r*6.2832,R=x.clone().multiplyScalar(Math.cos(b)).addScaledVector(d,Math.sin(b)),T=(M?e:t).clone().addScaledVector(R,M?s:i);p.push(this.v(T,R,_/r,M?a:o,M?c:l,M?u:0,.5,h))}for(let M=0;M<r;M++){let _=p[M],b=p[M+r+1];this.tri(_,_+1,b),this.tri(_+1,b+1,b)}}ball(t,e,i,s,r=10,o=1,a,l){let c=[],u=Math.max(5,r*.7|0),h=l?new Jn().setFromEuler(new Zi(...l)):null;for(let f=0;f<=u;f++)for(let m=0;m<=r;m++){let g=f/u*Math.PI,x=m/r*6.2832,d=N(Math.sin(g)*Math.cos(x),Math.cos(g),Math.sin(g)*Math.sin(x)),p=N(d.x*e,d.y*i,d.z*s),M=N(d.x/e,d.y/i,d.z/s).normalize();h&&(p.applyQuaternion(h),M.applyQuaternion(h)),c.push(this.v(p.add(t),M,m/r,f/u,o,0,.5,a))}for(let f=0;f<u;f++)for(let m=0;m<r;m++){let g=f*(r+1)+m;this.tri(c[g],c[g+1],c[g+r+1]),this.tri(c[g+1],c[g+r+2],c[g+r+1])}}card(t,e,i,s,r,o,a,l,c,u=.8){let h=Math.abs(e.y)>.95?N(1,0,0):N(0,1,0),f=h.clone().cross(e).normalize(),m=e.clone().cross(f).normalize(),g=Math.cos(r),x=Math.sin(r),d=f.clone().multiplyScalar(g).addScaledVector(m,x),p=m.clone().multiplyScalar(g).addScaledVector(f,-x),M=[];for(let[_,b]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let R=t.clone().addScaledVector(d,_*i/2).addScaledVector(p,b*s/2),T=R.clone().sub(o).normalize().lerp(e,1-u).normalize();M.push(this.v(R,T,(_+1)/2,(b+1)/2,a,l,c))}this.tri(M[0],M[1],M[2]),this.tri(M[0],M[2],M[3])}strip(t,e,i,s,r,o,a,l,c,u=1,h=0){let f=[];for(let m=0;m<=u;m++){let g=m/u,x=t.clone().lerp(e,g);x.y-=h*g*g;for(let d of[-1,1])f.push(this.v(x.clone().addScaledVector(s,d*i/2),r,(d+1)/2,g,ii(o,a,g),l*g,c))}for(let m=0;m<u;m++){let g=m*2;this.tri(f[g],f[g+1],f[g+3]),this.tri(f[g],f[g+3],f[g+2])}}done(){let t=new De;return t.setAttribute("position",new ge(this.p,3)),t.setAttribute("normal",new ge(this.n,3)),t.setAttribute("uv",new ge(this.u,2)),t.setAttribute("aux",new ge(this.a,3)),this.c.length&&t.setAttribute("color",new ge(this.c,3)),t.setIndex(this.i),t}};function Oo(n,t){let e=document.createElement("canvas");e.width=e.height=n;let i=e.getContext("2d");t(i,n);let s=i.getImageData(0,0,n,n),r=s.data,o=0,a=0;for(let u=0;u<r.length;u+=4)r[u+3]>200&&(o+=r[u],a++);let l=o/Math.max(a,1);for(let u=0;u<r.length;u+=4)r[u+3]<8&&(r[u]=r[u+1]=r[u+2]=l);i.putImageData(s,0,0);let c=new vo(new Uint8Array(r.buffer.slice(0)),n,n);return c.flipY=!1,c.generateMipmaps=!0,c.minFilter=Li,c.magFilter=Tn,c.anisotropy=4,c.needsUpdate=!0,c}var si=n=>(n=Ni(n,0,255)|0,`rgb(${n},${n},${n})`);function yr(n,t){let e=dn(t);return Oo(512,(i,s)=>{let r={oak:46,maple:34,birch:74,blossom:60,citrus:52}[n],o=(a,l,c,u,h)=>{if(i.save(),i.translate(a,l),i.rotate(u),i.fillStyle=si(h),i.beginPath(),n==="maple")for(let f=0;f<=10;f++){let m=-Math.PI/2+f/10*Math.PI*2,g=f%2?c*.46:c*(f===0||f===10?1.1:f===2||f===8?1:.8);i.lineTo(Math.cos(m)*g,Math.sin(m)*g)}else if(n==="blossom")for(let f=0;f<5;f++){let m=f*1.2566;i.moveTo(Math.cos(m)*c*.5,Math.sin(m)*c*.5),i.ellipse(Math.cos(m)*c*.48,Math.sin(m)*c*.48,c*.46,c*.34,m,0,7)}else if(n==="oak"){i.moveTo(0,c);for(let[f,m]of[[.42,.55],[.3,.3],[.58,.02],[.36,-.22],[.46,-.55],[0,-1]])i.quadraticCurveTo(f*c*1.25,m*c+c*.12,f*c*.8,m*c);for(let[f,m]of[[-.46,-.55],[-.36,-.22],[-.58,.02],[-.3,.3],[-.42,.55],[0,1]])i.quadraticCurveTo(f*c*1.25,m*c-c*.05,f*c*.8,m*c)}else i.moveTo(0,-c),i.quadraticCurveTo(c*.74,-c*.1,0,c),i.quadraticCurveTo(-c*.74,-c*.1,0,-c);i.fill(),n!=="blossom"?(i.strokeStyle=si(h*1.18+14),i.lineWidth=Math.max(1,c*.05),i.beginPath(),i.moveTo(0,c*.9),i.lineTo(0,-c*.85),i.stroke()):(i.fillStyle=si(h*.72),i.beginPath(),i.arc(0,0,c*.14,0,7),i.fill()),i.restore()};for(let a=0;a<7;a++){let l=e()*6.28;i.strokeStyle=si(70),i.lineWidth=3,i.beginPath(),i.moveTo(s/2,s/2),i.lineTo(s/2+Math.cos(l)*s*.36,s/2+Math.sin(l)*s*.36),i.stroke()}for(let a=0;a<r;a++){let l=Math.sqrt((a+.4)/r)*s*.41,c=a*2.39996+e()*.5,u=s*{oak:.072,maple:.078,birch:.043,blossom:.05,citrus:.058}[n]*(.8+e()*.5);o(s/2+Math.cos(c)*l,s/2+Math.sin(c)*l,u,c+1.57+(e()-.5)*1.6,128+e()*90+a/r*34)}})}var Sg=()=>Oo(512,(n,t)=>{let e=dn(77);n.lineCap="round";let i=(s,r,o,a,l,c,u)=>{n.strokeStyle=si(80),n.lineWidth=l,n.beginPath(),n.moveTo(s,r),n.lineTo(o,a),n.stroke();let h=Math.atan2(a-r,o-s);for(let f=0;f<c;f++){let m=f/c,g=f%2?1:-1,x=ii(s,o,m),d=ii(r,a,m),p=h+g*(.75+e()*.35),M=u*(1.05-m*.55)*(.75+e()*.4);n.strokeStyle=si(120+e()*105),n.lineWidth=3.4,n.beginPath(),n.moveTo(x,d),n.lineTo(x+Math.cos(p)*M,d+Math.sin(p)*M),n.stroke()}};i(t/2,4,t/2,t*.95,8,70,t*.07);for(let s=0;s<11;s++)for(let r of[-1,1]){let o=.08+s*.078,a=t*.45*Math.pow(1-o,.55);i(t/2,t*o,t/2+r*a*.92,t*o+a*.52,5,46,t*.062)}}),wg=()=>Oo(512,(n,t)=>{let e=dn(91);for(let i=0;i<7;i++){let s=t*(.12+i*.127);n.strokeStyle=si(90),n.lineWidth=3,n.beginPath(),n.moveTo(s,0),n.lineTo(s,t*(.8+e()*.18)),n.stroke();for(let r=8;r<t*.93;r+=15)for(let o of[-1,1])n.save(),n.translate(s,r),n.rotate(o*(.45+e()*.4)),n.fillStyle=si(130+e()*100),n.beginPath(),n.ellipse(0,17,5.2,20,0,0,7),n.fill(),n.restore()}}),Eg=()=>Oo(256,(n,t)=>{let e=dn(12);n.lineCap="round",n.strokeStyle=si(110),n.lineWidth=5,n.beginPath(),n.moveTo(t/2,0),n.lineTo(t/2,t*.97),n.stroke();for(let i=0;i<24;i++){let s=.06+i*.0385,r=t*.46*Math.sin(Math.min(1,s*3.2+.25)*1.57)*(1.02-s*.93);for(let o of[-1,1])n.save(),n.translate(t/2,t*s),n.rotate(o*-1.25),n.fillStyle=si(135+e()*85),n.beginPath(),n.ellipse(0,r/2,t*.016+r*.035,r/2,0,0,7),n.fill(),n.restore()}});function Tg(n,t,e){let i=dn(t*977+13),s=new Ze,r=new Ze,o=()=>N(i()-.5,i()-.5,i()-.5).normalize();if(n==="pine"||n==="spruce"){let b=n==="spruce",R=e?8:15;s.limb(N(0,-.02,0),N(0,.5,0),.017,.01,7,0,3),s.limb(N(0,.5,0),N(0,.97,0),.01,.002,5,3,6);for(let T=0;T<R;T++){let y=T/(R-1),D=ii(b?.1:.2,.95,Math.pow(y,.92)),v=(b?.165:.215)*Math.pow(1-y,.82)*(.88+i()*.2)+.018,S=Math.round((e?5:8)*(1-y*.45)),O=i()*6.28;for(let Z=0;Z<S;Z++){let et=O+(Z+i()*.4)/S*6.283,I=N(Math.cos(et),0,Math.sin(et)),U=v*(.8+i()*.35),J=N(0,D+U*.16,0),j=N(I.x*U,D-U*(b?.5:.3)-.004,I.z*U),Y=N(-I.z,(i()-.5)*.5,I.x).normalize();r.strip(J,j,U*(e?1.35:1.02),Y,I.clone().multiplyScalar(.75).add(N(0,.7,0)).normalize(),.3,1,.5,i(),e?1:2,-U*.06)}}return{T:s.done(),F:r.done()}}let a={oak:1,maple:1,citrus:.95,liveoak:1.4,blossom:1.28,willow:1.12,birch:.62,dead:1}[n]||1,l=n==="birch",c=l?.5:n==="liveoak"?.24:n==="blossom"?.28:.34,u=N((i()-.5)*.07,0,(i()-.5)*.07),h=N(u.x,c,u.z),f=l?.0135:n==="liveoak"?.034:.025;s.limb(N(0,-.02,0),N(u.x*.3,.07,u.z*.3),f*1.7,f*1.05,9,0,.5,.6,1),s.limb(N(u.x*.3,.07,u.z*.3),h,f*1.05,f*.8,8,.5,3);let m=[],g=l?8:n==="liveoak"?9:7,x=l?.95:n==="blossom"?.84:.87;l&&s.limb(h,N(u.x*1.4,.9,u.z*1.4),f*.8,f*.2,6,3,6);for(let b=0;b<g;b++){let R=b*2.4+i(),T=b/(g-1),y=l?ii(.46,x,T):ii(c+.13,x-.08,Math.pow(i()*.4+T*.6,.8)),D=.235*a*(l?1.1-T*.75:1.12-Math.abs(T-.35)*.95),v=N(u.x+Math.cos(R)*D,y,u.z+Math.sin(R)*D),S=l?N(u.x,ii(c*.8,y-.06,.75),u.z):h.clone().lerp(N(0,c*.75,0),i()*.35),O=S.clone().lerp(v,.5).add(N(0,.03,0));if(s.limb(S,O,f*(l?.3:.52),f*(l?.2:.32),5,3,5,.8,.6),s.limb(O,v,f*(l?.2:.32),f*.1,4,5,7,.6,.5,.2),m.push([v,(l?.1:.135)*(.85+i()*.35)*Math.sqrt(a)]),n==="dead")for(let Z=0;Z<3;Z++){let et=v.clone().add(o().multiplyScalar(.1));et.y+=.03,s.limb(O.clone().lerp(v,i()),et,f*.14,f*.03,3,0,2)}}if(n==="dead")return{T:s.done(),F:null};l||m.push([N(u.x,x-.02,u.z),.145*Math.sqrt(a)],[N(u.x,(c+x)/2+.08,u.z),.15*Math.sqrt(a)]);let d=N(u.x,(c+x)/2-.03,u.z),p=Math.round(e?7:l?24:30),M=(l?.1:.118)*(e?1.75:1)*(n==="maple"?1.05:1);for(let[b,R]of m)for(let T=0;T<p;T++){let y=o();y.y<-.35&&(y.y*=.4),y.normalize();let D=b.clone().addScaledVector(y,R*(.55+.5*Math.sqrt(i()))),v=D.clone().sub(d),S=Ni(v.length()/(.3*a)*.75+(D.y-d.y)*1.3+.12,.12,1);r.card(D,y.clone().lerp(o(),.45).normalize(),M*(.8+i()*.5),M*(.8+i()*.5),i()*6.28,d.clone().lerp(b,.45),S,.8,i())}let _=n==="willow"?new Ze:null;if(_)for(let[b,R]of m)for(let T=0;T<(e?5:13);T++){let y=i()*6.28,D=b.clone().add(N(Math.cos(y)*R*1.1,(i()-.2)*R,Math.sin(y)*R*1.1)),v=.16+i()*.2,S=D.clone().add(N(Math.cos(y)*.015,-Math.min(v,D.y-.06),Math.sin(y)*.015));_.strip(D,S,.1*(e?1.6:1),N(-Math.sin(y),0,Math.cos(y)),N(Math.cos(y),.35,Math.sin(y)).normalize(),.55,1,1.8,i(),2)}return{T:s.done(),F:r.done(),S:_&&_.done()}}function zh(n,t){let e=dn(n*31+5),i=new Ze,s=N(0,.28,0);for(let r=0;r<(t?34:120);r++){let o=e()*6.28,a=e()*1.15-.1,l=N(Math.cos(o)*Math.sqrt(1-Math.min(1,a*a)),a,Math.sin(o)*Math.sqrt(1-Math.min(1,a*a))).normalize(),c=.72+e()*.3,u=1+.16*Math.sin(o*3+n),h=N(l.x*.62*c*u,.1+Math.max(0,l.y)*.66*c*u,l.z*.62*c*u);i.card(h,l.clone().lerp(N(e()-.5,e(),e()-.5).normalize(),.4).normalize(),t?.62:.4,t?.62:.4,e()*6.28,s,Ni(h.y*1.25+.12,.14,1),.35,e())}return i.done()}function Ag(){let n=dn(77),t=new Ze;for(let e=0;e<20;e++){let i=e*2.4+n()*.3,s=1.05-e/20*1.35,r=N(Math.cos(i),0,Math.sin(i)),o=2.1+n()*.5,a=N(r.x*o*Math.cos(s*.8),.5+Math.sin(s)*1.5,r.z*o*Math.cos(s*.8));t.strip(N(0,.04,0),a,1,N(-r.z,0,r.x),r.clone().multiplyScalar(.4).add(N(0,.9,0)).normalize(),.45,1,1.2,n(),7,1.25+n()*.3)}return t.done()}function vc(n){let t=dn(n*57+3),e=new Ze;for(let i=0;i<11;i++){let s=i/11*6.28+t()*.4,r=N(Math.cos(s),0,Math.sin(s)),o=.62+t()*.3,a=N(r.x*o,.42+t()*.22,r.z*o);e.strip(N(0,.02,0),a,.3,N(-r.z,0,r.x),r.clone().multiplyScalar(.35).add(N(0,.9,0)).normalize(),.25,1,.9,t(),4,.3+t()*.1)}return e.done()}function Bh(n){let t=new Ze,e=dn(n*7+2),i=N(.16,.3,.07),s=N(1,1,1),r=n===1?N(.75,.5,.08):N(.6,.36,.05),o=1,a=N(.05,o,.03);t.limb(N(0,0,0),N(.02,o*.55,0),.016,.013,4,0,1,.3,.8,.8,i),t.limb(N(.02,o*.55,0),a,.013,.01,4,0,1,.8,1,1.6,i);for(let f of[-1,1]){let m=t.v(N(.01,.2,0),N(0,1,0),0,0,.5,0,.5,i),g=t.v(N(f*.12,.42,.05),N(0,1,0),0,0,1,.7,.5,i),x=t.v(N(f*.05,.5,-.03),N(0,1,0),0,0,1,.7,.5,i);t.tri(m,g,x),t.tri(m,x,g)}let l=n===0?8:n===1?13:5,c=N(.18,.95,.22).normalize(),u=N(1,0,0).cross(c).normalize(),h=c.clone().cross(u);for(let f=0;f<l;f++){let m=f/l*6.283,g=u.clone().multiplyScalar(Math.cos(m)).addScaledVector(h,Math.sin(m)),x=u.clone().multiplyScalar(Math.cos(m+1.57)).addScaledVector(h,Math.sin(m+1.57)),d=n===2?.16:.13,p=n===1?.022:n===2?.085:.042,M=n===2?.09:.02,_=c.clone().addScaledVector(g,.35).normalize(),b=[[.02,0],[d*.62,p],[d,0],[d*.62,-p]].map(([R,T],y)=>t.v(a.clone().addScaledVector(g,R).addScaledVector(x,T).addScaledVector(c,y?M:0),_,0,0,y?1:.72,1.6,.5,s));t.tri(b[0],b[1],b[2]),t.tri(b[0],b[2],b[3])}return t.ball(a.clone().addScaledVector(c,.012),.03,.022,.03,6,1,r),t.done()}function Rg(n){let t=new Mo(1,3),e=t.attributes.position,i=dn(n*19+1),s=[...Array(9)].map(()=>[N(i()-.5,i()-.5,i()-.5).normalize(),.62+i()*.3]),r=N();for(let a=0;a<e.count;a++){r.fromBufferAttribute(e,a).normalize();let l=1;for(let[c,u]of s){let h=r.dot(c);h>.01&&(l=Math.min(l,u/h))}l+=.035*Math.sin(r.x*9+n)*Math.cos(r.y*8+r.z*7),e.setXYZ(a,r.x*l*1.1,Math.max(-.2,r.y*l*.68),r.z*l*.92)}t.computeVertexNormals();let o=new Float32Array(e.count*3);for(let a=0;a<e.count;a++)o[a*3]=Ni(e.getY(a)*1.6+.55,.25,1),o[a*3+2]=.5;return t.setAttribute("aux",new sn(o,3)),t}function Cg(){let n=new Ze,t=N(.86,.8,.68),e=N(1,1,1);n.limb(N(0,0,0),N(.03,.62,0),.13,.09,8,0,1,.4,.9,0,t);let i=[[.02,1],[.22,.97],[.4,.86],[.5,.68],[.49,.6],[.3,.6],[.09,.62]],s=[];i.forEach(([r,o],a)=>{for(let l=0;l<=12;l++){let c=l/12*6.283,u=N(Math.cos(c)*(a<4?.3+a*.25:.1),a<4?1-a*.22:-1,Math.sin(c)*(a<4?.3+a*.25:.1)).normalize();s.push(n.v(N(.03+Math.cos(c)*r,o,Math.sin(c)*r),u,0,0,a<5?1:.45,0,.5,a<5?e:t))}});for(let r=0;r<i.length-1;r++)for(let o=0;o<12;o++){let a=r*13+o;n.tri(s[a],s[a+1],s[a+13]),n.tri(s[a+1],s[a+14],s[a+13])}return n.done()}function Lg(){let n=new Ze,t=14,e=[],i=[],s=n.v(N(0,.5,0),N(0,1,0),0,0);for(let r=0;r<=t;r++){let o=r/t*6.283,a=1+.07*Math.sin(o*5),l=N(Math.cos(o),.12,Math.sin(o)).normalize();e.push(n.v(N(Math.cos(o)*.42*a,.5+.03*Math.sin(o*2),Math.sin(o)*.42*a),N(0,1,0),0,0)),i.push([n.v(N(Math.cos(o)*.42*a,.5+.03*Math.sin(o*2),Math.sin(o)*.42*a),l,r/t,1),n.v(N(Math.cos(o)*.6*a,-.02,Math.sin(o)*.6*a),l,r/t,0,.35)])}for(let r=0;r<t;r++)n.tri(s,e[r+1],e[r]),n.tri(i[r][0],i[r+1][0],i[r][1]),n.tri(i[r+1][0],i[r+1][1],i[r][1]);return n.done()}function Ig(n,t){let e=_c[n],i=new Bn,s=new Ze,r=t(e.c[0])||Nn(e.fb),o=t(e.c[1])||r.clone().multiplyScalar(.6),a=r.clone().lerp(N(.9,.86,.78),.55),l=N(.02,.018,.016),c=e.leg+e.r*.72,u=e.L/2;if(s.ball(N(0,c,-u*.55),e.r*.96,e.r*1.02,e.r*1.15,14,1,r),s.ball(N(0,c+e.r*.05,u*.5),e.r*.92,e.r*1.08,e.r*1.1,14,1,r),s.ball(N(0,c-e.r*.02,0),e.r*.9,e.r*.95,u*1.02,14,1,r),s.ball(N(0,c-e.r*.35,0),e.r*.7,e.r*.68,u*.85,12,.7,a),e.wool)for(let b=0;b<40;b++){let R=b*2.4,T=b/40*2-1;s.ball(N(Math.cos(R)*e.r*.85,c+Math.sin(R)*e.r*.8,T*u*1.1),e.r*.3,e.r*.3,e.r*.3,6,1,r)}if(e.spk)for(let b=0;b<120;b++){let R=b*2.4%3.14,T=b/120*2-1,y=N(Math.cos(R),Math.sin(R)+.1,T*.8-.3).normalize(),D=N(y.x*e.r*.9,c+y.y*e.r*.9,T*u*1.15);s.limb(D,D.clone().addScaledVector(y,.045),.006,.001,3,0,1,.8,1,0,b%3?o:a)}let h=N(0,c+e.r*.35,u*.85),f=N(0,c+e.r*.3+e.nu,u*.85+e.no);if(s.limb(h,f,e.r*.62,e.hd*.82,12,0,1,1,1,0,r),e.tail){let b=N(0,c+e.r*.3,-u-e.r*.7),R=e.up||0;if(e.bush)for(let T=0;T<7;T++){let y=T/6,D=N(0,b.y+(R?Math.sin(y*2.2)*e.tail*R:-y*e.tail*.32),b.z-(R?Math.sin(y*3.1)*e.tail*.35:y*e.tail));s.ball(D,e.bush*(.42+Math.sin(y*2.7)*.62),e.bush*(.42+Math.sin(y*2.7)*.62),Math.max(e.bush,e.tail/9),8,1,y>.8?a:r)}else s.limb(b,b.clone().add(N(0,-e.tail*.8,-e.tail*.4)),e.r*.16,e.r*.07,6,0,1,1,1,0,n==="deer"?a:r)}let m=Ui(4,{vertexColors:!0}),g=b=>{let R=new Ie(b.done(),m);return R.castShadow=!0,R.renderOrder=2,R};i.add(g(s));let x=new Ze,d=e.hd;x.ball(N(0,0,0),d*.86,d*.92,d*1.08,14,1,r),x.limb(N(0,-d*.12,d*.5),N(0,-d*.32,d*.75+e.sn),d*.62,d*.34,10,0,1,1,1,0,r),x.ball(N(0,-d*.32,d*.75+e.sn),d*.34,d*.31,d*.3,8,1,n==="pig"||n==="cow"?a:r.clone().multiplyScalar(.75)),x.ball(N(0,-d*.24,d*.95+e.sn),d*.15,d*.12,d*.1,6,1,l);for(let b of[-1,1]){x.ball(N(b*d*.66,d*.18,d*.62),d*.15,d*.15,d*.12,8,1,l),x.ball(N(b*d*.72,d*.24,d*.7),d*.035,d*.035,d*.035,4,1,N(1.4,1.4,1.4));let R=e.ear;if(x.ball(N(b*(d*.62+(n==="rabbit"?0:R*.32)),d*.68+R*(n==="rabbit"?.62:.38),-d*.1),R*(n==="rabbit"?.2:.34),R*(n==="rabbit"?.68:.52),R*.16,8,1,r,[0,0,-b*(n==="rabbit"?.15:.75)]),e.ant){let T=N(b*d*.32,d*.8,-d*.1),y=N(b*d*1.7,d*2.6,-d*.9),D=N(b*d*1.9,d*4.3,d*.3),v=N(.55,.46,.32);x.limb(T,y,d*.12,d*.09,6,0,1,1,1,0,v),x.limb(y,D,d*.09,d*.03,6,0,1,1,1,0,v),x.limb(T.clone().lerp(y,.35),T.clone().lerp(y,.35).add(N(b*d*.1,d*.9,d*.9)),d*.07,d*.02,5,0,1,1,1,0,v),x.limb(y,y.clone().add(N(b*d*.5,d*1,-d*.7)),d*.07,d*.02,5,0,1,1,1,0,v),x.limb(y.clone().lerp(D,.5),y.clone().lerp(D,.5).add(N(-b*d*.3,d*.8,d*.5)),d*.06,d*.02,5,0,1,1,1,0,v)}}let p=g(x);p.position.copy(f),i.add(p);let M=[],_=e.r*(n==="deer"?.2:n==="bear"||n==="boar"?.4:.28);for(let[b,R]of[[-1,1],[1,1],[-1,-1],[1,-1]]){let T=new Ze,y=e.leg+e.r*.3;T.limb(N(0,0,0),N(0,-y*.5,R*-.02),_*1.5,_*.85,9,0,1,.8,1,0,r),T.limb(N(0,-y*.5,R*-.02),N(0,-y+.01,0),_*.85,_*.6,8,0,1,1,.7,0,r.clone().multiplyScalar(.85)),T.ball(N(0,-y+_*.4,_*.25),_*.75,_*.5,_*1,7,.7,n==="fox"||n==="bear"?l.clone().multiplyScalar(2):r.clone().multiplyScalar(.45));let D=g(T);D.position.set(b*e.r*.56,y,R*u*.72),i.add(D),M.push([D,b*R])}return i.userData={head:p,legs:M,k:n,hy:f.y},i}function Dg(n,t){let e=new Bn,i=n==="bfly",s=n==="gull",r=i?[Nn("#f0a030"),Nn("#5aa0e0"),Nn("#f3e9d0")][Math.random()*3|0]:s?Nn("#eef0f0"):t("bird")||Nn("#4a5260"),o=new Ze,a=i?.05:s?.3:.16;o.ball(N(0,0,0),a*.16,a*.16,a*.75,7,1,i?N(.03,.03,.03):r),i||(o.ball(N(0,a*.1,a*.72),a*.2,a*.2,a*.22,7,1,r),o.limb(N(0,a*.1,a*.88),N(0,a*.06,a*1.1),a*.06,a*.01,4,0,1,1,1,0,N(.7,.4,.05)));let l=Ui(4,{vertexColors:!0,side:Ve});e.add(new Ie(o.done(),l));let c=[];for(let u of[-1,1]){let h=new Ze,f=i?[[0,.5],[1.1,1.1],[1.2,.1],[.4,-.1],[.9,-.9],[.1,-.5]]:[[0,.5],[.9,.5],[1.9,0],[.9,-.25],[0,-.4]],m=f.map(([x,d])=>h.v(N(u*x*a,0,d*a),N(0,1,0),0,0,1,0,.5,r));for(let x=1;x<m.length-1;x++)h.tri(m[0],m[x],m[x+1]);let g=new Ie(h.done(),l);e.add(g),c.push([g,u])}return e.userData={wings:c,k:n},e}async function Bg(){let n=document.createElement("canvas");n.id="c4",n.style.cssText="position:absolute;inset:0;margin:auto;width:100vw;height:100vh;object-fit:contain;display:none;pointer-events:none",document.getElementById("c").after(n);let t=new ar({canvas:n,antialias:!1,powerPreference:"high-performance"});if(!t.capabilities.isWebGL2)throw new Error("WebGL 2 is needed");t.setPixelRatio(1),t.outputColorSpace=Ke,t.toneMapping=oc,t.shadowMap.enabled=!0,t.shadowMap.type=To,t.info.autoReset=!1;let e=new Hs,i=new wo(16777215,1);i.castShadow=!0,i.shadow.mapSize.set(3072,3072),Object.assign(i.shadow.camera,{left:-32,right:32,top:32,bottom:-32,near:1,far:190}),i.shadow.camera.updateProjectionMatrix(),e.add(i,i.target);let s=new bn;s.matrixAutoUpdate=!1,s.matrixWorldAutoUpdate=!1;let r={top:{value:N(0,0,0)},hor:{value:N(0,0,0)},hill:{value:N(0,0,0)},cloud:{value:.5},cloudC:{value:N(1,1,1)},star:{value:0},disc:{value:1},hills:{value:1}},o=new Ie(new So(900,48,32),Un("varying vec3 vD;void main(){vD=position;gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);}",`uniform vec3 top,hor,hill,cloudC;uniform float cloud,star,disc,hills;varying vec3 vD;
   float ridge(float a,float k){return .5+.24*sin(3.*a+k)+.15*sin(7.*a+2.+k*2.)+.09*sin(13.*a+5.+k)+.04*sin(31.*a+k*3.);}
   void main(){vec3 d=normalize(vD);float y=max(d.y,0.),sd=max(dot(d,L),0.);vec3 c=mix(hor,top,pow(y,.52));c+=sunC*(pow(sd,5.)*.07+pow(sd,38.)*.16)*mix(.5,1.,1.-y);
    if(star>0.){vec2 g=d.xz/(d.y+.35)*70.;vec2 i=floor(g);float s=h21(i);vec2 o=vec2(h21(i+7.),h21(i+13.));c+=star*smoothstep(.16,.0,length(fract(g)-.2-.6*o))*step(.93,s)*smoothstep(.05,.3,d.y)*(.6+.4*sin(time*2.+s*90.));}
    c+=sunC*disc*(smoothstep(.99965,.99985,dot(d,L))*3.+smoothstep(.9985,.99965,dot(d,L))*.35);
    vec2 q=d.xz/(d.y+.16)*.75+time*.0035;float n=fbm(q*1.6),e=smoothstep(1.-cloud*.72,1.32-cloud*.5,n+.3*vn(q*.6))*smoothstep(.02,.2,d.y);c=mix(c,cloudC*(.8+.35*fbm(q*3.+2.))+sunC*pow(sd,6.)*.16,e*.86);
    float a=atan(d.x,-d.z),el=d.y/max(length(d.xz),.001);vec3 fc=mix(fogC,fogS,pow(sd,4.)*.7);
    for(int i=0;i<3;i++){float k=float(i),r=(.115-.034*k)*ridge(a,.4+k*1.9)+(k>1.5?.012*vn(vec2(a*150.,1.)):.0);c=mix(c,mix(fc,hill,(.2+.24*k)*hills),smoothstep(r+.0016,r-.0016,el));}
    gl_FragColor=vec4(c,1.);}`,{uniforms:r,side:xn,depthWrite:!1,depthTest:!1}));o.renderOrder=-20,o.frustumCulled=!1,e.add(o);let a={base:{value:N(0,0,0)},path:{value:N(0,0,0)},leafA:{value:N(0,0,0)},grassy:{value:1}},l=new Ie(new Bs(900,900).rotateX(-Math.PI/2),Un("varying vec3 vW;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",`uniform vec3 base,path,leafA;uniform float grassy;varying vec3 vW;
   void main(){vec2 p=vW.xz;float d=length(vW-eye),k=exp(-d*.05),n=fbm(p*.35),f=mix(.5,fbm(p*3.1),k),g=mix(.5,vn(p*24.),exp(-d*.16));vec3 al=base*mix(vec3(1.),vec3(.5+.9*n)*(.62+.6*f)*(.8+.4*g),mix(.35,1.,grassy));
    al=mix(al,vec3(.115,.082,.05)*(.6+.8*f),smoothstep(.56,.72,fbm(p*.7+31.))*.6*grassy);vec3 nn=vec3(0.,1.,0.);
    if(forest>.5){float e=abs(p.x-px(-p.y))+(fbm(p*2.2)-.5)*.62,m=1.-smoothstep(.72,1.02,e);vec3 dirt=path*(.62+.62*fbm(p*1.7+9.))*(.82+.36*g);dirt*=1.-.28*smoothstep(.55,.2,abs(abs(p.x-px(-p.y))-.42)/.3)*0.;float peb=smoothstep(.76,.84,vn(p*17.))*k;dirt=mix(dirt,path*(1.25+.5*h21(floor(p*17.))),peb*.45);al=mix(al,dirt,m);
     float lf=smoothstep(.80,.86,vn(p*9.+5.))*smoothstep(.42,.62,fbm(p*.5+3.))*k;al=mix(al,leafA*(.5+.9*h21(floor(p*9.+5.))),lf*.75*(1.-snow));}
    al=mix(al,vec3(.80,.85,.92)*(.9+.14*f),snow*mix(1.,.72+.28*smoothstep(.35,.6,f),step(.5,forest)));float s=shadow(vW,nn);vec3 v=normalize(eye-vW);
    vec3 c=al*(sunC*s*max(L.y,0.)*1.25+sunC*s*pow(max(dot(-v,L),0.),4.)*.12+amb(nn)*.9);gl_FragColor=vec4(air(c,vW),1.);}`,{uniforms:a}));l.renderOrder=-10,l.frustumCulled=!1,e.add(l);let c={gA:{value:N(0,0,0)},gB:{value:N(0,0,0)}},u=(L,k,st)=>{let H=new Ze,K=dn(st);for(let B=0;B<L;B++){let ht=K()*6.28,z=Math.sqrt(K())*.5,it=Math.cos(ht)*z,ut=Math.sin(ht)*z,nt=K()*6.28,pt=.55+K()*.5,vt=.18+K()*.42,te=Math.cos(nt)*k,Rt=Math.sin(nt)*k,St=-Math.sin(nt)*vt,Nt=Math.cos(nt)*vt,kt=[];for(let[le,he]of[[0,1],[.5,.8],[1,0]])for(let pn of le<1?[-1,1]:[0])kt.push(H.v(N(it+te*pn*he+St*le*le,pt*le,ut+Rt*pn*he+Nt*le*le),N(St*.6,1,Nt*.6).normalize(),0,le,le,le*le,K()));H.tri(kt[0],kt[1],kt[3]),H.tri(kt[0],kt[3],kt[2]),H.tri(kt[2],kt[3],kt[4])}return H.done()},h=L=>`attribute vec3 aux;uniform vec3 eye;uniform vec3 mC;uniform sampler2D tM;uniform float time,wind,forest,snow,R,S,gs;varying vec3 vW,vN;varying float vT,vR,vP;
   float h21(vec2 p){p=mod(p,2039.);vec3 q=fract(p.xyx*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
   float px(float z){return 1.5*sin(z*.075)+.7*sin(z*.033+1.3)+7.*sin(z*.009);}
   void main(){float id=float(gl_InstanceID);vec2 c=vec2(mod(id,S),floor(id/S)),j=vec2(h21(c+.37),h21(c+7.91));vec2 b=(c+j)/S*R;b=mod(b-eye.xz+R*.5,R)-R*.5+eye.xz;float d=distance(b,eye.xz),k=1.-smoothstep(R*.38,R*.49,d);${L?"k*=smoothstep(9.,14.,d);":""}
    float q=vn(b*.23)*.65+vn(b*.8+4.)*.35;k*=mix(.45,1.25,q)*mix(1.,.55,snow);if(forest>.5){float e=abs(b.x-px(-b.y));k*=smoothstep(.86,1.75,e+(vn(b*2.)-.5)*.5);k*=mix(.42,1.,smoothstep(.3,.62,vn(b*.12+9.)));}else{vec2 u=(b-mC.xz)/60.+.5;if(u.x>0.&&u.x<1.&&u.y>0.&&u.y<1.){vec2 w=vec2(u.x,1.-u.y);float e=.0024;k*=1.-max(max(texture2D(tM,w+e).r,texture2D(tM,w-e).r),max(texture2D(tM,w+vec2(e,-e)).r,texture2D(tM,w+vec2(-e,e)).r));}}
    float r=j.x*6.283,cr=cos(r),sr=sin(r);vec3 p=position;p.xz=mat2(cr,sr,-sr,cr)*p.xz;p*=gs*vec3(1.,k*(.75+.6*j.y),1.);vec3 w=vec3(b.x,0.,b.y)+p;float gu=sin(time*.9+b.x*.16+b.y*.11)*.5+.5;w.xz+=aux.y*wind*gs*(.12+.3*gu)*vec2(sin(time*2.1+b.x*.7+aux.z*3.),cos(time*1.7+b.y*.6))*.6*k;vec2 aw=b-eye.xz;float al=length(aw);w.xz+=aw/max(al,.05)*aux.y*.28*smoothstep(.95,.2,al);
    vW=w;vT=aux.x;vR=aux.z;vP=q;vN=normalize(vec3(mat2(cr,sr,-sr,cr)*normal.xz,normal.y).xzy);vN=normalize(vec3(vN.x,1.,vN.z));gl_Position=k<.06?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*vec4(w,1.);}`,f=`uniform vec3 gA,gB;varying vec3 vW,vN;varying float vT,vR,vP;void main(){vec3 v=normalize(eye-vW),n=normalize(vN);float s=shadow(vW,vec3(0.,1.,0.));vec3 al=mix(gA,gB,clamp(vT*.75+vR*.35-.1+(vP-.5)*.7,0.,1.));al=mix(al,vec3(.8,.86,.93),snow*smoothstep(.45,.95,vT)*.85);float b=pow(max(dot(-v,L),0.),3.);
    vec3 c=al*(sunC*s*(.22+.7*max(dot(n,L),0.))+amb(vec3(0.,1.,0.)))*mix(.22,1.,vT)+pow(al,vec3(.8))*vec3(1.1,1.05,.5)*sunC*s*b*vT*.75;gl_FragColor=vec4(air(c,vW),1.);}`,m=(L,k,st,H,K,B)=>{let ht=new Eo().copy(u(H,K,B?5:3));ht.instanceCount=k*k;let z=new Ie(ht,Un(h(B),f,{uniforms:{...c,R:{value:L},S:{value:k},gs:{value:st}},side:Ve}));return z.frustumCulled=!1,z.renderOrder=6,e.add(z),z},g=m(26,120,.34,11,.028,!1),x=m(76,128,.5,9,.05,!0),d=new Rn(512,512,{depthBuffer:!1}),p=new $i(-30,30,30,-30,1,200),M=new Pn({vertexShader:"attribute float kind;varying float k;void main(){k=kind;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying float k;void main(){if(k>5.5&&k<6.5)discard;gl_FragColor=vec4(1.);}",side:Ve,depthTest:!1}),_=new Hs;Ae.tM.value=d.texture,p.up.set(0,0,-1);let b=6,R={rA:{value:[...Array(b)].map(()=>N(1,1,1))},rB:{value:[...Array(b)].map(()=>N(0,0,0))},rL:{value:[...Array(b)].map(()=>N(0,0,0))},inA:{value:1},glow:{value:0},rF:{value:[0,1,2].map(()=>new Ye(0,0,0,0))},top:r.top,hor:r.hor},T="attribute float kind;varying vec3 vN,vW,vC;varying float vK;void main(){vN=mat3(modelMatrix)*normal;vC=color;vK=kind;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",y=`uniform vec4 rF[3];uniform vec3 top,hor,rA[${b}],rB[${b}],rL[${b}];uniform float glow,inA;varying vec3 vN,vW,vC;varying float vK;
    vec3 cell(vec2 p){vec2 i=floor(p),f=fract(p);float a=9.,b=9.;vec2 id=i;for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++){vec2 g=vec2(float(x),float(y)),o=vec2(h21(i+g),h21(i+g+17.3))*.8+.1;float d=length((g+o-f)*vec2(.8,1.15));if(d<a){b=a;a=d;id=i+g;}else if(d<b)b=d;}return vec3(b-a,h21(id+3.1),a);}
    vec3 skyR(vec3 r){float a=atan(r.x,-r.z),t=.1+.13*vn(vec2(a*5.,2.))+.06*vn(vec2(a*23.,5.));vec3 c=mix(hor,top,pow(clamp(r.y,0.,1.),.5));return mix(c,mix(vec3(.03,.06,.025)*(skyA+sunC*.15)*2.4,fogC,.25),smoothstep(t+.02,t-.02,r.y)*(1.-snow*.5));}
    float ln(float x,float w){float f=fwidth(x);return smoothstep(w+f,w-f*.5,min(x,1.-x));}
    void main(){vec3 n0=normalize(vN),v=normalize(eye-vW);if(dot(n0,v)<0.&&abs(vK-5.)>.5)n0=-n0;vec3 n=n0,al=vC;float m=floor(vK+.5),g=0.,ao=1.,far=1.;
     vec3 T=abs(n0.y)>.985?vec3(1.,0.,0.):normalize(cross(vec3(0.,1.,0.),n0)),B=cross(n0,T);vec2 q=abs(n0.y)>.985?vW.xz:vec2(dot(vW,T),abs(n0.y)<.05?vW.y:dot(vW,B));float px1=max(fwidth(q.x),fwidth(q.y));far=smoothstep(.09,.02,px1);
     if(m<.5||m==24.){al*=.94+.12*fbm(q*2.3);al*=.97+.06*vn(q*34.);g=m==24.?.12:0.;}
     else if(m==10.){float p=q.y/.118,f=fract(p),r=floor(p);al*=.93+.13*h21(vec2(r,floor(q.x/3.1+h21(vec2(r,2.))*5.)));al*=.95+.1*vn(vec2(q.x*2.,q.y*40.));float k=smoothstep(.12,.05,px1/.118*.35+.0);al*=1.-.5*smoothstep(.84,.97,f)*k;al*=1.+.13*smoothstep(.1,.03,f)*k;n=normalize(n0-vec3(0.,1.,0.)*.16*k);al*=1.-.16*smoothstep(1.1,.0,vW.y)*fbm(q*1.3);}
     else if(m==11.){float rw=floor(q.y/.078);vec2 b=vec2(q.x/.225+.5*mod(rw,2.),q.y/.078),f=fract(b),i=floor(b);float h=h21(i),mo=max(ln(f.x,.03),ln(f.y,.075)),k=smoothstep(.05,.012,px1);vec3 br=al*(.62+.62*h)*mix(vec3(1.),vec3(1.12,.93,.86),h21(i+9.));br*=.86+.28*vn(q*60.);al=mix(al,mix(br,mix(al,vec3(.5,.47,.42),.55),mo*.85),mix(.35,1.,k));al*=.92+.16*fbm(q*.8);n=normalize(n0+(T*(smoothstep(.06,0.,f.x)-smoothstep(.94,1.,f.x))*-.5+B*(smoothstep(.1,0.,f.y)-smoothstep(.9,1.,f.y))*-.5)*k);}
     else if(m==12.){float p=q.y/.15,rw=floor(p),f=fract(p);float x=q.x/.21+h21(vec2(rw,4.))*7.,fx=fract(x),h=h21(vec2(floor(x),rw)),k=smoothstep(.07,.02,px1);al*=mix(1.,.6+.75*h,mix(.3,1.,k));al*=.85+.3*fbm(q*1.1);al*=1.-.55*smoothstep(.82,.98,f)*k;al*=1.-.4*ln(fx,.05)*k*step(f,.9);al*=1.+.2*smoothstep(.12,.02,f)*k;al=mix(al,vec3(.10,.15,.05),smoothstep(.62,.8,fbm(q*.9+5.))*.35*(1.-snow));}
     else if(m==13.){float x=q.x/.23,p=q.y/.38+floor(x)*.0,f=fract(p),w=sin(x*6.2832);float k=smoothstep(.1,.03,px1);n=normalize(n0+T*cos(x*6.2832)*.8*k);al*=(.78+.3*h21(vec2(floor(x),floor(p))))*(1.-.35*smoothstep(-.4,-1.,w)*k)*(1.-.4*smoothstep(.86,1.,f)*k);}
     else if(m==26.){float x=fract(q.x/.46),k=smoothstep(.1,.02,px1);n=normalize(n0+T*(smoothstep(.0,.04,x)*smoothstep(.1,.05,x)*1.2-smoothstep(1.,.96,x)*smoothstep(.9,.95,x)*1.2)*k);al*=.9+.16*vn(vec2(q.x*2.,q.y*.5));g=.3;}
     else if(m==14.){float rw=floor(q.y/.42);vec2 b=vec2(q.x/.86+.5*mod(rw,2.),q.y/.42),f=fract(b);float h=h21(floor(b)),mo=max(ln(f.x,.008),ln(f.y,.016)),k=smoothstep(.12,.03,px1);al*=(.86+.26*h)*(.82+.32*fbm(q*3.));al*=1.-.45*mo*k;}
     else if(m==27.){vec3 c=cell(q*vec2(2.7,3.5));float k=smoothstep(.12,.03,px1),mo=smoothstep(.13,.04,c.x);al*=(.6+.75*c.y)*(.8+.38*fbm(q*7.));al=mix(al,vec3(.36,.34,.30),mo*.75*k);n=normalize(n0+(T*(h21(vec2(c.y,1.))-.5)+B*(h21(vec2(c.y,2.))-.5))*.5*k);al*=1.-.35*mo*k;}
     else if(m==15.){float f=fbm(q*5.);al*=.9+.17*f;al*=.98+.05*vn(q*46.);n=normalize(n0+T*(vn(q*19.)-.5)*.16*far+B*(vn(q*19.+7.)-.5)*.16*far);}
     else if(m==25.){al=mix(al,vec3(dot(al,vec3(.3,.59,.11))),.12)*.8;float x=q.x/.3,f=fract(x),k=smoothstep(.1,.03,px1);al*=.8+.3*h21(vec2(floor(x),1.));al*=.82+.34*vn(vec2(q.x*46.,q.y*2.2));al*=1.-.45*smoothstep(.05,.0,abs(f-.09))*k*step(.09,f);al*=1.+.12*step(f,.09)*k;al*=1.-.3*smoothstep(.9,0.,vW.y)*fbm(q*2.);}
     else if(m==28.){float p=q.y/.27,f=fract(p)*2.-1.,rw=floor(p),k=smoothstep(.12,.03,px1);n=normalize(n0+B*f*.95*k);al*=(.72+.4*h21(vec2(rw,3.)))*(.7+.5*vn(vec2(q.x*1.7+rw*7.,q.y*52.)));al=mix(al,vec3(.42,.39,.33),smoothstep(.84,.95,abs(f))*.6*k);ao*=1.-.5*smoothstep(.7,1.,abs(f))*k;}
     else if(m==16.){float w=vn(vec2(q.x*3.+vn(q*2.)*1.2,q.y*44.))*.6+vn(vec2(q.x*9.,q.y*110.))*.4;al*=mix(1.,.62+.72*w,far);g=.16;}
     else if(m==29.){float w=vn(vec2(q.y*3.+vn(q*2.)*1.2,q.x*46.))*.6+vn(vec2(q.y*9.,q.x*120.))*.4;al*=mix(1.,.64+.68*w,far);g=.2;}
     else if(m==36.){float p=q.y/.19,rw=floor(p),f=fract(p),k=smoothstep(.09,.02,px1),x=q.x+h21(vec2(rw,3.))*9.;al*=.74+.38*h21(vec2(rw,floor(x/2.6)));al*=.72+.5*(vn(vec2(x*1.8+vn(q*2.)*.8,q.y*40.+rw*3.))*.65+vn(vec2(x*7.,q.y*120.))*.35);al*=1.-.55*smoothstep(.93,.985,f)*k;al*=1.+.14*smoothstep(.07,.01,f)*k;float kn=length(vec2((fract(x*.7)-.5)*1.4,(f-.5)*.19*3.));al*=1.-.5*smoothstep(.05,.02,kn)*step(.7,h21(vec2(floor(x*.7),rw)));g=.16;}
     else if(m==37.){float y=q.y+fbm(q*vec2(.16,.5))*1.7,b=vn(vec2(floor(y*1.6),3.)),f=fract(y*1.6);al*=mix(vec3(.72,.6,.52),vec3(1.12,.98,.86),b);al*=.8+.4*fbm(q*vec2(.7,2.6));al*=1.-.35*smoothstep(.82,1.,f);n=normalize(n0+T*(fbm(q*vec2(.5,.12))-.5)*1.4+vec3(0.,1.,0.)*(.35-.5*f)*.5);}
     else if(m==30.){g=.42;}
     else if(m==31.){al*=.75+.3*vn(q*30.);g=.44;}
     else if(m==32.){al*=.88+.2*vn(q*90.)*far;g=.2;}
     else if(m==34.){g=.43;}
     else if(m==35.){al*=.9+.16*vn(q*120.)*far;al*=.95+.1*vn(q*22.);}
     else if(m==17.){float x=vW.x/.092,bi=floor(x),z=vW.z/1.5+h21(vec2(bi,8.))*3.,h=h21(vec2(bi,floor(z))),k=smoothstep(.05,.012,fwidth(vW.x)+fwidth(vW.z)*.2);float gr=vn(vec2(vW.x*70.+h*40.,vW.z*2.4+h*9.))*.65+vn(vec2(vW.x*190.,vW.z*7.))*.35;al*=mix(vec3(1.),vec3(1.1,.95,.8),.7)*(.62+.42*h+.34*gr*far);al*=1.-.5*max(ln(fract(x),.022),ln(fract(z),.0016))*k;g=.55+.2*h;}
     else if(m==18.){al*=.9+.16*fbm(vW.xz*3.+h21(floor(vW.xz*1.64))*9.);float ve=smoothstep(.03,.0,abs(fbm(vW.xz*2.1+3.)-.5));al*=1.-.12*ve;g=.6;}
     else if(m==20.){vec2 w=q*150.;al*=.86+.2*fbm(q*4.)+.12*(vn(w)-.5)*far;ao*=.96;}
     else if(m==19.){al*=.8+.3*vn(q*8.);g=.4;}
     else if(m==21.){al=al*1.15+.018;al*=.72+.38*fbm(vW.xz*.9);al*=.8+.4*vn(vW.xz*52.)*far;al*=1.-.4*smoothstep(.025,.0,abs(fbm(vW.xz*.55+11.)-.5));}
     else if(m==22.){vec2 f=fract(vW.xz/1.52);float k=smoothstep(.12,.03,px1);al*=(.86+.2*h21(floor(vW.xz/1.52)))*(.84+.3*fbm(vW.xz*2.4));al*=.92+.14*vn(vW.xz*60.);al*=1.-.4*max(ln(f.x,.008),ln(f.y,.008))*k;}
     else if(m==23.){float f=fbm(vW.xz*2.1);al*=.66+.55*f;al*=.84+.36*vn(vW.xz*26.)*far+.0;al*=1.-.2*smoothstep(.6,.75,vn(vW.xz*7.));}
     else if(m==6.){al*=.62*(.5+.9*fbm(vW.xz*.4))*(.7+.55*vn(vW.xz*9.));}
     bool ins=false;vec3 lamp=vec3(0.);for(int i=0;i<3;i++){vec3 d=rF[i].xyz-vW;float l=dot(d,d);lamp+=vec3(1.7,.62,.16)*rF[i].w*(max(dot(n,normalize(d)),0.)*.9+.1)/(.25+l*.9)*smoothstep(26.,9.,l);}for(int i=0;i<${b};i++){if(all(greaterThan(vW,rA[i]-.07))&&all(lessThan(vW,rB[i]+.07))){ins=true;vec3 lp=vec3((rA[i].x+rB[i].x)*.5,rB[i].y-.45,(rA[i].z+rB[i].z)*.5),d=lp-vW;lamp+=rL[i]*(max(dot(n,normalize(d)),0.)*1.15/(1.+dot(d,d)*.16)+.16);break;}}
     float s=shadow(vW,n0);vec3 am=ins?((skyA*.62+gndA*.4)*(.84+.16*n.y)+sunC*.055)*inA:amb(n),c;
     if(m==1.){vec2 p=vW.xz;vec3 wn=normalize(vec3(vn(p*2.2+time*.5)-.5+(vn(p*6.-time*.7)-.5)*.5,4.5,vn(p*2.2+9.-time*.45)-.5+(vn(p*6.+5.+time*.6)-.5)*.5));vec3 r=reflect(-v,wn);float f=.04+.96*pow(1.-max(dot(wn,v),0.),5.);c=mix(al*.35*(am+sunC*s*.4),skyR(r),clamp(f+.16,0.,1.))+sunC*s*pow(max(dot(r,L),0.),180.)*2.;g=.5;}
     else if(m==2.)c=vC*(am*.5+.25+glow*1.2)+vC*sunC*s*max(dot(n,L),0.)*.3;
     else if(m==3.){vec3 r=reflect(-v,normalize(n0+T*(vn(q*1.7)-.5)*.03+B*(vn(q*1.7+4.)-.5)*.03));float f=.1+.85*pow(1.-max(dot(n0,v),0.),4.);float id=h21(floor(vW.xz*.7)+floor(vW.y*.35));vec3 deep=vC*.22*am+vec3(1.,.95,.85)*am*.10*smoothstep(.25,.6,vn(vec2(q.x*5.,1.)));float on=step(.28,id)*clamp(glow,0.,2.);vec3 warm=mix(vec3(1.,.52,.18),vec3(1.,.74,.4),h21(vec2(id,2.)))*(.6+.5*vn(vec2(q.x*2.2,q.y*1.4)));c=mix(deep,skyR(r),clamp(f+.12,0.,1.))+warm*on*(1.-f*.6)+sunC*pow(max(dot(r,L),0.),140.)*s*3.;}
     else if(m==33.){vec3 r=reflect(-v,n0);float e=smoothstep(-.35,.6,r.y);c=mix(al*(am+lamp)*.55,mix(al*.5,vec3(.9,.93,.95),.4)*(am*1.1+lamp),e)+.12*(am+lamp)*smoothstep(.02,.0,abs(fract((q.x+q.y)*.9)-.5)-.1);}
     else{if(!ins)al=mix(al,vec3(.8,.86,.93),snow*smoothstep(.45,.8,n0.y)*step(.05,vW.y)*(.8+.2*vn(vW.xz*3.)));float nl=max(dot(n,L),0.);c=al*(sunC*s*nl+(am+lamp)*ao);vec3 h=normalize(L+v);c+=sunC*s*nl*pow(max(dot(n,h),0.),mix(20.,90.,g))*g*.35;if(g>.45&&m<20.){float f=.03+.5*pow(1.-max(dot(n0,v),0.),4.);c=mix(c,c*.8,f);}else if(g>.1){vec3 r=reflect(-v,n);vec3 e=ins?mix(am*.7,am*1.5+lamp*.6,smoothstep(-.2,.7,r.y)):skyR(r);float f=pow(1.-max(dot(n,v),0.),4.);if(m==31.)c=c*.45+al*e*1.1+al*(sunC*s*nl+lamp)*pow(max(dot(n,h),0.),24.);else c+=e*(m==30.||m==34.?.05+.6*f:.02+.4*f)*g*2.;}}
     gl_FragColor=vec4(ins?c:air(c,vW),1.+(m<24.&&g>.45?g:0.));}`,D=Un(T,y,{uniforms:R,vertexColors:!0,side:Ve}),v=Un(T,y,{uniforms:R,vertexColors:!0,side:Ve});D.depthFunc=rc;let S=0,O=0,Z,et,I,U,J,j,Y,G=new Ie(new De,D),rt=new Ie(new De,new Fs({colorWrite:!1,depthWrite:!1,depthTest:!1,side:Ve})),at=new Ie(new De,M);for(let L of[G,rt,at])L.frustumCulled=!1;rt.castShadow=!0,G.renderOrder=-5,e.add(G,rt),_.add(at);let gt=(L,k)=>{let st=new sn(L,k);return st.setUsage(lh),st},tt=new ni(N(0,0,0),1e7),ot=L=>{L>S&&(S=Math.max(L,S*1.5|0,24e3),Z=new Float32Array(S*3),et=new Float32Array(S*3),I=new Float32Array(S*3),U=new Float32Array(S),j&&j.dispose(),j=new De,j.setAttribute("position",gt(Z,3)),j.setAttribute("normal",gt(et,3)),j.setAttribute("color",gt(I,3)),j.setAttribute("kind",gt(U,1)),j.boundingSphere=tt,G.geometry=at.geometry=j,J=new Float32Array(S*3),Y&&Y.dispose(),Y=new De,Y.setAttribute("position",gt(J,3)),Y.boundingSphere=tt,rt.geometry=Y)},mt={oak:yr("oak",3),maple:yr("maple",5),birch:yr("birch",7),blossom:yr("blossom",9),citrus:yr("citrus",11)},It=Sg(),Ot=Eg(),Dt={oak:Vn(mt.oak),maple:Vn(mt.maple,1.25),birch:Vn(mt.birch,1.2),blossom:Vn(mt.blossom,.9),citrus:Vn(mt.citrus,.8),pine:Vn(It,.35),snowpine:Vn(It,.3,1),strand:Vn(wg(),1.1),fern:Vn(Ot,1),bush:Vn(mt.citrus,.8)};Dt.fernIn=Vn(Ot,1,-1),Dt.bushIn=Vn(mt.citrus,.8,-1),Dt.liveoak=Dt.oak,Dt.willow=Dt.birch,Dt.spruce=Dt.pine;let Vt={bark:Ui(1),birch:Ui(2),rock:Ui(3),plain:Ui(4,{vertexColors:!0,side:Ve}),wood:Ui(5,{side:Ve}),plainIn:Ui(4,{vertexColors:!0,side:Ve,defines:{KIND:4,NOSNOW:1}})},qt=new Map,ce={},V=(L,k)=>ce[L]||(ce[L]=k()),de=(L,k,st,H,K=3)=>{let B=qt.get(L);return B||(B={g:k,mat:st,cast:H,order:K,M:[],C:[],m:null},qt.set(L,B)),B},Wt=()=>{for(let L of qt.values()){let k=L.M.length;if(k&&(!L.m||L.m.userData.cap<k)){L.m&&(e.remove(L.m),L.m.dispose());let st=Math.ceil(k*1.4)+8;L.m=new yo(L.g,L.mat,st),L.m.userData.cap=st,L.m.frustumCulled=!1,L.m.castShadow=L.cast,L.m.renderOrder=L.order,L.mat.userData.depth&&(L.m.customDepthMaterial=L.mat.userData.depth),L.m.setColorAt(0,new fe),e.add(L.m)}if(L.m){L.m.count=k,L.m.visible=k>0;for(let st=0;st<k;st++)L.m.setMatrixAt(st,L.M[st]),L.m.instanceColor.setXYZ(st,L.C[st].x,L.C[st].y,L.C[st].z);L.m.instanceMatrix.needsUpdate=!0,L.m.instanceColor.needsUpdate=!0,L.M.length=L.C.length=0}}},jt=new Jn,Pt=new Zi,oe=(L,k,st,H,K,B=K,ht=K,z=0,it=0)=>new Me().compose(N(L,k,st),jt.setFromEuler(Pt.set(z,H,it,"YXZ")),N(K,B,ht)),$t=new Map,C=[],w=new Bn;e.add(w);let X=L=>{L.p.some(H=>!Number.isFinite(H))&&(L.p=L.p.map(H=>Number.isFinite(H)?H:0));let k=new De;k.setAttribute("position",new ge(L.p,3)),k.setAttribute("normal",new ge(L.n,3)),k.setAttribute("color",new ge(L.c,3)),k.setAttribute("kind",new ge(L.k,1));let st=new Ie(k,v);return st.castShadow=!0,st.renderOrder=1,st};function ft(L,k){C.length=0;let st=new Set;for(let H of k){let K=gc[H.t];if(!K||H.x===void 0||Math.hypot(H.x-L.C.cx,H.z-L.C.cz)>Math.min(L.view+10,90))continue;let ht=L.map+H.t+(H.id??"")+","+H.x.toFixed(1)+","+H.z.toFixed(1);st.add(ht);let z=$t.get(ht);if(!z){let it=new vn(1),ut=[],nt={};try{K(it,dn((H.sd||H.id||7)>>>0),Object.assign({},H,{h:H.h||4,s:H.s||.9,id:H.id||1}),ut,nt)}catch(vt){console.warn(H.t,vt)}z=X(it),z.position.set(H.x,H.y||0,-H.z);let pt=/^(cactus|pear|yucca|pumpkin|hay|castle|starfish|lily|snowman|skull|tumble|umbrella|sled|scarecrow)$/.test(H.t)?(H.id||0)*1.7%6.28:0;if(z.rotation.y=pt,z.userData={L:ut.map(vt=>[vt[0],H.x+vt[1],(H.y||0)+vt[2],-H.z-vt[3],...vt.slice(4)]),X:nt},nt.spinPen){let vt=new vn(1);nt.spinPen(vt);let te=X(vt);te.position.set(nt.spin[0],nt.spin[1],-nt.spin[2]),z.add(te),nt.blades=te}nt.sig&&(nt.lamps=[0,1,2].map(vt=>{let te=new vn(1);te.blob(0,3.7-vt*.32,-.15,.112,.112,.03,[[1.6,.1,.05],[1.6,.8,.08],[.1,1.5,.4]][vt],2,12);let Rt=X(te);return Rt.castShadow=!1,z.add(Rt),Rt})),$t.set(ht,z),w.add(z)}C.push(...z.userData.L)}for(let[H,K]of $t)st.has(H)||(w.remove(K),K.traverse(B=>B.geometry&&B.geometry.dispose()),$t.delete(H))}function lt(L){for(let k of $t.values()){let st=k.userData.X;if(st.blades&&(st.blades.rotation.z=-L.t*.7),st.bob&&(k.position.y=Math.sin(L.t*1.3+k.position.x)*.1,k.rotation.z=Math.sin(L.t*.9+k.position.x)*.05),st.lamps){let H=L.t%12,K=H<5?2:H<6.5?1:0;st.lamps.forEach((B,ht)=>B.visible=ht===K)}}}function dt(L,k,st){let H=new Bn,K=[];if(L==="car")return H.add(X(Lh(k,.285))),H.userData={k:L,legs:K,car:1,r0:st.axis==="x"?(st.dir<0?-1:1)*Math.PI/2:st.axis==="z"?st.dir<0?0:Math.PI:Math.PI-(st.ang||0)},H;if(L==="person"){let z=Dh(k,1),it=.92+k*13%17/100;H.add(X(z.body));let ut=X(z.head);ut.position.y=1.55,H.add(ut);for(let nt of[-1,1]){let pt=X(z.leg);pt.position.set(nt*.085,.87,0),H.add(pt),K.push([pt,nt]);let vt=X(z.arm);vt.position.set(nt*.215,1.38,0),vt.rotation.z=nt*.09,H.add(vt),K.push([vt,-nt])}return H.scale.setScalar(it),H.userData={head:ut,legs:K,k:L,hy:1.55,person:1},H}let B=Ph(L,1),ht=X(B.head);H.add(X(B.body)),ht.position.set(0,B.hy,-B.hz),H.add(ht);for(let z of[-1,1]){let it=X(B.leg);it.position.set(z*B.lx,B.y*.97,0),H.add(it),K.push([it,z])}for(let z of H.children)z===ht&&(z.position.z=B.hz);return H.userData={head:ht,legs:K,k:L,hy:B.hy,person:1},H}function Ft(L){let{C:k,roles:st}=L,H=(B,ht=0,z=1)=>{let it=st[B];return it?(typeof it[0]!="number"&&(it=it[(ht%it.length+it.length)%it.length]),N(an(it[0])*z,an(it[1])*z,an(it[2])*z)):N(.3,.3,.3)};ee=[];let K=[];for(let B of L.cells.values())for(let ht of B.objs)K.push(ht.t==="ptree"?Object.assign({y:.5},ht.tree):ht);for(let B of L.yard)K.push(B);ft(L,K);for(let B of K)if(B.t==="house"&&B.chim){let ht=B.hw*.5,z=B.hl*.4,it=B.ax!=="x";ee.push([B.x+(it?ht:z),B.h+B.rh+.7,-(B.z+(it?z:ht)),Math.hypot(B.x-k.cx,B.z-k.cz)])}ee.sort((B,ht)=>B[3]-ht[3]);for(let[B,ht,z,it,ut,nt,pt,vt,te]of C){let Rt=B==="palm"?de("palm",V("palm",Ag),Dt.fern,!0,3):de("fern2",V("fern2",()=>vc(2)),Dt.fern,!0,4);Rt.M.push(oe(ht,z,it,ut,nt,pt,nt)),Rt.C.push(H(vt,te,.95))}for(let B of K){let ht=Nh[B.t];if(!ht&&!Oh.has(B.t)||B.x===void 0)continue;let z=B.x,it=B.y||0,ut=-B.z,nt=Math.hypot(z-k.cx,B.z-k.cz),pt=dn((B.sd||B.id||7)^23505),vt=pt()*6.28,te=B.lv||0;if(!(nt>L.view+10)){if(ht){let Rt=nt>27,St=1+(pt()*3|0),Nt=ht==="snowpine"?"pine":ht,kt=V(Nt+St+Rt,()=>Tg(Nt,St+Nt.length*7,Rt)),le=(B.h||8)*(ht==="blossom"?1.12:1.05),he=oe(z,it,ut,vt,le*(.94+pt()*.14),le,le*(.94+pt()*.14)),pn=de("T"+Nt+St+Rt,kt.T,Nt==="birch"?Vt.birch:Vt.bark,!Rt,2);pn.M.push(he),pn.C.push(H(Nt==="birch"?"birch":"trunk",0,.85+pt()*.35));let be=ht==="maple"?"maple":ht==="blossom"?"blossom":ht==="willow"?"leafL":Nt==="pine"?"pine":Nt==="spruce"?"pineD":Nt==="birch"?"leafL":"leaf",$e=H(be,te,.85+pt()*.32);if(kt.F){let Re=de("F"+ht+St+Rt,kt.F,Dt[ht],!Rt,3);Re.M.push(he),Re.C.push($e)}if(kt.S){let Re=de("S"+ht+St+Rt,kt.S,Dt.strand,!Rt,3);Re.M.push(he),Re.C.push($e)}}else if(B.t==="bush"||B.t==="berry"){let Rt=(B.s||.8)*1.25,St=nt>20,Nt=1+(pt()*3|0),kt=de("bush"+Nt+St,V("bush"+Nt+St,()=>zh(Nt,St)),Dt.bush,!St,3),le=oe(z,it,ut,vt,Rt,Rt*(.85+pt()*.3),Rt);if(kt.M.push(le),kt.C.push(H("bush",te,.85+pt()*.35)),B.t==="berry"&&!St){let he=de("berry",V("berry",()=>{let pn=new Ze,be=dn(8);for(let $e=0;$e<26;$e++){let Re=be()*6.28,tn=be()*.8+.12,cn=Math.sqrt(1-tn*tn);pn.ball(N(Math.cos(Re)*cn*.62,.1+tn*.64,Math.sin(Re)*cn*.62),.032,.032,.032,6,1,N(1,1,1))}return pn.done()}),Vt.plain,!1,3);he.M.push(le),he.C.push(H("berry"))}}else if(B.t==="fern"){if(nt>34)continue;let Rt=(B.s||.7)*1.15,St=1+(pt()*3|0),Nt=de("fern"+St,V("fern"+St,()=>vc(St)),Dt.fern,nt<20,4);Nt.M.push(oe(z,it,ut,vt,Rt)),Nt.C.push(H("fern",0,.8+pt()*.4))}else if(B.t==="flow"){if(nt>30)continue;let Rt=(B.n||4)+2,St=B.fc||0;for(let Nt=0;Nt<Rt;Nt++){let kt=pt()*6.28,le=pt()*.42,he=.3+pt()*.26,pn=de("fl"+St%3,V("fl"+St%3,()=>Bh(St%3)),Vt.plain,!1,5);pn.M.push(oe(z+Math.cos(kt)*le,it,ut+Math.sin(kt)*le,pt()*6.28,he)),pn.C.push(H("flower",St,.9+pt()*.25))}}else if(B.t==="mush"){if(nt>18)continue;for(let Rt=0;Rt<(B.n||3);Rt++){let St=pt()*6.28,Nt=pt()*.3,kt=.1+pt()*.12,le=de("mush",V("mush",Cg),Vt.plain,!0,4);le.M.push(oe(z+Math.cos(St)*Nt,it,ut+Math.sin(St)*Nt,pt()*6.28,kt,kt,kt,(pt()-.5)*.3)),le.C.push(H(L.roles.mush?"mush":"berry"))}}else if(B.t==="rock"){let Rt=(B.s||.5)*.95,St=1+(pt()*3|0),Nt=de("rock"+St,V("rock"+St,()=>Rg(St)),Vt.rock,!0,2);Nt.M.push(oe(z,it,ut,vt,Rt,Rt*(.85+pt()*.4),Rt)),Nt.C.push(H("rock",0,.75+pt()*.35))}else if(B.t==="stump"){let Rt=B.s||.8,St=de("stump",V("stump",Lg),Vt.wood,!0,2);St.M.push(oe(z,it,ut,vt,Rt*.8,Rt,Rt*.8)),St.C.push(H("trunk",0,1.5))}else if(B.t==="log"){let Rt=B.s||.8,St=de("log",V("log",()=>{let Nt=new Ze;return Nt.limb(N(-1.1,0,0),N(1.1,0,0),.2,.17,12,0,6,1,1),Nt.limb(N(.3,.1,0),N(.55,.42,.12),.05,.03,6,0,1),Nt.done()}),Vt.bark,!0,2);St.M.push(oe(z,it+.17*Rt,ut,-(B.a||0),Rt)),St.C.push(H("trunk",0,1.1))}else if(B.t==="pleaf"){if(nt>16)continue;let Rt=de("pl",V("pl",()=>{let St=new Ze,Nt=[[0,-1],[.45,-.3],[.4,.35],[0,1],[-.4,.35],[-.45,-.3]].map(([kt,le],he)=>St.v(N(kt,he%3?.12:.02,le),N(0,1,0),0,0,1,0,.5,N(1,1,1)));for(let kt=1;kt<5;kt++)St.tri(Nt[0],Nt[kt],Nt[kt+1]);return St.done()}),Vt.plain,!1,4);for(let St=0;St<2;St++){let Nt=.05+pt()*.035;Rt.M.push(oe(z+(pt()-.5)*.5,.012,ut+(pt()-.5)*.5,pt()*6.28,Nt,Nt,Nt,(pt()-.5)*.5)),Rt.C.push(H("pleaf",(B.fc||0)+St))}}}}if(Gt){for(let[B,ht,z,it]of Gt.plants){if(Math.hypot(B-k.cx,z+k.cz)>14||ht>k.cy+1.5||ht<k.cy-4.2)continue;let ut=it*L.FT,nt=dn(B*971+z*313|0),pt=1+(nt()*3|0);for(let[vt,te,Rt]of[[0,.78,1.15],[1,.55,1.75]]){let St=de("Infern"+(1+(pt+vt)%3),V("fern"+(1+(pt+vt)%3),()=>vc(1+(pt+vt)%3)),Dt.fernIn,!0,4);St.M.push(oe(B,ht,z,nt()*6.28,ut*te,ut*Rt,ut*te)),St.C.push(H("fern",0,.75+vt*.3))}}for(let[B,ht,z,it,ut,nt]of Gt.bush){if(Math.hypot(B-k.cx,z+k.cz)>30||ht>k.cy+3)continue;let pt=1+Math.abs(B*31+z*17|0)%3,vt=de("Inbush"+pt+!1,V("bush"+pt+!1,()=>zh(pt,!1)),Dt.bushIn,!0,3);vt.M.push(oe(B,ht,z,B*5+z,it*1.35,ut*1.05,nt*1.35)),vt.C.push(H("bush",pt,1))}for(let[B,ht,z,it]of Gt.flowers){if(Math.hypot(B-k.cx,z+k.cz)>10||ht>k.cy+2.2||ht<k.cy-4.2)continue;let ut=dn(B*971+z*313|0);for(let nt=0;nt<6;nt++){let pt=ut()*6.28,vt=de("Infl"+it,V("fl"+it,()=>Bh(it)),Vt.plainIn,!1,5);vt.M.push(oe(B+Math.cos(pt)*.015,ht-.1,z+Math.sin(pt)*.015,pt,.3+ut()*.08,.3+ut()*.1,.3,.12+ut()*.28)),vt.C.push(H("flower",it,1))}}}Wt()}let yt=new Set(["deer","deerD","trunk","squirrel"]),Ct=new Set(["wall","wallS","light","antler"]),Xt=new Set(["light","wall","wallS","antler"]);function ne(L,k,st,H,K,B){let ht=B.house,z=L.role,it=L.src&&L.src.t;if(it==="plansign")return z==="win"?24:z==="trunk"?16:24;if(z==="water")return 1;if(z==="winL"||z==="lampL"||z==="bulb")return 2;if(z==="win"||z==="skyB")return 3;if(L.gnd&&H<.35&&!(L.id>=2e4&&L.id<34e3))return Uh.has(z)?6:z==="road"?21:z==="path"||z==="trunk"?23:z==="walk"||z==="light"||z==="paved"?22:z==="rock"||z==="rockD"?27:yt.has(z)?16:0;if(L.id>=2e4&&L.id<34e3&&!!ht)return k>.97&&L.gnd?yt.has(z)?17:z==="walk"||z==="light"||z==="rock"||z==="lamp"?18:20:yt.has(z)?K>1.1&&(H-st>1.3||k>.97)?36:16:z==="lamp"||z==="ink"?19:Xt.has(z)?L.sm||H-st<.3?24:15:z==="walk"?14:z==="rock"||z==="rockD"?27:z==="mapleD"?11:20;let nt=it==="bighouse"||it==="house"||it==="townhouse"||ht&&L.id>=34e3,pt=Math.abs(k);if(it==="mesa")return pt>.9?23:37;if(nt){if(L.sm||K<.32||H-st<.3&&pt<.1)return yt.has(z)?16:z==="lamp"||z==="ink"?19:24;let vt=ht||{},te=vt.wallRole?vt.wallRole[0]:"",Rt=vt.roofRole||"rockD",St=B.map,Nt=!vt.roofRole||Rt!=="rock",kt=/pueblo|mission|spanish|monterey|territorial|adobe|riad|agora/.test(St);return pt>.13&&pt<.985&&H>1.8?z==="walk"?26:z==="grass"||z==="leaf"?6:z==="squirrel"||z==="mapleD"&&Rt==="mapleD"||St==="spanish"&&z===Rt?13:z==="light"||Xt.has(z)&&z!==Rt?24:12:pt>=.985?H>2?22:yt.has(z)?16:22:z==="mapleD"||z==="squirrel"?11:z==="awning"?z===te?25:24:z==="rock"||z==="rockD"?it==="bighouse"||Nt?27:14:z==="trunk"?28:z==="deer"||z==="deerD"?z===te?/^af|^camp|lodge|cabin|chalet|ski/.test(St)?28:10:16:z==="lamp"||z==="ink"?19:z==="walk"?Nt?26:14:Ct.has(z)?kt||L.lv===4&&z==="wall"?15:Nt&&H<14?10:z==="light"||z==="antler"?14:15:24}return z==="rock"||z==="rockD"?27:z==="lamp"||z==="ink"?19:yt.has(z)?it==="barn"?25:16:it==="barn"&&z==="awning"?25:it==="bldg"?pt>.9?22:z==="wall"||z==="wallS"?L.lv===4||L.lv===0?11:14:24:Ct.has(z)&&pt<.1&&H-st>1?15:0}let ct=new Ie(new De,rt.material);ct.frustumCulled=!1,ct.castShadow=!0,e.add(ct);let ve=[],ee=[];function Kt(L){let k=L.house,st=L.map+(k?1:0),H=L.FT;if(st===$)return;$=st,ie(L);let K=[];if(k){let B=Object.values(k.cells).filter(it=>!it.bay&&Number.isFinite(it.x0+it.x1+it.z0+it.z1)),ht=it=>it.lvl?k.H2||8:k.H1||8,z=(it,ut,nt,pt)=>{for(let vt of[it,ut,nt,it,nt,pt])K.push(vt[0]*H,vt[1]*H,-vt[2]*H)};for(let it of B){let ut=it.lvl?(it.lvl===1?k.UF:k.UF*it.lvl)||9:0,nt=ut+ht(it)+.9,pt=ut+ht(it)+.06;if(z([it.x0-.4,pt,it.z0-.4],[it.x1+.4,pt,it.z0-.4],[it.x1+.4,pt,it.z1+.4],[it.x0-.4,pt,it.z1+.4]),z([it.x0-.9,nt,it.z0-.9],[it.x1+.9,nt,it.z0-.9],[it.x1+.9,nt,it.z1+.9],[it.x0-.9,nt,it.z1+.9]),!(k.custom&&k.custom[it.id]))for(let[vt,te,Rt,St,Nt]of[["z",it.z0,it.x0,it.x1,-1],["z",it.z1,it.x0,it.x1,1],["x",it.x0,it.z0,it.z1,-1],["x",it.x1,it.z0,it.z1,1]]){let kt=[[Rt,St]];for(let be of B){if(be===it||be.lvl!==it.lvl)continue;let $e=vt==="z"?Nt<0?be.z1:be.z0:Nt<0?be.x1:be.x0;if(Math.abs($e-te)>.6)continue;let Re=vt==="z"?be.x0:be.z0,tn=vt==="z"?be.x1:be.z1;kt=kt.flatMap(([cn,On])=>tn<=cn||Re>=On?[[cn,On]]:[[cn,Re],[tn,On]].filter(([Fo,Ys])=>Ys-Fo>.05))}let le=0,he=(be,$e)=>vt==="z"?[be,$e,te+le]:[te+le,$e,be],pn=(k.open||[]).concat(k.xwin||[]).filter(be=>be.kind==="win"&&be.ax===vt&&Math.abs(be.p-te)<.8&&be.lvl===it.lvl).sort((be,$e)=>be.a0-$e.a0);for(le of[0,Nt*.75])for(let[be,$e]of kt){let Re=be;for(let tn of pn){let cn=Math.max(be,tn.a0),On=Math.min($e,tn.a1);On<=cn||(cn>Re&&z(he(Re,ut),he(cn,ut),he(cn,nt),he(Re,nt)),z(he(cn,ut),he(On,ut),he(On,ut+tn.y0),he(cn,ut+tn.y0)),z(he(cn,ut+tn.y1),he(On,ut+tn.y1),he(On,nt),he(cn,nt)),Re=Math.max(Re,On))}Re<$e&&z(he(Re,ut),he($e,ut),he($e,nt),he(Re,nt))}}}}ct.geometry.dispose(),ct.geometry=new De,ct.geometry.setAttribute("position",new ge(K,3)),ct.geometry.boundingSphere=tt,ct.visible=K.length>0,ve=k?(k.chimneys||[]).slice(0,2).map(B=>[(B.x0+B.x1)/2*H,B.y1*H,-(B.z0+B.z1)/2*H]):[]}function Bt(L){let k=L.house,st=L.FT,H=R.rA.value,K=R.rB.value,B=R.rL.value;for(let nt=0;nt<b;nt++)H[nt].set(1,1,1),K[nt].set(0,0,0);if(!k)return;let ht=L.C.cx/st,z=L.C.cz/st,it=L.C.cy/st,ut=[];for(let nt of Object.values(k.cells)){if(nt.bay||!Number.isFinite(nt.x0+nt.x1+nt.z0+nt.z1))continue;let pt=nt.lvl?(nt.lvl===1?k.UF:k.UF*nt.lvl)||9:0,vt=pt+(nt.lvl?k.H2||8:k.H1||8);ut.push([Math.hypot(Math.max(nt.x0-ht,0,ht-nt.x1),Math.max(nt.z0-z,0,z-nt.z1))+Math.abs(Ni(it,pt,vt)-it),nt,pt,vt])}ut.sort((nt,pt)=>nt[0]-pt[0]),ut.slice(0,b).forEach(([,nt,pt,vt],te)=>{H[te].set(nt.x0*st,pt*st,-nt.z1*st),K[te].set(nt.x1*st,vt*st,-nt.z0*st);let Rt=k.custom&&k.custom[nt.id]?0:1,St=Ni((nt.x1-nt.x0)*(nt.z1-nt.z0)/160,.7,2.2),Nt=(nt.n||te)*37%10/10;B[te].set(as.x*Rt*St,as.y*Rt*St*(.96+Nt*.08),as.z*Rt*St*(.85+Nt*.3))})}let At=new Bn;e.add(At);let Gt=null,_e={sc:{value:1}},pe=new Ie(new De,Un("attribute vec3 at;attribute float wd;varying vec2 q;varying float vS;void main(){q=position.xy;vS=at.x*7.+at.z*3.;vec3 r=normalize(vec3(viewMatrix[0][0],0.,viewMatrix[2][0]));vec3 p=at+r*position.x*wd*.5+vec3(0.,position.y*wd*1.15,0.);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}","varying vec2 q;varying float vS;void main(){float t=time*1.7+vS,y=q.y;float n=fbm(vec2(q.x*2.2+vS,y*2.1-t))+.5*fbm(vec2(q.x*5.,y*4.2-t*1.9));float w=(1.-y)*(.95-.35*y);float d=1.-abs(q.x+(n-.72)*.5*y)/max(w,.02);float a=smoothstep(.0,.55,d-.9*y*(1.35-n))*smoothstep(1.,.55,y);vec3 c=mix(vec3(2.6,.45,.05),vec3(4.2,2.3,.7),smoothstep(.25,1.,a*(1.2-y)));gl_FragColor=vec4(c*a,a*.75);}",{uniforms:_e,transparent:!0,depthWrite:!1,side:Ve,blending:ic,blendSrc:sc,blendDst:sr}));pe.frustumCulled=!1,pe.renderOrder=18,pe.visible=!1,e.add(pe);function ie(L){for(let K of At.children.slice())At.remove(K),K.geometry.dispose();if(Gt=null,!L.house||!L.house.cells)return;try{Gt=Ch(L.house,L.FT,L.wallSet,(K,B)=>{let ht=L.roles[K];return ht?(typeof ht[0]!="number"&&(ht=ht[B%ht.length]),[an(ht[0]),an(ht[1]),an(ht[2])]):null})}catch(K){console.warn("rooms",K);return}for(let K of Gt.cells){for(let z=0;z<K.p.length;z+=9)for(let it=0;it<9;it++)if(!Number.isFinite(K.p[z+it])){for(let ut=0;ut<9;ut++)K.p[z+ut]=0;break}if(!K.p.length)continue;let B=new De;B.setAttribute("position",new ge(K.p,3)),B.setAttribute("normal",new ge(K.n,3)),B.setAttribute("color",new ge(K.c,3)),B.setAttribute("kind",new ge(K.k,1));let ht=new Ie(B,v);ht.castShadow=!0,ht.renderOrder=1,B.computeBoundingSphere(),ht.userData={box:K.box,y0:K.y0,n:K.p.length/9},At.add(ht),K.p=K.n=K.c=K.k=null}let k=[],st=[],H=[];for(let K of Gt.fires)for(let[B,ht]of[[-1,0],[1,0],[1,1],[-1,0],[1,1],[-1,1]])k.push(B,ht,0),st.push(K[0],K[1],K[2]),H.push(K[3]);pe.geometry.dispose(),pe.geometry=new De,pe.geometry.setAttribute("position",new ge(k,3)),pe.geometry.setAttribute("at",new ge(st,3)),pe.geometry.setAttribute("wd",new ge(H,1))}let xt=!1;function P(L,k){xt=!!Gt&&k,At.visible=xt;let st=[];if(xt){for(let K of At.children){let B=K.userData.box,ht=Math.hypot(Math.max(B[0]-L.C.cx,0,L.C.cx-B[2]),Math.max(B[1]+L.C.cz,0,-L.C.cz-B[3]));K.visible=ht<13&&L.C.cy>K.userData.y0-1.2&&L.C.cy<K.userData.y0+4.6}for(let K of Gt.fires)st.push([Math.hypot(K[0]-L.C.cx,K[2]+L.C.cz,(K[1]-L.C.cy)*2),K]);st.sort((K,B)=>K[0]-B[0])}pe.visible=st.length>0;let H=performance.now()/1e3;for(let K=0;K<3;K++){let B=st[K],ht=R.rF.value[K];B&&B[0]<14?ht.set(B[1][0],B[1][1]+.28,B[1][2],(.62+.1*Math.sin(H*11+K)+.07*Math.sin(H*17.3))*(1+(R.glow.value||0)*.5)):ht.set(0,0,0,0)}}let bt={at:{value:[...Array(6)].map(()=>N(0,-99,0))},sc:{value:1}},Mt=new De;{let L=new Float32Array(828);for(let k=0;k<276;k++)L[k*3]=Math.floor(k/6)/46+k%6,L[k*3+1]=k*.618%1,L[k*3+2]=k*.377%1;Mt.setAttribute("position",new sn(L,3)),Mt.boundingSphere=tt}let Ht=new cr(Mt,Un("uniform vec3 at[6];uniform float time,sc,wind;varying float vT;varying vec3 vW;varying float vS;void main(){int e=int(floor(position.x+.001));float t=fract(position.x+time*.045);vT=t;vS=position.y;vec3 p=at[e]+vec3(t*t*5.*(.4+wind*.6)+(position.y-.5)*t*1.6+sin(time*.4+t*7.)*.25*t,t*5.4*(1.-t*.25)+.1,(position.z-.5)*t*1.6-t*t*1.4);vW=p;vec4 m=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*m;if(at[e].y<-50.)gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=min(sc*(.42+t*2.3)/max(-m.z,.5),420.);}","varying float vT,vS;varying vec3 vW;void main(){vec2 q=gl_PointCoord*2.-1.;float r=length(q),n=fbm(q*1.6+vS*20.+time*.08),a=smoothstep(1.,.15,r+(n-.5)*.9)*smoothstep(0.,.08,vT)*pow(1.-vT,1.4)*.3;vec3 c=vec3(.82,.83,.86)*(amb(vec3(0.,1.,0.))*1.1+sunC*.28);gl_FragColor=vec4(air(c,vW),a);}",{uniforms:bt,transparent:!0,depthWrite:!1}));Ht.frustumCulled=!1,Ht.renderOrder=19,Ht.visible=!1,e.add(Ht);let zt=new Map;function Ee(L){let k=new Set,st=H=>{let K=L.roles[H];return K?(typeof K[0]!="number"&&(K=K[0]),N(an(K[0]),an(K[1]),an(K[2]))):null};for(let H of L.animals){let K=H.t==="person"||H.t==="skater"?"person":H.t==="car"||xc[H.t]?H.t:null,B=_c[H.t]||K&&{leg:K==="person"?.8:.12,nu:0},ht=H.t==="bird"||H.t==="bfly"||H.t==="gull";if(!B&&!ht||Math.hypot(H.x-L.C.cx,H.z-L.C.cz)>(K==="car"?110:60))continue;let it=H.id;k.add(it);let ut=zt.get(it);(!ut||ut.userData.k!==(K||H.t))&&(ut&&e.remove(ut),ut=K?dt(K,H.id||1,H):B?Ig(H.t,st):Dg(H.t,st),zt.set(it,ut),e.add(ut),ut.userData.x=H.x,ut.userData.z=H.z,ut.rotation.y=ut.userData.r0??(H.ph||0)*3);let nt=ut.userData,pt=H.x-nt.x,vt=-(H.z-nt.z),te=Math.hypot(pt,vt)/Math.max(L.dt,.004);if(nt.x=H.x,nt.z=H.z,te>.15&&te<60){let St=Math.atan2(pt,vt)-ut.rotation.y;St=Math.atan2(Math.sin(St),Math.cos(St)),ut.rotation.y+=St*Math.min(1,L.dt*7)}if(nt.sp=ii(nt.sp||0,Math.min(te,8),Math.min(1,L.dt*6)),nt.f=(nt.f||H.ph||0)+L.dt*(2+nt.sp*(B?1.1/Math.sqrt(B.leg+.05):1)),nt.car){ut.position.set(H.x,H.y||0,-H.z);continue}if(ut.position.set(H.x,(H.y||0)+(B?Math.abs(Math.sin(nt.f*1.2))*Math.min(.06,nt.sp*.012)*(H.t==="rabbit"?3:1):0),-H.z),B){let Rt=Math.min(1,nt.sp/1.6);nt.legs.forEach(([Nt,kt],le)=>Nt.rotation.x=Math.sin(nt.f*2.4+(kt>0?0:3.14)+(nt.sp>4&&le>1?.9:0))*.62*Rt);let St=nt.sp<.2&&Math.sin(L.t*.23+(H.ph||0))>.25&&B.leg>.3&&!nt.person?1:0;nt.gz=ii(nt.gz||0,St,Math.min(1,L.dt*1.5)),nt.head.rotation.x=nt.gz*.75+Math.sin(L.t*1.1+(H.ph||0))*.04,nt.head.rotation.y=Math.sin(L.t*.5+(H.ph||0)*2)*.3*(1-nt.gz),nt.head.position.y=nt.hy-nt.gz*B.nu*.55}else{let Rt=Math.sin(L.t*(H.t==="bfly"?17:11)+(H.ph||0));nt.wings.forEach(([St,Nt])=>St.rotation.z=Nt*(Rt*.95+.15))}}for(let[H,K]of zt)k.has(H)||(e.remove(K),K.traverse(B=>B.geometry&&B.geometry.dispose()),zt.delete(H))}let xe={rA:R.rA,rB:R.rB,mode:{value:0},pc:{value:N(1,1,1)},sc:{value:1}},qe=900,Je=new De;{let L=new Float32Array(qe*3),k=dn(5);for(let st=0;st<L.length;st++)L[st]=k();Je.setAttribute("position",new sn(L,3)),Je.boundingSphere=tt}let ye=new cr(Je,Un("uniform vec3 eye;uniform float time,mode,sc;varying vec3 vW;varying float vR;void main(){vec3 R=mode>1.5?vec3(26.,13.,26.):vec3(22.,7.,22.);float s=position.x*7.+position.z*13.;vec3 v=mode>2.5?vec3(.35,-.75,.2):mode>1.5?vec3(.25,-.95,.15):vec3(.12,.03,.08);vec3 p=position*R+v*time*(.6+fract(s)*.8);p.x+=sin(time*.7+s*9.)*(mode>2.5?.7:.35);p.z+=cos(time*.6+s*7.)*.35;p.y+=sin(time*.5+s*5.)*.2;p.xz=mod(p.xz-eye.xz+R.xz*.5,R.xz)-R.xz*.5+eye.xz;p.y=mod(p.y,R.y)+.05;vW=p;vR=fract(s*3.7);vec4 m=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*m;float z=mode>2.5?(vR<.8?0.:.075):mode>1.5?.032:mode>.5?(vR<.72?0.:.26):.017;gl_PointSize=min(sc*z*(.6+vR*.8)/max(-m.z,.4),60.);}",`uniform float mode;uniform vec3 pc,rA[${b}],rB[${b}];varying vec3 vW;varying float vR;void main(){if(mode>.5)for(int i=0;i<${b};i++)if(all(greaterThan(vW,rA[i]-.05))&&all(lessThan(vW,rB[i]+vec3(.05,.8,.05))))discard;vec2 q=gl_PointCoord*2.-1.;float r=length(q),a;vec3 c;if(mode>2.5){float t=time*2.+vR*50.;q=mat2(cos(t),sin(t),-sin(t),cos(t))*q;q.x/=.35+.6*abs(cos(t*.8));a=step(length(q*vec2(1.6,1.)),.9);if(a<.5)discard;c=pc*(sunC*shadow(vW,vec3(0.))*.8+skyA);a=1.;}else if(mode>1.5){a=smoothstep(1.,.35,r)*.9;c=vec3(.9,.94,1.)*(amb(vec3(0.,1.,0.))+sunC*.35);}else if(mode>.5){float b=pow(max(sin(time*(1.+vR*1.6)+vR*60.),0.),3.);a=(smoothstep(.22,.0,r)+.32*exp(-r*4.)*(1.-r))*b;c=pc*3.2;}else{a=smoothstep(1.,.2,r)*(.18+.82*shadow(vW,vec3(0.)))*.75;c=pc*sunC*.62;}
    gl_FragColor=vec4(c,clamp(a,0.,1.)*smoothstep(.5,1.4,distance(vW,eye)));}`,{uniforms:xe,transparent:!0,depthWrite:!1}));ye.frustumCulled=!1,ye.renderOrder=20,e.add(ye);let Ne=new Rn(4,4,{type:Ii,samples:4,generateMipmaps:!0,minFilter:Li});Ne.depthTexture=new ks(4,4,ei);let Sn=new Rn(2,2,{depthBuffer:!1}),Fe={tD:{value:Ne.depthTexture},tC:{value:Ne.texture},tF:{value:Sn.texture},P:{value:new Me},iP:{value:new Me},iV:{value:new Me},pxl:{value:new ae},hp:{value:new ae},tier:{value:2},vol:{value:1},bloom:{value:.4},grade:{value:N(1,1,1)},shade:{value:N(1,1,1)},sat:{value:1},vig:{value:.3},dark:{value:0}},qs="varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",ns=Un(qs,`uniform sampler2D tD;uniform mat4 P,iP,iV;uniform vec2 pxl;uniform float tier,vol;varying vec2 vUv;vec3 vp(vec2 u){u=(floor(u/pxl+.01)+.5)*pxl;vec4 c=iP*vec4(u*2.-1.,texture2D(tD,u).r*2.-1.,1.);return c.xyz/c.w;}
   void main(){float d=texture2D(tD,vUv).r;vec3 p=vp(vUv);float z=-p.z,occ=0.;if(d<1.&&z<34.){vec3 r=vp(vUv+vec2(pxl.x,0.))-p,l=p-vp(vUv-vec2(pxl.x,0.)),u=vp(vUv+vec2(0.,pxl.y))-p,b=p-vp(vUv-vec2(0.,pxl.y)),n=normalize(cross(abs(r.z)<abs(l.z)?r:l,abs(u.z)<abs(b.z)?u:b));float a0=ign(gl_FragCoord.xy)*6.283,R=.7;vec2 sr=min(vec2(P[0][0],P[1][1])*R*.5/z,vec2(.16));for(int i=0;i<10;i++){float k=(float(i)+.5)/10.,a=a0+k*15.7;vec3 v=vp(vUv+vec2(cos(a),sin(a))*sr*k)-p;float vv=dot(v,v);occ+=max(0.,dot(v,n)-.035-.006*z)/(vv+.03)*step(vv,R*R*1.7);}occ=clamp(occ*.13,0.,1.)*(1.-smoothstep(20.,34.,z));}
    float g=0.;if(tier>1.5&&vol>0.){vec3 ro=(iV*vec4(0.,0.,0.,1.)).xyz,w=(iV*vec4(p,1.)).xyz,rd=w-ro;float Ln=min(length(rd),34.);rd=normalize(rd);float s=Ln/22.,j=ign(gl_FragCoord.xy+5.);for(int i=0;i<22;i++){vec3 q=ro+rd*s*(float(i)+j);vec4 c=SM*vec4(q,1.);c.xyz/=c.w;vec2 e=abs(c.xy-.5);g+=max(e.x,e.y)>.495?.55:step(c.z-.001,unpackRGBAToDepth(texture2D(tS,c.xy)));}g*=s*.0135*(.1+1.6*pow(max(dot(rd,L),0.),6.));}
    gl_FragColor=vec4(1.-occ,min(g*vol,1.),0.,1.);}`,{uniforms:Fe,depthTest:!1,depthWrite:!1}),is=new Rn(2,2,{type:Ii,depthBuffer:!1});Fe.tR={value:is.texture},Fe.VM={value:new Me};let ss=Un(qs,`uniform sampler2D tD,tC;uniform mat4 P,iP,VM;uniform vec2 pxl;varying vec2 vUv;vec3 vp(vec2 u){u=(floor(u/pxl+.01)+.5)*pxl;vec4 c=iP*vec4(u*2.-1.,texture2D(tD,u).r*2.-1.,1.);return c.xyz/c.w;}
   void main(){gl_FragColor=vec4(0.);float g=textureLod(tC,vUv,0.).a-1.;if(g<.3)return;vec3 p=vp(vUv),n=normalize((VM*vec4(0.,1.,0.,0.)).xyz),v=normalize(p);float j=ign(gl_FragCoord.xy);vec3 R=normalize(reflect(v,n)+(vec3(ign(gl_FragCoord.yx+3.1),j,ign(gl_FragCoord.xy*1.7))-.5)*.05);float t=.04+.05*j,st=.07;vec2 hit=vec2(-1.);float ht=0.;
    for(int i=0;i<30;i++){t+=st;st*=1.13;vec3 q=p+R*t;if(q.z>-.06)break;vec4 c=P*vec4(q,1.);vec2 s=c.xy/c.w*.5+.5;if(s.x<0.||s.x>1.||s.y<0.||s.y>1.)break;float d=vp(s).z-q.z;if(d>0.&&d<st*1.7+.1){hit=s;ht=t;break;}}
    if(hit.x<0.)return;float f=.07+.7*pow(1.-max(dot(-v,n),0.),3.);vec2 e=smoothstep(vec2(0.),vec2(.07),hit)*smoothstep(vec2(0.),vec2(.07),1.-hit);gl_FragColor=vec4(min(textureLod(tC,hit,1.4+min(ht,3.)*1.).rgb,vec3(5.)),f*e.x*e.y*g*1.4);}`,{uniforms:Fe,depthTest:!1,depthWrite:!1}),rs=Un(qs,`uniform sampler2D tC,tF,tD,tR;uniform mat4 iP;uniform vec2 pxl,hp;uniform float tier,bloom,sat,vig,dark;uniform vec3 grade,shade;varying vec2 vUv;float lz(vec2 u){vec4 c=iP*vec4(0.,0.,texture2D(tD,u).r*2.-1.,1.);return -c.z/c.w;}vec3 br(vec2 u,float b){return max(textureLod(tC,u,b).rgb-vec3(1.),vec3(0.));}
   void main(){vec2 d=vUv-.5;vec3 c=texture2D(tC,vUv).rgb;vec3 nb=texture2D(tC,vUv+vec2(pxl.x,0.)).rgb+texture2D(tC,vUv-vec2(pxl.x,0.)).rgb+texture2D(tC,vUv+vec2(0.,pxl.y)).rgb+texture2D(tC,vUv-vec2(0.,pxl.y)).rgb;c=max(c+clamp((c*4.-nb)*.1,-.1,.1),0.);
    if(tier>.5){float z=lz(vUv),W=0.;vec2 f=vec2(0.);vec4 rr=vec4(0.);for(int x=-1;x<=2;x++)for(int y=-1;y<=2;y++){vec2 u=vUv+(vec2(float(x),float(y))-.5)*hp;float k=1./(.03+abs(lz(u)-z)/max(z,.3)*3.);f+=texture2D(tF,u).rg*k;vec4 q=texture2D(tR,u);rr+=vec4(q.rgb*q.a,q.a)*k;W+=k;}f/=W;rr/=W;c*=mix(1.,f.r,.8);c=c*(1.-min(rr.a,.8)*.55)+rr.rgb;c+=mix(sunC,fogS*2.,.35)*f.g;}
    c+=(br(vUv,3.)*.35+br(vUv,4.5)*.6+br(vUv,6.)*.9)*bloom;float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,sat);c*=mix(shade,grade,smoothstep(.02,.7,l));c*=1.-vig*smoothstep(.12,.75,dot(d,d)*1.4);c*=1.-dark;gl_FragColor=vec4(c,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    gl_FragColor.rgb+=(h21(gl_FragCoord.xy+time)-.5)*.016;}`,{uniforms:Fe,depthTest:!1,depthWrite:!1});rs.toneMapped=!0;let xi=new Ie(new Bs(2,2),rs);xi.frustumCulled=!1;let os=new Hs;os.add(xi);let Xs=new $i(-1,1,1,-1,0,1),as=N(0,0,0),A="",F="",$="",Q=null,W=2,Et=0,Ut=0,Yt=0,Zt="",Lt=[],Jt=new Float32Array(12);function Qt(L,k){let st=L.sun,H=Math.hypot(st[0],st[2]);if(Ae.sunC.value.set(...L.sunC),k){let K=(L.sunC[0]+L.sunC[1]+L.sunC[2])/3;Ae.sunC.value.lerp(N(K,K,K),.22).multiplyScalar(k===1?.76:.9)}k===2?Ae.L.value.set(-H*.88,st[1],-H*.47).normalize():k?Ae.L.value.set(-H*.82,st[1]*.9+.06,H*.57).normalize():Ae.L.value.set(...st).normalize()}function ze(L){Qt(L,!1),Ae.sunC.value.set(...L.sunC),Ae.skyA.value.set(...L.skyA),Ae.gndA.value.set(...L.gndA),Ae.fogC.value.copy(Nn(L.fog)),Ae.fogS.value.copy(Nn(L.fogS)).multiplyScalar(L.fogK||1),Ae.fogD.value=L.fogD,Ae.fogM.value=L.fogM??.94,Ae.mist.value=L.mist||0,Ae.wind.value=L.wind??1,Ae.snow.value=L.snow||0,r.top.value.copy(Nn(L.skyT)),r.hor.value.copy(Nn(L.skyB)),r.hill.value.copy(Nn(L.hill)),r.cloud.value=L.cloud??.5,r.cloudC.value.copy(Nn(L.cloudC||"#ffffff")),r.star.value=L.star||0,r.disc.value=L.disc??1,xe.mode.value=L.air||0,xe.pc.value.copy(Nn(L.airC||"#ffe9b0")),Fe.vol.value=L.vol??1,Fe.bloom.value=L.bloom??.45,Fe.grade.value.set(...L.grade||[1,1,1]),Fe.shade.value.set(...L.shade||[1,1,1]),Fe.sat.value=L.sat??1.06,Fe.vig.value=L.vig??.35,t.toneMappingExposure=L.exp??1,R.glow.value=L.glow||0,R.inA.value=L.inA??.95,as.set(...L.lamp||[.35,.26,.16])}function _n(L){let{C:k,prims:st,W:H,H:K,F:B,HZ:ht}=L,z=k.c,it=k.s,ut=.05,nt=2400;t.info.reset(),L.dt=Ni(L.t-Ut,0,.1),Ut=L.t;let pt=L.map==="forest",vt=L.roles;if(s.projectionMatrix.makePerspective(-(H/2)*ut/B,H/2*ut/B,ht*ut/B,-(K-ht)*ut/B,ut,nt),s.projectionMatrixInverse.copy(s.projectionMatrix).invert(),s.matrixWorld.set(z,0,-it,k.cx,0,1,0,k.cy,it,0,z,-k.cz,0,0,0,1),s.matrixWorldInverse.copy(s.matrixWorld).invert(),s.position.set(k.cx,k.cy,-k.cz),F!==L.look.id){F=L.look.id,ze(L.look),Q=null;for(let wt of zt.values())e.remove(wt);zt.clear(),A=""}let te=wt=>{let me=vt[wt]||vt.ground;return typeof me[0]!="number"&&(me=me[0]),N(an(me[0]),an(me[1]),an(me[2]))};Ae.time.value=L.t,Ae.eye.value.set(k.cx,k.cy,-k.cz),Ae.forest.value=pt?1:0;let Rt=pt||Uh.has(L.groundRole);a.base.value.copy(te(L.groundRole)),Rt&&a.base.value.multiplyScalar(.62),a.path.value.copy(te("path")),a.leafA.value.copy(te("pleaf")),a.grassy.value=Rt?1:0,c.gA.value.copy(te("ground")).multiplyScalar(.75),c.gB.value.copy(te("grass")),g.visible=Rt,x.visible=Rt&&W>0,l.position.set(Math.round(k.cx/8)*8,0,Math.round(-k.cz/8)*8);let St=(wt,me,Ce,Kn,Wn)=>{let jn=(wt-H/2)*Ce/B;Kn[Wn]=k.cx+jn*z+Ce*it,Kn[Wn+1]=k.cy-(me-ht)*Ce/B,Kn[Wn+2]=-(k.cz-jn*it+Ce*z)},Nt=0;for(let wt of st)wt.bk||(Nt+=wt.k==="l"?(wt.pts.length-1)*6:(wt.pts.length-2)*3);ot(Nt+6);let kt=0,le=0,he=(wt,me,Ce,Kn,Wn,jn,Oi,Zs,br)=>{let Le=kt*3;Z[Le]=wt[me],Z[Le+1]=wt[me+1],Z[Le+2]=wt[me+2],et[Le]=Ce,et[Le+1]=Kn,et[Le+2]=Wn,I[Le]=jn,I[Le+1]=Oi,I[Le+2]=Zs,U[kt++]=br},pn=!1;for(let wt of st){if(wt.id>=2e4&&wt.id<34e3&&(pn=!0),wt.bk||wt.sunp||wt.sm&&wt.role==="light"&&!wt.gnd&&wt.src&&wt.src.t==="house"&&wt.pts&&wt.pts.length===10&&!wt.pts[0].d||pt&&wt.gnd)continue;let me=wt.src&&wt.src.t;if(me&&(Nh[me]||_g.has(me)||Oh.has(me)||_c[me]||me==="bird"||me==="bfly"))continue;let Ce=wt.pts;if(!Ce||Ce.length<2||!(wt.z>0))continue;let Kn;try{Kn=L.colorOf(wt.gnd&&wt.tone&&!(wt.id>=2e4&&wt.id<34e3)&&Math.abs(wt.tone)<.12?Object.assign({},wt,{tone:0}):wt)}catch{continue}let Wn=an(Kn[0]),jn=an(Kn[1]),Oi=an(Kn[2]),Zs=kt,br=!(wt.src&&wt.src.t==="plansign")&&(wt.role==="water"||wt.role==="win"||wt.role==="skyB"||wt.role==="winL");if(wt.k==="l"){let Le=Math.max(.6,(wt.w||1)/2);for(let ri=0;ri<Ce.length-1;ri++){let wn=Ce[ri],Pe=Ce[ri+1],en=wn.d||wt.z,ln=Pe.d||wt.z;if(!Number.isFinite(wn[0]+wn[1]+Pe[0]+Pe[1]+en+ln))continue;let Cn=Pe[0]-wn[0],Qn=Pe[1]-wn[1],ls=Math.hypot(Cn,Qn)||1;Cn=-(Pe[1]-wn[1])/ls*Le,Qn=(Pe[0]-wn[0])/ls*Le,St(wn[0]+Cn,wn[1]+Qn,en,Jt,0),St(wn[0]-Cn,wn[1]-Qn,en,Jt,3),St(Pe[0]-Cn,Pe[1]-Qn,ln,Jt,6),St(Pe[0]+Cn,Pe[1]+Qn,ln,Jt,9);for(let ue of[0,3,6,0,6,9])he(Jt,ue,0,1,0,Wn,jn,Oi,5)}}else{let Le=Ce.length;Lt.length<Le*3&&(Lt.length=Le*3);let ri=0,wn=!1;for(let ue=0;ue<Le;ue++){let Be=Ce[ue];Be.d&&ri++,St(Be[0],Be[1],Be.d||(wt.gnd?B*k.cy/Math.max(Be[1]-ht,.5):wt.z),Lt,ue*3),Number.isFinite(Lt[ue*3]+Lt[ue*3+1]+Lt[ue*3+2])||(wn=!0)}if(wn)continue;let Pe=0,en=1,ln=0,Cn=5;if(ri*2>=Le){Pe=en=ln=0;for(let Be=0;Be<Le;Be++){let hn=Be*3,Ln=(Be+1)%Le*3;Pe+=(Lt[hn+1]-Lt[Ln+1])*(Lt[hn+2]+Lt[Ln+2]),en+=(Lt[hn+2]-Lt[Ln+2])*(Lt[hn]+Lt[Ln]),ln+=(Lt[hn]-Lt[Ln])*(Lt[hn+1]+Lt[Ln+1])}let ue=Math.hypot(Pe,en,ln);ue>1e-9?(Pe/=ue,en/=ue,ln/=ue):(Pe=0,en=1,ln=0)}if(ri*2>=Le||wt.gnd||br){let ue=1e9,Be=-1e9,hn=1e9,Ln=-1e9,Mr=Math.abs(ln)>Math.abs(Pe)?0:2;for(let Fi=0;Fi<Le;Fi++){let Sr=Lt[Fi*3+1],wr=Lt[Fi*3+Mr];Sr<ue&&(ue=Sr),Sr>Be&&(Be=Sr),wr<hn&&(hn=wr),wr>Ln&&(Ln=wr)}Cn=ne(wt,en,ue,Be,Ln-hn,L)}if(ri*2<Le&&!wt.gnd&&(Pe=-it,en=0,ln=z),window.FLATS&&Cn===5){let ue=(me||"?")+":"+wt.role;FLATS[ue]=(FLATS[ue]||0)+1}wt.gnd&&en<0&&(Pe=-Pe,en=-en,ln=-ln);let Qn=0,ls=!0;for(let ue=0;ue<Le&&ls;ue++){let Be=Ce[ue],hn=Ce[(ue+1)%Le],Ln=Ce[(ue+2)%Le],Mr=(hn[0]-Be[0])*(Ln[1]-hn[1])-(hn[1]-Be[1])*(Ln[0]-hn[0]);if(Math.abs(Mr)<1e-6)continue;let Fi=Mr>0?1:-1;Qn?Fi!==Qn&&(ls=!1):Qn=Fi}if(ls)for(let ue=1;ue<Le-1;ue++)he(Lt,0,Pe,en,ln,Wn,jn,Oi,Cn),he(Lt,ue*3,Pe,en,ln,Wn,jn,Oi,Cn),he(Lt,(ue+1)*3,Pe,en,ln,Wn,jn,Oi,Cn);else{let ue;try{ue=bo.triangulateShape(Ce.map(Be=>new ae(Be[0],Be[1])),[])}catch{ue=[]}for(let Be of ue)for(let hn of Be)he(Lt,hn*3,Pe,en,ln,Wn,jn,Oi,Cn)}}!br&&!wt.gnd&&kt>Zs&&(J.set(Z.subarray(Zs*3,kt*3),le*3),le+=kt-Zs)}j.setDrawRange(0,kt);for(let wt of["position","normal","color","kind"]){let me=j.attributes[wt];me.clearUpdateRanges&&me.clearUpdateRanges(),me.addUpdateRange&&me.addUpdateRange(0,kt*me.itemSize),me.needsUpdate=!0}Y.setDrawRange(0,le),Y.attributes.position.needsUpdate=!0,G.visible=kt>0,rt.visible=le>0,ct.visible=ct.visible&&!!L.house;let be=L.map+"|"+L.cellKey+"|"+L.cells.size+"|"+Math.floor(k.cx/7)+","+Math.floor(k.cz/7)+"|"+Math.round(k.cy/1.5)+"|"+L.view;Kt(L),be!==A&&(A=be,Ft(L)),P(L,pn),Bt(L),Ee(L),lt(L);{let wt=ve.concat(ee),me=bt.at.value;for(let Ce=0;Ce<6;Ce++)wt[Ce]?me[Ce].set(wt[Ce][0],wt[Ce][1],wt[Ce][2]):me[Ce].set(0,-99,0);Ht.visible=wt.length>0}bt.sc.value=L.h*B/K;let $e=pt?1:L.house||L.indoor?.55:.3;Fe.vol.value=(L.look.vol??1)*$e,Ae.fogD.value=L.look.fogD*(pt?1:L.view>80?3:1.8),xe.sc.value=L.h*B/K,ye.visible=!L.indoor||xe.mode.value===0;{let wt=L.house&&L.map!=="town"?1:pt?0:2;Q!==wt&&(Q=wt,Qt(L.look,wt))}let Re=Ae.L.value,tn=64/3072,cn=k.cx+it*11,On=-k.cz-z*11,Fo=Math.abs(Re.y)>.99?N(1,0,0):N(0,1,0),Ys=Fo.clone().cross(Re).normalize(),yc=Re.clone().cross(Ys),cs=N(cn,0,On),Wh=Math.round(cs.dot(Ys)/tn)*tn,Gh=Math.round(cs.dot(yc)/tn)*tn,qh=cs.dot(Re);if(cs.copy(Ys).multiplyScalar(Wh).addScaledVector(yc,Gh).addScaledVector(Re,qh),i.target.position.copy(cs),i.position.copy(cs).addScaledVector(Re,95),i.target.updateMatrixWorld(),i.updateMatrixWorld(),Rt&&!pt){Ae.mC.value.set(k.cx,0,-k.cz),p.position.set(k.cx,100,-k.cz),p.lookAt(k.cx,0,-k.cz),p.updateMatrixWorld();let wt=t.shadowMap.enabled;t.shadowMap.enabled=!1,t.setRenderTarget(d),t.setClearColor(0,1),t.clear(),t.render(_,p),t.shadowMap.enabled=wt}let vi=Math.round(L.w*(W<0?.7:1)),_i=Math.round(L.h*(W<0?.7:1));(n.width!==vi||n.height!==_i)&&t.setSize(vi,_i,!1),(Ne.width!==vi||Ne.height!==_i)&&(Ne.setSize(vi,_i),Sn.setSize(vi>>1,_i>>1),is.setSize(vi>>1,_i>>1)),i.shadow.map||(t.setRenderTarget(Ne),G.visible=!1,t.render(e,s),G.visible=kt>0),Ae.tS.value=i.shadow.map.texture,i.shadow.camera.updateMatrixWorld(),i.shadow.updateMatrices(i),Ae.SM.value.copy(i.shadow.matrix),t.setRenderTarget(Ne),t.render(e,s),Ae.SM.value.copy(i.shadow.matrix),L.fps&&(Et=ii(Et,L.fps<32?1:0,.02),Et>.75&&W>-1&&(W--,Et=0));{let wt=g.geometry.index.count,me=W>0?wt:Math.floor(wt*(W?.3:.5)/3)*3;g.geometry.setDrawRange(0,me),t.shadowMap.autoUpdate=W>-1,W<0&&(Yt++%3===0||A!==Zt)&&(Zt=A,t.shadowMap.needsUpdate=!0)}return Fe.tier.value=W,Fe.dark.value=L.dark||0,Fe.P.value.copy(s.projectionMatrix),Fe.iP.value.copy(s.projectionMatrixInverse),Fe.iV.value.copy(s.matrixWorld),Fe.pxl.value.set(1/vi,1/_i),Fe.hp.value.set(2/vi,2/_i),W>0&&(xi.material=ns,t.setRenderTarget(Sn),t.render(os,Xs),Fe.VM.value.copy(s.matrixWorldInverse),t.setRenderTarget(is),W>1&&!pt?(xi.material=ss,t.render(os,Xs)):(t.setClearColor(0,0),t.clear())),xi.material=rs,t.setRenderTarget(null),t.render(os,Xs),He.verts=kt,He.tris=t.info.render.triangles,n}let He={draw:_n,show:L=>{n.style.display=L?"block":"none"},canvas:n,renderer:t,scene:e,backend:"WebGL 2",living:!0,verts:0,get tier(){return W},set tier(L){W=L}};return He}export{Bg as create};
/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
