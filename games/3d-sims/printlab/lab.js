/* PrintLab 2.0 — orders, the shelf of finished prints, time-lapse films, room light, menu and controller.
   Produced by Jack Orville Rose Jr. */
export function makeLab(A){
const {THREE,scene,camera,renderer,canvas}=A,D=window.SimDeck,$=s=>document.querySelector(s),L={film:null};
const pick=a=>a[Math.floor(Math.random()*a.length)],st=D.store;
D.reflections(THREE,renderer,scene,{power:.8,wall:'#9aa39d',lamp:'#ffe6bd',sky:'#dcebf5',floor:'#6d6252'});scene.environment&&scene.traverse(o=>{if(o.isMesh)[].concat(o.material).forEach(m=>{if(m.isMeshStandardMaterial)m.envMapIntensity=.55})});

/* ---------- room light ---------- */
const hemi=scene.children.find(o=>o.isHemisphereLight),MOOD={day:{n:'Daylight',bg:'#c7ceca',h:1.45,k:3,kc:'#fff1d9',l:26,e:.55,x:1.02},evening:{n:'Evening',bg:'#8d7466',h:.62,k:2.3,kc:'#ffb676',l:70,e:.42,x:1.02},night:{n:'Night shift',bg:'#1b2427',h:.2,k:.32,kc:'#9dbcff',l:95,e:.2,x:1.12}};
const led=new THREE.PointLight('#dff3ff',0,5,1.6);led.position.set(0,3.9,.9);scene.add(led);
const bar=A.box(scene,[0,3.93,1.36],[3.4,.035,.05],new THREE.MeshBasicMaterial({color:'#f3fbff'}),false);
L.mood=st.get('pl.mood','evening');
function setMood(m){L.mood=MOOD[m]?m:'evening';st.set('pl.mood',L.mood);const o=MOOD[L.mood];A.baseLook.bg=new THREE.Color(o.bg);A.baseLook.fog=new THREE.Fog(o.bg,10,24);A.baseLook.hemi=o.h;A.baseLook.key=o.k;if(A.view!=='farm'){scene.background=A.baseLook.bg;scene.fog=A.baseLook.fog;hemi.intensity=o.h;A.key.intensity=o.k}A.key.color.set(o.kc);A.fill.intensity=o.h*.7;A.lamp.intensity=o.l;led.intensity=L.mood==='day'?6:L.mood==='evening'?16:26;renderer.toneMappingExposure=o.x;scene.traverse(q=>{if(q.isMesh)[].concat(q.material).forEach(k=>{if(k.isMeshStandardMaterial)k.envMapIntensity=o.e})})}

{const t=A.toolhead,dk=new THREE.MeshStandardMaterial({color:'#1c2324',roughness:.5,metalness:.3}),lm=new THREE.MeshStandardMaterial({color:'#bbd87a',roughness:.45}),sv=new THREE.MeshStandardMaterial({color:'#cdd4cf',roughness:.25,metalness:.9});
A.box(t,[0,-.14,.26],[.54,.5,.1],dk);A.box(t,[0,.1,.315],[.54,.035,.012],lm);const ring=new THREE.Mesh(new THREE.TorusGeometry(.16,.022,10,40),sv);ring.position.set(0,-.16,.32);t.add(ring);const fan=new THREE.Group();fan.position.set(0,-.16,.318);for(let i=0;i<7;i++){const b=new THREE.Mesh(new THREE.BoxGeometry(.045,.13,.012),lm);b.position.set(Math.cos(i*.9)*.075,Math.sin(i*.9)*.075,0);b.rotation.z=i*.9-Math.PI/2+.5;fan.add(b)}t.add(fan);L.fan=fan;
for(const x of [-.31,.31])A.box(t,[x,-.2,.05],[.06,.36,.3],dk);A.cyl(t,[0,.16,-.05],.05,.05,.16,sv,16);
const belt=new THREE.MeshStandardMaterial({color:'#151a1a',roughness:.8});for(const x of [-1.72,1.72])A.box(A.gantry,[x,0,.02],[.24,.3,.3],dk);A.box(A.gantry,[0,.1,.02],[3.4,.012,.05],belt,false)}

/* ---------- the shelf fills with what you print ---------- */
const shelf=new THREE.Group();scene.add(shelf);let kept=st.get('pl.shelf',null)||[['vase','#dd7954'],['robot','#a2b79c'],['planter','#e6d9bd']];
const SX=i=>-3.2+i*.92;
function tiny(kind,col){const j=A.jobs.find(x=>x.kind===kind);if(!j)return null;return j}
function clone(src){const g=new THREE.Group();src.traverse(o=>{if(!o.isMesh)return;const m=o.userData.sourceMaterial||o.material,c=new THREE.Mesh(o.geometry.clone(),m.clone());c.material.transparent=m.transparent;c.applyMatrix4(new THREE.Matrix4().multiplyMatrices(new THREE.Matrix4().copy(src.matrixWorld).invert(),o.matrixWorld));g.add(c)});return g}
function shelve(model,i){model.updateMatrixWorld(true);const g=clone(model),b=new THREE.Box3().setFromObject(g),s=b.getSize(new THREE.Vector3()),k=Math.min(.95/Math.max(s.y,.01),.78/Math.max(s.x,s.z,.01),1.05);g.scale.setScalar(k);g.position.set(SX(i),3.66-b.min.y*k,-3.86);g.rotation.y=(i*1.7)%6;const old=shelf.children.find(c=>c.userData.i===i);if(old)shelf.remove(old);g.userData.i=i;shelf.add(g)}
/* ---------- orders ---------- */
const PEOPLE=['Nora','Theo','Mrs. Abara','Kit','Uncle Ray','Juno','The library','Miss Finch','Marcus','Ada'],CN={'#2878dd':'ocean blue','#dd7954':'terracotta','#a2b79c':'sage green','#e6d9bd':'bone white'};
const WHY={rocket:['for a school project','for a cake topper'],vase:['for the front window','as a wedding gift'],robot:['for a desk that needs a friend','for a birthday'],planter:['for a cutting that is outgrowing its jar','for the balcony'],gear:['to teach a class','to fix a wind-up lamp']};
let order=st.get('pl.order',null),done=st.get('pl.done',0);
function newOrder(){const k=pick(['rocket','vase','robot','planter','gear'].filter(x=>!order||x!==order.kind)),c=pick(A.colors);order={kind:k,color:c,who:pick(PEOPLE),why:pick(WHY[k]),pay:55+Math.round(Math.random()*8)*5+Math.min(60,done*4)};st.set('pl.order',order)}
function drawOrder(){const b=$('#order');if(!b||!order)return;const j=A.jobs.find(x=>x.kind===order.kind);b.innerHTML='';const w=document.createElement('div');w.className='who';const im=document.createElement('img');im.src=j.image;im.alt='';const i=document.createElement('i');i.style.background=order.color;w.append(im,i);const p=document.createElement('p');p.textContent=order.who+' wants '+(order.kind==='robot'?'a ':'a ')+CN[order.color]+' '+j.name.toLowerCase()+' '+order.why+'.';const s=document.createElement('small');s.textContent='Pays '+order.pay+' extra'+(done?' · '+done+(done===1?' order filled':' orders filled'):'');const n=document.createElement('button');n.type='button';n.textContent='Set it up';n.onclick=()=>{if(A.pick(order.kind,order.color))A.toast('On the plate. Press start when you are ready.');else A.toast('Finish the current print first.')};b.append(w,p,s,n)}
L.collected=(job,color)=>{const i=kept.length%8;try{if(A.printModel)shelve(A.printModel,i)}catch(e){}kept.push([job.kind,color]);if(['rocket','vase','robot','planter','gear'].includes(job.kind))st.set('pl.shelf',kept.slice(-8));
 if(order&&job.kind===order.kind&&color===order.color){const o=order;done++;st.set('pl.done',done);D.chime([523,659,784,1047]);newOrder();drawOrder();setTimeout(()=>{A.pay(o.pay);A.toast(o.who+' loves it. '+o.pay+' credits.')},60)}else D.chime([523,659],.08)};

/* ---------- time-lapse films ---------- */
const box=document.createElement('div');box.id='lab-film';box.setAttribute('role','dialog');box.setAttribute('aria-label','Your time-lapse');document.body.append(box);
L.startFilm=()=>{if(L.film){stopFilm(true);return}if(A.view==='farm'){A.setView('machine')}const job=A.job;if(!job||job.kind==='lib'){A.toast('Start this print once first, so it has a toolpath to film.');return}
 const p=A.createPrintPath(job,A.color);const f=(A.quality(Math.max(1,Math.min(devicePixelRatio||1,2)),'high'),L.film={t:0,build:9,hold:3.2,mesh:p.mesh,segs:p.segments,orbit:{...A.orbit()},target:A.target.clone(),was:A.depositMesh?A.depositMesh.visible:null,model:A.printModel,z:A.bedGroup.position.z});
 if(A.depositMesh)A.depositMesh.visible=false;if(f.model){f.vis=f.model.visible;f.model.visible=false}A.printRoot.add(f.mesh);document.body.classList.add('filming');$('#film-btn').textContent='Stop filming';
 try{const type=['video/mp4;codecs=avc1.42E01E','video/mp4','video/webm;codecs=vp9','video/webm'].find(t=>window.MediaRecorder&&MediaRecorder.isTypeSupported(t));f.rec=new MediaRecorder(canvas.captureStream(30),{mimeType:type,videoBitsPerSecond:9e6});f.type=type;f.chunks=[];f.rec.ondataavailable=e=>e.data.size&&f.chunks.push(e.data);f.rec.onstop=()=>show(f);f.rec.start(500)}catch(e){f.rec=null}};
L.filmTick=dt=>{const f=L.film;L.fan.rotation.z-=dt*14;f.t+=dt;const k=Math.min(1,f.t/f.build),e=k,n=f.segs.length,c=Math.min(n-1,Math.floor(e*n)),s=f.segs[Math.max(0,c)];f.mesh.count=Math.max(1,c);
 const y=1.055+(s?s.b.y:0);if(k<1&&s){A.bedGroup.position.z=0;A.toolhead.position.x=s.b.x;A.toolhead.position.z=s.b.z;A.gantry.position.y=y+.84;A.toolhead.position.y=y+.84}else{f.mesh.count=n;A.gantry.position.y+=(3.65-A.gantry.position.y)*dt*3;A.toolhead.position.y=A.gantry.position.y;A.toolhead.position.x*=1-dt*2}
 const T=f.t/(f.build+f.hold),r=6.2-1.5*Math.sin(Math.min(1,T*1.2)*Math.PI/2),pt=A.target;pt.set(0,1.35+(s?s.b.y*.5:0),0);A.setOrbit({theta:-.9+T*2.5,phi:1.28-.16*T,radius:r});
 if(f.t>f.build+f.hold)stopFilm(false)};
function stopFilm(cancel){const f=L.film;L.film=null;A.printRoot.remove(f.mesh);f.mesh.geometry.dispose();if(A.depositMesh)A.depositMesh.visible=true;if(f.model)f.model.visible=f.vis;A.bedGroup.position.z=f.z;A.toolhead.position.z=0;A.target.copy(f.target);A.setOrbit(f.orbit);document.body.classList.remove('filming');D.setQuality(D.quality);$('#film-btn').textContent='Film a time-lapse';if(f.rec){if(cancel)f.rec.onstop=null;f.rec.stop()}else if(!cancel)A.toast('This browser cannot save video, but you saw it here first.')}
function show(f){const b=new Blob(f.chunks,{type:f.type.split(';')[0]}),u=URL.createObjectURL(b),ext=/mp4/.test(f.type)?'mp4':'webm',nm=A.job.name;box.innerHTML='<div><h2></h2><video controls loop autoplay muted playsinline></video><div class="r"><a>Save the video</a><button type="button">Close</button></div></div>';box.querySelector('h2').textContent=nm+', start to finish';box.querySelector('video').src=u;const a=box.querySelector('a');a.href=u;a.download=nm.replace(/[^\w]+/g,'-').toLowerCase()+'-timelapse.'+ext;box.querySelector('button').onclick=()=>{box.classList.remove('on');box.querySelector('video').pause();setTimeout(()=>URL.revokeObjectURL(u),500)};box.classList.add('on');a.focus()}
$('#film-btn').onclick=L.startFilm;

/* ---------- fill the shelf that you left last time ---------- */
let boot=0;L.tick=(dt)=>{shelf.visible=A.view!=='farm';led.visible=bar.visible=A.view!=='farm';if(!boot&&A.printModel){boot=1;start()}
 if(A.state==='printing')L.fan.rotation.z-=dt*22;if(A.state==='printing'&&A.view!=='farm')led.intensity+=(((L.mood==='day'?6:L.mood==='evening'?16:26)*(1+.06*Math.sin(performance.now()*.004)))-led.intensity)*.1};
function start(){const j=A.job,c=A.color;kept.slice(-8).forEach(([k,col],i)=>{if(!A.jobs.some(x=>x.kind===k))return;try{A.pick(k,col);shelve(A.printModel,i)}catch(e){}});A.pick(j.kind,c);if(!order)newOrder();drawOrder();setMood(L.mood);
 const ov=()=>['#farm-picker','#assembly'].some(s=>{const e=$(s);return e&&!e.hidden})||box.classList.contains('on')||A.hidden();
 D.init({title:'PrintLab',version:'3.0, with orders and time-lapse films',accent:'#9cc4f7',at:'left:12px;top:12px',file:'printlab',home:'../../../index.html',esc:()=>!ov()&&A.view!=='farm'&&!L.film&&!document.querySelector('.pf-modal,.sup-open'),
  items:()=>[{label:'Film a time-lapse',sub:'Nine seconds, start to finish, saved as a video',fn:L.startFilm},{label:'Room light',seg:Object.keys(MOOD).map(k=>[k,MOOD[k].n]),get:()=>L.mood,set:setMood}],
  quality:A.quality,shot:()=>{renderer.render(scene,camera);return canvas},
  help:[['Move the pointer','Left stick, or D-pad to jump between buttons','Mouse'],['Press','A','Click'],['Turn the printer','Right stick','Drag the view'],['Zoom','LT and RT','Scroll wheel'],['Start, pause or collect','X','The big green button'],['Farm view','Y','Farm view button'],['Film a time-lapse','R3','Film button'],['Back','B','Esc'],['Menu','Start','Esc, or the button top left']],
  pad:{ui:()=>true,view:'#viewport',hello:'Controller ready. Left stick moves the pointer, right stick turns the printer, X starts a print.',keys:{2:()=>$('#print-button').click(),3:()=>$('#farm-toggle').click(),4:()=>$('#farm-prev').click(),5:()=>$('#farm-next').click(),11:L.startFilm}}})}
return L}
