// Rain and snow over the street. Drops live only outside the walls.
import * as THREE from 'three';
export class Weather{
  constructor(scene){this.u={t:{value:0},c:{value:new THREE.Color('#cfe0ea')},s:{value:0}};const n=7000,p=new Float32Array(n*2*4);for(let i=0;i<n;i++){const a=Math.random(),b=Math.random(),c=Math.random(),w=i%5<3,f=i%5===3;const x=w?-8.75-a*a*8:f?-8.75-a*20:-26+a*46,z=w?-7+b*16:f?-24+b*44:5.6+b*13;for(let k=0;k<2;k++)p.set([x,c*13,z,k],(i*2+k)*4);}
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(n*2*3),3));g.setAttribute('q',new THREE.BufferAttribute(p,4));this.r=new THREE.LineSegments(g,new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:this.u,vertexShader:'attribute vec4 q;uniform float t;varying float a;void main(){float y=mod(q.y-t*(8.5+mod(q.x*7.,2.)),13.);vec3 p=vec3(q.x,y+q.w*.42,q.z+q.w*.03);a=.34*(1.-q.w*.7);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}',fragmentShader:'uniform vec3 c;varying float a;void main(){gl_FragColor=vec4(c,a);}'}));
    const s=new THREE.BufferGeometry(),q=new Float32Array(n*3);for(let i=0;i<n;i++)q.set([p[i*8],p[i*8+1],p[i*8+2]],i*3);s.setAttribute('position',new THREE.BufferAttribute(q,3));this.s=new THREE.Points(s,new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:this.u,vertexShader:'uniform float t;void main(){vec3 p=position;p.y=mod(p.y-t*(.8+mod(p.x*3.,.5)),13.);p.x+=sin(t*.9+p.z*3.)*.25;p.z+=cos(t*.7+p.x*2.)*.2;vec4 m=viewMatrix*vec4(p,1.);gl_PointSize=clamp(46./-m.z,1.5,9.);gl_Position=projectionMatrix*m;}',fragmentShader:'uniform vec3 c;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(c*1.3,smoothstep(.5,.15,d)*.85);}'}));
    for(const o of[this.r,this.s]){o.frustumCulled=false;o.renderOrder=9;o.visible=false;scene.add(o);}}
  set(w){this.r.visible=w==='rainy';this.s.visible=w==='holiday';}
  update(dt){this.u.t.value+=dt;}
}
