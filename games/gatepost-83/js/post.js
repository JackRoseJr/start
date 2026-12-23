// HDR frame -> motion blur from depth, bloom, film response, grain. Three looks.
import * as THREE from 'three';
export class Post{
  constructor(R){this.R=R;this.cam=new THREE.OrthographicCamera(-1,1,1,-1,0,1);this.sc=new THREE.Scene();this.q=new THREE.Mesh(new THREE.PlaneGeometry(2,2));this.q.frustumCulled=false;this.sc.add(this.q);
    const vs='varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',S=(f,un)=>new THREE.ShaderMaterial({vertexShader:vs,fragmentShader:'varying vec2 u;\n'+f,uniforms:un,depthTest:false,depthWrite:false});
    this.down=S(`uniform sampler2D t;uniform vec2 px;uniform float th;void main(){vec3 s=vec3(0);for(int j=0;j<4;j++)for(int i=0;i<4;i++){vec3 c=texture2D(t,u+(vec2(i,j)-1.5)*px).rgb;c=min(c,vec3(12.));s+=c/(1.+max(c.r,max(c.g,c.b))*th);}s/=16.;gl_FragColor=vec4(s,1.);}`,{t:{value:null},px:{value:new THREE.Vector2()},th:{value:0}});
    this.up=S(`uniform sampler2D t,b;uniform vec2 px;uniform float k;void main(){vec3 s=vec3(0);s+=texture2D(t,u).rgb*4.;for(int i=0;i<4;i++){vec2 o=vec2(i==0?1.:i==1?-1.:0.,i==2?1.:i==3?-1.:0.)*px;s+=texture2D(t,u+o).rgb*2.;}s+=texture2D(t,u+px).rgb+texture2D(t,u-px).rgb+texture2D(t,u+px*vec2(1,-1)).rgb+texture2D(t,u-px*vec2(1,-1)).rgb;gl_FragColor=vec4(s/16.*k+texture2D(b,u).rgb,1.);}`,{t:{value:null},b:{value:null},px:{value:new THREE.Vector2()},k:{value:1}});
    this.fin=S(`uniform sampler2D t,d,b;uniform mat4 ivp,pvp,cinv,pcar;uniform vec2 res;uniform float time,mb,near,far,mask,exp0,look,shake,dist,bl;uniform int N;
     float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
     float lin(float z){return near*far/(far-z*(far-near));}
     vec3 film(vec3 x){x*=exp0;vec3 a=x*(x*2.51+.03),b=x*(x*2.43+.59)+.14;return clamp(a/b,0.,1.);}
     vec2 vel(vec2 q,float z){vec4 w=ivp*vec4(q*2.-1.,z*2.-1.,1.);w/=w.w;vec4 l=cinv*w;if(abs(l.x)<1.02&&l.y>.03&&l.y<1.5&&abs(l.z)<2.34)w=pcar*l;vec4 p=pvp*w;return q-(p.xy/p.w*.5+.5);}
     vec3 scene(vec2 q,float jit){float z=texture2D(d,q).r,lz=lin(z);if(mb<=0.)return texture2D(t,q).rgb;if(lz<mask)return texture2D(t,q).rgb;vec2 v=vel(q,z)*mb;float L=length(v*res);if(L<.6)return texture2D(t,q).rgb;v*=min(1.,70./L*res.y/900.);
       vec3 s=vec3(0);float w=0.;for(int i=0;i<16;i++){if(i>=N)break;float k=(float(i)+jit)/float(N)-.5;vec2 p=clamp(q+v*k,.001,.999);float zz=lin(texture2D(d,p).r);float a=zz<mask?0.:1.;s+=min(texture2D(t,p).rgb,vec3(9.))*a;w+=a;}return w>0.?s/w:texture2D(t,q).rgb;}
     void main(){vec2 q=u,c=q-.5;float r2=dot(c*vec2(res.x/res.y,1.),c*vec2(res.x/res.y,1.));float rm=.25*(res.x*res.x/res.y/res.y+1.);q=.5+c*(1.-dist*.17*(rm-r2)/max(1.,rm));   // corners stay put, so nothing is sampled off the picture
     float n=h(gl_FragCoord.xy+fract(time*7.13)*517.);
      if(look>1.5){float ln=floor(u.y*486.);q.x+=(h(vec2(ln,floor(time*50.)))-.5)*.0011;}
      vec3 col=scene(q,n);vec3 gl=texture2D(b,q).rgb*.244;
      if(look>1.5){vec2 o=vec2(2.6/res.x*res.y/480.,0.);vec3 a=scene(q-o,n),e=scene(q+o,n),f=texture2D(t,q+o*3.).rgb;vec3 y=vec3(.299,.587,.114);float l=dot(col*.4+a*.3+e*.3,y);l+=(l-dot(e*.5+a*.5,y))*.5;vec3 ch=(a+e+f+gl)/4.;col=max(vec3(0),l+(ch-dot(ch,y))*.95);}
      col=mix(col,gl,look>1.5?.17:bl);
      col*=1.-.30*smoothstep(.18,1.05,r2);
      col=film(col);
      float l=dot(col,vec3(.2126,.7152,.0722));
      if(look<.5){col=mix(vec3(l),col,1.04);}
      else if(look<1.5){col=mix(vec3(l),col,.90);col=mix(col,col*vec3(1.03,1.0,.94)+vec3(.0055,.0052,.0056),.8);col=pow(col,vec3(1.01,1.,.99));}
      else{col=mix(vec3(l),col,.80);col=mix(col,vec3(1.,.955,1.),smoothstep(.72,1.,l)*.55);col=col*.93+vec3(.034,.030,.042);col*=.965+.035*sin(u.y*res.y*3.14159*.5*480./res.y*2.);}
      col=pow(max(col,0.),vec3(1./2.2));
      float g=h(gl_FragCoord.xy*(look>1.5?.5:1.)+fract(time*3.7)*311.)-.5;col+=g*(look<.5?.012:look<1.5?.034:.055)*(1.-l*.6);
      gl_FragColor=vec4(col,1.);}`,{t:{value:null},d:{value:null},b:{value:null},ivp:{value:new THREE.Matrix4()},pvp:{value:new THREE.Matrix4()},cinv:{value:new THREE.Matrix4()},pcar:{value:new THREE.Matrix4()},res:{value:new THREE.Vector2()},time:{value:0},mb:{value:.6},near:{value:.05},far:{value:3000},mask:{value:0},exp0:{value:1},look:{value:1},shake:{value:0},dist:{value:1},bl:{value:.07},N:{value:10}});
    this.pvp=new THREE.Matrix4();this.vp=new THREE.Matrix4()}
  size(w,h,msaa,blur){for(const k of['rt',...'012345'])this[k]?.dispose?.();const H=THREE.HalfFloatType;w=Math.max(2,w|0);h=Math.max(2,h|0);this.rt=new THREE.WebGLRenderTarget(w,h,{type:H,samples:msaa,depthTexture:new THREE.DepthTexture(w,h,THREE.UnsignedIntType)});this.w=w;this.h=h;
    this.m=[];this.n=[];let a=w,b=h;for(let i=0;i<5;i++){a=Math.max(2,a>>1);b=Math.max(2,b>>1);const o={type:H,depthBuffer:false};this.m.push(new THREE.WebGLRenderTarget(a,b,o));this.n.push(new THREE.WebGLRenderTarget(a,b,o))}this.fin.uniforms.N.value=blur;this.first=true}
  pass(m,to){this.q.material=m;this.R.setRenderTarget(to);this.R.render(this.sc,this.cam)}
  render(scene,cam,car,o){const R=this.R,f=this.fin.uniforms;R.setRenderTarget(this.rt);R.render(scene,cam);
    let src=this.rt;const d=this.down.uniforms;for(let i=0;i<5;i++){d.t.value=src.texture;d.px.value.set(1/src.width,1/src.height);d.th.value=i===0?.35:0;this.pass(this.down,this.m[i]);src=this.m[i]}
    let acc=this.m[4];const p=this.up.uniforms;for(let i=3;i>=0;i--){p.t.value=acc.texture;p.b.value=this.m[i].texture;p.px.value.set(1/acc.width,1/acc.height);p.k.value=.9;this.pass(this.up,this.n[i]);acc=this.n[i]}
    this.vp.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);f.ivp.value.copy(this.vp).invert();f.pvp.value.copy(this.first||o.cut?this.vp:this.pvp);f.cinv.value.copy(car).invert();f.pcar.value.copy(this.first||o.cut?car:this.pcar||car);
    f.t.value=this.rt.texture;f.d.value=this.rt.depthTexture;f.b.value=acc.texture;f.res.value.set(this.w,this.h);f.time.value=o.time%1000;f.near.value=cam.near;f.far.value=cam.far;f.mask.value=o.mask;f.exp0.value=o.exp;f.look.value=o.look;f.mb.value=o.mb;f.dist.value=o.dist;f.bl.value=.085;
    this.pass(this.fin,null);this.pvp.copy(this.vp);(this.pcar||(this.pcar=new THREE.Matrix4())).copy(car);this.first=false}
}
