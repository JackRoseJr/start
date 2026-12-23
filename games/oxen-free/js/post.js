// post.js: bloom, tone mapping and the camcorder look
class Post{
 constructor(r){this.r=r;this.cam=new THREE.OrthographicCamera(-1,1,1,-1,0,1);this.sc=new THREE.Scene();this.q=new THREE.Mesh(new THREE.PlaneGeometry(2,2),null);this.q.frustumCulled=false;this.sc.add(this.q);this.w=0;
  const vs='varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',M=(f,uni)=>new THREE.ShaderMaterial({vertexShader:vs,fragmentShader:'varying vec2 u;'+f,uniforms:uni,depthTest:false,depthWrite:false});
  this.down=M(`uniform sampler2D t;uniform vec2 px;uniform float th;void main(){vec3 c=texture2D(t,u).rgb*4.;c+=texture2D(t,u+px*vec2(1.,1.)).rgb+texture2D(t,u+px*vec2(-1.,1.)).rgb+texture2D(t,u+px*vec2(1.,-1.)).rgb+texture2D(t,u-px).rgb;c/=8.;c=min(c,vec3(9.));float l=max(c.r,max(c.g,c.b));c*=max(0.,l-th)/max(l,1e-4);gl_FragColor=vec4(c,1.);}`,{t:{value:null},px:{value:new THREE.Vector2()},th:{value:0}});
  this.up=M(`uniform sampler2D t,b;uniform vec2 px;void main(){vec3 c=vec3(0.);c+=texture2D(t,u+px*vec2(-2.,0.)).rgb+texture2D(t,u+px*vec2(2.,0.)).rgb+texture2D(t,u+px*vec2(0.,2.)).rgb+texture2D(t,u+px*vec2(0.,-2.)).rgb;c+=2.*(texture2D(t,u+px*vec2(1.,1.)).rgb+texture2D(t,u+px*vec2(-1.,1.)).rgb+texture2D(t,u+px*vec2(1.,-1.)).rgb+texture2D(t,u-px).rgb);gl_FragColor=vec4(c/12.*.85+texture2D(b,u).rgb,1.);}`,{t:{value:null},b:{value:null},px:{value:new THREE.Vector2()}});
  this.f=M(`uniform sampler2D t,bl;uniform vec2 rs;uniform float T,gl,ex,fade,red,grain,wob,st,hid;
   float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
   float ns(float x){float i=floor(x),f=fract(x);return mix(h(vec2(i,7.)),h(vec2(i+1.,7.)),f*f*(3.-2.*f));}
   vec3 aces(vec3 x){x*=.72;return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
   void main(){vec2 p=u-.5;float r2=dot(p,p);vec2 v=.5+p*(.955+r2*.09);float ln=floor(v.y*rs.y*.5);
    float g=gl;float tear=step(.985-g*.12,ns(v.y*9.+T*3.1))*g;v.x+=(h(vec2(ln,floor(T*24.)))-.5)*(.0006+g*.012)+tear*(ns(T*31.)-.5)*.14;v.x+=sin(v.y*7.+T*1.3)*wob*.012;v.y+=sin(v.x*5.+T*1.9)*wob*.008;
    float roll=smoothstep(.04,0.,abs(fract(v.y*.7+T*.11)-.5))*(.12+g);v.x+=roll*.006*(h(vec2(ln,T))-.3);
    float ca=.0011+r2*.0042+g*.006;vec3 c;c.r=texture2D(t,v+vec2(ca,0.)).r;c.g=texture2D(t,v).g;c.b=texture2D(t,v-vec2(ca,0.)).b;vec2 q=1./rs;vec3 bl4=texture2D(t,v+vec2(q.x,0.)).rgb+texture2D(t,v-vec2(q.x,0.)).rgb+texture2D(t,v+vec2(0.,q.y)).rgb+texture2D(t,v-vec2(0.,q.y)).rgb;c=max(c+clamp((texture2D(t,v).rgb-bl4*.25)*.55,-c*.4,c*.4+.01),0.);vec3 b=texture2D(bl,v).rgb;c+=b*.085;
    c*=ex;c*=1.-smoothstep(.12,.62,r2)*.78;c=aces(c);float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,.90-red*.3);c=mix(c,c*vec3(1.12,.62,.56),red);c+=vec3(.0012,.0014,.002);
    c=pow(c,vec3(1./2.2));float n=h(v*rs*.75+fract(T*vec2(7.1,3.7))*91.);c+=(n-.5)*(grain+.09*(1.-l)*grain*4.+g*.22);c*=.972+.028*sin(v.y*rs.y*1.57);
    c+=roll*g*.35*step(.6,h(vec2(floor(v.x*160.),ln+floor(T*30.))));float wn=h(floor(u*rs*.5)+fract(T)*77.);c=mix(c,vec3(wn*.75),st);
    c*=1.-hid*smoothstep(.02,.3,r2)*.8;c*=1.-fade;if(v.x<0.||v.x>1.||v.y<0.||v.y>1.)c=vec3(0.);gl_FragColor=vec4(c,1.);}`,
   {t:{value:null},bl:{value:null},rs:{value:new THREE.Vector2()},T:{value:0},gl:{value:0},ex:{value:1.1},fade:{value:1},red:{value:0},grain:{value:.055},wob:{value:0},st:{value:0},hid:{value:0}});this.u=this.f.uniforms}
 size(w,h,aa){w=Math.max(2,w|0);h=Math.max(2,h|0);if(w===this.w&&h===this.h&&aa===this.aa)return;this.w=w;this.h=h;this.aa=aa;this.rt?.dispose();this.mips?.forEach(m=>{m.a.dispose();m.b.dispose()});const o={type:THREE.HalfFloatType,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,depthBuffer:false};this.rt=new THREE.WebGLRenderTarget(w,h,{...o,depthBuffer:true,samples:aa});this.mips=[];let a=w,b=h;for(let i=0;i<6;i++){a=Math.max(2,a>>1);b=Math.max(2,b>>1);this.mips.push({w:a,h:b,a:new THREE.WebGLRenderTarget(a,b,o),b:new THREE.WebGLRenderTarget(a,b,o)})}this.u.rs.value.set(w,h)}
 pass(m,t){this.q.material=m;this.r.setRenderTarget(t);this.r.render(this.sc,this.cam)}
 draw(scene,cam){if(SOFT)return SOFT.draw(scene,cam,this.u);const r=this.r;r.setRenderTarget(this.rt);r.clear();r.render(scene,cam);const d=this.down.uniforms,p=this.up.uniforms;let s=this.rt.texture,w=this.w,h=this.h;this.mips.forEach((m,i)=>{d.t.value=s;d.px.value.set(1/w,1/h);d.th.value=i?0:.95;this.pass(this.down,m.a);s=m.a.texture;w=m.w;h=m.h});
  for(let i=this.mips.length-2;i>=0;i--){const m=this.mips[i],n=this.mips[i+1];p.t.value=s;p.b.value=m.a.texture;p.px.value.set(1/n.w,1/n.h);this.pass(this.up,m.b);s=m.b.texture}
  this.u.t.value=this.rt.texture;this.u.bl.value=s;this.pass(this.f,null)}
}
