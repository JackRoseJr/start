/* ================= PART 4A: GRAPHICS SETTINGS, RENDER PIPELINE, SHADERS =================
   Produced by Jack Orville Rose Jr.  Square-edged UI only. */
const GSTORE='hbGfx2';
const GDEF=[
 // cat, key, name, type, default, extra
 ['Rendering','res','Resolution scale','rng',1,{a:.4,b:2,s:.05,d:'Internal render size. Lower is faster, higher is sharper.',f:v=>Math.round(v*100)+'%'}],
 ['Rendering','pr','Max pixel ratio','rng',coarse?1.25:1.5,{a:1,b:3,s:.25,d:'Caps sharpness on high-density screens.',f:v=>v+'x'}],
 ['Rendering','msaa','Multisample AA','sel',0,{o:[[0,'Off'],[2,'2x'],[4,'4x'],[8,'8x']],d:'Hardware edge smoothing for post-processing.'}],
 ['Rendering','fxaa','Edge smoothing (FXAA-style)','tog',false,{d:'Shader that softens jagged edges.'}],
 ['Rendering','shadows','Shadows','tog',!coarse,{d:'Dynamic shadows from the main light.'}],
 ['Rendering','shres','Shadow resolution','sel',2048,{o:[[512,'512'],[1024,'1024'],[2048,'2048'],[4096,'4096']]}],
 ['Rendering','shtype','Shadow quality','sel',2,{o:[[0,'Hard'],[1,'Filtered'],[2,'Soft']]}],
 ['Rendering','fov','Field of view','rng',70,{a:50,b:110,s:1,f:v=>v+'°'}],
 ['Rendering','far','Draw distance','rng',120,{a:30,b:300,s:10,f:v=>v+' m'}],
 ['Rendering','fog','Fog','tog',true],
 ['Rendering','fogd','Fog density','rng',1,{a:.3,b:3,s:.1,f:v=>v+'x'}],
 ['Rendering','fps','Frame-rate limit','sel',0,{o:[[0,'Unlimited'],[30,'30'],[60,'60'],[120,'120']]}],
 ['Rendering','lights','Max point lights','rng',24,{a:2,b:24,s:1,d:'Nearest lights stay on; 24 means all.',f:v=>v>=24?'All':v}],
 ['Rendering','amb','Ambient light boost','rng',1,{a:.5,b:2,s:.05,f:v=>Math.round(v*100)+'%'}],
 ['Rendering','spec','Specular highlights','tog',true,{d:'Shiny reflections on wood, brass and marble.'}],
 ['Textures','aniso','Anisotropic filtering','sel',4,{o:[[1,'Off'],[2,'2x'],[4,'4x'],[8,'8x'],[16,'16x']],d:'Keeps floors sharp at a distance.'}],
 ['Textures','filt','Texture filtering','sel',2,{o:[[0,'Pixelated'],[1,'Smooth'],[2,'Trilinear']]}],
 ['Camera','bob','Head bob','tog',true],
 ['Camera','bobs','Head bob strength','rng',1,{a:0,b:2.5,s:.1,f:v=>v+'x'}],
 ['Color','tm','Tone mapping','sel',0,{o:[[0,'None'],[1,'Linear'],[2,'Reinhard'],[3,'Filmic'],[4,'ACES']]}],
 ['Color','expo','Exposure','rng',1,{a:.3,b:3,s:.05,f:v=>v+'x'}],
 ['Color','gam','Gamma','rng',1,{a:.5,b:2.5,s:.05}],
 ['Color','con','Contrast','rng',1,{a:.5,b:1.8,s:.05}],
 ['Color','sat','Saturation','rng',1,{a:0,b:2,s:.05}],
 ['Color','bri','Brightness','rng',0,{a:-.3,b:.3,s:.01}],
 ['Color','vib','Vibrance','rng',0,{a:0,b:1,s:.05}],
 ['Color','temp','Color temperature','rng',0,{a:-1,b:1,s:.05,d:'Cool to warm.'}],
 ['Color','hue','Hue shift','rng',0,{a:-180,b:180,s:5,f:v=>v+'°'}],
 ['Effects','bloom','Bloom glow','rng',0,{a:0,b:2,s:.1,d:'Bright areas glow softly.'}],
 ['Effects','vig','Vignette','rng',0,{a:0,b:1,s:.05}],
 ['Effects','grain','Film grain','rng',0,{a:0,b:1,s:.05}],
 ['Effects','ca','Chromatic aberration','rng',0,{a:0,b:3,s:.1}],
 ['Effects','sharp','Sharpen','rng',0,{a:0,b:2,s:.1}],
 ['Effects','blur','Blur','rng',0,{a:0,b:3,s:.1}],
 ['Effects','tilt','Tilt-shift','rng',0,{a:0,b:1,s:.05,d:'Blurs the top and bottom of the screen.'}],
 ['Effects','ghost','Motion blur','rng',0,{a:0,b:.9,s:.05,d:'Blends the previous frame.'}],
 ['Effects','edge','Outlines','rng',0,{a:0,b:1,s:.05,d:'Ink lines on edges.'}],
 ['Effects','toon','Cel shading','tog',false],
 ['Effects','fish','Fisheye lens','rng',0,{a:0,b:1,s:.05}],
 ['Effects','wobble','Underwater ripple','tog',false],
 ['Effects','ana','Anaglyph 3D (red/cyan)','rng',0,{a:0,b:3,s:.1}],
 ['Effects','mirror','Mirror image','tog',false],
 ['Retro','pix','Pixelate','rng',1,{a:1,b:16,s:1,f:v=>v<2?'Off':v+' px'}],
 ['Retro','post','Posterize','rng',0,{a:0,b:32,s:1,f:v=>v<2?'Off':v+' levels'}],
 ['Retro','dith','Ordered dither','tog',false],
 ['Retro','scan','Scanlines','rng',0,{a:0,b:1,s:.05}],
 ['Retro','crt','CRT screen curve','rng',0,{a:0,b:1,s:.05}],
 ['Retro','htone','Halftone print','tog',false],
 ['Retro','vhs','VHS tape wobble','tog',false],
 ['Retro','glitch','Digital glitch','tog',false],
 ['Retro','sepia','Sepia','rng',0,{a:0,b:1,s:.05}],
 ['Retro','bw','Black and white','rng',0,{a:0,b:1,s:.05}],
 ['Retro','inv','Invert colors','tog',false],
 ['Retro','night','Night vision','tog',false],
 ['Effects','halo','Warm halation glow','rng',0,{a:0,b:1,s:.05,d:'Warm glow around bright lights like film.'}],
 ['Effects','streak','Anamorphic light streaks','rng',0,{a:0,b:1,s:.05,d:'Blue horizontal streaks on bright lights.'}],
 ['Effects','rays','Sun rays','rng',0,{a:0,b:1.5,s:.05,d:'Soft light rays from above.'}],
 ['Effects','dream','Dreamy soft focus','rng',0,{a:0,b:1,s:.05,d:'A soft, glowing focus.'}],
 ['Effects','haze','Heat haze shimmer','rng',0,{a:0,b:2,s:.05,d:'Gentle heat shimmer in the air.'}],
 ['Effects','grade','Cinematic teal-orange grade','rng',0,{a:0,b:1,s:.05,d:'Cool shadows and warm highlights.'}],
 ['Effects','shtint','Blue shadow tint','rng',0,{a:0,b:1,s:.05,d:'Tints the dark areas cool blue.'}],
 ['Effects','leak','Film light leak','rng',0,{a:0,b:1,s:.05,d:'Warm light bleeding in from the corner.'}],
 ['Effects','dust','Floating dust motes','rng',0,{a:0,b:1,s:.05,d:'Specks of dust drifting in the light.'}],
 ['Effects','bars','Cinema letterbox bars','rng',0,{a:0,b:1,s:.05,d:'Black bars top and bottom.'}],
 ['Retro','therm','Thermal camera','tog',false],
 ['Retro','duo','Duotone','tog',false],
 ['Retro','emboss','Emboss','tog',false],
 ['Retro','kal','Kaleidoscope','tog',false]
];
const GCATS=['Presets','Rendering','Textures','Camera','Color','Effects','Retro'];
const GFX={};GDEF.forEach(d=>GFX[d[1]]=d[4]);
const GPRE={
 'Potato':{res:.5,pr:1,msaa:0,fxaa:false,shadows:false,shres:512,shtype:0,far:50,fog:true,fogd:1.6,fps:30,lights:3,spec:false,aniso:1,filt:0,bob:false},
 'Low':{res:.75,pr:1,msaa:0,fxaa:false,shadows:false,shres:1024,shtype:0,far:80,fogd:1.2,fps:0,lights:6,spec:false,aniso:1,filt:1,bob:true},
 'Medium':{res:1,pr:1.25,msaa:0,fxaa:true,shadows:true,shres:1024,shtype:1,far:100,fogd:1,fps:0,lights:12,spec:true,aniso:2,filt:2,bob:true},
 'High':{res:1,pr:1.5,msaa:2,fxaa:false,shadows:true,shres:2048,shtype:2,far:120,fogd:1,fps:0,lights:24,spec:true,aniso:4,filt:2,bob:true},
 'Ultra':{res:1.25,pr:2,msaa:4,fxaa:false,shadows:true,shres:4096,shtype:2,far:200,fogd:.8,fps:0,lights:24,spec:true,aniso:16,filt:2,tm:4,expo:1.1,halo:.4,grade:.3,bloom:.5,vig:.25,sharp:.3,bob:true},
 'Super computer':{res:2,pr:3,msaa:8,fxaa:true,shadows:true,shres:4096,shtype:2,far:300,fogd:.5,fps:0,lights:24,spec:true,aniso:16,filt:2,tm:4,expo:1.15,halo:.7,streak:.4,rays:.5,dream:.2,grade:.6,shtint:.4,leak:.2,dust:.3,bars:.5,bloom:.8,vig:.3,grain:.1,sharp:.5,ca:.3,con:1.08,sat:1.1,vib:.3,bob:true}
};
const GSET_COUNT=GDEF.length,GSHADERS=['Warm halation glow','Anamorphic light streaks','Sun rays','Dreamy soft focus','Heat haze shimmer','Cinematic teal-orange grade','Blue shadow tint','Film light leak','Floating dust motes','Cinema letterbox bars','Edge smoothing (FXAA-style)','Tone mapping (Reinhard, Filmic, ACES)','Exposure and gamma','Contrast, saturation, brightness, vibrance','Color temperature','Hue shift','Bloom','Vignette','Film grain','Chromatic aberration','Sharpen','Blur','Tilt-shift','Motion blur','Outlines','Cel shading','Fisheye','Underwater ripple','Anaglyph 3D','Mirror','Pixelate','Posterize','Ordered dither','Scanlines','CRT curve','Halftone','VHS wobble','Digital glitch','Sepia','Black and white','Invert','Night vision','Thermal camera','Duotone','Emboss','Kaleidoscope'];
try{const sv=JSON.parse(localStorage.getItem(GSTORE)||'{}');Object.keys(sv).forEach(k=>{if(k in GFX&&typeof sv[k]===typeof GFX[k])GFX[k]=sv[k]})}catch(e){}
function gsave(){try{localStorage.setItem(GSTORE,JSON.stringify(GFX))}catch(e){}}
/* ----- uber shader ----- */
const GVS='varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}';
const GFS=`varying vec2 vUv;uniform sampler2D tD;uniform sampler2D tP;uniform vec2 res;uniform float time;
uniform float fxaa,bloom,vig,grain,ca,sharp,blur,tilt,ghost,edge,toon,fish,wobble,ana,mirror,pix,post,dith,scan,crt,htone,vhs,glitch,sepia,bw,inv,night,therm,duo,emboss,kal;
uniform float tm,expo,gam,con,sat,bri,vib,temp,hue;
uniform float halo,streak,rays,dream,haze,grade,shtint,leak,dust,bars;
float luma(vec3 c){return dot(c,vec3(.299,.587,.114));}
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
vec3 hueRot(vec3 c,float a){float s=sin(a),k=cos(a);mat3 m=mat3(.299+.701*k+.168*s,.299-.299*k-.328*s,.299-.3*k+1.25*s,.587-.587*k+.33*s,.587+.413*k+.035*s,.587-.588*k-1.05*s,.114-.114*k-.497*s,.114-.114*k+.292*s,.114+.886*k-.203*s);return clamp(m*c,0.,1.);}
float b2(vec2 p){p=mod(p,2.);return mod(p.x*2.+p.y*3.,4.);}
float bayer(vec2 p){p=floor(p);return (b2(p)*4.+b2(floor(p/2.)))/16.;}
vec3 heat(float t){return clamp(vec3(smoothstep(.35,.75,t),smoothstep(.65,1.,t),smoothstep(0.,.3,t)*(1.-smoothstep(.45,.8,t))+smoothstep(.9,1.,t)),0.,1.);}
vec3 T(vec2 u){return texture2D(tD,u).rgb;}
void main(){
 vec2 uv=vUv,px=1./res;
 if(mirror>.5&&uv.x>.5)uv.x=1.-uv.x;
 if(kal>.5){vec2 p=uv-.5;float a=atan(p.y,p.x),r=length(p);a=abs(mod(a,1.0472)-.5236);uv=.5+r*vec2(cos(a),sin(a));}
 if(fish>0.){vec2 p=uv-.5;float r2=dot(p,p);p*=(1.-fish*.3)*(1.+fish*r2*2.4);uv=.5+p;}
 if(crt>0.){vec2 p=uv*2.-1.;p*=1.+crt*.18*dot(p.yx,p.yx);uv=p*.5+.5;}
 vec2 cuv=uv;
 if(wobble>.5){uv.x+=sin(uv.y*34.+time*2.)*.003;uv.y+=cos(uv.x*34.+time*2.3)*.003;}
 if(vhs>.5){float l=floor(uv.y*240.);uv.x+=(hash(vec2(l,floor(time*20.)))-.5)*.003+step(.97,hash(vec2(floor(uv.y*28.),floor(time*5.))))*.03;}
 if(glitch>.5){float g=step(.985,hash(vec2(floor(time*9.),floor(uv.y*14.))));uv.x+=g*(hash(vec2(floor(time*9.),3.))-.5)*.12;}
 if(pix>1.5){vec2 g=res/pix;uv=(floor(uv*g)+.5)/g;}
 if(haze>0.){uv.x+=sin(uv.y*60.+time*3.)*.0015*haze*(1.-uv.y);uv.y+=cos(uv.x*50.+time*2.)*.001*haze*(1.-uv.y);}
 vec3 col;
 if(ca>0.){vec2 d=(uv-.5)*ca*.008;col=vec3(T(uv+d).r,T(uv).g,T(uv-d).b);}else col=T(uv);
 if(ana>0.){vec2 o=vec2(ana*.006,0.);col=vec3(T(uv-o).r,T(uv+o).gb);}
 if(fxaa>.5){float lC=luma(col),lN=luma(T(uv+vec2(0.,px.y))),lS=luma(T(uv-vec2(0.,px.y))),lE=luma(T(uv+vec2(px.x,0.))),lW=luma(T(uv-vec2(px.x,0.)));
  float mn=min(lC,min(min(lN,lS),min(lE,lW))),mx=max(lC,max(max(lN,lS),max(lE,lW)));
  if(mx-mn>max(.04,mx*.12)){vec3 a=T(uv+vec2(px.x,0.))+T(uv-vec2(px.x,0.))+T(uv+vec2(0.,px.y))+T(uv-vec2(0.,px.y));col=mix(col,(a+col*2.)/6.,.8);}}
 float bA=blur;if(tilt>0.)bA+=tilt*smoothstep(.25,1.,abs(uv.y-.5)*2.)*3.;
 if(bA>.01){vec3 s=col*.2;for(int i=0;i<8;i++){float a=float(i)*.785398;s+=T(uv+vec2(cos(a),sin(a))*px*bA*2.5).rgb*.1;}col=mix(col,s,clamp(bA,0.,1.));}
 if(sharp>0.){vec3 bl=(T(uv+vec2(px.x,0.))+T(uv-vec2(px.x,0.))+T(uv+vec2(0.,px.y))+T(uv-vec2(0.,px.y)))*.25;col+=(col-bl)*sharp*1.5;}
 if(bloom>0.){vec3 b=vec3(0.);float k=res.y/540.;for(int i=0;i<8;i++){float a=float(i)*.785398;vec2 d=vec2(cos(a),sin(a))*px*k;b+=max(T(uv+d*4.)-vec3(.55),0.)+max(T(uv+d*11.)-vec3(.55),0.);}col+=b/16.*bloom*2.4;}
 float kk=res.y/540.;
 if(halo>0.){vec3 h=vec3(0.);for(int i=0;i<8;i++){float a=float(i)*.785398;h+=max(T(uv+vec2(cos(a),sin(a))*px*kk*10.)-vec3(.6),0.);}col+=h*.18*halo*vec3(1.,.8,.6);}
 if(streak>0.){vec3 st=vec3(0.);for(int i=-6;i<=6;i++)st+=max(T(uv+vec2(float(i)*px.x*6.*kk,0.))-vec3(.7),0.);col+=st*.07*streak*vec3(.6,.8,1.);}
 if(rays>0.){vec2 dr=(vec2(.5,1.1)-uv)/10.;vec3 ry=vec3(0.);vec2 q=uv;for(int i=0;i<10;i++){q+=dr*.5;ry+=max(T(q)-vec3(.65),0.);}col+=ry*.08*rays*vec3(1.,.9,.7);}
 if(dream>0.){vec3 sm=vec3(0.);for(int i=0;i<8;i++){float a=float(i)*.785398;sm+=T(uv+vec2(cos(a),sin(a))*px*kk*6.);}col=mix(col,max(col,sm/8.),dream*.6);}
 if(edge>0.){float a=luma(T(uv+px*vec2(-1.,-1.))),b=luma(T(uv+px*vec2(0.,-1.))),c=luma(T(uv+px*vec2(1.,-1.))),d=luma(T(uv+px*vec2(-1.,0.))),f=luma(T(uv+px*vec2(1.,0.))),g=luma(T(uv+px*vec2(-1.,1.))),h=luma(T(uv+px*vec2(0.,1.))),i=luma(T(uv+px*vec2(1.,1.)));
  float gx=-a-2.*d-g+c+2.*f+i,gy=-a-2.*b-c+g+2.*h+i;col=mix(col,vec3(0.),clamp(length(vec2(gx,gy))*3.*edge,0.,1.));}
 if(toon>.5){col=floor(col*5.+.5)/5.;}
 if(emboss>.5){col=vec3(luma(T(uv+px)-T(uv-px))*2.+.5);}
 if(ghost>0.)col=mix(col,texture2D(tP,vUv).rgb,ghost);
 col*=expo;
 if(tm>1.5&&tm<2.5)col=col/(col+1.)*1.35;
 else if(tm>2.5&&tm<3.5){vec3 x=max(vec3(0.),col-.004);col=(x*(6.2*x+.5))/(x*(6.2*x+1.7)+.06);}
 else if(tm>3.5)col=clamp((col*(2.51*col+.03))/(col*(2.43*col+.59)+.14),0.,1.);
 col=pow(max(col,vec3(0.)),vec3(1./gam));
 col=(col-.5)*con+.5+bri;
 float l=luma(col);col=mix(vec3(l),col,sat);
 if(vib>0.){float mxc=max(col.r,max(col.g,col.b)),mnc=min(col.r,min(col.g,col.b));col=mix(col,mix(vec3(l),col,1.+vib*2.),1.-(mxc-mnc));}
 col.r+=temp*.08;col.b-=temp*.08;
 if(hue!=0.)col=hueRot(clamp(col,0.,1.),hue*.0174533);
 if(sepia>0.){vec3 se=vec3(dot(col,vec3(.393,.769,.189)),dot(col,vec3(.349,.686,.168)),dot(col,vec3(.272,.534,.131)));col=mix(col,se,sepia);}
 if(bw>0.)col=mix(col,vec3(luma(col)),bw);
 if(duo>.5)col=mix(vec3(.04,.08,.22),vec3(1.,.84,.52),clamp(luma(col),0.,1.));
 if(therm>.5)col=heat(clamp(luma(col)*1.3,0.,1.));
 if(night>.5){float n=pow(clamp(luma(col)*2.,0.,1.),.7);col=vec3(.12,1.,.25)*n*(.85+.15*hash(gl_FragCoord.xy+time));}
 if(inv>.5)col=1.-col;
 if(post>1.5)col=floor(col*post+.5)/post;
 if(dith>.5)col=floor(col*6.+bayer(gl_FragCoord.xy)-.5+.5)/6.;
 if(htone>.5){float sz=max(4.,res.y/120.);vec2 cell=fract(gl_FragCoord.xy/sz)-.5;float d=max(abs(cell.x),abs(cell.y))*2.;float r=sqrt(clamp(luma(col),0.,1.));col=d<r?col:col*.12;}
 if(grade>0.){float lg=luma(col);col=mix(col,col*mix(vec3(.85,1.05,1.15),vec3(1.15,1.,.8),smoothstep(.2,.8,lg)),grade);}
 if(shtint>0.)col+=(1.-smoothstep(0.,.35,luma(col)))*vec3(.02,.03,.07)*shtint*3.;
 if(leak>0.){float lk=smoothstep(.6,0.,distance(vUv,vec2(1.,.1)+vec2(sin(time*.3)*.1,0.)));col+=lk*vec3(1.,.45,.15)*.35*leak;}
 if(dust>0.){float dd=step(.9985,hash(floor(vUv*res/3.)+floor(time*2.)));col+=dd*.25*dust*(luma(col)+.2);}
 if(vig>0.){float v=smoothstep(.95,.3,length((vUv-.5)*vec2(res.x/res.y,1.)*.95));col*=mix(1.,v,vig);}
 if(grain>0.)col+=(hash(vUv*res+fract(time))-.5)*grain*.3;
 if(scan>0.)col*=1.-scan*.4*step(1.,mod(floor(gl_FragCoord.y),2.));
 if(crt>0.&&(cuv.x<0.||cuv.y<0.||cuv.x>1.||cuv.y>1.))col=vec3(0.);
 if(bars>0.){float bh=.1*bars;if(vUv.y<bh||vUv.y>1.-bh)col=vec3(0.);}
 gl_FragColor=vec4(clamp(col,0.,1.),1.);
}`;
const GCS='varying vec2 vUv;uniform sampler2D t;void main(){gl_FragColor=texture2D(t,vUv);}';
const GP={on:false,rt:null,rtB:null,rtC:null,w:0,h:0,sc:new THREE.Scene(),cam:new THREE.OrthographicCamera(-1,1,1,-1,0,1),quad:null,mat:null,copy:null,ms:-1,t:0,lt:0,lastFrame:0,lightT:0};
const GU={};
function gInitPost(){if(GP.mat)return;const keys='fxaa,bloom,vig,grain,ca,sharp,blur,tilt,ghost,edge,toon,fish,wobble,ana,mirror,pix,post,dith,scan,crt,htone,vhs,glitch,sepia,bw,inv,night,therm,duo,emboss,kal,tm,expo,gam,con,sat,bri,vib,temp,hue,halo,streak,rays,dream,haze,grade,shtint,leak,dust,bars'.split(',');
 const u={tD:{value:null},tP:{value:null},res:{value:new THREE.Vector2(1,1)},time:{value:0}};keys.forEach(k=>u[k]={value:0});
 GP.mat=new THREE.ShaderMaterial({uniforms:u,vertexShader:GVS,fragmentShader:GFS,depthTest:false,depthWrite:false});
 GP.copy=new THREE.ShaderMaterial({uniforms:{t:{value:null}},vertexShader:GVS,fragmentShader:GCS,depthTest:false,depthWrite:false});
 GP.quad=new THREE.Mesh(new THREE.PlaneGeometry(2,2),GP.mat);GP.quad.frustumCulled=false;GP.sc.add(GP.quad)}
function gRT(w,h,ms){const o={minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,format:THREE.RGBAFormat};let r;if(ms>0&&THREE.WebGLMultisampleRenderTarget){r=new THREE.WebGLMultisampleRenderTarget(w,h,o);r.samples=ms}else r=new THREE.WebGLRenderTarget(w,h,o);return r}
function gEnsureRT(){const w=Math.max(2,canvas.width),h=Math.max(2,canvas.height);if(GP.rt&&GP.w===w&&GP.h===h&&GP.ms===GFX.msaa)return;
 [GP.rt,GP.rtB,GP.rtC].forEach(r=>r&&r.dispose&&r.dispose());GP.rt=gRT(w,h,GFX.msaa);GP.rtB=gRT(w,h,0);GP.rtC=gRT(w,h,0);GP.w=w;GP.h=h;GP.ms=GFX.msaa}
function gUniforms(){const u=GP.mat.uniforms,G=GFX;
 const set={fxaa:G.fxaa?1:0,bloom:G.bloom,vig:G.vig,grain:G.grain,ca:G.ca,sharp:G.sharp,blur:G.blur,tilt:G.tilt,ghost:G.ghost,edge:G.edge,toon:G.toon?1:0,fish:G.fish,wobble:G.wobble?1:0,ana:G.ana,mirror:G.mirror?1:0,pix:G.pix,post:G.post,dith:G.dith?1:0,scan:G.scan,crt:G.crt,htone:G.htone?1:0,vhs:G.vhs?1:0,glitch:G.glitch?1:0,sepia:G.sepia,bw:G.bw,inv:G.inv?1:0,night:G.night?1:0,therm:G.therm?1:0,duo:G.duo?1:0,emboss:G.emboss?1:0,kal:G.kal?1:0,tm:G.tm,expo:G.expo,gam:G.gam,con:G.con,sat:G.sat,bri:G.bri,vib:G.vib,temp:G.temp,hue:G.hue,halo:G.halo,streak:G.streak,rays:G.rays,dream:G.dream,haze:G.haze,grade:G.grade,shtint:G.shtint,leak:G.leak,dust:G.dust,bars:G.bars};
 Object.keys(set).forEach(k=>u[k].value=+set[k]);return set}
function gNeedsPost(s){return s.fxaa||s.bloom>0||s.vig>0||s.grain>0||s.ca>0||s.sharp>0||s.blur>0||s.tilt>0||s.ghost>0||s.edge>0||s.toon||s.fish>0||s.wobble||s.ana>0||s.mirror||s.pix>1||s.post>1||s.dith||s.scan>0||s.crt>0||s.htone||s.vhs||s.glitch||s.sepia>0||s.bw>0||s.inv||s.night||s.therm||s.duo||s.emboss||s.kal||s.tm>1||s.expo!==1||s.gam!==1||s.con!==1||s.sat!==1||s.bri!==0||s.vib>0||s.temp!==0||s.hue!==0||s.halo>0||s.streak>0||s.rays>0||s.dream>0||s.haze>0||s.grade>0||s.shtint>0||s.leak>0||s.dust>0||s.bars>0}
function gfxRender(){if(ELV.shake>0){camera.position.y+=(Math.random()-.5)*ELV.shake;camera.position.x+=(Math.random()-.5)*ELV.shake*.7}
 if(!GP.on){renderer.render(scene,camera);return}
 gEnsureRT();const u=GP.mat.uniforms;u.res.value.set(GP.w,GP.h);u.time.value=performance.now()/1000%1000;
 renderer.setRenderTarget(GP.rt);renderer.render(scene,camera);
 u.tD.value=GP.rt.texture;u.tP.value=GFX.ghost>0?GP.rtC.texture:GP.rt.texture;GP.quad.material=GP.mat;
 if(GFX.ghost>0){renderer.setRenderTarget(GP.rtB);renderer.render(GP.sc,GP.cam);GP.quad.material=GP.copy;GP.copy.uniforms.t.value=GP.rtB.texture;renderer.setRenderTarget(null);renderer.render(GP.sc,GP.cam);const t=GP.rtB;GP.rtB=GP.rtC;GP.rtC=t}
 else{renderer.setRenderTarget(null);renderer.render(GP.sc,GP.cam)}}
/* ----- apply settings ----- */
const sunL=sun;
const SPEC0=new WeakMap();
function gTex(){const cap=renderer.capabilities,an=Math.min(GFX.aniso,cap&&cap.getMaxAnisotropy?cap.getMaxAnisotropy():16),F=[THREE.NearestFilter,THREE.LinearFilter,THREE.LinearMipmapLinearFilter];
 scene.traverse(o=>{const m=o.material;if(!m)return;(Array.isArray(m)?m:[m]).forEach(mm=>{if(mm.map&&mm.map.isTexture&&!mm.map.isCanvasTextureLocked){const t=mm.map;t.userData=t.userData||{};t.userData=t.userData||{};if(t.anisotropy!==an||t.userData.gf!==GFX.filt){t.anisotropy=an;t.minFilter=GFX.filt===2?THREE.LinearMipmapLinearFilter:F[GFX.filt];t.magFilter=GFX.filt===0?THREE.NearestFilter:THREE.LinearFilter;t.userData.gf=GFX.filt;t.needsUpdate=true}}
  if(mm.specular&&mm.specular.isColor){if(!SPEC0.has(mm))SPEC0.set(mm,mm.specular.getHex());const want=GFX.spec?SPEC0.get(mm):0;if(mm.specular.getHex()!==want)mm.specular.setHex(want)}})})}
function gfxApply(){
 const s=gUniformsSafe();GP.on=gNeedsPost(s);
 renderer.setPixelRatio(Math.min(devicePixelRatio,GFX.pr)*GFX.res);resize();
 settings.shadows=GFX.shadows;renderer.shadowMap.enabled=GFX.shadows;renderer.shadowMap.type=[THREE.BasicShadowMap,THREE.PCFShadowMap,THREE.PCFSoftShadowMap][GFX.shtype];
 if(sunL){if(sunL.shadow.mapSize.x!==GFX.shres){sunL.shadow.mapSize.set(GFX.shres,GFX.shres);if(sunL.shadow.map){sunL.shadow.map.dispose();sunL.shadow.map=null}}}
 camera.fov=GFX.fov;camera.far=GFX.far;camera.updateProjectionMatrix();
 scene.traverse(o=>{if(o.material)(Array.isArray(o.material)?o.material:[o.material]).forEach(m=>m.needsUpdate=true)});
 gTex();gsave()}
function gUniformsSafe(){gInitPost();return gUniforms()}
let gDirtyTex=0;
function gfxTick(now){/* returns false to skip a frame (fps cap) */
 if(GFX.fps>0){const min=1000/GFX.fps-1.5;if(now-GP.lastFrame<min)return false}GP.lastFrame=now;const dtt=Math.min(.05,(now-(GP.tp||now))/1000);GP.tp=now;elevTick(dtt);
 const e=ENV[P.floor]||ENV[1];
 if(GFX.fog){scene.fog.near=e[1]/GFX.fogd;scene.fog.far=e[2]/GFX.fogd}else{scene.fog.near=1e5;scene.fog.far=2e5}
 hemi.intensity=e[3]*GFX.amb;
 GP.lightT-=.016;if(GP.lightT<=0){GP.lightT=.4;
  if(GFX.lights<24){const arr=[];FLR[P.floor]&&FLR[P.floor].g.traverse(o=>{if(o.isPointLight)arr.push(o)});arr.sort((a,b)=>((a.position.x-P.x)**2+(a.position.z-P.z)**2)-((b.position.x-P.x)**2+(b.position.z-P.z)**2));arr.forEach((l,i)=>l.visible=i<GFX.lights)}
  else FLR[P.floor]&&FLR[P.floor].g.traverse(o=>{if(o.isPointLight&&!o.visible)o.visible=true});
  gDirtyTex++;if(gDirtyTex%6===0&&(GFX.aniso!==1||GFX.filt!==2||!GFX.spec))gTex()}
 return true}
/* ----- settings panel ----- */
const gfmt=(d,v)=>d[5].f?d[5].f(v):(Math.round(v*100)/100);
const grow=d=>{const v=GFX[d[1]],x=d[5]||{};let c;
 if(d[3]==='tog')c=`<input type="checkbox" data-k="${d[1]}" ${v?'checked':''}>`;
 else if(d[3]==='rng')return `<label class="gr gcol"><span class="gn"><span class="gh"><span>${esc(d[2])}</span><b class="gv" id="gv-${d[1]}">${esc(String(gfmt(d,v)))}</b></span><small>${esc(x.d||'')}</small></span><input type="range" data-k="${d[1]}" min="${x.a}" max="${x.b}" step="${x.s}" value="${v}"></label>`;
 else c=`<select data-k="${d[1]}">${x.o.map(o=>`<option value="${o[0]}" ${String(o[0])===String(v)?'selected':''}>${o[1]}</option>`).join('')}</select>`;
 return `<label class="gr"><span class="gn">${esc(d[2])}<small>${esc(x.d||'')}</small></span>${c}</label>`};
let gCat='Presets';
function openGfx(cat){gCat=cat||gCat;const chips=GCATS.map(c=>`<button class="chip${c===gCat?' on':''}" data-c="${c}">${c}</button>`).join('');let body;
 if(gCat==='Presets')body=`<div class="mut">${GSET_COUNT} settings and ${GSHADERS.length} shader effects. Pick a preset, then fine-tune in the other tabs.</div><div class="grp">${Object.keys(GPRE).map(n=>`<button class="row" data-p="${n}"><span class="rt">${n}<small>${({'Potato':'Runs on almost anything','Low':'Older phones and laptops','Medium':'Balanced','High':'Recommended for most computers','Ultra':'Strong gaming computers','Super computer':'Maximum quality: needs a very powerful GPU'})[n]}</small></span><span class="chev">›</span></button>`).join('')}</div><div class="rrow"><button class="btn" id="gdef">Reset everything</button></div><div class="mut">Shader effects: ${GSHADERS.join(' · ')}.</div>`;
 else body=`<div class="grp">${GDEF.filter(d=>d[0]===gCat).map(grow).join('')}</div>`;
 openPanel('gfx','Graphics',`<div class="chips" id="gch">${chips}</div>${body}<div class="rrow"><button class="btn pri" id="gdone">Done</button></div>`);
 $('#gdone').onclick=()=>closePanel(true);
 $('#gch').onclick=e=>{const b=e.target.closest('[data-c]');if(b)openGfx(b.dataset.c)};
 const pb=$('#pbody');
 pb.oninput=e=>{const k=e.target.dataset.k;if(!k||e.target.type!=='range')return;GFX[k]=+e.target.value;const d=GDEF.find(x=>x[1]===k),o=$('#gv-'+k);if(o)o.textContent=gfmt(d,GFX[k]);gfxApply()};
 pb.onchange=e=>{const k=e.target.dataset.k;if(!k||e.target.type==='range')return;const t=e.target;GFX[k]=t.type==='checkbox'?t.checked:(typeof GFX[k]==='number'?+t.value:t.value);gfxApply()};
 pb.onclick=e=>{const p=e.target.closest('[data-p]');if(p){GDEF.forEach(d=>GFX[d[1]]=d[4]);Object.assign(GFX,GPRE[p.dataset.p]);gfxApply();toast('Graphics: '+p.dataset.p,2.5);return}if(e.target.id==='gdef'){GDEF.forEach(d=>GFX[d[1]]=d[4]);gfxApply();openGfx('Presets');toast('Graphics reset.',2)}}}
/* pointer-lock safe: slider drags keep the panel open */
(function(){const st=document.createElement('style');st.textContent=`.gr{display:flex;justify-content:space-between;align-items:center;gap:14px;padding:11px 14px;border-bottom:1px solid #2c2c2e;color:#fff;min-height:54px}.gr:last-child{border-bottom:0}.gn{flex:1;font-weight:600;font-size:15px;line-height:1.25}.gn small{display:block;font-weight:400;color:#8e8e93;font-size:12px;margin-top:1px}.gn small:empty{display:none}.gc{display:flex;align-items:center;gap:8px;flex:1.2;justify-content:flex-end}.gc input{flex:1;min-width:70px}.gv{min-width:50px;text-align:right;font-size:12.5px;color:#8e8e93;font-weight:600}#panel select{background:#2c2c2e;color:#fff;border:0;border-radius:0;padding:8px 10px;font:600 14px Figtree,sans-serif;min-width:110px}#panel .gr input[type=checkbox]{width:46px;height:26px;flex:none}.gr.gcol{flex-direction:column;align-items:stretch;gap:8px;padding:12px 14px}.gr.gcol .gn{flex:none}.gh{display:flex;justify-content:space-between;gap:10px}.gr.gcol input[type=range]{width:100%;margin:0}#panel label.set{background:#1c1c1e;display:flex;justify-content:space-between;align-items:center;gap:14px;min-height:54px;border-bottom:1px solid #2c2c2e}#panel label.set:last-of-type{border-bottom:0}`;document.head.appendChild(st)})();
