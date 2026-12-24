var Vg=Object.defineProperty;var ka=(n,e,t)=>()=>{if(t)throw t[0];try{return n&&(e=n(n=0)),e}catch(i){throw t=[i],i}};var Wg=(n,e)=>{for(var t in e)Vg(n,t,{get:e[t],enumerable:!0})};var Vm,Wm,A1,vd,ge,Vo=ka(()=>{"use strict";Vm=[0,2,4,7,9,12,14,16],Wm={peak:{day:[0,2,4,2,3,5,4,1],night:[0,2,1,2,0,3,2,1],wave:"triangle",len:.5,vol:.22},woods:{day:[0,1,2,4,2,1,0,3],night:[0,0,2,1,0,0,3,1],wave:"sine",len:.7,vol:.26},marsh:{day:[4,2,4,5,4,2,0,2],night:[0,4,2,4,0,2,1,0],wave:"square",len:.22,vol:.07},square:{day:[0,2,4,5,4,2,4,0],night:[0,2,4,2,0,2,1,0],wave:"triangle",len:.35,vol:.24},workshop:{day:[0,0,4,4,2,2,5,5],night:[0,4,0,4,2,5,2,4],wave:"sawtooth",len:.18,vol:.05},lake:{day:[0,3,1,4,2,5,3,1],night:[0,1,0,3,0,1,0,2],wave:"sine",len:.9,vol:.27},hills:{day:[0,2,3,5,3,2,4,2],night:[0,2,1,2,3,2,1,0],wave:"triangle",len:.6,vol:.22},docks:{day:[5,4,2,4,5,2,0,2],night:[0,5,4,2,0,4,2,1],wave:"sine",len:.8,vol:.25},caves:{day:[0,1,0,3,0,1,0,5],night:[0,0,1,0,0,3,0,1],wave:"square",len:.3,vol:.06},heights:{day:[0,4,5,4,2,4,5,2],night:[0,2,4,2,0,5,4,2],wave:"triangle",len:.4,vol:.24}},A1={peak:220,woods:196,marsh:261.6,square:261.6,workshop:246.9,lake:174.6,hills:233,docks:220,caves:164.8,heights:293.7},vd=class{ctx=null;master;biome="peak";timer=0;step=0;muted=!1;intensity=0;start(){if(this.ctx)return;let e=window.AudioContext||window.webkitAudioContext;this.ctx=new e,this.ctx.resume();let t=()=>{this.ctx&&this.ctx.state!=="running"&&this.ctx.resume()};["touchend","pointerdown","keydown"].forEach(i=>window.addEventListener(i,t,{passive:!0})),this.master=this.ctx.createGain(),this.master.gain.value=this.vol,this.master.connect(this.ctx.destination),this.timer=window.setInterval(()=>this.tick(),420)}setBiome(e){this.biome=e}toggle(){this.muted=!this.muted,this.master&&(this.master.gain.value=this.muted?0:this.vol)}note(e,t=.35,i="triangle",s=.3,r=0){if(!this.ctx)return;let a=this.ctx.currentTime+r,o=this.ctx.createOscillator(),l=this.ctx.createGain();o.type=i,o.frequency.value=e,l.gain.setValueAtTime(0,a),l.gain.linearRampToValueAtTime(s,a+.02),l.gain.exponentialRampToValueAtTime(.001,a+t),o.connect(l),l.connect(this.master),o.start(a),o.stop(a+t+.05)}tick(){if(!this.ctx)return;let e=A1[this.biome]??220;this.step++;let t=Wm[this.biome]??Wm.peak,i=this.night>.5?t.night:t.day;this.note(e*Math.pow(2,Vm[i[this.step%8]]/12),t.len,t.wave,t.vol*.8),this.step%4===0&&this.note(e/2,1.6,"sine",.2),this.step%2===1&&this.note(e*4*Math.pow(2,Vm[this.step*3%5]/12),.12,"sine",.05+this.intensity*.05)}setVolume(e){this.master&&!this.muted&&(this.master.gain.value=e),this.vol=e}vol=.25;windGain=null;startWind(){if(!this.ctx||this.windGain)return;let e=this.ctx.sampleRate*2,t=this.ctx.createBuffer(1,e,this.ctx.sampleRate),i=t.getChannelData(0),s=0;for(let o=0;o<e;o++)s=(s+.02*(Math.random()*2-1))/1.02,i[o]=s*3.5;let r=this.ctx.createBufferSource();r.buffer=t,r.loop=!0;let a=this.ctx.createBiquadFilter();a.type="lowpass",a.frequency.value=500,this.windGain=this.ctx.createGain(),this.windGain.gain.value=.15,r.connect(a),a.connect(this.windGain),this.windGain.connect(this.master),r.start()}setWind(e){this.windGain&&this.ctx&&this.windGain.gain.setTargetAtTime(.05+e*.4,this.ctx.currentTime,.5)}setNight(e){this.night=e}night=0;crackle(e,t){if(!this.ctx||this.muted||Math.random()>e*(6+t*14))return;let i=this.ctx.createBufferSource(),s=this.ctx.createBuffer(1,600,this.ctx.sampleRate),r=s.getChannelData(0);for(let l=0;l<r.length;l++)r[l]=(Math.random()*2-1)*Math.exp(-l/(60+Math.random()*80));i.buffer=s;let a=this.ctx.createGain();a.gain.value=.05+t*.22*Math.random();let o=this.ctx.createBiquadFilter();o.type="highpass",o.frequency.value=1500+Math.random()*2500,i.connect(o),o.connect(a),a.connect(this.master),i.start()}footstep(e,t=this.biome){if(!this.ctx)return;let i=this.ctx.createBufferSource(),s=this.ctx.createBuffer(1,2205,this.ctx.sampleRate),r=s.getChannelData(0);for(let c=0;c<r.length;c++)r[c]=(Math.random()*2-1)*Math.exp(-c/500)*.5;i.buffer=s;let a=this.ctx.createGain(),o=t==="lake"?{f:3800,q:.12,ty:"highpass"}:/cave|peak|market|square/.test(t)?{f:1100,q:.2,ty:"bandpass"}:/forest|meadow/.test(t)?{f:700,q:.16,ty:"lowpass"}:{f:450,q:.09,ty:"lowpass"};a.gain.value=o.q*Math.min(1.5,e/9);let l=this.ctx.createBiquadFilter();if(l.type=o.ty,l.frequency.value=o.f+Math.random()*300,i.connect(l),l.connect(a),a.connect(this.master),i.start(),o.ty==="lowpass"&&t!=="lake"){let c=this.ctx.createBufferSource();c.buffer=s;let u=this.ctx.createGain();u.gain.value=a.gain.value*.7;let h=this.ctx.createBiquadFilter();h.type="bandpass",h.frequency.value=2600+Math.random()*900,c.connect(h),h.connect(u),u.connect(this.master),c.start(this.ctx.currentTime+.035)}}sfx(e){({star:[880,1320],hit:[440,660],miss:[180,140],win:[523,659,784,1047],jump:[330,440],talk:[300+Math.random()*200],bark:[220,330,200],click:[660],land:[110,90],dash:[200,400,600],achieve:[523,659,784,1047,1319],throw:[500,350],splat:[150,100]})[e].forEach((i,s)=>this.note(i,.18,e==="miss"?"sawtooth":"square",.12,s*.08))}},ge=new vd});var Yo,Th,Ah,F0,tM,nM,re,Rh=ka(()=>{"use strict";Yo=[],Th=0,Ah=0,F0="#fff",tM=Array.from({length:70},(n,e)=>({x:e*97%720,y:e*53%440,s:1+e%3,v:14+e%5*7})),nM=Array.from({length:50},(n,e)=>({x:e*131%720,y:e*37%200,p:e})),re={bg(n,e,t){let i=performance.now()/1e3,s=n.createLinearGradient(0,0,0,t);s.addColorStop(0,"#0a1038"),s.addColorStop(.55,"#2a3c8f"),s.addColorStop(1,"#6d6bc4"),n.fillStyle=s,n.fillRect(0,0,e,t),nM.forEach(a=>{n.globalAlpha=.4+.6*Math.abs(Math.sin(i*1.5+a.p)),n.fillStyle="#fff",n.fillRect(a.x%e,a.y,2,2)}),n.globalAlpha=1,n.fillStyle="#ffeebb",n.beginPath(),n.arc(e-90,70,26,0,7),n.fill(),n.fillStyle="rgba(255,238,187,.12)",n.beginPath(),n.arc(e-90,70,48,0,7),n.fill();let r=(a,o,l,c)=>{n.fillStyle=a,n.beginPath(),n.moveTo(0,t);for(let u=0;u<=e;u+=12)n.lineTo(u,o+Math.sin(u*c)*l+Math.sin(u*c*2.3)*l*.4);n.lineTo(e,t),n.fill()};r("#3b4aa0",t*.72,22,.012),r("#566ac4",t*.8,16,.02),r("#e8f1ff",t*.9,8,.03),tM.forEach(a=>{a.y=(a.y+a.v*.016)%t,a.x=(a.x+Math.sin(i+a.s)*.3)%e,n.fillStyle="rgba(255,255,255,.8)",n.fillRect(a.x,a.y,a.s,a.s)})},burst(n,e,t="#ffd35a",i=14){for(let s=0;s<i;s++){let r=Math.random()*6.283,a=60+Math.random()*180;Yo.push({x:n,y:e,vx:Math.cos(r)*a,vy:Math.sin(r)*a-40,life:.7,max:.7,c:t,s:2+Math.random()*3})}},popup(n,e,t,i="#fff"){Yo.push({x:e,y:t,vx:0,vy:-50,life:.9,max:.9,c:i,s:0,txt:n})},shake(){Th=.3},flash(n="#fff"){Ah=.18,F0=n},begin(n){n.save(),Th>0&&n.translate((Math.random()-.5)*8,(Math.random()-.5)*8)},end(n,e,t,i){for(let r=Yo.length-1;r>=0;r--){let a=Yo[r];if(a.life-=i,a.life<=0){Yo.splice(r,1);continue}a.x+=a.vx*i,a.y+=a.vy*i,a.txt||(a.vy+=400*i),n.globalAlpha=a.life/a.max,a.txt?(n.fillStyle=a.c,n.font="bold 26px Georgia",n.strokeStyle="#000",n.lineWidth=4,n.strokeText(a.txt,a.x,a.y),n.fillText(a.txt,a.x,a.y)):(n.fillStyle=a.c,n.fillRect(a.x,a.y,a.s,a.s))}n.globalAlpha=1,n.restore(),Th=Math.max(0,Th-i);let s=n.createRadialGradient(e/2,t/2,t*.4,e/2,t/2,t*.85);s.addColorStop(0,"rgba(0,0,0,0)"),s.addColorStop(1,"rgba(0,0,20,.55)"),n.fillStyle=s,n.fillRect(0,0,e,t),Ah>0&&(n.globalAlpha=Ah*2.5,n.fillStyle=F0,n.fillRect(0,0,e,t),n.globalAlpha=1,Ah-=i)},hud(n,e,t,i="",s=-1){n.fillStyle="rgba(28,28,30,.78)",n.fillRect(0,0,e,52),n.fillStyle="rgba(255,255,255,.18)",n.fillRect(0,52,e,1),n.fillStyle="#fff",n.font="600 19px -apple-system, system-ui, sans-serif",n.fillText(t,24,33),i&&(n.textAlign="right",n.fillText(i,e-24,33),n.textAlign="left"),s>=0&&(n.fillStyle="rgba(120,120,128,.4)",n.fillRect(24,44,e-48,3),n.fillStyle="#30d158",n.fillRect(24,44,(e-48)*Math.max(0,Math.min(1,s)),3))},glow(n,e,t,i,s){let r=n.createRadialGradient(e,t,0,e,t,i);r.addColorStop(0,s),r.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=r,n.beginPath(),n.arc(e,t,i,0,7),n.fill()},emoji(n,e,t,i,s=36,r=!0){n.font=`${s}px serif`,n.textAlign="center",n.textBaseline="middle",r&&(n.fillStyle="rgba(0,0,0,.3)",n.beginPath(),n.ellipse(t,i+s*.55,s*.4,s*.12,0,0,7),n.fill()),n.fillStyle="#fff",n.fillText(e,t,i),n.textAlign="left",n.textBaseline="alphabetic"}}});var ys,O0,B0,H0,z0,G0,V0,W0=ka(()=>{"use strict";Vo();Rh();ys=Math.random,O0={id:"chimes",title:"Chime Memory",intro:"Watch the chimes ring, then click them in the same order. Grow the tune.",thresholds:[4,7,10],run(n,e,t,i,s,r){let a=[],o="show",l=0,c=.6,u=0,h=0,d=-1,f=0,p=["#c8102e","#2b7a3b","#ffd35a","#6cc4f2"],x=()=>{a.push(Math.floor(ys()*4)),u=0,o="show",c=.6,l=0};x();let g=m=>({x:e/2-190+m*130+60,y:t/2});return{update(m){f-=m,f<=0&&(d=-1),o==="show"&&(c-=m,c<=0&&(u<a.length?(d=a[u],f=.35,ge.note(330*Math.pow(2,[0,3,7,10][d]/12),.3),u++,c=.6):o="input"))},draw(){re.bg(n,e,t);for(let m=0;m<4;m++){let y=g(m);d===m&&re.glow(n,y.x,y.y,90,p[m]+"aa"),n.fillStyle=p[m],n.globalAlpha=d===m?1:.45,n.beginPath(),n.arc(y.x,y.y,54,0,7),n.fill(),n.globalAlpha=1,n.strokeStyle="#fff",n.lineWidth=4,n.stroke(),re.emoji(n,"\u{1F514}",y.x,y.y,44,!1)}n.globalAlpha=1,re.hud(n,e,`Round ${a.length}   ${o==="show"?"Watch\u2026":"Your turn!"}`)},click(m,y){if(o!=="input")return;let M=[0,1,2,3].find(v=>Math.hypot(g(v).x-m,g(v).y-y)<54);M!==void 0&&(d=M,f=.2,re.burst(g(M).x,g(M).y,p[M],12),ge.note(330*Math.pow(2,[0,3,7,10][M]/12),.3),a[l]===M?(l++,l>=a.length&&(h=a.length,h>=12?r(h):x())):r(h))},stop(){}}}},B0={id:"stacker",title:"Snowman Stacker",intro:"Press SPACE to drop the swinging snowball onto the stack. Build it tall.",thresholds:[4,7,10],run(n,e,t,i,s,r){let a=0,o=1,l=140,c=e/2,u=0,h=200+i*40,d=[];d.push({x:c,w:160});let f=0,p=x=>{if(x.code!=="Space")return;let g=d[d.length-1],m=Math.min(a+l/2,g.x+g.w/2)-Math.max(a-l/2,g.x-g.w/2);if(m<=8){r(u);return}let y=(Math.max(a-l/2,g.x-g.w/2)+Math.min(a+l/2,g.x+g.w/2))/2;d.push({x:y,w:m}),l=m,u++,ge.sfx("hit"),re.burst(y,t-30-u*30,"#ffffff",12),re.popup(m>g.w-6?"Perfect!":"+1",y-30,t-50-u*30,"#8fe36b"),h+=12,u>=12&&r(u)};return window.addEventListener("keydown",p),{update(x){a+=o*h*x,a>e-80&&(o=-1),a<80&&(o=1),f=a},draw(){re.bg(n,e,t),d.forEach((g,m)=>{let y=n.createRadialGradient(g.x-g.w/6,t-36-m*30,4,g.x,t-30-m*30,g.w/2.2);y.addColorStop(0,"#fff"),y.addColorStop(1,"#bcd4f5"),n.fillStyle=y,n.beginPath(),n.arc(g.x,t-30-m*30,g.w/2.2,0,7),n.fill()});let x=Math.max(60,t-30-d.length*30-60);re.glow(n,f,x,l/1.5,"rgba(160,230,255,.5)"),re.emoji(n,"\u26AA",f,x,l*.8,!1),re.hud(n,e,`Height ${u}`)},stop(){window.removeEventListener("keydown",p)}}}},H0={id:"fishing",title:"Tassel-Trout Fishing",intro:"Hold SPACE to raise the net, release to lower it. Keep it on the fish!",thresholds:[8,15,22],run(n,e,t,i,s,r){let a=30,o=.5,l=0,c=.5,u=0,h=0,d=!1,f=x=>{x.code==="Space"&&(d=!0)},p=x=>{x.code==="Space"&&(d=!1)};return window.addEventListener("keydown",f),window.addEventListener("keyup",p),{update(x){a-=x,l+=(d?1.6:-1.4)*x,l*=.98,o=Math.max(0,Math.min(1,o+l*x)),(o===0||o===1)&&(l=0),u+=x*(1+i*.2),c=.5+Math.sin(u*1.7)*.28+Math.sin(u*3.1)*.12,Math.abs(o-c)<.12&&(h+=x*1),a<=0&&r(Math.floor(h))},draw(){re.bg(n,e,t);let x=e/2-30,g=40,m=t-80,y=n.createLinearGradient(0,g,0,g+m);y.addColorStop(0,"#2a5fb0"),y.addColorStop(1,"#0d2a66"),n.fillStyle=y,n.fillRect(x,g,60,m),n.strokeStyle="#9fe8ff",n.lineWidth=3,n.stroke(),n.fillStyle="rgba(143,227,107,.5)",n.fillRect(x,g+m*(1-o-.12),60,m*.24),re.emoji(n,"\u{1F41F}",x+30,g+m*(1-c),38,!1),Math.abs(o-c)<.12&&Math.random()<.2&&re.burst(x+30,g+m*(1-c),"#9fe8ff",3),re.hud(n,e,`Time ${a.toFixed(0)}   Catch ${Math.floor(h)}`)},stop(){window.removeEventListener("keydown",f),window.removeEventListener("keyup",p)}}}},z0={id:"slalom",title:"Sled Slalom",intro:"Switch lanes with \u2190/\u2192 (or A/D). Dodge the trees, grab the gift boxes.",thresholds:[8,16,25],run(n,e,t,i,s,r){let a=1,o=30,l=0,c=0,u=0,h=[],d=p=>{let x=p.key.toLowerCase();(x==="arrowleft"||x==="a")&&(a=Math.max(0,a-1)),(x==="arrowright"||x==="d")&&(a=Math.min(2,a+1))};window.addEventListener("keydown",d);let f=p=>e/2-160+p*160;return{update(p){o-=p,u-=p,c-=p,c<=0&&(c=.55-i*.04,h.push({lane:Math.floor(ys()*3),y:-30,gift:ys()<.4}));for(let x=h.length-1;x>=0;x--){let g=h[x];g.y+=(260+i*30)*p,g.lane===a&&Math.abs(g.y-(t-70))<34?(g.gift?(l+=2,re.burst(f(a),t-70,"#ffd35a"),re.popup("+2",f(a),t-100,"#ffd35a"),ge.sfx("star")):(l=Math.max(0,l-2),u=.4,re.shake(),ge.sfx("miss")),h.splice(x,1)):g.y>t+30&&h.splice(x,1)}o<=0&&r(l)},draw(){re.bg(n,e,t),u>0&&(n.fillStyle="rgba(200,16,46,.25)",n.fillRect(0,0,e,t));let p=n.createLinearGradient(0,0,0,t);p.addColorStop(0,"#dfe9ff"),p.addColorStop(1,"#ffffff"),n.fillStyle=p,n.fillRect(e/2-240,0,480,t),n.strokeStyle="#aac",n.setLineDash([14,14]);for(let x of[e/2-80,e/2+80])n.beginPath(),n.moveTo(x,0),n.lineTo(x,t),n.stroke();n.setLineDash([]),h.forEach(x=>re.emoji(n,x.gift?"\u{1F381}":"\u{1F332}",f(x.lane),x.y,44)),re.emoji(n,u>0?"\u{1F635}":"\u{1F6F7}",f(a),t-60,50),re.hud(n,e,`Time ${o.toFixed(0)}   Score ${l}`)},stop(){window.removeEventListener("keydown",d)}}}},G0={id:"lanterns",title:"Lantern Lighting",intro:"Click the dark lanterns to light them before the wind blows them out. Skip the red decoys!",thresholds:[10,18,28],run(n,e,t,i,s,r){let a=30,o=0,l=0,c=[];return{update(u){a-=u,l-=u,l<=0&&(l=.7-i*.06,c.push({x:50+ys()*(e-100),y:60+ys()*(t-120),life:1.8,bad:ys()<.2})),c.forEach(h=>h.life-=u);for(let h=c.length-1;h>=0;h--)c[h].life<=0&&c.splice(h,1);a<=0&&r(o)},draw(){re.bg(n,e,t),c.forEach(u=>{n.globalAlpha=Math.min(1,u.life),re.glow(n,u.x,u.y,46,u.bad?"rgba(255,60,80,.5)":"rgba(255,228,138,.6)"),n.strokeStyle="#ccc",n.lineWidth=2,n.beginPath(),n.moveTo(u.x,u.y-40),n.lineTo(u.x,u.y-24),n.stroke(),re.emoji(n,u.bad?"\u{1F3EE}":"\u{1FA94}",u.x,u.y,40,!1)}),n.globalAlpha=1,re.hud(n,e,`Time ${a.toFixed(0)}   Lit ${o}`)},click(u,h){let d=c.findIndex(f=>Math.hypot(f.x-u,f.y-h)<28);d<0||(c[d].bad?(o=Math.max(0,o-2),re.shake(),re.burst(u,h,"#c8102e"),ge.sfx("miss")):(o++,re.burst(u,h,"#ffe48a",18),re.popup("+1",u,h-10,"#ffe48a"),ge.sfx("star")),c.splice(d,1))},stop(){}}}},V0={id:"wrap",title:"Gift Wrap Rush",intro:"Press the key matching the ribbon colour: R red, G green, Y yellow, B blue.",thresholds:[10,18,26],run(n,e,t,i,s,r){let a=30,o=0,l=Math.floor(ys()*4),c=0,u=["r","g","y","b"],h=["#c8102e","#2b7a3b","#ffd35a","#3a6fe0"],d=f=>{let p=u.indexOf(f.key.toLowerCase());p<0||(p===l?(o++,re.burst(e/2,t/2,h[p],20),re.popup("+1",e/2,t/2-90,h[p]),ge.sfx("hit")):(o=Math.max(0,o-1),re.shake(),ge.sfx("miss")),l=Math.floor(ys()*4),c=0)};return window.addEventListener("keydown",d),{update(f){a-=f,c+=f,c>1.8-i*.1&&(l=Math.floor(ys()*4),c=0,o=Math.max(0,o-1)),a<=0&&r(o)},draw(){re.bg(n,e,t),n.fillStyle="rgba(0,0,0,.25)",n.fillRect(e/2-84,t/2-50,180,120),n.fillStyle="#f4f4ff",n.fillRect(e/2-90,t/2-60,180,120),n.fillStyle=h[l],n.fillRect(e/2-12,t/2-60,24,120),n.fillRect(e/2-90,t/2-12,180,24),n.beginPath(),n.arc(e/2-22,t/2-72,18,0,7),n.arc(e/2+22,t/2-72,18,0,7),n.fill(),u.forEach((f,p)=>{n.fillStyle=h[p],n.fillRect(e/2-190+p*100,t-70,80,44),n.fillStyle="#fff",n.font="24px Georgia",n.fillText(f.toUpperCase(),e/2-160+p*100,t-40)}),re.hud(n,e,`Time ${a.toFixed(0)}   Wrapped ${o}`)},stop(){window.removeEventListener("keydown",d)}}}}});var Fn,Bs,Jo,iM,Gn,X0,$0,q0,Y0,J0,j0,Z0,K0,Q0,eg,tg,ng,ig,sg,rg,ag=ka(()=>{"use strict";Vo();Rh();Fn=Math.random,Bs=n=>Math.floor(Fn()*n),Jo=n=>{let e=t=>n(t.key.toLowerCase(),t.code);return window.addEventListener("keydown",e),()=>window.removeEventListener("keydown",e)},iM=()=>{let n=new Set,e=i=>n.add(i.code==="Space"?"space":i.key.toLowerCase()),t=i=>n.delete(i.code==="Space"?"space":i.key.toLowerCase());return window.addEventListener("keydown",e),window.addEventListener("keyup",t),{s:n,off:()=>{window.removeEventListener("keydown",e),window.removeEventListener("keyup",t)}}},Gn=(n,e,t,i,s="")=>{re.bg(n,e,t),re.hud(n,e,i,s)},X0={id:"whack",title:"Snow-Gopher Whack",intro:"Click the gophers as they pop up. 30 seconds. Skip the sleepy owls!",thresholds:[8,15,24],run(n,e,t,i,s,r){let a=30,o=0,l=0,c=Array.from({length:9},(h,d)=>({x:150+d%3*210,y:140+Math.floor(d/3)*110,up:0,bad:!1})),u=h=>h.up>0;return{update(h){if(a-=h,l-=h,l<=0){l=Math.max(.3,.8-i*.07);let d=c[Bs(9)];u(d)||(d.up=1.1-i*.06,d.bad=Fn()<.2)}c.forEach(d=>{d.up=Math.max(0,d.up-h)}),a<=0&&r(o)},draw(){Gn(n,e,t,`Time ${a.toFixed(0)}`,`Score ${o}`),c.forEach(h=>{n.fillStyle="#0d1230",n.beginPath(),n.ellipse(h.x,h.y+20,52,18,0,0,7),n.fill(),u(h)&&re.emoji(n,h.bad?"\u{1F989}":"\u{1F439}",h.x,h.y-6,62,!1)})},click(h,d){let f=c.find(p=>u(p)&&Math.hypot(p.x-h,p.y-d)<48);if(!f){ge.sfx("miss");return}f.up=0,f.bad?(o=Math.max(0,o-2),re.shake(),ge.sfx("miss")):(o++,re.burst(f.x,f.y,"#ffd35a"),re.popup("+1",f.x,f.y-30),ge.sfx("hit"))},stop(){}}}},$0={id:"match",title:"Memory Match",intro:"Flip two cards at a time and find all six pairs before time runs out.",thresholds:[2,4,6],run(n,e,t,i,s,r){let a=["\u{1F384}","\u2B50","\u{1F514}","\u{1F381}","\u{1F36A}","\u26C4"],o=[...a,...a].map(p=>({e:p,open:!1,got:!1})).sort(()=>Fn()-.5),l=-1,c=0,u=60,h=0,d=-1,f=p=>({x:130+p%4*150,y:120+Math.floor(p/4)*105});return{update(p){u-=p,c>0&&(c-=p,c<=0&&(o[l].e===o[d].e?(o[l].got=o[d].got=!0,h++,re.burst(f(l).x,f(l).y,"#ffd35a"),ge.sfx("star"),h===6&&r(6)):o[l].open=o[d].open=!1,l=d=-1)),u<=0&&r(h)},draw(){Gn(n,e,t,`Time ${u.toFixed(0)}`,`Pairs ${h}/6`),o.forEach((p,x)=>{let g=f(x);n.fillStyle=p.got?"rgba(48,209,88,.35)":p.open?"#fff":"#2a3c8f",n.fillRect(g.x-52,g.y-42,104,84),n.strokeStyle="#ffd35a",n.lineWidth=2,n.strokeRect(g.x-52,g.y-42,104,84),p.open||p.got?re.emoji(n,p.e,g.x,g.y,44,!1):(n.fillStyle="#ffd35a",n.font="34px serif",n.textAlign="center",n.fillText("?",g.x,g.y+12),n.textAlign="left")})},click(p,x){if(c>0)return;let g=o.findIndex((m,y)=>Math.abs(f(y).x-p)<52&&Math.abs(f(y).y-x)<42);g<0||o[g].open||o[g].got||(o[g].open=!0,ge.sfx("click"),l<0?l=g:(d=g,c=.7))},stop(){}}}},q0={id:"catcher",title:"Cookie Catch",intro:"Move the basket with A/D or arrows. Catch cookies, dodge coal! 30 seconds.",thresholds:[10,20,32],run(n,e,t,i,s,r){let a=30,o=0,l=e/2,c=0,u=[];return{update(h){a-=h,c-=h;let d=(s.has("d")||s.has("arrowright")?1:0)-(s.has("a")||s.has("arrowleft")?1:0);l=Math.max(40,Math.min(e-40,l+d*380*h)),c<=0&&(c=.4-i*.025,u.push({x:30+Fn()*(e-60),y:-20,bad:Fn()<.25}));for(let f=u.length-1;f>=0;f--){let p=u[f];p.y+=(210+i*25)*h,Math.abs(p.x-l)<46&&Math.abs(p.y-(t-50))<24?(p.bad?(o=Math.max(0,o-3),re.shake(),ge.sfx("miss")):(o++,re.burst(l,t-60,"#c98a4b"),ge.sfx("hit")),u.splice(f,1)):p.y>t+20&&u.splice(f,1)}a<=0&&r(o)},draw(){Gn(n,e,t,`Time ${a.toFixed(0)}`,`Cookies ${o}`),u.forEach(h=>re.emoji(n,h.bad?"\u{1FAA8}":"\u{1F36A}",h.x,h.y,36,!1)),re.emoji(n,"\u{1F9FA}",l,t-46,62)},stop(){}}}},Y0={id:"balance",title:"Plank Balance",intro:"Hold A/D (or arrows) to lean and keep Grumble balanced on the plank for 25 seconds.",thresholds:[8,16,24],run(n,e,t,i,s,r){let a=25,o=0,l=0,c=0,u=0;return{update(h){a-=h,u+=h;let d=(s.has("d")||s.has("arrowright")?1:0)-(s.has("a")||s.has("arrowleft")?1:0);l+=(o*(2.2+i*.5)+Math.sin(u*1.7)*.9+d*4.6)*h,l*=.995,o+=l*h,Math.abs(o)<.9?c+=h:a=0,a<=0&&r(Math.floor(c))},draw(){Gn(n,e,t,`Time ${Math.max(0,a).toFixed(0)}`,`Balanced ${c.toFixed(0)}s`),n.save(),n.translate(e/2,t-110),n.rotate(o*.5),n.fillStyle="#8a5a2b",n.fillRect(-190,0,380,16),re.emoji(n,"\u{1F9CC}",o*120,-34,70,!1),n.restore(),n.fillStyle="rgba(255,255,255,.2)",n.fillRect(e/2-150,70,300,8),n.fillStyle=Math.abs(o)>.6?"#ff453a":"#30d158",n.fillRect(e/2+o*160-4,62,8,24)},stop(){}}}},J0={id:"maze",title:"Snow Maze",intro:"Use the arrow keys to reach the gift. Solve as many mazes as you can in 40 seconds.",thresholds:[2,4,6],run(n,e,t,i,s,r){let l=40,c=0,u=[],h=0,d=0,f=()=>{u=Array.from({length:9},()=>Array.from({length:6},()=>[!0,!0]));let y=Array.from({length:9},()=>Array(6).fill(!1)),M=[[0,0]];for(y[0][0]=!0;M.length;){let[v,_]=M[M.length-1],S=[];if(v+1<9&&!y[v+1][_]&&S.push([v+1,_,0]),_+1<6&&!y[v][_+1]&&S.push([v,_+1,1]),v>0&&!y[v-1][_]&&S.push([v-1,_,2]),_>0&&!y[v][_-1]&&S.push([v,_-1,3]),!S.length){M.pop();continue}let[b,E,P]=S[Bs(S.length)];P===0?u[v][_][0]=!1:P===1?u[v][_][1]=!1:P===2?u[b][E][0]=!1:u[b][E][1]=!1,y[b][E]=!0,M.push([b,E])}h=0,d=0};f();let p=Jo(y=>{let M=h,v=d;if((y==="arrowright"||y==="d")&&h<8&&!u[h][d][0])M++;else if((y==="arrowdown"||y==="s")&&d<5&&!u[h][d][1])v++;else if((y==="arrowleft"||y==="a")&&h>0&&!u[h-1][d][0])M--;else if((y==="arrowup"||y==="w")&&d>0&&!u[h][d-1][1])v--;else return;h=M,d=v,ge.sfx("click"),h===8&&d===5&&(c++,re.burst(e/2,t/2,"#ffd35a",30),ge.sfx("win"),f())}),x=64,g=(e-9*x)/2,m=80;return{update(y){l-=y,l<=0&&r(c)},draw(){Gn(n,e,t,`Time ${l.toFixed(0)}`,`Solved ${c}`),n.strokeStyle="#e8f1ff",n.lineWidth=4,n.beginPath();for(let y=0;y<9;y++)for(let M=0;M<6;M++)u[y][M][0]&&(n.moveTo(g+(y+1)*x,m+M*x),n.lineTo(g+(y+1)*x,m+(M+1)*x)),u[y][M][1]&&(n.moveTo(g+y*x,m+(M+1)*x),n.lineTo(g+(y+1)*x,m+(M+1)*x));n.moveTo(g,m),n.lineTo(g+9*x,m),n.moveTo(g,m),n.lineTo(g,m+6*x),n.stroke(),re.emoji(n,"\u{1F381}",g+(9-.5)*x,m+(6-.5)*x,38,!1),re.emoji(n,"\u{1F9CC}",g+(h+.5)*x,m+(d+.5)*x,40,!1)},stop(){p()}}}},j0={id:"pop",title:"Ornament Pop",intro:"Click the floating ornaments to pop them. Gold ones are worth more. 30 seconds.",thresholds:[14,26,40],run(n,e,t,i,s,r){let a=30,o=0,l=0,c=[],u=["#c8102e","#2b7a3b","#3a6fe0","#b06bff","#ff8c1a"];return{update(h){if(a-=h,l-=h,l<=0){l=.35-i*.02;let d=Fn()<.12;c.push({x:40+Fn()*(e-80),y:t+30,r:22+Fn()*14,v:70+Fn()*90+i*10,col:u[Bs(5)],gold:d})}for(let d=c.length-1;d>=0;d--)c[d].y-=c[d].v*h,c[d].y<-40&&c.splice(d,1);a<=0&&r(o)},draw(){Gn(n,e,t,`Time ${a.toFixed(0)}`,`Popped ${o}`),c.forEach(h=>{re.glow(n,h.x,h.y,h.r*1.6,h.gold?"rgba(255,211,90,.6)":"rgba(255,255,255,.25)"),n.fillStyle=h.gold?"#ffd35a":h.col,n.beginPath(),n.arc(h.x,h.y,h.r,0,7),n.fill(),n.fillStyle="rgba(255,255,255,.55)",n.beginPath(),n.arc(h.x-h.r*.3,h.y-h.r*.3,h.r*.25,0,7),n.fill(),n.fillStyle="#ccc",n.fillRect(h.x-4,h.y-h.r-5,8,6)})},click(h,d){let f=c.findIndex(x=>Math.hypot(x.x-h,x.y-d)<x.r+4);if(f<0)return;let p=c[f];o+=p.gold?3:1,re.burst(p.x,p.y,p.gold?"#ffd35a":p.col,16),re.popup(p.gold?"+3":"+1",p.x,p.y),ge.sfx("hit"),c.splice(f,1)},stop(){}}}},Z0={id:"lights",title:"String Lights",intro:"Click a bulb to toggle it and its neighbours. Turn them all on! Solve as many as you can in 60 seconds.",thresholds:[1,3,5],run(n,e,t,i,s,r){let o=Array(16).fill(!0),l=60,c=0,u=f=>{let p=f%4,x=Math.floor(f/4);[[0,0],[1,0],[-1,0],[0,1],[0,-1]].forEach(([g,m])=>{let y=p+g,M=x+m;y>=0&&M>=0&&y<4&&M<4&&(o[M*4+y]=!o[M*4+y])})},h=()=>{o=Array(16).fill(!0);for(let f=0;f<6+Bs(5);f++)u(Bs(16));o.every(Boolean)&&u(5)};h();let d=f=>({x:e/2-150+f%4*100,y:130+Math.floor(f/4)*80});return{update(f){l-=f,l<=0&&r(c)},draw(){Gn(n,e,t,`Time ${l.toFixed(0)}`,`Solved ${c}`),n.strokeStyle="#444",n.lineWidth=3,n.beginPath(),n.moveTo(60,100),n.lineTo(e-60,100),n.stroke(),o.forEach((f,p)=>{let x=d(p);f&&re.glow(n,x.x,x.y,48,"rgba(255,225,120,.7)"),n.fillStyle=f?"#ffe48a":"#3b3b55",n.beginPath(),n.arc(x.x,x.y,26,0,7),n.fill(),n.strokeStyle="#fff",n.lineWidth=2,n.stroke()})},click(f,p){let x=o.findIndex((g,m)=>Math.hypot(d(m).x-f,d(m).y-p)<30);x<0||(u(x),ge.sfx("click"),o.every(Boolean)&&(c++,re.burst(e/2,t/2,"#ffe48a",30),ge.sfx("win"),h()))},stop(){}}}},K0={id:"dodge",title:"Reindeer Dodge",intro:"Move up and down (W/S or arrows). Dodge the reindeer, grab the carrots! 30 seconds.",thresholds:[8,16,26],run(n,e,t,i,s,r){let a=30,o=0,l=t/2,c=0,u=0,h=[];return{update(d){a-=d,u-=d,c-=d;let f=(s.has("s")||s.has("arrowdown")?1:0)-(s.has("w")||s.has("arrowup")?1:0);l=Math.max(70,Math.min(t-40,l+f*330*d)),c<=0&&(c=.55-i*.04,h.push({x:e+30,y:70+Fn()*(t-110),bad:Fn()<.6}));for(let p=h.length-1;p>=0;p--){let x=h[p];x.x-=(260+i*30)*d,Math.abs(x.x-110)<36&&Math.abs(x.y-l)<32?(x.bad?(o=Math.max(0,o-2),u=.4,re.shake(),ge.sfx("miss")):(o+=2,re.burst(110,l,"#ff8c1a"),ge.sfx("star")),h.splice(p,1)):x.x<-40&&h.splice(p,1)}a<=0&&r(o)},draw(){Gn(n,e,t,`Time ${a.toFixed(0)}`,`Score ${o}`),h.forEach(d=>re.emoji(n,d.bad?"\u{1F98C}":"\u{1F955}",d.x,d.y,46,!0)),re.emoji(n,u>0?"\u{1F635}":"\u{1F6F7}",110,l,52)},stop(){}}}},Q0={id:"ttt",title:"Tic-Tac-Toe",intro:"Beat a Wobbler at tic-tac-toe: three games. A win scores 2, a draw scores 1.",thresholds:[2,4,6],run(n,e,t,i,s,r){let a=Array(9).fill(""),o=1,l=0,c="Your move (X)",u=0,h=!1,d=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]],f=(y,M)=>d.some(v=>v.every(_=>y[_]===M)),p=y=>y.every(Boolean),x=(y,M)=>{if(f(y,"O"))return 1;if(f(y,"X"))return-1;if(p(y))return 0;let v=M==="O"?-2:2;for(let _=0;_<9;_++)if(!y[_]){y[_]=M;let S=x(y,M==="O"?"X":"O");y[_]="",v=M==="O"?Math.max(v,S):Math.min(v,S)}return v},g=()=>{let y=-1,M=-2,v=[];for(let _=0;_<9;_++)if(!a[_]){a[_]="O";let S=x(a,"X");a[_]="",S>M&&(M=S,v.length=0),S===M&&v.push(_)}if(y=v[Bs(v.length)],Fn()<.3){let _=a.map((S,b)=>S?-1:b).filter(S=>S>=0);y=_[Bs(_.length)]}a[y]="O"},m=y=>{h=!0,u=1.2,y==="w"?(l+=2,c="You win! +2",ge.sfx("win"),re.burst(e/2,t/2,"#ffd35a",30)):y==="d"?(l+=1,c="Draw. +1"):(c="The Wobbler wins.",ge.sfx("miss"))};return{update(y){h&&(u-=y,u<=0&&(o>=3?r(l):(o++,a=Array(9).fill(""),h=!1,c="Your move (X)")))},draw(){Gn(n,e,t,`Game ${o}/3  ${c}`,`Score ${l}`);let y=e/2-150,M=90;n.strokeStyle="#e8f1ff",n.lineWidth=5;for(let v=1;v<3;v++)n.beginPath(),n.moveTo(y+v*100,M),n.lineTo(y+v*100,M+300),n.moveTo(y,M+v*100),n.lineTo(y+300,M+v*100),n.stroke();a.forEach((v,_)=>{v&&re.emoji(n,v==="X"?"\u{1F9CC}":"\u{1F9E2}",y+_%3*100+50,M+Math.floor(_/3)*100+50,56,!1)})},click(y,M){if(h)return;let v=e/2-150,_=90,S=Math.floor((y-v)/100),b=Math.floor((M-_)/100);if(S<0||b<0||S>2||b>2)return;let E=b*3+S;if(!a[E]){if(a[E]="X",ge.sfx("click"),f(a,"X"))return m("w");if(p(a))return m("d");if(g(),f(a,"O"))return m("l");p(a)&&m("d")}},stop(){}}}},eg={id:"slide",title:"Sliding Gifts",intro:"Click a tile next to the gap to slide it. Put the gifts in order 1-8. Fewer moves score more.",thresholds:[8,16,24],run(n,e,t,i,s,r){let a=90,o=0,l=[1,2,3,4,5,6,7,8,0],c=8;for(let d=0;d<70;d++){let f=c%3,p=Math.floor(c/3),x=[];f>0&&x.push(c-1),f<2&&x.push(c+1),p>0&&x.push(c-3),p<2&&x.push(c+3);let g=x[Bs(x.length)];[l[c],l[g]]=[l[g],l[c]],c=g}let u=()=>l.every((d,f)=>d===(f+1)%9),h=["","\u{1F381}","\u{1F514}","\u2B50","\u{1F36A}","\u{1F384}","\u26C4","\u{1F9E6}","\u{1F56F}\uFE0F"];return{update(d){a-=d,a<=0&&r(0)},draw(){Gn(n,e,t,`Time ${a.toFixed(0)}`,`Moves ${o}`);let d=e/2-150,f=80;l.forEach((p,x)=>{if(!p)return;let g=d+x%3*100,m=f+Math.floor(x/3)*100;n.fillStyle="#2a3c8f",n.fillRect(g+3,m+3,94,94),n.strokeStyle="#ffd35a",n.lineWidth=2,n.strokeRect(g+3,m+3,94,94),re.emoji(n,h[p],g+50,m+42,38,!1),n.fillStyle="#fff",n.font="600 18px sans-serif",n.textAlign="center",n.fillText(String(p),g+50,m+88),n.textAlign="left"})},click(d,f){let p=e/2-150,x=80,g=Math.floor((d-p)/100),m=Math.floor((f-x)/100);if(g<0||m<0||g>2||m>2)return;let y=m*3+g,M=c%3,v=Math.floor(c/3);if(Math.abs(g-M)+Math.abs(m-v)===1&&([l[c],l[y]]=[l[y],l[c]],c=y,o++,ge.sfx("click"),u())){let _=Math.max(1,40-o+Math.floor(a/5));re.burst(e/2,t/2,"#ffd35a",40),r(Math.min(30,_))}},stop(){}}}},tg={id:"rhyme",title:"Rhyme Words",intro:"Guess the festive word by clicking letters (or typing). Six wrong guesses lose the word. Solve three.",thresholds:[1,2,3],run(n,e,t,i,s,r){let a=["SNOWFLAKE","GLIMMER","CHIMNEY","MISTLETOE","WOBBLE","CANDLE","SLEIGH","TINSEL","GINGERBREAD","LANTERN","STOCKING","WREATH"].sort(()=>Fn()-.5),o=0,l=0,c=new Set,u=0,h=120,d=x=>{if(!c.has(x))if(c.add(x),a[o].includes(x)){if(ge.sfx("hit"),[...a[o]].every(g=>c.has(g))){if(l++,re.burst(e/2,120,"#ffd35a",24),ge.sfx("win"),l>=3)return r(3);o++,c=new Set,u=0}}else u++,re.shake(),ge.sfx("miss"),u>=6&&(o++,c=new Set,u=0)},f=Jo(x=>{/^[a-z]$/.test(x)&&d(x.toUpperCase())}),p=x=>({x:70+x%13*44,y:290+Math.floor(x/13)*52});return{update(x){h-=x,(h<=0||o>=a.length)&&r(l)},draw(){Gn(n,e,t,`Time ${h.toFixed(0)}`,`Solved ${l}/3   Lives ${6-u}`);let x=a[o]??"";n.font="bold 40px Georgia",n.textAlign="center",n.fillStyle="#fff",n.fillText([...x].map(g=>c.has(g)?g:"_").join(" "),e/2,160),n.textAlign="left";for(let g=0;g<26;g++){let m=p(g),y=String.fromCharCode(65+g);n.fillStyle=c.has(y)?x.includes(y)?"rgba(48,209,88,.5)":"rgba(255,69,58,.5)":"#2a3c8f",n.fillRect(m.x-18,m.y-20,38,40),n.fillStyle="#fff",n.font="600 20px sans-serif",n.textAlign="center",n.fillText(y,m.x,m.y+7),n.textAlign="left"}},click(x,g){for(let m=0;m<26;m++){let y=p(m);if(Math.abs(y.x-x)<20&&Math.abs(y.y-g)<22){d(String.fromCharCode(65+m));return}}},stop(){f()}}}},ng={id:"cocoa",title:"Hot Cocoa Pour",intro:"Hold SPACE to pour, release at the line. Fill six mugs as close to the line as you can.",thresholds:[20,35,50],run(n,e,t,i,s,r){let a=iM(),o=0,l=0,c=0,u=!1,h="",d=0;return{update(f){if(d>0){d-=f,d<=0&&(l++,o=0,h="",l>=6&&r(Math.round(c)));return}if(a.s.has("space"))o=Math.min(1.15,o+f*.55),u=!0;else if(u&&(u=!1,o>.05)){let x=Math.abs(o-.85),g=Math.max(0,Math.round(10-x*60));c+=g,h=o>1?"Overflow!":`+${g}`,g>=8?(re.burst(e/2,t/2,"#8a5a2b",20),ge.sfx("star")):ge.sfx("miss"),d=.9}},draw(){Gn(n,e,t,`Mug ${Math.min(6,l+1)}/6`,`Score ${Math.round(c)}`);let f=e/2-70,p=140;n.fillStyle="rgba(255,255,255,.2)",n.fillRect(f,p,140,220),n.fillStyle="#6b3b1a",n.fillRect(f,p+220*(1-Math.min(o,1)),140,220*Math.min(o,1)),n.strokeStyle="#fff",n.lineWidth=4,n.strokeRect(f,p,140,220),n.strokeStyle="#ffd35a",n.lineWidth=3,n.beginPath(),n.moveTo(f-20,p+220*.15),n.lineTo(f+160,p+220*.15),n.stroke(),re.emoji(n,"\u{1FAD6}",f+40,90,54,!1),u&&(n.fillStyle="#6b3b1a",n.fillRect(f+60,118,6,p+220*(1-Math.min(o,1))-118)),n.fillStyle="#fff",n.font="600 24px sans-serif",n.fillText(h,e/2+110,250)},stop(){a.off()}}}},ig={id:"rope",title:"Rope Climb",intro:"Alternate \u2190 and \u2192 (or A and D) as fast as you can to climb the rope in 15 seconds.",thresholds:[20,35,50],run(n,e,t,i,s,r){let a=15,o=0,l="",c=Jo(u=>{let h=u==="arrowleft"||u==="a"?"l":u==="arrowright"||u==="d"?"r":"";h&&(h!==l?(o+=1,l=h,re.burst(e/2,t-90-Math.min(o,40)*6,"#fff",3),ge.note(220+o*8,.08,"square",.1)):o=Math.max(0,o-.3))});return{update(u){a-=u,a<=0&&r(Math.floor(o))},draw(){Gn(n,e,t,`Time ${a.toFixed(0)}`,`Height ${Math.floor(o)}`),n.fillStyle="#c9a26b",n.fillRect(e/2-6,0,12,t);let u=Math.max(90,t-90-o*6);re.emoji(n,"\u{1F9CC}",e/2,u,60),re.emoji(n,"\u{1F514}",e/2,70,44,!1),n.fillStyle="rgba(255,255,255,.2)",n.fillRect(30,t-40,e-60,8),n.fillStyle="#30d158",n.fillRect(30,t-40,(e-60)*Math.min(1,o/50),8)},stop(){c()}}}},sg={id:"reaction",title:"Reaction Lights",intro:"Wait for the light to turn green, then press SPACE (or tap). Five rounds. Too early costs points.",thresholds:[20,32,42],run(n,e,t,i,s,r){let a=0,o="wait",l=1+Fn()*2,c=0,u=0,h="Wait for green...",d=()=>{if(o==="wait")u=Math.max(0,u-4),h="Too early! -4",ge.sfx("miss"),f();else if(o==="go"){let x=c*1e3,g=Math.max(1,Math.round(12-x/60));u+=g,h=`${Math.round(x)} ms  +${g}`,re.burst(e/2,t/2,"#30d158",20),ge.sfx("star"),f()}},f=()=>{o="res",l=1.1},p=Jo((x,g)=>{g==="Space"&&d()});return{update(x){if(o==="wait")l-=x,l<=0&&(o="go",c=0);else if(o==="go")c+=x,c>1.5&&(h="Too slow!",f());else if(l-=x,l<=0){if(a++,a>=5)return r(u);o="wait",l=1+Fn()*2.5,h="Wait for green..."}},draw(){Gn(n,e,t,`Round ${Math.min(5,a+1)}/5`,`Score ${u}`);let x=o==="go"?"#30d158":o==="wait"?"#c8102e":"#555555";re.glow(n,e/2,t/2,130,x+"99"),n.fillStyle=x,n.beginPath(),n.arc(e/2,t/2,80,0,7),n.fill(),n.strokeStyle="#fff",n.lineWidth=5,n.stroke(),n.fillStyle="#fff",n.font="600 24px sans-serif",n.textAlign="center",n.fillText(h,e/2,t-60),n.textAlign="left"},click(){d()},stop(){p()}}}},rg={id:"sort",title:"Present Sort",intro:"Press \u2190 for red presents and \u2192 for green presents as they reach the belt end. 30 seconds.",thresholds:[12,22,32],run(n,e,t,i,s,r){let a=30,o=0,l=0,c=[],u=Jo(h=>{let d=h==="arrowright"||h==="d",f=h==="arrowleft"||h==="a";if(!d&&!f)return;let p=c.findIndex(g=>g.x>e/2-60);if(p<0)return;let x=c[p];x.red&&f||!x.red&&d?(o++,re.burst(x.x,t/2,x.red?"#c8102e":"#2b7a3b"),ge.sfx("hit")):(o=Math.max(0,o-1),re.shake(),ge.sfx("miss")),c.splice(p,1)});return{update(h){a-=h,l-=h,l<=0&&(l=.75-i*.04,c.push({x:-30,red:Fn()<.5}));for(let d=c.length-1;d>=0;d--)c[d].x+=(150+i*20)*h,c[d].x>e/2+80&&(o=Math.max(0,o-1),c.splice(d,1));a<=0&&r(o)},draw(){Gn(n,e,t,`Time ${a.toFixed(0)}`,`Sorted ${o}`),n.fillStyle="#333",n.fillRect(0,t/2+24,e/2+80,18),n.fillStyle="rgba(200,16,46,.5)",n.fillRect(30,t-130,150,100),n.fillStyle="rgba(43,122,59,.5)",n.fillRect(e-180,t-130,150,100),n.fillStyle="#fff",n.font="600 18px sans-serif",n.fillText("\u25C0 RED",70,t-70),n.fillText("GREEN \u25B6",e-150,t-70),c.forEach(h=>re.emoji(n,h.red?"\u{1F7E5}":"\u{1F7E9}",h.x,t/2,44,!1))},stop(){u()}}}}});var Ud={};Wg(Ud,{MINIGAMES:()=>aM,carol:()=>cg,cookie:()=>hg,snowball:()=>og,stardash:()=>lg});function sM(n){return{...n,run(e,t,i,s,r,a){let o=n.run(e,t,i,s,r,a),l=performance.now();return{...o,draw(){let c=performance.now(),u=Math.min(.05,(c-l)/1e3);l=c,re.begin(e),o.draw(),re.end(e,t,i,u)}}}}}var _r,og,lg,cg,hg,rM,aM,Fd=ka(()=>{"use strict";Vo();Rh();W0();ag();_r=Math.random,og={id:"snowball",title:"Snowball Alley",intro:"Click targets to throw snowballs. 30 seconds. Gold ones are worth more.",thresholds:[8,16,26],run(n,e,t,i,s,r){let a=30,o=0,l=0,c=[],u=[];return{update(h){a-=h,l-=h,l<=0&&(l=Math.max(.25,.9-i*.1),c.push({x:60+_r()*(e-120),y:60+_r()*(t-140),r:20+_r()*20,life:1.6-i*.1,gold:_r()<.15})),c.forEach(d=>d.life-=h);for(let d=c.length-1;d>=0;d--)c[d].life<=0&&c.splice(d,1);u.forEach(d=>d.t-=h),a<=0&&r(o)},draw(){re.bg(n,e,t),c.forEach(h=>{re.glow(n,h.x,h.y,h.r*1.8,h.gold?"rgba(255,211,90,.55)":"rgba(255,80,100,.35)"),[1,.72,.44].forEach((d,f)=>{n.fillStyle=h.gold?f%2?"#fff4c2":"#ffd35a":f%2?"#fff":"#c8102e",n.beginPath(),n.arc(h.x,h.y,h.r*d,0,7),n.fill()}),n.strokeStyle="#0b1030",n.lineWidth=2,n.beginPath(),n.arc(h.x,h.y,h.r,0,7),n.stroke()}),u.filter(h=>h.t>0).forEach(h=>{n.fillStyle="rgba(255,255,255,.9)";for(let d=0;d<6;d++)n.beginPath(),n.arc(h.x+Math.cos(d*1.05)*(.3-h.t)*70,h.y+Math.sin(d*1.05)*(.3-h.t)*70,6*h.t*3,0,7),n.fill()}),re.hud(n,e,`Time ${a.toFixed(0)}   Score ${o}`)},click(h,d){u.push({x:h,y:d,t:.3});let f=c.findIndex(p=>Math.hypot(p.x-h,p.y-d)<p.r);if(f>=0){let p=c[f].gold;o+=p?3:1,re.burst(h,d,p?"#ffd35a":"#ffffff",p?24:14),re.popup(p?"+3":"+1",h,d-10,p?"#ffd35a":"#fff"),p&&re.flash("#ffd35a"),c.splice(f,1),ge.sfx("hit")}else re.shake(),ge.sfx("miss")},stop(){}}}},lg={id:"stardash",title:"Star Dash",intro:"Steer with A/D or arrows. Collect stars, dodge icicles. 30 seconds.",thresholds:[10,20,32],run(n,e,t,i,s,r){let a=30,o=0,l=e/2,c=0,u=0,h=[];return{update(d){a-=d,u-=d,c-=d;let f=(s.has("d")||s.has("arrowright")?1:0)-(s.has("a")||s.has("arrowleft")?1:0);l=Math.max(20,Math.min(e-20,l+f*360*d)),c<=0&&(c=.35-i*.03,h.push({x:20+_r()*(e-40),y:-10,star:_r()<.6}));for(let p=h.length-1;p>=0;p--){let x=h[p];x.y+=(200+i*30)*d,Math.abs(x.x-l)<26&&Math.abs(x.y-(t-50))<26?(x.star?(o++,re.burst(l,t-50,"#ffd35a"),re.popup("+1",l,t-70,"#ffd35a"),ge.sfx("star")):(o=Math.max(0,o-2),u=.5,re.shake(),re.burst(l,t-50,"#9fe8ff"),ge.sfx("miss")),h.splice(p,1)):x.y>t+20&&h.splice(p,1)}a<=0&&r(o)},draw(){re.bg(n,e,t),h.forEach(d=>{d.star&&re.glow(n,d.x,d.y,26,"rgba(255,225,120,.6)"),re.emoji(n,d.star?"\u2B50":"\u{1F9CA}",d.x,d.y,32,!1)}),re.emoji(n,u>0?"\u{1F635}":"\u{1F6F7}",l,t-40,44),re.hud(n,e,`Time ${a.toFixed(0)}   Stars ${o}`)},stop(){}}}},cg={id:"carol",title:"Carol Duel",intro:"Press the arrow keys (or A S W D) as notes cross the line. Rhythm!",thresholds:[12,24,36],run(n,e,t,i,s,r){let a=0,o=0,l=0,c=["arrowleft","arrowdown","arrowup","arrowright"],u=["a","s","w","d"],h=[];for(let f=0;f<40;f++)h.push({lane:Math.floor(_r()*4),time:2+f*(.8-i*.05),hit:!1});let d=f=>{let p=f.key.toLowerCase(),x=c.indexOf(p);if(x<0&&(x=u.indexOf(p)),x<0)return;let g=h.find(m=>!m.hit&&m.lane===x&&Math.abs(m.time-a)<.22);g?(g.hit=!0,o++,l++,re.burst(e/2-155+x*100,t-80,["#c8102e","#8fe36b","#ffd35a","#9fe8ff"][x],16),re.popup(l>4?`${l}x!`:"Nice",e/2-175+x*100,t-110),ge.note(392*Math.pow(2,[0,2,4,7][x]/12),.2,"triangle",.25)):(l=0,re.shake(),ge.sfx("miss"))};return window.addEventListener("keydown",d),{update(f){a+=f,a>h[h.length-1].time+1&&r(o)},draw(){re.bg(n,e,t);let f=t-80;n.strokeStyle="#ffd35a",n.lineWidth=4,n.beginPath(),n.moveTo(0,f),n.lineTo(e,f),n.stroke(),c.forEach((p,x)=>{n.fillStyle="rgba(255,255,255,.07)",n.fillRect(e/2-200+x*100,0,90,t)}),h.forEach(p=>{if(p.hit)return;let x=f-(p.time-a)*260;if(x<-20||x>t+20)return;let g=["#c8102e","#8fe36b","#ffd35a","#9fe8ff"][p.lane];re.glow(n,e/2-155+p.lane*100,x,38,g+"88"),n.fillStyle=g,n.beginPath(),n.arc(e/2-155+p.lane*100,x,22,0,7),n.fill(),n.strokeStyle="#fff",n.lineWidth=3,n.stroke(),re.emoji(n,["\u25C0","\u25BC","\u25B2","\u25B6"][p.lane],e/2-155+p.lane*100,x,18,!1)}),re.hud(n,e,`Hits ${o}   Combo ${l}`)},stop(){window.removeEventListener("keydown",d)}}}},hg={id:"cookie",title:"Cookie Rush",intro:"Press SPACE when the rolling pin is inside the green zone. Bake 12 cookies.",thresholds:[5,8,11],run(n,e,t,i,s,r){let a=0,o=0,l=0,c="",u=()=>.12-i*.01,h=d=>{if(d.code!=="Space")return;let f=(Math.sin(a)+1)/2;Math.abs(f-.5)<u()?(o++,c="Perfect!",re.burst(e/2,t/2,"#ffd35a",24),re.popup("Perfect!",e/2-50,t/2-40,"#8fe36b"),ge.sfx("star")):(c="Burnt!",re.shake(),re.burst(e/2,t/2,"#552200",14),ge.sfx("miss")),l++,l>=12&&r(o)};return window.addEventListener("keydown",h),{update(d){a+=d*(3+i*.8)},draw(){re.bg(n,e,t);let d=80,f=e-160,p=t/2-20;n.fillStyle="#444",n.fillRect(d,p,f,40),n.fillStyle="#2b7a3b",n.fillRect(d+f*(.5-u()),p,f*u()*2,40);let x=(Math.sin(a)+1)/2;re.emoji(n,"\u{1F956}",d+f*x,p+20,46),re.emoji(n,"\u{1F36A}",e/2,t/2+110,56+Math.min(l,12)*2),re.hud(n,e,`Cookie ${Math.min(l+1,12)}/12   Good ${o}   ${c}`)},stop(){window.removeEventListener("keydown",h)}}}};rM={snowball:og,stardash:lg,carol:cg,cookie:hg,chimes:O0,stacker:B0,fishing:H0,slalom:z0,lanterns:G0,wrap:V0,whack:X0,match:$0,catcher:q0,balance:Y0,maze:J0,pop:j0,lights:Z0,dodge:K0,ttt:Q0,slide:eg,rhyme:tg,cocoa:ng,rope:ig,reaction:sg,sort:rg},aM=Object.fromEntries(Object.entries(rM).map(([n,e])=>[n,sM(e)]))});var uc="188dev";var op=0,Uu=1,lp=2;var go=1,dc=2,ia=3,ks=0,yn=1,Xn=2,hs=0,sa=1,hi=2,Fu=3,Ou=4,cp=5;var rr=100,hp=101,up=102,dp=103,fp=104,pp=200,mp=201,gp=202,xp=203,Bu=204,Hu=205,yp=206,bp=207,vp=208,_p=209,Mp=210,Sp=211,wp=212,Ep=213,Tp=214,Ul=0,Fl=1,Ol=2,$r=3,Bl=4,Hl=5,zl=6,Gl=7,zu=0,Ap=1,Rp=2,$i=0,xo=1,yo=2,bo=3,ar=4,Gu=5,vo=6,_o=7;var Vu=300,or=301,ra=302,fc=303,pc=304,Cs=1e3,Bi=1001,Vl=1002,En=1003,Cp=1004;var Mo=1005;var Hn=1006,mc=1007;var us=1008;var $n=1009,Wu=1010,Xu=1011,aa=1012,gc=1013,Ri=1014,ui=1015,Tn=1016,xc=1017,yc=1018,lr=1020,$u=35902,qu=35899,Yu=1021,Ju=1022,Ci=1023,os=1026,ds=1027,bc=1028,vc=1029,Ns=1030,_c=1031;var Mc=1033,So=33776,wo=33777,Eo=33778,To=33779,Sc=35840,wc=35841,Ec=35842,Tc=35843,Ac=36196,Rc=37492,Cc=37496,Pc=37488,Ic=37489,Ao=37490,Lc=37491,Dc=37808,kc=37809,Nc=37810,Uc=37811,Fc=37812,Oc=37813,Bc=37814,Hc=37815,zc=37816,Gc=37817,Vc=37818,Wc=37819,Xc=37820,$c=37821,qc=36492,Yc=36494,Jc=36495,jc=36283,Zc=36284,Ro=36285,Kc=36286;var Ga=2300,Wl=2301,kl=2302,Au=2303,Ru=2400,Cu=2401,Pu=2402;var Pp=3200;var Qc=0,Ip=1,fs="",Bn="srgb",Va="srgb-linear",Wa="linear",At="srgb";var Nl=7680;var Lp=519,Dp=512,kp=513,Np=514,ju=515,Up=516,Fp=517,Zu=518,Ku=519,Op=35044;var Qu="300 es",li=2e3,qr=2001;function Xg(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var $g={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&($g.Float16Array=Float16Array);function qg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Xa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Bp(){let n=Xa("canvas");return n.style.display="block",n}var Lf={},Yr=null;function ed(...n){let e="THREE."+n.shift();Yr?Yr("log",e,...n):console.log(e,...n)}function Hp(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ye(...n){n=Hp(n);let e="THREE."+n.shift();if(Yr)Yr("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function nt(...n){n=Hp(n);let e="THREE."+n.shift();if(Yr)Yr("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function tr(...n){let e=n.join(" ");e in Lf||(Lf[e]=!0,Ye(...n))}function zp(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Gp={[Ul]:Ul,[Ol]:zl,[Bl]:Bl,[$r]:Hl,[Fl]:Fl,[zl]:Ol,[Gl]:Gl,[Hl]:$r},Hi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var su=Math.PI/180,Xl=180/Math.PI;function Co(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Dn[n&255]+Dn[n>>8&255]+Dn[n>>16&255]+Dn[n>>24&255]+"-"+Dn[e&255]+Dn[e>>8&255]+"-"+Dn[e>>16&15|64]+Dn[e>>24&255]+"-"+Dn[t&63|128]+Dn[t>>8&255]+"-"+Dn[t>>16&255]+Dn[t>>24&255]+Dn[i&255]+Dn[i>>8&255]+Dn[i>>16&255]+Dn[i>>24&255]).toLowerCase()}function ht(n,e,t){return Math.max(e,Math.min(t,n))}function Yg(n,e){return(n%e+e)%e}function ru(n,e,t){return(1-t)*n+t*e}function Vp(n){return Math.pow(2,Math.floor(Math.log2(n)))}function td(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Jg(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=td(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function jg(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=td(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Be=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ht(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ht(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Wn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],h=i[s+3],d=r[a+0],f=r[a+1],p=r[a+2],x=r[a+3];if(h!==x||l!==d||c!==f||u!==p){let g=l*d+c*f+u*p+h*x;g<0&&(d=-d,f=-f,p=-p,x=-x,g=-g);let m=1-o;if(g<.9995){let y=Math.acos(g),M=Math.sin(y);m=Math.sin(m*y)/M,o=Math.sin(o*y)/M,l=l*m+d*o,c=c*m+f*o,u=u*m+p*o,h=h*m+x*o}else{l=l*m+d*o,c=c*m+f*o,u=u*m+p*o,h=h*m+x*o;let y=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=y,c*=y,u*=y,h*=y}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],h=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return e[t]=o*p+u*h+l*f-c*d,e[t+1]=l*p+u*d+c*h-o*f,e[t+2]=c*p+u*f+o*d-l*h,e[t+3]=u*p-o*h-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),h=o(r/2),d=l(i/2),f=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=d*u*h+c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h-d*f*p;break;case"YXZ":this._x=d*u*h+c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h+d*f*p;break;case"ZXY":this._x=d*u*h-c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h-d*f*p;break;case"ZYX":this._x=d*u*h-c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h+d*f*p;break;case"YZX":this._x=d*u*h+c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h-d*f*p;break;case"XZY":this._x=d*u*h-c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h+d*f*p;break;default:Ye("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=i+o+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>h){let f=2*Math.sqrt(1+i-o-h);this._w=(u-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>h){let f=2*Math.sqrt(1+o-i-h);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+h-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ht(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Df.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Df.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),u=2*(o*t-r*s),h=2*(r*i-a*t);return this.x=t+l*c+a*h-o*u,this.y=i+l*u+o*c-r*h,this.z=s+l*h+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ht(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return au.copy(this).projectOnVector(e),this.sub(au)}reflect(e){return this.sub(au.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ht(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},au=new I,Df=new Wn,it=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],h=i[7],d=i[2],f=i[5],p=i[8],x=s[0],g=s[3],m=s[6],y=s[1],M=s[4],v=s[7],_=s[2],S=s[5],b=s[8];return r[0]=a*x+o*y+l*_,r[3]=a*g+o*M+l*S,r[6]=a*m+o*v+l*b,r[1]=c*x+u*y+h*_,r[4]=c*g+u*M+h*S,r[7]=c*m+u*v+h*b,r[2]=d*x+f*y+p*_,r[5]=d*g+f*M+p*S,r[8]=d*m+f*v+p*b,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,d=o*l-u*r,f=c*r-a*l,p=t*h+i*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=h*x,e[1]=(s*c-u*i)*x,e[2]=(o*i-s*a)*x,e[3]=d*x,e[4]=(u*t-s*l)*x,e[5]=(s*r-o*t)*x,e[6]=f*x,e[7]=(i*l-c*t)*x,e[8]=(a*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return tr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ou.makeScale(e,t)),this}rotate(e){return tr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ou.makeRotation(-e)),this}translate(e,t){return tr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ou.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ou=new it,kf=new it().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Nf=new it().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Zg(){let n={enabled:!0,workingColorSpace:Va,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===At&&(s.r=as(s.r),s.g=as(s.g),s.b=as(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===At&&(s.r=Xr(s.r),s.g=Xr(s.g),s.b=Xr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===fs?Wa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Va]:{primaries:e,whitePoint:i,transfer:Wa,toXYZ:kf,fromXYZ:Nf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Bn},outputColorSpaceConfig:{drawingBufferColorSpace:Bn}},[Bn]:{primaries:e,whitePoint:i,transfer:At,toXYZ:kf,fromXYZ:Nf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Bn}}}),n}var ct=Zg();function as(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Xr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ir,$l=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ir===void 0&&(Ir=Xa("canvas")),Ir.width=e.width,Ir.height=e.height;let s=Ir.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Ir}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Xa("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=as(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(as(t[i]/255)*255):t[i]=as(t[i]);return{data:t,width:e.width,height:e.height}}else return Ye("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Kg=0,Jr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Kg++}),this.uuid=Co(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(lu(s[a].image)):r.push(lu(s[a]))}else r=lu(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function lu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?$l.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ye("Texture: Unable to serialize Texture."),{})}var Qg=0,cu=new I,zn=class n extends Hi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Bi,s=Bi,r=Hn,a=us,o=Ci,l=$n,c=n.DEFAULT_ANISOTROPY,u=fs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qg++}),this.uuid=Co(),this.name="",this.source=new Jr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Be(0,0),this.repeat=new Be(1,1),this.center=new Be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new it,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(cu).x}get height(){return this.source.getSize(cu).y}get depth(){return this.source.getSize(cu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Ye(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ye(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Vu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Cs:e.x=e.x-Math.floor(e.x);break;case Bi:e.x=e.x<0?0:1;break;case Vl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Cs:e.y=e.y-Math.floor(e.y);break;case Bi:e.y=e.y<0?0:1;break;case Vl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};zn.DEFAULT_IMAGE=null;zn.DEFAULT_MAPPING=Vu;zn.DEFAULT_ANISOTROPY=1;var Vt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ht(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,v=(f+1)/2,_=(m+1)/2,S=(u+d)/4,b=(h+x)/4,E=(p+g)/4;return M>v&&M>_?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=S/i,r=b/i):v>_?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=S/s,r=E/s):_<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(_),i=b/r,s=E/r),this.set(i,s,r,t),this}let y=Math.sqrt((g-p)*(g-p)+(h-x)*(h-x)+(d-u)*(d-u));return Math.abs(y)<.001&&(y=1),this.x=(g-p)/y,this.y=(h-x)/y,this.z=(d-u)/y,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this.w=ht(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this.w=ht(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ht(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ql=class extends Hi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Hn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Vt(0,0,e,t),this.scissorTest=!1,this.viewport=new Vt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new zn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Hn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++){let a=this.textures[s],o=a.images?a.images[0]:a.image;o.width=e,o.height=t,o.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=o.depth>1)}this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Jr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},mn=class extends ql{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},$a=class extends zn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=En,this.minFilter=En,this.wrapR=Bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Yl=class extends zn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=En,this.minFilter=En,this.wrapR=Bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Et=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,a,o,l,c,u,h,d,f,p,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,u,h,d,f,p,x,g)}set(e,t,i,s,r,a,o,l,c,u,h,d,f,p,x,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=d,m[3]=f,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Lr.setFromMatrixColumn(e,0).length(),r=1/Lr.setFromMatrixColumn(e,1).length(),a=1/Lr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=a*u,f=a*h,p=o*u,x=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+p*c,t[5]=d-x*c,t[9]=-o*l,t[2]=x-d*c,t[6]=p+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*u,f=l*h,p=c*u,x=c*h;t[0]=d+x*o,t[4]=p*o-f,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=f*o-p,t[6]=x+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*u,f=l*h,p=c*u,x=c*h;t[0]=d-x*o,t[4]=-a*h,t[8]=p+f*o,t[1]=f+p*o,t[5]=a*u,t[9]=x-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*u,f=a*h,p=o*u,x=o*h;t[0]=l*u,t[4]=p*c-f,t[8]=d*c+x,t[1]=l*h,t[5]=x*c+d,t[9]=f*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,p=o*l,x=o*c;t[0]=l*u,t[4]=x-d*h,t[8]=p*h+f,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=f*h+p,t[10]=d-x*h}else if(e.order==="XZY"){let d=a*l,f=a*c,p=o*l,x=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+x,t[5]=a*u,t[9]=f*h-p,t[2]=p*h-f,t[6]=o*u,t[10]=x*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ex,e,tx)}lookAt(e,t,i){let s=this.elements;return jn.subVectors(e,t),jn.lengthSq()===0&&(jn.z=1),jn.normalize(),ws.crossVectors(i,jn),ws.lengthSq()===0&&(Math.abs(i.z)===1?jn.x+=1e-4:jn.z+=1e-4,jn.normalize(),ws.crossVectors(i,jn)),ws.normalize(),ll.crossVectors(jn,ws),s[0]=ws.x,s[4]=ll.x,s[8]=jn.x,s[1]=ws.y,s[5]=ll.y,s[9]=jn.y,s[2]=ws.z,s[6]=ll.z,s[10]=jn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],h=i[5],d=i[9],f=i[13],p=i[2],x=i[6],g=i[10],m=i[14],y=i[3],M=i[7],v=i[11],_=i[15],S=s[0],b=s[4],E=s[8],P=s[12],A=s[1],U=s[5],B=s[9],D=s[13],H=s[2],W=s[6],Q=s[10],Y=s[14],F=s[3],k=s[7],J=s[11],z=s[15];return r[0]=a*S+o*A+l*H+c*F,r[4]=a*b+o*U+l*W+c*k,r[8]=a*E+o*B+l*Q+c*J,r[12]=a*P+o*D+l*Y+c*z,r[1]=u*S+h*A+d*H+f*F,r[5]=u*b+h*U+d*W+f*k,r[9]=u*E+h*B+d*Q+f*J,r[13]=u*P+h*D+d*Y+f*z,r[2]=p*S+x*A+g*H+m*F,r[6]=p*b+x*U+g*W+m*k,r[10]=p*E+x*B+g*Q+m*J,r[14]=p*P+x*D+g*Y+m*z,r[3]=y*S+M*A+v*H+_*F,r[7]=y*b+M*U+v*W+_*k,r[11]=y*E+M*B+v*Q+_*J,r[15]=y*P+M*D+v*Y+_*z,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],f=e[14],p=e[3],x=e[7],g=e[11],m=e[15],y=l*f-c*d,M=o*f-c*h,v=o*d-l*h,_=a*f-c*u,S=a*d-l*u,b=a*h-o*u;return t*(x*y-g*M+m*v)-i*(p*y-g*_+m*S)+s*(p*M-x*_+m*b)-r*(p*v-x*S+g*b)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-i*(r*u-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],f=e[11],p=e[12],x=e[13],g=e[14],m=e[15],y=t*o-i*a,M=t*l-s*a,v=t*c-r*a,_=i*l-s*o,S=i*c-r*o,b=s*c-r*l,E=u*x-h*p,P=u*g-d*p,A=u*m-f*p,U=h*g-d*x,B=h*m-f*x,D=d*m-f*g,H=y*D-M*B+v*U+_*A-S*P+b*E;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/H;return e[0]=(o*D-l*B+c*U)*W,e[1]=(s*B-i*D-r*U)*W,e[2]=(x*b-g*S+m*_)*W,e[3]=(d*S-h*b-f*_)*W,e[4]=(l*A-a*D-c*P)*W,e[5]=(t*D-s*A+r*P)*W,e[6]=(g*v-p*b-m*M)*W,e[7]=(u*b-d*v+f*M)*W,e[8]=(a*B-o*A+c*E)*W,e[9]=(i*A-t*B-r*E)*W,e[10]=(p*S-x*v+m*y)*W,e[11]=(h*v-u*S-f*y)*W,e[12]=(o*P-a*U-l*E)*W,e[13]=(t*U-i*P+s*E)*W,e[14]=(x*M-p*_-g*y)*W,e[15]=(u*_-h*M+d*y)*W,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,h=o+o,d=r*c,f=r*u,p=r*h,x=a*u,g=a*h,m=o*h,y=l*c,M=l*u,v=l*h,_=i.x,S=i.y,b=i.z;return s[0]=(1-(x+m))*_,s[1]=(f+v)*_,s[2]=(p-M)*_,s[3]=0,s[4]=(f-v)*S,s[5]=(1-(d+m))*S,s[6]=(g+y)*S,s[7]=0,s[8]=(p+M)*b,s[9]=(g-y)*b,s[10]=(1-(d+x))*b,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=Lr.set(s[0],s[1],s[2]).length(),o=Lr.set(s[4],s[5],s[6]).length(),l=Lr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Mi.copy(this);let c=1/a,u=1/o,h=1/l;return Mi.elements[0]*=c,Mi.elements[1]*=c,Mi.elements[2]*=c,Mi.elements[4]*=u,Mi.elements[5]*=u,Mi.elements[6]*=u,Mi.elements[8]*=h,Mi.elements[9]*=h,Mi.elements[10]*=h,t.setFromRotationMatrix(Mi),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=li,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(i-s),d=(t+e)/(t-e),f=(i+s)/(i-s),p,x;if(l)p=r/(a-r),x=a*r/(a-r);else if(o===li)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===qr)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=li,l=!1){let c=this.elements,u=2/(t-e),h=2/(i-s),d=-(t+e)/(t-e),f=-(i+s)/(i-s),p,x;if(l)p=1/(a-r),x=a/(a-r);else if(o===li)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===qr)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Lr=new I,Mi=new Et,ex=new I(0,0,0),tx=new I(1,1,1),ws=new I,ll=new I,jn=new I,Uf=new Et,Ff=new Wn,Kn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ht(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ht(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ht(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ht(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Ye("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Uf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Uf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ff.setFromEuler(this),this.setFromQuaternion(Ff,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Kn.DEFAULT_ORDER="XYZ";var qa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},nx=0,Of=new I,Dr=new Wn,ts=new Et,cl=new I,Na=new I,ix=new I,sx=new Wn,Bf=new I(1,0,0),Hf=new I(0,1,0),zf=new I(0,0,1),Gf={type:"added"},rx={type:"removed"},kr={type:"childadded",child:null},hu={type:"childremoved",child:null},Kt=class n extends Hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:nx++}),this.uuid=Co(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new I,t=new Kn,i=new Wn,s=new I(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Et},normalMatrix:{value:new it}}),this.matrix=new Et,this.matrixWorld=new Et,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Dr.setFromAxisAngle(e,t),this.quaternion.multiply(Dr),this}rotateOnWorldAxis(e,t){return Dr.setFromAxisAngle(e,t),this.quaternion.premultiply(Dr),this}rotateX(e){return this.rotateOnAxis(Bf,e)}rotateY(e){return this.rotateOnAxis(Hf,e)}rotateZ(e){return this.rotateOnAxis(zf,e)}translateOnAxis(e,t){return Of.copy(e).applyQuaternion(this.quaternion),this.position.add(Of.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Bf,e)}translateY(e){return this.translateOnAxis(Hf,e)}translateZ(e){return this.translateOnAxis(zf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ts.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?cl.copy(e):cl.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Na.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ts.lookAt(Na,cl,this.up):ts.lookAt(cl,Na,this.up),this.quaternion.setFromRotationMatrix(ts),s&&(ts.extractRotation(s.matrixWorld),Dr.setFromRotationMatrix(ts),this.quaternion.premultiply(Dr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(nt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Gf),kr.child=e,this.dispatchEvent(kr),kr.child=null):nt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(rx),hu.child=e,this.dispatchEvent(hu),hu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ts.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ts.multiply(e.parent.matrixWorld)),e.applyMatrix4(ts),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Gf),kr.child=e,this.dispatchEvent(kr),kr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Na,e,ix),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Na,sx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),d=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Kt.DEFAULT_UP=new I(0,1,0);Kt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ne=class extends Kt{constructor(){super(),this.isGroup=!0,this.type="Group"}},ax={type:"move"},jr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ne,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ne,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ne,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,i),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ax)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Ne;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Wp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Si={h:0,s:0,l:0},js={h:0,s:0,l:0};function uu(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Se=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Bn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=ct.workingColorSpace){return this.r=e,this.g=t,this.b=i,ct.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=ct.workingColorSpace){if(e=Yg(e,1),t=ht(t,0,1),i=ht(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=uu(a,r,e+1/3),this.g=uu(a,r,e),this.b=uu(a,r,e-1/3)}return ct.colorSpaceToWorking(this,s),this}setStyle(e,t=Bn){function i(r){r!==void 0&&parseFloat(r)<1&&Ye("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ye("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ye("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Bn){let i=Wp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ye("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=as(e.r),this.g=as(e.g),this.b=as(e.b),this}copyLinearToSRGB(e){return this.r=Xr(e.r),this.g=Xr(e.g),this.b=Xr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Bn){return ct.workingToColorSpace(kn.copy(this),e),Math.round(ht(kn.r*255,0,255))*65536+Math.round(ht(kn.g*255,0,255))*256+Math.round(ht(kn.b*255,0,255))}getHexString(e=Bn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ct.workingColorSpace){ct.workingToColorSpace(kn.copy(this),t);let i=kn.r,s=kn.g,r=kn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ct.workingColorSpace){return ct.workingToColorSpace(kn.copy(this),t),e.r=kn.r,e.g=kn.g,e.b=kn.b,e}getStyle(e=Bn){ct.workingToColorSpace(kn.copy(this),e);let t=kn.r,i=kn.g,s=kn.b;return e!==Bn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Si),this.setHSL(Si.h+e,Si.s+t,Si.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Si),e.getHSL(js),Si.s===0&&(Si.h=js.h),js.s===0&&(js.h=Si.h);let i=ru(Si.h,js.h,t),s=ru(Si.s,js.s,t),r=ru(Si.l,js.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},kn=new Se;Se.NAMES=Wp;var Ya=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Se(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ja=class extends Kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Kn,this.environmentIntensity=1,this.environmentRotation=new Kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},wi=new I,ns=new I,du=new I,is=new I,Nr=new I,Ur=new I,Vf=new I,fu=new I,pu=new I,mu=new I,gu=new Vt,xu=new Vt,yu=new Vt,Rs=class n{constructor(e=new I,t=new I,i=new I){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),wi.subVectors(e,t),s.cross(wi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){wi.subVectors(s,t),ns.subVectors(i,t),du.subVectors(e,t);let a=wi.dot(wi),o=wi.dot(ns),l=wi.dot(du),c=ns.dot(ns),u=ns.dot(du),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(c*l-o*u)*d,p=(a*u-o*l)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,is)===null?!1:is.x>=0&&is.y>=0&&is.x+is.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,is)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,is.x),l.addScaledVector(a,is.y),l.addScaledVector(o,is.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return gu.setScalar(0),xu.setScalar(0),yu.setScalar(0),gu.fromBufferAttribute(e,t),xu.fromBufferAttribute(e,i),yu.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(gu,r.x),a.addScaledVector(xu,r.y),a.addScaledVector(yu,r.z),a}static isFrontFacing(e,t,i,s){return wi.subVectors(i,t),ns.subVectors(e,t),wi.cross(ns).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return wi.subVectors(this.c,this.b),ns.subVectors(this.a,this.b),wi.cross(ns).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Nr.subVectors(s,i),Ur.subVectors(r,i),fu.subVectors(e,i);let l=Nr.dot(fu),c=Ur.dot(fu);if(l<=0&&c<=0)return t.copy(i);pu.subVectors(e,s);let u=Nr.dot(pu),h=Ur.dot(pu);if(u>=0&&h<=u)return t.copy(s);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(i).addScaledVector(Nr,a);mu.subVectors(e,r);let f=Nr.dot(mu),p=Ur.dot(mu);if(p>=0&&f<=p)return t.copy(r);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(i).addScaledVector(Ur,o);let g=u*p-f*h;if(g<=0&&h-u>=0&&f-p>=0)return Vf.subVectors(r,s),o=(h-u)/(h-u+(f-p)),t.copy(s).addScaledVector(Vf,o);let m=1/(g+x+d);return a=x*m,o=d*m,t.copy(i).addScaledVector(Nr,a).addScaledVector(Ur,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},zi=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ei.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ei.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Ei.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ei):Ei.fromBufferAttribute(r,a),Ei.applyMatrix4(e.matrixWorld),this.expandByPoint(Ei);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),hl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),hl.copy(i.boundingBox)),hl.applyMatrix4(e.matrixWorld),this.union(hl)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Ei),Ei.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ua),ul.subVectors(this.max,Ua),Fr.subVectors(e.a,Ua),Or.subVectors(e.b,Ua),Br.subVectors(e.c,Ua),Es.subVectors(Or,Fr),Ts.subVectors(Br,Or),Zs.subVectors(Fr,Br);let t=[0,-Es.z,Es.y,0,-Ts.z,Ts.y,0,-Zs.z,Zs.y,Es.z,0,-Es.x,Ts.z,0,-Ts.x,Zs.z,0,-Zs.x,-Es.y,Es.x,0,-Ts.y,Ts.x,0,-Zs.y,Zs.x,0];return!bu(t,Fr,Or,Br,ul)||(t=[1,0,0,0,1,0,0,0,1],!bu(t,Fr,Or,Br,ul))?!1:(dl.crossVectors(Es,Ts),t=[dl.x,dl.y,dl.z],bu(t,Fr,Or,Br,ul))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ei).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ei).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ss[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ss[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ss[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ss[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ss[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ss[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ss[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ss[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ss),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ss=[new I,new I,new I,new I,new I,new I,new I,new I],Ei=new I,hl=new zi,Fr=new I,Or=new I,Br=new I,Es=new I,Ts=new I,Zs=new I,Ua=new I,ul=new I,dl=new I,Ks=new I;function bu(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Ks.fromArray(n,r);let o=s.x*Math.abs(Ks.x)+s.y*Math.abs(Ks.y)+s.z*Math.abs(Ks.z),l=e.dot(Ks),c=t.dot(Ks),u=i.dot(Ks);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var ln=new I,fl=new Be,ox=0,$t=class extends Hi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ox++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Op,this.updateRanges=[],this.gpuType=ui,this.version=0,this._normalizationScale=e!==void 0?td(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)fl.fromBufferAttribute(this,t),fl.applyMatrix3(e),this.setXY(t,fl.x,fl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)ln.fromBufferAttribute(this,t),ln.applyMatrix3(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)ln.fromBufferAttribute(this,t),ln.applyMatrix4(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)ln.fromBufferAttribute(this,t),ln.applyNormalMatrix(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)ln.fromBufferAttribute(this,t),ln.transformDirection(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Jg(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):jg(e,this.array)}};var ja=class extends $t{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Za=class extends $t{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var rt=class extends $t{constructor(e,t,i){super(new Float32Array(e),t,i)}},lx=new zi,Fa=new I,vu=new I,Gi=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):lx.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Fa.subVectors(e,this.center);let t=Fa.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Fa,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(vu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Fa.copy(e.center).add(vu)),this.expandByPoint(Fa.copy(e.center).sub(vu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},cx=0,oi=new Et,_u=new Kt,Hr=new I,Zn=new zi,Oa=new zi,Fi=new I,pl=new I,ml=new I,Ct=class n extends Hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cx++}),this.uuid=Co(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Xg(e)?Za:ja)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new it().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return oi.makeRotationFromQuaternion(e),this.applyMatrix4(oi),this}rotateX(e){return oi.makeRotationX(e),this.applyMatrix4(oi),this}rotateY(e){return oi.makeRotationY(e),this.applyMatrix4(oi),this}rotateZ(e){return oi.makeRotationZ(e),this.applyMatrix4(oi),this}translate(e,t,i){return oi.makeTranslation(e,t,i),this.applyMatrix4(oi),this}scale(e,t,i){return oi.makeScale(e,t,i),this.applyMatrix4(oi),this}lookAt(e){return _u.lookAt(e),_u.updateMatrix(),this.applyMatrix4(_u.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hr).negate(),this.translate(Hr.x,Hr.y,Hr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new rt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ye("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Zn.setFromBufferAttribute(r),this.morphTargetsRelative?(pl.addVectors(this.boundingBox.min,Zn.min),ml.addVectors(this.boundingBox.max,Zn.max),this.boundingBox.expandByPoint(pl),this.boundingBox.expandByPoint(ml)):(this.boundingBox.expandByPoint(Zn.min),this.boundingBox.expandByPoint(Zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&nt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Gi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){let i=this.boundingSphere.center;if(Zn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Oa.setFromBufferAttribute(o),this.morphTargetsRelative?(pl.addVectors(Zn.min,Oa.min),ml.addVectors(Zn.max,Oa.max),Zn.expandByPoint(pl),Zn.expandByPoint(ml)):(Zn.expandByPoint(Oa.min),Zn.expandByPoint(Oa.max))}Zn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Fi.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Fi));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Fi.fromBufferAttribute(o,c),l&&(Hr.fromBufferAttribute(e,c),Fi.add(Hr)),s=Math.max(s,i.distanceToSquared(Fi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&nt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){nt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new $t(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let P=0;P<i.count;P++)o[P]=new I,l[P]=new I;let u=new I,h=new I,d=new I,f=new Be,p=new Be,x=new Be,g=new I,m=new I;function y(P,A,U){c[P]=c[A]=c[U]=1,u.fromBufferAttribute(i,P),h.fromBufferAttribute(i,A),d.fromBufferAttribute(i,U),f.fromBufferAttribute(r,P),p.fromBufferAttribute(r,A),x.fromBufferAttribute(r,U),h.sub(u),d.sub(u),p.sub(f),x.sub(f);let B=1/(p.x*x.y-x.x*p.y);isFinite(B)&&(g.copy(h).multiplyScalar(x.y).addScaledVector(d,-p.y).multiplyScalar(B),m.copy(d).multiplyScalar(p.x).addScaledVector(h,-x.x).multiplyScalar(B),o[P].add(g),o[A].add(g),o[U].add(g),l[P].add(m),l[A].add(m),l[U].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let P=0,A=M.length;P<A;++P){let U=M[P],B=U.start,D=U.count;for(let H=B,W=Math.min(e.count,B+D);H<W;H+=3)y(e.getX(H+0),e.getX(H+1),e.getX(H+2))}let v=new I,_=new I,S=new I,b=new I;function E(P){S.fromBufferAttribute(s,P),b.copy(S);let A=o[P];v.copy(A),v.sub(S.multiplyScalar(S.dot(A))).normalize(),v.lengthSq()===0&&(Math.abs(b.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(b,v).normalize()),_.crossVectors(b,A);let B=_.dot(l[P])<0?-1:1;a.setXYZW(P,v.x,v.y,v.z,B)}for(let P=0,A=i.count;P<A;++P)c[P]&&E(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new $t(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new I,r=new I,a=new I,o=new I,l=new I,c=new I,u=new I,h=new I;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),x=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,g),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),o.add(u),l.add(u),c.add(u),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Fi.fromBufferAttribute(e,t),Fi.normalize(),e.setXYZ(t,Fi.x,Fi.y,Fi.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,h=o.normalized,d=new c.constructor(l.length*u),f=0,p=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*u;for(let m=0;m<u;m++)d[p++]=c[f++]}return new $t(d,u,h)}if(this.index===null)return Ye("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=e(d,i);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Mu=new I,hx=new I,ux=new it,Ti=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Mu.subVectors(i,t).cross(hx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Mu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||ux.getNormalMatrix(e),s=this.coplanarPoint(Mu).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},dx=0,Vi=class extends Hi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:dx++}),this.uuid=Co(),this.name="",this.type="Material",this.blending=sa,this.side=ks,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Bu,this.blendDst=Hu,this.blendEquation=rr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Se(0,0,0),this.blendAlpha=0,this.depthFunc=$r,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Lp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Nl,this.stencilZFail=Nl,this.stencilZPass=Nl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ye(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ye(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Se().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Ti().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Be().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Be().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var rs=new I,Su=new I,gl=new I,xl=new I,Zr=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,rs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=rs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(rs.copy(this.origin).addScaledVector(this.direction,t),rs.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Su.copy(e).add(t).multiplyScalar(.5),gl.copy(t).sub(e).normalize(),xl.copy(this.origin).sub(Su);let r=e.distanceTo(t)*.5,a=-this.direction.dot(gl),o=xl.dot(this.direction),l=-xl.dot(gl),c=xl.lengthSq(),u=Math.abs(1-a*a),h,d,f,p;if(u>0)if(h=a*l-o,d=a*o-l,p=r*u,h>=0)if(d>=-p)if(d<=p){let x=1/u;h*=x,d*=x,f=h*(h+a*d+2*o)+d*(a*h+d+2*l)+c}else d=r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;else d<=-p?(h=Math.max(0,-(-a*r+o)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=p?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(a*r+o)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=a>0?-r:r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Su).addScaledVector(gl,d),f}intersectSphere(e,t){if(e.radius<0)return null;rs.subVectors(e.center,this.origin);let i=rs.dot(this.direction),s=rs.dot(rs)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,rs)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,h=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,x=t.y-a.y,g=t.z-a.z,m=i.x-a.x,y=i.y-a.y,M=i.z-a.z,v=Math.abs(l),_=Math.abs(c),S=Math.abs(u),b,E,P,A,U,B,D,H,W,Q,Y,F;if(v>=_&&v>=S?(P=l,B=h,W=p,F=m,l>=0?(b=c,E=u,A=d,U=f,D=x,H=g,Q=y,Y=M):(b=u,E=c,A=f,U=d,D=g,H=x,Q=M,Y=y)):_>=S?(P=c,B=d,W=x,F=y,c>=0?(b=u,E=l,A=f,U=h,D=g,H=p,Q=M,Y=m):(b=l,E=u,A=h,U=f,D=p,H=g,Q=m,Y=M)):(P=u,B=f,W=g,F=M,u>=0?(b=l,E=c,A=h,U=d,D=p,H=x,Q=m,Y=y):(b=c,E=l,A=d,U=h,D=x,H=p,Q=y,Y=m)),P===0)return null;let k=b/P,J=E/P,z=1/P,K=A-k*B,Ee=U-J*B,V=D-k*W,ue=H-J*W,Ae=Q-k*F,Le=Y-J*F,me=Ae*ue-Le*V,Ke=K*Le-Ee*Ae,Xt=V*Ee-ue*K;if(s){if(me<0||Ke<0||Xt<0)return null}else if((me<0||Ke<0||Xt<0)&&(me>0||Ke>0||Xt>0))return null;let qe=me+Ke+Xt;if(qe===0)return null;let ae=z*(me*B+Ke*W+Xt*F);return(qe>0?ae<0:ae>0)?null:this.at(ae/qe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},qt=class extends Vi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.combine=zu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Wf=new Et,Qs=new Zr,yl=new Gi,Xf=new I,bl=new I,vl=new I,_l=new I,wu=new I,Ml=new I,$f=new I,Sl=new I,fe=class extends Kt{constructor(e=new Ct,t=new qt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Ml.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],h=r[l];u!==0&&(wu.fromBufferAttribute(h,e),a?Ml.addScaledVector(wu,u):Ml.addScaledVector(wu.sub(t),u))}t.add(Ml)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),yl.copy(i.boundingSphere),yl.applyMatrix4(r),Qs.copy(e.ray).recast(e.near),!(yl.containsPoint(Qs.origin)===!1&&(Qs.intersectSphere(yl,Xf)===null||Qs.origin.distanceToSquared(Xf)>(e.far-e.near)**2))&&(Wf.copy(r).invert(),Qs.copy(e.ray).applyMatrix4(Wf),!(i.boundingBox!==null&&Qs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Qs)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){let g=d[p],m=a[g.materialIndex],y=Math.max(g.start,f.start),M=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let v=y,_=M;v<_;v+=3){let S=o.getX(v),b=o.getX(v+1),E=o.getX(v+2);s=wl(this,m,e,i,c,u,h,S,b,E),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let y=o.getX(g),M=o.getX(g+1),v=o.getX(g+2);s=wl(this,a,e,i,c,u,h,y,M,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){let g=d[p],m=a[g.materialIndex],y=Math.max(g.start,f.start),M=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let v=y,_=M;v<_;v+=3){let S=v,b=v+1,E=v+2;s=wl(this,m,e,i,c,u,h,S,b,E),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let y=g,M=g+1,v=g+2;s=wl(this,a,e,i,c,u,h,y,M,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function fx(n,e,t,i,s,r,a,o){let l;if(e.side===yn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===ks,o),l===null)return null;Sl.copy(o),Sl.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Sl);return c<t.near||c>t.far?null:{distance:c,point:Sl.clone(),object:n}}function wl(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,bl),n.getVertexPosition(l,vl),n.getVertexPosition(c,_l);let u=fx(n,e,t,i,bl,vl,_l,$f);if(u){let h=new I;Rs.getBarycoord($f,bl,vl,_l,h),s&&(u.uv=Rs.getInterpolatedAttribute(s,o,l,c,h,new Be)),r&&(u.uv1=Rs.getInterpolatedAttribute(r,o,l,c,h,new Be)),a&&(u.normal=Rs.getInterpolatedAttribute(a,o,l,c,h,new I),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new I,materialIndex:0};Rs.getNormal(bl,vl,_l,d.normal),u.face=d,u.barycoord=h}return u}var Ka=class extends zn{constructor(e=null,t=1,i=1,s,r,a,o,l,c=En,u=En,h,d){super(null,a,o,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Qa=class extends $t{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},zr=new Et,qf=new Et,El=[],Yf=new zi,px=new Et,Ba=new fe,Ha=new Gi,Qn=class extends fe{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Qa(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,px)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new zi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,zr),Yf.copy(e.boundingBox).applyMatrix4(zr),this.boundingBox.union(Yf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Gi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,zr),Ha.copy(e.boundingSphere).applyMatrix4(zr),this.boundingSphere.union(Ha)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Ba.geometry=this.geometry,Ba.material=this.material,Ba.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ha.copy(this.boundingSphere),Ha.applyMatrix4(i),e.ray.intersectsSphere(Ha)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,zr),qf.multiplyMatrices(i,zr),Ba.matrixWorld=qf,Ba.raycast(e,El);for(let a=0,o=El.length;a<o;a++){let l=El[a];l.instanceId=r,l.object=this,t.push(l)}El.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Qa(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ka(new Float32Array(s*this.count),s,this.count,bc,ui));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},er=new Gi,mx=new Be(.5,.5),Tl=new I,Ps=class{constructor(e=new Ti,t=new Ti,i=new Ti,s=new Ti,r=new Ti,a=new Ti){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=li,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],f=r[7],p=r[8],x=r[9],g=r[10],m=r[11],y=r[12],M=r[13],v=r[14],_=r[15];if(s[0].setComponents(c-a,f-u,m-p,_-y).normalize(),s[1].setComponents(c+a,f+u,m+p,_+y).normalize(),s[2].setComponents(c+o,f+h,m+x,_+M).normalize(),s[3].setComponents(c-o,f-h,m-x,_-M).normalize(),i)s[4].setComponents(l,d,g,v).normalize(),s[5].setComponents(c-l,f-d,m-g,_-v).normalize();else if(s[4].setComponents(c-l,f-d,m-g,_-v).normalize(),t===li)s[5].setComponents(c+l,f+d,m+g,_+v).normalize();else if(t===qr)s[5].setComponents(l,d,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),er.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),er.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(er)}intersectsSprite(e){er.center.set(0,0,0);let t=mx.distanceTo(e.center);return er.radius=.7071067811865476+t,er.applyMatrix4(e.matrixWorld),this.intersectsSphere(er)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Tl.x=s.normal.x>0?e.max.x:e.min.x,Tl.y=s.normal.y>0?e.max.y:e.min.y,Tl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Tl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Jf=new Et,Jl=class n{constructor(){this.coordinateSystem=li,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Jf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Ps),i[s].setFromProjectionMatrix(Jf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ps),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Kr=class extends Vi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Se(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},jl=new I,Zl=new I,jf=new Et,za=new Zr,Al=new Gi,Eu=new I,Zf=new I,eo=class extends Kt{constructor(e=new Ct,t=new Kr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)jl.fromBufferAttribute(t,s-1),Zl.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=jl.distanceTo(Zl);e.setAttribute("lineDistance",new rt(i,1))}else Ye("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Al.copy(i.boundingSphere),Al.applyMatrix4(s),Al.radius+=r,e.ray.intersectsSphere(Al)===!1)return;jf.copy(s).invert(),za.copy(e.ray).applyMatrix4(jf);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,u=i.index,d=i.attributes.position;if(u!==null){let f=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let x=f,g=p-1;x<g;x+=c){let m=u.getX(x),y=u.getX(x+1),M=Rl(this,e,za,l,m,y,x);M&&t.push(M)}if(this.isLineLoop){let x=u.getX(p-1),g=u.getX(f),m=Rl(this,e,za,l,x,g,p-1);m&&t.push(m)}}else{let f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let x=f,g=p-1;x<g;x+=c){let m=Rl(this,e,za,l,x,x+1,x);m&&t.push(m)}if(this.isLineLoop){let x=Rl(this,e,za,l,p-1,f,p-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Rl(n,e,t,i,s,r,a){let o=n.geometry.attributes.position;if(jl.fromBufferAttribute(o,s),Zl.fromBufferAttribute(o,r),t.distanceSqToSegment(jl,Zl,Eu,Zf)>i)return;Eu.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Eu);if(!(c<e.near||c>e.far))return{distance:c,point:Zf.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var Ai=class extends Vi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Se(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Kf=new Et,Iu=new Zr,Cl=new Gi,Pl=new I,ci=class extends Kt{constructor(e=new Ct,t=new Ai){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Cl.copy(i.boundingSphere),Cl.applyMatrix4(s),Cl.radius+=r,e.ray.intersectsSphere(Cl)===!1)return;Kf.copy(s).invert(),Iu.copy(e.ray).applyMatrix4(Kf);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=i.index,h=i.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=d,x=f;p<x;p++){let g=c.getX(p);Pl.fromBufferAttribute(h,g),Qf(Pl,g,l,s,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let p=d,x=f;p<x;p++)Pl.fromBufferAttribute(h,p),Qf(Pl,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Qf(n,e,t,i,s,r,a){let o=Iu.distanceSqToPoint(n);if(o<t){let l=new I;Iu.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var to=class extends zn{constructor(e=[],t=or,i,s,r,a,o,l,c,u){super(e,t,i,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},nr=class extends zn{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ls=class extends zn{constructor(e,t,i=Ri,s,r,a,o=En,l=En,c,u=os,h=1){if(u!==os&&u!==ds)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,s,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Jr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},no=class extends ls{constructor(e,t=Ri,i=or,s,r,a=En,o=En,l,c=os){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,i,s,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},io=class extends zn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},gn=class n extends Ct{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],h=[],d=0,f=0;p("z","y","x",-1,-1,i,t,e,a,r,0),p("z","y","x",1,-1,i,t,-e,a,r,1),p("x","z","y",1,1,e,i,t,s,a,2),p("x","z","y",1,-1,e,i,-t,s,a,3),p("x","y","z",1,-1,e,t,i,s,r,4),p("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new rt(c,3)),this.setAttribute("normal",new rt(u,3)),this.setAttribute("uv",new rt(h,2));function p(x,g,m,y,M,v,_,S,b,E,P){let A=v/b,U=_/E,B=v/2,D=_/2,H=S/2,W=b+1,Q=E+1,Y=0,F=0,k=new I;for(let J=0;J<Q;J++){let z=J*U-D;for(let K=0;K<W;K++){let Ee=K*A-B;k[x]=Ee*y,k[g]=z*M,k[m]=H,c.push(k.x,k.y,k.z),k[x]=0,k[g]=0,k[m]=S>0?1:-1,u.push(k.x,k.y,k.z),h.push(K/b),h.push(1-J/E),Y+=1}}for(let J=0;J<E;J++)for(let z=0;z<b;z++){let K=d+z+W*J,Ee=d+z+W*(J+1),V=d+(z+1)+W*(J+1),ue=d+(z+1)+W*J;l.push(K,Ee,ue),l.push(Ee,V,ue),F+=6}o.addGroup(f,F,P),f+=F,d+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},xn=class n extends Ct{constructor(e=1,t=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],u=t/2,h=Math.PI/2*e,d=t,f=2*h+d,p=i*2+r,x=s+1,g=new I,m=new I;for(let y=0;y<=p;y++){let M=0,v=0,_=0,S=0;if(y<=i){let P=y/i,A=P*Math.PI/2;v=-u-e*Math.cos(A),_=e*Math.sin(A),S=-e*Math.cos(A),M=P*h}else if(y<=i+r){let P=(y-i)/r;v=-u+P*t,_=e,S=0,M=h+P*d}else{let P=(y-i-r)/i,A=P*Math.PI/2;v=u+e*Math.sin(A),_=e*Math.cos(A),S=e*Math.sin(A),M=h+d+P*h}let b=Math.max(0,Math.min(1,M/f)),E=0;y===0?E=.5/s:y===p&&(E=-.5/s);for(let P=0;P<=s;P++){let A=P/s,U=A*Math.PI*2,B=Math.sin(U),D=Math.cos(U);m.x=-_*D,m.y=v,m.z=_*B,o.push(m.x,m.y,m.z),g.set(-_*D,S,_*B),g.normalize(),l.push(g.x,g.y,g.z),c.push(A+E,b)}if(y>0){let P=(y-1)*x;for(let A=0;A<s;A++){let U=P+A,B=P+A+1,D=y*x+A,H=y*x+A+1;a.push(U,B,D),a.push(B,H,D)}}}this.setIndex(a),this.setAttribute("position",new rt(o,3)),this.setAttribute("normal",new rt(l,3)),this.setAttribute("uv",new rt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Wi=class n extends Ct{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new I,u=new Be;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){let f=i+h/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[d]/e+1)/2,u.y=(a[d+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new rt(a,3)),this.setAttribute("normal",new rt(o,3)),this.setAttribute("uv",new rt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},cn=class n extends Ct{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],f=[],p=0,x=[],g=i/2,m=0;y(),a===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new rt(h,3)),this.setAttribute("normal",new rt(d,3)),this.setAttribute("uv",new rt(f,2));function y(){let v=new I,_=new I,S=0,b=(t-e)/i;for(let E=0;E<=r;E++){let P=[],A=E/r,U=A*(t-e)+e;for(let B=0;B<=s;B++){let D=B/s,H=D*l+o,W=Math.sin(H),Q=Math.cos(H);_.x=U*W,_.y=-A*i+g,_.z=U*Q,h.push(_.x,_.y,_.z),v.set(W,b,Q).normalize(),d.push(v.x,v.y,v.z),f.push(D,1-A),P.push(p++)}x.push(P)}for(let E=0;E<s;E++)for(let P=0;P<r;P++){let A=x[P][E],U=x[P+1][E],B=x[P+1][E+1],D=x[P][E+1];(e>0||P!==0)&&(u.push(A,U,D),S+=3),(t>0||P!==r-1)&&(u.push(U,B,D),S+=3)}c.addGroup(m,S,0),m+=S}function M(v){let _=p,S=new Be,b=new I,E=0,P=v===!0?e:t,A=v===!0?1:-1;for(let B=1;B<=s;B++)h.push(0,g*A,0),d.push(0,A,0),f.push(.5,.5),p++;let U=p;for(let B=0;B<=s;B++){let H=B/s*l+o,W=Math.cos(H),Q=Math.sin(H);b.x=P*Q,b.y=g*A,b.z=P*W,h.push(b.x,b.y,b.z),d.push(0,A,0),S.x=W*.5+.5,S.y=Q*.5*A+.5,f.push(S.x,S.y),p++}for(let B=0;B<s;B++){let D=_+B,H=U+B;v===!0?u.push(H,H+1,D):u.push(H+1,H,D),E+=3}c.addGroup(m,E,v===!0?1:2),m+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Tt=class n extends cn{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Qr=class n extends Ct{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),c(i),u(),this.setAttribute("position",new rt(r,3)),this.setAttribute("normal",new rt(r.slice(),3)),this.setAttribute("uv",new rt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let M=new I,v=new I,_=new I;for(let S=0;S<t.length;S+=3)f(t[S+0],M),f(t[S+1],v),f(t[S+2],_),l(M,v,_,y)}function l(y,M,v,_){let S=_+1,b=[];for(let E=0;E<=S;E++){b[E]=[];let P=y.clone().lerp(v,E/S),A=M.clone().lerp(v,E/S),U=S-E;for(let B=0;B<=U;B++)B===0&&E===S?b[E][B]=P:b[E][B]=P.clone().lerp(A,B/U)}for(let E=0;E<S;E++)for(let P=0;P<2*(S-E)-1;P++){let A=Math.floor(P/2);P%2===0?(d(b[E][A+1]),d(b[E+1][A]),d(b[E][A])):(d(b[E][A+1]),d(b[E+1][A+1]),d(b[E+1][A]))}}function c(y){let M=new I;for(let v=0;v<r.length;v+=3)M.x=r[v+0],M.y=r[v+1],M.z=r[v+2],M.normalize().multiplyScalar(y),r[v+0]=M.x,r[v+1]=M.y,r[v+2]=M.z}function u(){let y=new I;for(let M=0;M<r.length;M+=3){y.x=r[M+0],y.y=r[M+1],y.z=r[M+2];let v=g(y)/2/Math.PI+.5,_=m(y)/Math.PI+.5;a.push(v,1-_)}p(),h()}function h(){for(let y=0;y<a.length;y+=6){let M=a[y+0],v=a[y+2],_=a[y+4],S=Math.max(M,v,_),b=Math.min(M,v,_);S>.9&&b<.1&&(M<.2&&(a[y+0]+=1),v<.2&&(a[y+2]+=1),_<.2&&(a[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function f(y,M){let v=y*3;M.x=e[v+0],M.y=e[v+1],M.z=e[v+2]}function p(){let y=new I,M=new I,v=new I,_=new I,S=new Be,b=new Be,E=new Be;for(let P=0,A=0;P<r.length;P+=9,A+=6){y.set(r[P+0],r[P+1],r[P+2]),M.set(r[P+3],r[P+4],r[P+5]),v.set(r[P+6],r[P+7],r[P+8]),S.set(a[A+0],a[A+1]),b.set(a[A+2],a[A+3]),E.set(a[A+4],a[A+5]),_.copy(y).add(M).add(v).divideScalar(3);let U=g(_);x(S,A+0,y,U),x(b,A+2,M,U),x(E,A+4,v,U)}}function x(y,M,v,_){_<0&&y.x===1&&(a[M]=y.x-1),v.x===0&&v.z===0&&(a[M]=_/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}},so=class n extends Qr{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var ro=class n extends Qr{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},ao=class n extends Ct{constructor(e=[new Be(0,-.5),new Be(.5,0),new Be(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=ht(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],u=1/t,h=new I,d=new Be,f=new I,p=new I,x=new I,g=0,m=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:g=e[y+1].x-e[y].x,m=e[y+1].y-e[y].y,f.x=m*1,f.y=-g,f.z=m*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:g=e[y+1].x-e[y].x,m=e[y+1].y-e[y].y,f.x=m*1,f.y=-g,f.z=m*0,p.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(p)}for(let y=0;y<=t;y++){let M=i+y*u*s,v=Math.sin(M),_=Math.cos(M);for(let S=0;S<=e.length-1;S++){h.x=e[S].x*v,h.y=e[S].y,h.z=e[S].x*_,a.push(h.x,h.y,h.z),d.x=y/t,d.y=S/(e.length-1),o.push(d.x,d.y);let b=l[3*S+0]*v,E=l[3*S+1],P=l[3*S+0]*_;c.push(b,E,P)}}for(let y=0;y<t;y++)for(let M=0;M<e.length-1;M++){let v=M+y*e.length,_=v,S=v+e.length,b=v+e.length+1,E=v+1;r.push(_,S,E),r.push(b,E,S)}this.setIndex(r),this.setAttribute("position",new rt(a,3)),this.setAttribute("uv",new rt(o,2)),this.setAttribute("normal",new rt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},cs=class n extends Qr{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Xi=class n extends Ct{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,h=e/o,d=t/l,f=[],p=[],x=[],g=[];for(let m=0;m<u;m++){let y=m*d-a;for(let M=0;M<c;M++){let v=M*h-r;p.push(v,-y,0),x.push(0,0,1),g.push(M/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<o;y++){let M=y+c*m,v=y+c*(m+1),_=y+1+c*(m+1),S=y+1+c*m;f.push(M,v,S),f.push(v,_,S)}this.setIndex(f),this.setAttribute("position",new rt(p,3)),this.setAttribute("normal",new rt(x,3)),this.setAttribute("uv",new rt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Je=class n extends Ct{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,u=[],h=new I,d=new I,f=[],p=[],x=[],g=[];for(let m=0;m<=i;m++){let y=[],M=m/i,v=a+M*o,_=e*Math.cos(v),S=Math.sqrt(e*e-_*_),b=0;m===0&&a===0?b=.5/t:m===i&&l===Math.PI&&(b=-.5/t);for(let E=0;E<=t;E++){let P=E/t,A=s+P*r;h.x=-S*Math.cos(A),h.y=_,h.z=S*Math.sin(A),p.push(h.x,h.y,h.z),d.copy(h).normalize(),x.push(d.x,d.y,d.z),g.push(P+b,1-M),y.push(c++)}u.push(y)}for(let m=0;m<i;m++)for(let y=0;y<t;y++){let M=u[m][y+1],v=u[m][y],_=u[m+1][y],S=u[m+1][y+1];(m!==0||a>0)&&f.push(M,v,S),(m!==i-1||l<Math.PI)&&f.push(v,_,S)}this.setIndex(f),this.setAttribute("position",new rt(p,3)),this.setAttribute("normal",new rt(x,3)),this.setAttribute("uv",new rt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Yt=class n extends Ct{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],u=[],h=[],d=new I,f=new I,p=new I;for(let x=0;x<=i;x++){let g=a+x/i*o;for(let m=0;m<=s;m++){let y=m/s*r;f.x=(e+t*Math.cos(g))*Math.cos(y),f.y=(e+t*Math.cos(g))*Math.sin(y),f.z=t*Math.sin(g),c.push(f.x,f.y,f.z),d.x=e*Math.cos(y),d.y=e*Math.sin(y),p.subVectors(f,d).normalize(),u.push(p.x,p.y,p.z),h.push(m/s),h.push(x/i)}}for(let x=1;x<=i;x++)for(let g=1;g<=s;g++){let m=(s+1)*x+g-1,y=(s+1)*(x-1)+g-1,M=(s+1)*(x-1)+g,v=(s+1)*x+g;l.push(m,y,v),l.push(y,M,v)}this.setIndex(l),this.setAttribute("position",new rt(c,3)),this.setAttribute("normal",new rt(u,3)),this.setAttribute("uv",new rt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}},oo=class n extends Ct{constructor(e=1,t=.4,i=64,s=8,r=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:i,radialSegments:s,p:r,q:a},i=Math.floor(i),s=Math.floor(s);let o=[],l=[],c=[],u=[],h=new I,d=new I,f=new I,p=new I,x=new I,g=new I,m=new I;for(let M=0;M<=i;++M){let v=M/i*r*Math.PI*2;y(v,r,a,e,f),y(v+.01,r,a,e,p),g.subVectors(p,f),m.addVectors(p,f),x.crossVectors(g,m),m.crossVectors(x,g),x.normalize(),m.normalize();for(let _=0;_<=s;++_){let S=_/s*Math.PI*2,b=-t*Math.cos(S),E=t*Math.sin(S);h.x=f.x+(b*m.x+E*x.x),h.y=f.y+(b*m.y+E*x.y),h.z=f.z+(b*m.z+E*x.z),l.push(h.x,h.y,h.z),d.subVectors(h,f).normalize(),c.push(d.x,d.y,d.z),u.push(M/i),u.push(_/s)}}for(let M=1;M<=i;M++)for(let v=1;v<=s;v++){let _=(s+1)*(M-1)+(v-1),S=(s+1)*M+(v-1),b=(s+1)*M+v,E=(s+1)*(M-1)+v;o.push(_,S,E),o.push(S,b,E)}this.setIndex(o),this.setAttribute("position",new rt(l,3)),this.setAttribute("normal",new rt(c,3)),this.setAttribute("uv",new rt(u,2));function y(M,v,_,S,b){let E=Math.cos(M),P=Math.sin(M),A=_/v*M,U=Math.cos(A);b.x=S*(2+U)*.5*E,b.y=S*(2+U)*P*.5,b.z=S*Math.sin(A)*.5}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}};function cr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(ep(s))s.isRenderTargetTexture?(Ye("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(ep(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Un(n){let e={};for(let t=0;t<n.length;t++){let i=cr(n[t]);for(let s in i)e[s]=i[s]}return e}function ep(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function gx(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function nd(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ct.workingColorSpace}var ps={clone:cr,merge:Un},xx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,yx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Jt=class extends Vi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xx,this.fragmentShader=yx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=cr(e.uniforms),this.uniformsGroups=gx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Se().setHex(s.value);break;case"v2":this.uniforms[i].value=new Be().fromArray(s.value);break;case"v3":this.uniforms[i].value=new I().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Vt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new it().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Et().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ea=class extends Jt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ut=class extends Vi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Se(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qc,this.normalScale=new Be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},lo=class extends ut{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Be(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ht(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Se(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Se(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Se(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return tr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){tr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Kl=class extends Vi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Pp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ql=class extends Vi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Gr(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Il(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Is=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ec=class extends Is{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ru,endingEnd:Ru}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Cu:r=e,o=2*t-i;break;case Pu:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Cu:a=e,l=2*i-t;break;case Pu:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(i-t)/(s-t),x=p*p,g=x*p,m=-d*g+2*d*x-d*p,y=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*p+1,M=(-1-f)*g+(1.5+f)*x+.5*p,v=f*g-f*x;for(let _=0;_!==o;++_)r[_]=m*a[u+_]+y*a[c+_]+M*a[l+_]+v*a[h+_];return r}},tc=class extends Is{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(i-t)/(s-t),h=1-u;for(let d=0;d!==o;++d)r[d]=a[c+d]*h+a[l+d]*u;return r}},nc=class extends Is{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ic=class extends Is{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,h=this.outTangents;if(!u||!h){let p=(i-t)/(s-t),x=1-p;for(let g=0;g!==o;++g)r[g]=a[c+g]*x+a[l+g]*p;return r}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let x=a[c+p],g=a[l+p],m=f*d+p*2,y=h[m],M=h[m+1],v=e*d+p*2,_=u[v],S=u[v+1],b=vx(i,t,y,_,s);r[p]=Xp(b,x,M,S,g)}return r}};function Xp(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function bx(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function vx(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=Xp(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=bx(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var ei=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Gr(t,this.TimeBufferType),this.values=Gr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Gr(e.times,Array),values:Gr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Il(e.settings)&&(i.settings={inTangents:Gr(e.settings.inTangents,Array),outTangents:Gr(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new nc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new tc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ec(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ic(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ga:t=this.InterpolantFactoryMethodDiscrete;break;case Wl:t=this.InterpolantFactoryMethodLinear;break;case kl:t=this.InterpolantFactoryMethodSmooth;break;case Au:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ye("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ga;case this.InterpolantFactoryMethodLinear:return Wl;case this.InterpolantFactoryMethodSmooth:return kl;case this.InterpolantFactoryMethodBezier:return Au}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Il(this.settings)&&(tp(this.settings.inTangents,e),tp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Il(this.settings)&&(np(this.settings.inTangents,e),np(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(nt("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(nt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){nt("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){nt("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&qg(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){nt("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===kl,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let h=o*i,d=h-i,f=h+i;for(let p=0;p!==i;++p){let x=t[h+p];if(x!==t[d+p]||x!==t[f+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*i,d=a*i;for(let f=0;f!==i;++f)t[d+f]=t[h+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Il(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function tp(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function np(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}ei.prototype.ValueTypeName="";ei.prototype.TimeBufferType=Float32Array;ei.prototype.ValueBufferType=Float32Array;ei.prototype.DefaultInterpolation=Wl;var Ls=class extends ei{constructor(e,t,i){super(e,t,i)}};Ls.prototype.ValueTypeName="bool";Ls.prototype.ValueBufferType=Array;Ls.prototype.DefaultInterpolation=Ga;Ls.prototype.InterpolantFactoryMethodLinear=void 0;Ls.prototype.InterpolantFactoryMethodSmooth=void 0;var sc=class extends ei{constructor(e,t,i,s){super(e,t,i,s)}};sc.prototype.ValueTypeName="color";var rc=class extends ei{constructor(e,t,i,s){super(e,t,i,s)}};rc.prototype.ValueTypeName="number";var ac=class extends Is{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)Wn.slerpFlat(r,0,a,c-o,a,c,l);return r}},co=class extends ei{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new ac(this.times,this.values,this.getValueSize(),e)}};co.prototype.ValueTypeName="quaternion";co.prototype.InterpolantFactoryMethodSmooth=void 0;var Ds=class extends ei{constructor(e,t,i){super(e,t,i)}};Ds.prototype.ValueTypeName="string";Ds.prototype.ValueBufferType=Array;Ds.prototype.DefaultInterpolation=Ga;Ds.prototype.InterpolantFactoryMethodLinear=void 0;Ds.prototype.InterpolantFactoryMethodSmooth=void 0;var oc=class extends ei{constructor(e,t,i,s){super(e,t,i,s)}};oc.prototype.ValueTypeName="vector";var lc=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],p=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},$p=new lc,cc=class{constructor(e){this.manager=e!==void 0?e:$p,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};cc.DEFAULT_MATERIAL_NAME="__DEFAULT";var ta=class extends Kt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Se(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ho=class extends ta{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Se(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Tu=new Et,ip=new I,sp=new I,uo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Be(512,512),this.mapType=$n,this.map=null,this.mapPass=null,this.matrix=new Et,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ps,this._frameExtents=new Be(1,1),this._viewportCount=1,this._viewports=[new Vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;ip.setFromMatrixPosition(e.matrixWorld),t.position.copy(ip),sp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(sp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Tu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Tu,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===qr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Tu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ll=new I,Dl=new Wn,Oi=new I,fo=class extends Kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Et,this.projectionMatrix=new Et,this.projectionMatrixInverse=new Et,this.coordinateSystem=li,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ll,Dl,Oi),Oi.x===1&&Oi.y===1&&Oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ll,Dl,Oi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(Ll,Dl,Oi),Oi.x===1&&Oi.y===1&&Oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ll,Dl,Oi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},As=new I,rp=new Be,ap=new Be,Nn=class extends fo{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Xl*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(su*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Xl*2*Math.atan(Math.tan(su*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){As.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(As.x,As.y).multiplyScalar(-e/As.z),As.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(As.x,As.y).multiplyScalar(-e/As.z)}getViewSize(e,t){return this.getViewBounds(e,rp,ap),t.subVectors(ap,rp)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(su*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Lu=class extends uo{constructor(){super(new Nn(90,1,.5,500)),this.isPointLightShadow=!0}},ir=class extends ta{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Lu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},sr=class extends fo{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Du=class extends uo{constructor(){super(new sr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},po=class extends ta{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.target=new Kt,this.shadow=new Du}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Vr=-90,Wr=1,na=class extends Kt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Nn(Vr,Wr,e,t);s.layers=this.layers,this.add(s);let r=new Nn(Vr,Wr,e,t);r.layers=this.layers,this.add(r);let a=new Nn(Vr,Wr,e,t);a.layers=this.layers,this.add(a);let o=new Nn(Vr,Wr,e,t);o.layers=this.layers,this.add(o);let l=new Nn(Vr,Wr,e,t);l.layers=this.layers,this.add(l);let c=new Nn(Vr,Wr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===li)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===qr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},hc=class extends Nn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var id="\\[\\]\\.:\\/",_x=new RegExp("["+id+"]","g"),sd="[^"+id+"]",Mx="[^"+id.replace("\\.","")+"]",Sx=/((?:WC+[\/:])*)/.source.replace("WC",sd),wx=/(WCOD+)?/.source.replace("WCOD",Mx),Ex=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",sd),Tx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",sd),Ax=new RegExp("^"+Sx+wx+Ex+Tx+"$"),Rx=["material","materials","bones","map"],ku=class{constructor(e,t,i){let s=i||Ft.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Ft=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(_x,"")}static parseTrackName(e){let t=Ax.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Rx.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ye("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){nt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){nt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){nt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){nt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){nt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;nt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ft.Composite=ku;Ft.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ft.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ft.prototype.GetterByBindingType=[Ft.prototype._getValue_direct,Ft.prototype._getValue_array,Ft.prototype._getValue_arrayElement,Ft.prototype._getValue_toArray];Ft.prototype.SetterByBindingTypeAndVersioning=[[Ft.prototype._setValue_direct,Ft.prototype._setValue_direct_setNeedsUpdate,Ft.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_array,Ft.prototype._setValue_array_setNeedsUpdate,Ft.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_arrayElement,Ft.prototype._setValue_arrayElement_setNeedsUpdate,Ft.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_fromArray,Ft.prototype._setValue_fromArray_setNeedsUpdate,Ft.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var kM=new Float32Array(1);var mo=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Ye("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};var Nu=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};function rd(n,e,t,i){let s=Cx(i);switch(t){case Yu:return n*e;case bc:return n*e/s.components*s.byteLength;case vc:return n*e/s.components*s.byteLength;case Ns:return n*e*2/s.components*s.byteLength;case _c:return n*e*2/s.components*s.byteLength;case Ju:return n*e*3/s.components*s.byteLength;case Ci:return n*e*4/s.components*s.byteLength;case Mc:return n*e*4/s.components*s.byteLength;case So:case wo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Eo:case To:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case wc:case Tc:return Math.max(n,16)*Math.max(e,8)/4;case Sc:case Ec:return Math.max(n,8)*Math.max(e,8)/2;case Ac:case Rc:case Pc:case Ic:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Cc:case Ao:case Lc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Dc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case kc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Nc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Uc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Fc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Oc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Bc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Hc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case zc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Gc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Vc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Wc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Xc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case $c:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case qc:case Yc:case Jc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case jc:case Zc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Ro:case Kc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Cx(n){switch(n){case $n:case Wu:return{byteLength:1,components:1};case aa:case Xu:case Tn:return{byteLength:2,components:1};case xc:case yc:return{byteLength:2,components:4};case Ri:case gc:case ui:return{byteLength:4,components:1};case $u:case qu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:uc}}));typeof window<"u"&&(window.__THREE__?Ye("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=uc);function pm(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Px(n){let e=new WeakMap;function t(o,l){let c=o.array,u=o.usage,h=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,u),o.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,l,c){let u=l.array,h=l.updateRanges;if(n.bindBuffer(c,o),h.length===0)n.bufferSubData(c,0,u);else{h.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<h.length;f++){let p=h[d],x=h[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++d,h[d]=x)}h.length=d+1;for(let f=0,p=h.length;f<p;f++){let x=h[f];n.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Ix=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Lx=`#ifdef USE_ALPHAHASH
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
#endif`,Dx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,kx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Nx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ux=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Fx=`#ifdef USE_AOMAP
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
#endif`,Ox=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Bx=`#ifdef USE_BATCHING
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
#endif`,Hx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,zx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Gx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Vx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Wx=`#ifdef USE_IRIDESCENCE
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
#endif`,Xx=`#ifdef USE_BUMPMAP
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
#endif`,$x=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,qx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Yx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Jx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,jx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Zx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Kx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Qx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ey=`#define PI 3.141592653589793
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
} // validated`,ty=`vec3 transformedNormal = objectNormal;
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
#endif`,ny=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,iy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,sy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ry=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ay="gl_FragColor = linearToOutputTexel( gl_FragColor );",oy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ly=`#ifdef USE_ENVMAP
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
#endif`,cy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,hy=`#ifdef USE_ENVMAP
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
#endif`,uy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,dy=`#ifdef USE_ENVMAP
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
#endif`,fy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,py=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,my=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,gy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,xy=`#ifdef USE_GRADIENTMAP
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
}`,yy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,by=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,vy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_y=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,My=`#ifdef USE_ENVMAP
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
#endif`,Sy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,wy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ey=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ty=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ay=`PhysicalMaterial material;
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
#endif`,Ry=`uniform sampler2D dfgLUT;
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
}`,Cy=`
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
#endif`,Py=`#if defined( RE_IndirectDiffuse )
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
#endif`,Iy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ly=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Dy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ky=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ny=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Uy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Fy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Oy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,By=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Hy=`#if defined( USE_POINTS_UV )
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
#endif`,zy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Gy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Vy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Wy=`#if defined( USE_MORPHCOLORS )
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
#endif`,Xy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$y=`#ifdef USE_MORPHTARGETS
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
#endif`,qy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Jy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,jy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ky=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Qy=`#ifdef USE_NORMALMAP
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
#endif`,eb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,tb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,nb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ib=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,sb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,rb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ab=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ob=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,lb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,cb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,hb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ub=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,db=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,mb=`float getShadowMask() {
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
}`,gb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,xb=`#ifdef USE_SKINNING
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
#endif`,yb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,bb=`#ifdef USE_SKINNING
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
#endif`,vb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_b=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Mb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Sb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,wb=`#ifdef USE_TRANSMISSION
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
#endif`,Eb=`#ifdef USE_TRANSMISSION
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
#endif`,Tb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ab=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Pb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ib=`uniform sampler2D t2D;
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
}`,Lb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Db=`uniform float backgroundBlurriness;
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
}`,kb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Nb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ub=`#include <common>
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
}`,Fb=`#if DEPTH_PACKING == 3200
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
}`,Ob=`#define DISTANCE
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
}`,Bb=`#define DISTANCE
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
}`,Hb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,zb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gb=`uniform float scale;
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
}`,Vb=`uniform vec3 diffuse;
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
}`,Wb=`#include <common>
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
}`,Xb=`uniform vec3 diffuse;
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
}`,$b=`#define LAMBERT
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
}`,qb=`#define LAMBERT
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
}`,Yb=`#define MATCAP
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
}`,Jb=`#define MATCAP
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
}`,jb=`#define NORMAL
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
}`,Zb=`#define NORMAL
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
}`,Kb=`#define PHONG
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
}`,Qb=`#define PHONG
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
}`,ev=`#define STANDARD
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
}`,tv=`#define STANDARD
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
}`,nv=`#define TOON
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
}`,iv=`#define TOON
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
}`,sv=`uniform float size;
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
}`,rv=`uniform vec3 diffuse;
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
}`,av=`#include <common>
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
}`,ov=`uniform vec3 color;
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
}`,lv=`uniform float rotation;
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
}`,cv=`uniform vec3 diffuse;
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
}`,ot={alphahash_fragment:Ix,alphahash_pars_fragment:Lx,alphamap_fragment:Dx,alphamap_pars_fragment:kx,alphatest_fragment:Nx,alphatest_pars_fragment:Ux,aomap_fragment:Fx,aomap_pars_fragment:Ox,batching_pars_vertex:Bx,batching_vertex:Hx,begin_vertex:zx,beginnormal_vertex:Gx,bsdfs:Vx,iridescence_fragment:Wx,bumpmap_pars_fragment:Xx,clipping_planes_fragment:$x,clipping_planes_pars_fragment:qx,clipping_planes_pars_vertex:Yx,clipping_planes_vertex:Jx,color_fragment:jx,color_pars_fragment:Zx,color_pars_vertex:Kx,color_vertex:Qx,common:ey,defaultnormal_vertex:ty,displacementmap_pars_vertex:ny,displacementmap_vertex:iy,emissivemap_fragment:sy,emissivemap_pars_fragment:ry,colorspace_fragment:ay,colorspace_pars_fragment:oy,envmap_fragment:ly,envmap_common_pars_fragment:cy,envmap_pars_fragment:hy,envmap_pars_vertex:uy,envmap_physical_pars_fragment:My,envmap_vertex:dy,fog_vertex:fy,fog_pars_vertex:py,fog_fragment:my,fog_pars_fragment:gy,gradientmap_pars_fragment:xy,lightmap_pars_fragment:yy,lights_lambert_fragment:by,lights_lambert_pars_fragment:vy,lights_pars_begin:_y,lights_toon_fragment:Sy,lights_toon_pars_fragment:wy,lights_phong_fragment:Ey,lights_phong_pars_fragment:Ty,lights_physical_fragment:Ay,lights_physical_pars_fragment:Ry,lights_fragment_begin:Cy,lights_fragment_maps:Py,lights_fragment_end:Iy,lightprobes_pars_fragment:Ly,logdepthbuf_fragment:Dy,logdepthbuf_pars_fragment:ky,logdepthbuf_pars_vertex:Ny,logdepthbuf_vertex:Uy,map_fragment:Fy,map_pars_fragment:Oy,map_particle_fragment:By,map_particle_pars_fragment:Hy,metalnessmap_fragment:zy,metalnessmap_pars_fragment:Gy,morphinstance_vertex:Vy,morphcolor_vertex:Wy,morphnormal_vertex:Xy,morphtarget_pars_vertex:$y,morphtarget_vertex:qy,normal_fragment_begin:Yy,normal_fragment_maps:Jy,normal_pars_fragment:jy,normal_pars_vertex:Zy,normal_vertex:Ky,normalmap_pars_fragment:Qy,clearcoat_normal_fragment_begin:eb,clearcoat_normal_fragment_maps:tb,clearcoat_pars_fragment:nb,iridescence_pars_fragment:ib,opaque_fragment:sb,packing:rb,premultiplied_alpha_fragment:ab,project_vertex:ob,dithering_fragment:lb,dithering_pars_fragment:cb,roughnessmap_fragment:hb,roughnessmap_pars_fragment:ub,shadowmap_pars_fragment:db,shadowmap_pars_vertex:fb,shadowmap_vertex:pb,shadowmask_pars_fragment:mb,skinbase_vertex:gb,skinning_pars_vertex:xb,skinning_vertex:yb,skinnormal_vertex:bb,specularmap_fragment:vb,specularmap_pars_fragment:_b,tonemapping_fragment:Mb,tonemapping_pars_fragment:Sb,transmission_fragment:wb,transmission_pars_fragment:Eb,uv_pars_fragment:Tb,uv_pars_vertex:Ab,uv_vertex:Rb,worldpos_vertex:Cb,background_vert:Pb,background_frag:Ib,backgroundCube_vert:Lb,backgroundCube_frag:Db,cube_vert:kb,cube_frag:Nb,depth_vert:Ub,depth_frag:Fb,distance_vert:Ob,distance_frag:Bb,equirect_vert:Hb,equirect_frag:zb,linedashed_vert:Gb,linedashed_frag:Vb,meshbasic_vert:Wb,meshbasic_frag:Xb,meshlambert_vert:$b,meshlambert_frag:qb,meshmatcap_vert:Yb,meshmatcap_frag:Jb,meshnormal_vert:jb,meshnormal_frag:Zb,meshphong_vert:Kb,meshphong_frag:Qb,meshphysical_vert:ev,meshphysical_frag:tv,meshtoon_vert:nv,meshtoon_frag:iv,points_vert:sv,points_frag:rv,shadow_vert:av,shadow_frag:ov,sprite_vert:lv,sprite_frag:cv},Ce={common:{diffuse:{value:new Se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new it}},envmap:{envMap:{value:null},envMapRotation:{value:new it},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new it}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new it}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new it},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new it},normalScale:{value:new Be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new it},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new it}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new it}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new it}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Se(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0},uvTransform:{value:new it}},sprite:{diffuse:{value:new Se(16777215)},opacity:{value:1},center:{value:new Be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}}},Yi={basic:{uniforms:Un([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:Un([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new Se(0)},envMapIntensity:{value:1}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:Un([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new Se(0)},specular:{value:new Se(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:Un([Ce.common,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.roughnessmap,Ce.metalnessmap,Ce.fog,Ce.lights,{emissive:{value:new Se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:Un([Ce.common,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.gradientmap,Ce.fog,Ce.lights,{emissive:{value:new Se(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:Un([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:Un([Ce.points,Ce.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:Un([Ce.common,Ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:Un([Ce.common,Ce.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:Un([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:Un([Ce.sprite,Ce.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new it},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new it}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distance:{uniforms:Un([Ce.common,Ce.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distance_vert,fragmentShader:ot.distance_frag},shadow:{uniforms:Un([Ce.lights,Ce.fog,{color:{value:new Se(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};Yi.physical={uniforms:Un([Yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new it},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new it},clearcoatNormalScale:{value:new Be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new it},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new it},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new it},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new it},sheen:{value:0},sheenColor:{value:new Se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new it},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new it},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new it},transmissionSamplerSize:{value:new Be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new it},attenuationDistance:{value:0},attenuationColor:{value:new Se(0)},specularColor:{value:new Se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new it},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new it},anisotropyVector:{value:new Be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new it}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};var eh={r:0,b:0,g:0},hv=new Et,mm=new it;mm.set(-1,0,0,0,1,0,0,0,1);function uv(n,e,t,i,s,r){let a=new Se(0),o=s===!0?0:1,l,c,u=null,h=0,d=null;function f(y){let M=y.isScene===!0?y.background:null;if(M&&M.isTexture){let v=y.backgroundBlurriness>0;M=e.get(M,v)}return M}function p(y){let M=!1,v=f(y);v===null?g(a,o):v&&v.isColor&&(g(v,1),M=!0);let _=n.xr.getEnvironmentBlendMode();_==="additive"?t.buffers.color.setClear(0,0,0,1,r):_==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(y,M){let v=f(M);v&&v.isCubeTexture?(c===void 0&&(c=new fe(new gn(1,1,1),new Jt({name:"BackgroundCubeMaterial",uniforms:cr(Yi.backgroundCube.uniforms),vertexShader:Yi.backgroundCube.vertexShader,fragmentShader:Yi.backgroundCube.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(_,S,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(hv.makeRotationFromEuler(M.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(mm),c.material.toneMapped=ct.getTransfer(v.colorSpace)!==At,(u!==v||h!==v.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=v,h=v.version,d=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new fe(new Xi(2,2),new Jt({name:"BackgroundMaterial",uniforms:cr(Yi.background.uniforms),vertexShader:Yi.background.vertexShader,fragmentShader:Yi.background.fragmentShader,side:ks,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=ct.getTransfer(v.colorSpace)!==At,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||h!==v.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=v,h=v.version,d=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function g(y,M){y.getRGB(eh,nd(n)),t.buffers.color.setClear(eh.r,eh.g,eh.b,M,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,M=1){a.set(y),o=M,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,g(a,o)},render:p,addToRenderList:x,dispose:m}}function dv(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(U,B,D,H,W){let Q=!1,Y=h(U,H,D,B);r!==Y&&(r=Y,c(r.object)),Q=f(U,H,D,W),Q&&p(U,H,D,W),W!==null&&e.update(W,n.ELEMENT_ARRAY_BUFFER),(Q||a)&&(a=!1,v(U,B,D,H),W!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function l(){return n.createVertexArray()}function c(U){return n.bindVertexArray(U)}function u(U){return n.deleteVertexArray(U)}function h(U,B,D,H){let W=H.wireframe===!0,Q=i[B.id];Q===void 0&&(Q={},i[B.id]=Q);let Y=U.isInstancedMesh===!0?U.id:0,F=Q[Y];F===void 0&&(F={},Q[Y]=F);let k=F[D.id];k===void 0&&(k={},F[D.id]=k);let J=k[W];return J===void 0&&(J=d(l()),k[W]=J),J}function d(U){let B=[],D=[],H=[];for(let W=0;W<t;W++)B[W]=0,D[W]=0,H[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:D,attributeDivisors:H,object:U,attributes:{},index:null}}function f(U,B,D,H){let W=r.attributes,Q=B.attributes,Y=0,F=D.getAttributes();for(let k in F)if(F[k].location>=0){let z=W[k],K=Q[k];if(K===void 0&&(k==="instanceMatrix"&&U.instanceMatrix&&(K=U.instanceMatrix),k==="instanceColor"&&U.instanceColor&&(K=U.instanceColor)),z===void 0||z.attribute!==K||K&&z.data!==K.data)return!0;Y++}return r.attributesNum!==Y||r.index!==H}function p(U,B,D,H){let W={},Q=B.attributes,Y=0,F=D.getAttributes();for(let k in F)if(F[k].location>=0){let z=Q[k];z===void 0&&(k==="instanceMatrix"&&U.instanceMatrix&&(z=U.instanceMatrix),k==="instanceColor"&&U.instanceColor&&(z=U.instanceColor));let K={};K.attribute=z,z&&z.data&&(K.data=z.data),W[k]=K,Y++}r.attributes=W,r.attributesNum=Y,r.index=H}function x(){let U=r.newAttributes;for(let B=0,D=U.length;B<D;B++)U[B]=0}function g(U){m(U,0)}function m(U,B){let D=r.newAttributes,H=r.enabledAttributes,W=r.attributeDivisors;D[U]=1,H[U]===0&&(n.enableVertexAttribArray(U),H[U]=1),W[U]!==B&&(n.vertexAttribDivisor(U,B),W[U]=B)}function y(){let U=r.newAttributes,B=r.enabledAttributes;for(let D=0,H=B.length;D<H;D++)B[D]!==U[D]&&(n.disableVertexAttribArray(D),B[D]=0)}function M(U,B,D,H,W,Q,Y){Y===!0?n.vertexAttribIPointer(U,B,D,W,Q):n.vertexAttribPointer(U,B,D,H,W,Q)}function v(U,B,D,H){x();let W=H.attributes,Q=D.getAttributes(),Y=B.defaultAttributeValues;for(let F in Q){let k=Q[F];if(k.location>=0){let J=W[F];if(J===void 0&&(F==="instanceMatrix"&&U.instanceMatrix&&(J=U.instanceMatrix),F==="instanceColor"&&U.instanceColor&&(J=U.instanceColor)),J!==void 0){let z=J.normalized,K=J.itemSize,Ee=e.get(J);if(Ee===void 0)continue;let V=Ee.buffer,ue=Ee.type,Ae=Ee.bytesPerElement,Le=ue===n.INT||ue===n.UNSIGNED_INT||J.gpuType===gc;if(J.isInterleavedBufferAttribute){let me=J.data,Ke=me.isInterleavedBuffer===!0?me.stride:me.itemSize,Xt=J.offset;if(me.isInstancedInterleavedBuffer||me.isInstancedBufferAttribute){for(let qe=0;qe<k.locationSize;qe++)m(k.location+qe,me.meshPerAttribute);U.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let qe=0;qe<k.locationSize;qe++)g(k.location+qe);n.bindBuffer(n.ARRAY_BUFFER,V);for(let qe=0;qe<k.locationSize;qe++)M(k.location+qe,K/k.locationSize,ue,z,Ke*Ae,(Xt+K/k.locationSize*qe)*Ae,Le)}else{if(J.isInstancedBufferAttribute){for(let me=0;me<k.locationSize;me++)m(k.location+me,J.meshPerAttribute);U.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let me=0;me<k.locationSize;me++)g(k.location+me);n.bindBuffer(n.ARRAY_BUFFER,V);for(let me=0;me<k.locationSize;me++)M(k.location+me,K/k.locationSize,ue,z,K*Ae,K/k.locationSize*me*Ae,Le)}}else if(Y!==void 0){let z=Y[F];if(z!==void 0)switch(z.length){case 2:n.vertexAttrib2fv(k.location,z);break;case 3:n.vertexAttrib3fv(k.location,z);break;case 4:n.vertexAttrib4fv(k.location,z);break;default:n.vertexAttrib1fv(k.location,z)}}}}y()}function _(){P();for(let U in i){let B=i[U];for(let D in B){let H=B[D];for(let W in H){let Q=H[W];for(let Y in Q)u(Q[Y].object),delete Q[Y];delete H[W]}}delete i[U]}}function S(U){if(i[U.id]===void 0)return;let B=i[U.id];for(let D in B){let H=B[D];for(let W in H){let Q=H[W];for(let Y in Q)u(Q[Y].object),delete Q[Y];delete H[W]}}delete i[U.id]}function b(U){for(let B in i){let D=i[B];for(let H in D){let W=D[H];if(W[U.id]===void 0)continue;let Q=W[U.id];for(let Y in Q)u(Q[Y].object),delete Q[Y];delete W[U.id]}}}function E(U){for(let B in i){let D=i[B],H=U.isInstancedMesh===!0?U.id:0,W=D[H];if(W!==void 0){for(let Q in W){let Y=W[Q];for(let F in Y)u(Y[F].object),delete Y[F];delete W[Q]}delete D[H],Object.keys(D).length===0&&delete i[B]}}}function P(){A(),a=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:A,dispose:_,releaseStatesOfGeometry:S,releaseStatesOfObject:E,releaseStatesOfProgram:b,initAttributes:x,enableAttribute:g,disableUnusedAttributes:y}}function fv(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let d=0;for(let f=0;f<u;f++)d+=c[f];t.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function pv(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let b=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(b){return!(b!==Ci&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(b){let E=b===Tn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==$n&&b!==ui&&!E&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(b){if(b==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Ye("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Ye("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Ye("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),_=n.getParameter(n.MAX_SAMPLES),S=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:v,maxSamples:_,samples:S}}function mv(n){let e=this,t=null,i=0,s=!1,r=!1,a=new Ti,o=new it,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||i!==0||s;return s=d,i=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let p=h.clippingPlanes,x=h.clipIntersection,g=h.clipShadows,m=n.get(h);if(!s||p===null||p.length===0||r&&!g)r?u(null):c();else{let y=r?0:i,M=y*4,v=m.clippingState||null;l.value=v,v=u(p,d,M,f);for(let _=0;_!==M;++_)v[_]=t[_];m.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,d,f,p){let x=h!==null?h.length:0,g=null;if(x!==0){if(g=l.value,p!==!0||g===null){let m=f+x*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(g===null||g.length<m)&&(g=new Float32Array(m));for(let M=0,v=f;M!==x;++M,v+=4)a.copy(h[M]).applyMatrix4(y,o),a.normal.toArray(g,v),g[v+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}var Lo=class extends mn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new to(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new gn(5,5,5),r=new Jt({name:"CubemapFromEquirect",uniforms:cr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:yn,blending:hs});r.uniforms.tEquirect.value=t;let a=new fe(s,r),o=t.minFilter;return t.minFilter===us&&(t.minFilter=Hn),new na(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},qp=256,gv=3,xv=20,gm=256,xm=16,yv=3,bv=new I,vv=new Se,nh=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new na(1,10,null),this._boxMesh=new fe(new gn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=bv}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(vv));let g=new na(i,s,u);return g.position.copy(o),g.update(l,e),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,e.background=x,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=jp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(qp,Vp(e))}_fromTexture(e,t){e.mapping===or||e.mapping===ra?this._setSize(e.image.length===0?qp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Yp(e,!1,!1),i=Math.log2(e)-gv;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Yp(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===or||e.mapping===ra?(this._cubemapMaterial===null&&(this._cubemapMaterial=jp()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Jp()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=_v(),this._integrationMaterial=Mv());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/xm);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-yv)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(gm*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Sv());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}};function Yp(n,e,t){return new Lo(n,{minFilter:us,generateMipmaps:e,type:Tn,colorSpace:Va,depthBuffer:t})}function Do(n,e,t){return new Jt({name:n,uniforms:e,vertexShader:ot.cube_vert,fragmentShader:t,side:yn,blending:hs,depthTest:!1,depthWrite:!1})}function _v(){return Do("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${gm}u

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
	`)}function Mv(){return Do("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:xm}},`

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
	`)}function Sv(){return Do("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${xv}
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
	`)}function Jp(){return Do("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function jp(){return Do("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function wv(n){let e=new WeakMap,t=new WeakMap,i=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===fc||f===pc)if(e.has(d)){let p=e.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let x=new Lo(p.height);return x.fromEquirectangularTexture(n,d),e.set(d,x),d.addEventListener("dispose",c),o(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===fc||f===pc,x=f===or||f===ra;if(p||x){let g=t.get(d),m=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return i===null&&(i=new nh(n)),g=p?i.fromEquirectangular(d,g):i.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{let y=d.image;return p&&y&&y.height>0||x&&y&&l(y)?(i===null&&(i=new nh(n)),g=p?i.fromEquirectangular(d):i.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",u),g.texture):null}}}return d}function o(d,f){return f===fc?d.mapping=or:f===pc&&(d.mapping=ra),d}function l(d){let f=0,p=6;for(let x=0;x<p;x++)d[x]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(d){let f=d.target;f.removeEventListener("dispose",u);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function Ev(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&tr("WebGLRenderer: "+i+" extension not supported."),s}}}function Tv(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let x=r.get(p);x&&(e.remove(x),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function u(p){let x=p.attributes;for(let g in x)e.update(x[g],n.ARRAY_BUFFER)}function h(p){let x=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let y=x!==null?x.count:g.count-1,M=g.count>=65535?Za:ja,v=new M(Math.ceil(y/3)*6,1),_=v.array;if(x!==null){let b=x.array;m=x.version;for(let E=0,P=0;E<y;E+=3){let A=b[E+0],U=b[E+1],B=b[E+2];_[P++]=A,_[P++]=U,_[P++]=U,_[P++]=B,_[P++]=B,_[P++]=A}}else{m=g.version;for(let b=0,E=0;b<y;b+=3){let P=b+0,A=b+1,U=b+2;_[E++]=P,_[E++]=A,_[E++]=A,_[E++]=U,_[E++]=U,_[E++]=P}}v.version=m;let S=r.get(p);S&&e.remove(S),r.set(p,v)}function d(p){let x=r.get(p);if(x){let g=p.index;g!==null&&x.version<g.version&&h(p)}else h(p);return r.get(p)}function f(){for(let p in s){let x=s[p].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:d,dispose:f}}function Av(n,e,t){let i;function s(h){i=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,d){n.drawElements(i,d,r,h*a),t.update(d,i,1)}function c(h,d,f){f!==0&&(n.drawElementsInstanced(i,d,r,h*a,f),t.update(d,i,f))}function u(h,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,h,0,f);let x=0;for(let g=0;g<f;g++)x+=d[g];t.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Rv(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:nt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Cv(n,e,t){let i=new WeakMap,s=new Vt;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,d=i.get(o);if(d===void 0||d.count!==h){let P=function(){b.dispose(),i.delete(o),o.removeEventListener("dispose",P)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],M=0;f===!0&&(M=1),p===!0&&(M=2),x===!0&&(M=3);let v=o.attributes.position.count*M,_=1;v>e.maxTextureSize&&(_=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let S=new Float32Array(v*_*4*h),b=new $a(S,v,_,h);b.type=ui,b.needsUpdate=!0;let E=M*4;for(let A=0;A<h;A++){let U=g[A],B=m[A],D=y[A],H=v*_*4*A;for(let W=0;W<U.count;W++){let Q=W*E;f===!0&&(s.fromBufferAttribute(U,W),S[H+Q+0]=s.x,S[H+Q+1]=s.y,S[H+Q+2]=s.z,S[H+Q+3]=0),p===!0&&(s.fromBufferAttribute(B,W),S[H+Q+4]=s.x,S[H+Q+5]=s.y,S[H+Q+6]=s.z,S[H+Q+7]=0),x===!0&&(s.fromBufferAttribute(D,W),S[H+Q+8]=s.x,S[H+Q+9]=s.y,S[H+Q+10]=s.z,S[H+Q+11]=D.itemSize===4?s.w:1)}}d={count:h,texture:b,size:new Be(v,_)},i.set(o,d),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function Pv(n,e,t,i,s){let r=new WeakMap;function a(c){let u=s.render.frame,h=c.geometry,d=e.get(c,h);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return d}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var Iv={[xo]:"LINEAR_TONE_MAPPING",[yo]:"REINHARD_TONE_MAPPING",[bo]:"CINEON_TONE_MAPPING",[ar]:"ACES_FILMIC_TONE_MAPPING",[vo]:"AGX_TONE_MAPPING",[_o]:"NEUTRAL_TONE_MAPPING",[Gu]:"CUSTOM_TONE_MAPPING"};function Lv(n,e,t,i,s,r){let a=new mn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Ct;u.setAttribute("position",new rt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new rt([0,2,0,0,2,0],2));let h=new ea({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new fe(u,h),f=new sr(-1,1,1,-1,0,1),p=null,x=null,g=!1,m,y=null,M=[],v=!1;this.setSize=function(_,S){a.setSize(_,S),o!==null&&o.setSize(_,S),l!==null&&l.setSize(_,S);for(let b=0;b<M.length;b++){let E=M[b];E.setSize&&E.setSize(_,S)}},this.setEffects=function(_){M=_,v=M.length>0&&M[0].isRenderPass===!0;let S=a.width,b=a.height;M.length>0&&o===null&&(o=new mn(S,b,{type:Tn,depthBuffer:!1,stencilBuffer:!1}),l=new mn(S,b,{type:Tn,depthBuffer:!1,stencilBuffer:!1}));let E=s===!0&&M.some(P=>P.needsDepthTexture===!0);E!==(a.depthTexture!==null)&&(E===!0&&c===null&&(c=new ls(S,b),r===!0&&(c.format=ds,c.type=lr)),a.dispose(),a.depthTexture=E?c:null,a.resolveDepthBuffer=E,a.storeMultisampledDepthBuffer=E);for(let P=0;P<M.length;P++){let A=M[P];A.setSize&&A.setSize(S,b),E&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(_,S){if(g||_.toneMapping===$i&&M.length===0)return!1;if(y=S,S!==null){let b=S.width,E=S.height;(a.width!==b||a.height!==E)&&this.setSize(b,E)}return v===!1&&_.setRenderTarget(a),m=_.toneMapping,_.toneMapping=$i,!0},this.hasRenderPass=function(){return v},this.end=function(_,S){_.toneMapping=m,g=!0;let b=a,E=o;for(let P=0;P<M.length;P++){let A=M[P];A.enabled!==!1&&(A.render(_,E,b,S),A.needsSwap!==!1&&(b=E,E=E===o?l:o))}if(p!==_.outputColorSpace||x!==_.toneMapping){p=_.outputColorSpace,x=_.toneMapping,h.defines={},ct.getTransfer(p)===At&&(h.defines.SRGB_TRANSFER="");let P=Iv[x];P&&(h.defines[P]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=b.texture,_.setRenderTarget(y),_.render(d,f),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}var ym=new zn,bm=new ls(1,1),vm=new no(1),_m=new $a,Mm=new Yl,Sm=new to,Zp=[],Kp=[],Qp=new Float32Array(16),em=new Float32Array(9),tm=new Float32Array(4);function la(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Zp[s];if(r===void 0&&(r=new Float32Array(s),Zp[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function bn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function vn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function sh(n,e){let t=Kp[e];t===void 0&&(t=new Int32Array(e),Kp[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Dv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function kv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bn(t,e))return;n.uniform2fv(this.addr,e),vn(t,e)}}function Nv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(bn(t,e))return;n.uniform3fv(this.addr,e),vn(t,e)}}function Uv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bn(t,e))return;n.uniform4fv(this.addr,e),vn(t,e)}}function Fv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(bn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),vn(t,e)}else{if(bn(t,i))return;tm.set(i),n.uniformMatrix2fv(this.addr,!1,tm),vn(t,i)}}function Ov(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(bn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),vn(t,e)}else{if(bn(t,i))return;em.set(i),n.uniformMatrix3fv(this.addr,!1,em),vn(t,i)}}function Bv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(bn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),vn(t,e)}else{if(bn(t,i))return;Qp.set(i),n.uniformMatrix4fv(this.addr,!1,Qp),vn(t,i)}}function Hv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function zv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bn(t,e))return;n.uniform2iv(this.addr,e),vn(t,e)}}function Gv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bn(t,e))return;n.uniform3iv(this.addr,e),vn(t,e)}}function Vv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bn(t,e))return;n.uniform4iv(this.addr,e),vn(t,e)}}function Wv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Xv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bn(t,e))return;n.uniform2uiv(this.addr,e),vn(t,e)}}function $v(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bn(t,e))return;n.uniform3uiv(this.addr,e),vn(t,e)}}function qv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bn(t,e))return;n.uniform4uiv(this.addr,e),vn(t,e)}}function rh(n){return n.version===0&&(n.compareFunction=Ku,n.needsUpdate=!0),n}function Yv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=rh(bm):r=ym,t.setTexture2D(e||r,s)}function Jv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Mm,s)}function jv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=rh(vm):r=Sm,t.setTextureCube(e||r,s)}function Zv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||_m,s)}function Kv(n){switch(n){case 5126:return Dv;case 35664:return kv;case 35665:return Nv;case 35666:return Uv;case 35674:return Fv;case 35675:return Ov;case 35676:return Bv;case 5124:case 35670:return Hv;case 35667:case 35671:return zv;case 35668:case 35672:return Gv;case 35669:case 35673:return Vv;case 5125:return Wv;case 36294:return Xv;case 36295:return $v;case 36296:return qv;case 35678:case 36198:case 36298:case 36306:case 35682:return Yv;case 35679:case 36299:case 36307:return Jv;case 35680:case 36300:case 36308:case 36293:return jv;case 36289:case 36303:case 36311:case 36292:return Zv}}function Qv(n,e){n.uniform1fv(this.addr,e)}function e_(n,e){let t=la(e,this.size,2);n.uniform2fv(this.addr,t)}function t_(n,e){let t=la(e,this.size,3);n.uniform3fv(this.addr,t)}function n_(n,e){let t=la(e,this.size,4);n.uniform4fv(this.addr,t)}function i_(n,e){let t=la(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function s_(n,e){let t=la(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function r_(n,e){let t=la(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function a_(n,e){n.uniform1iv(this.addr,e)}function o_(n,e){n.uniform2iv(this.addr,e)}function l_(n,e){n.uniform3iv(this.addr,e)}function c_(n,e){n.uniform4iv(this.addr,e)}function h_(n,e){n.uniform1uiv(this.addr,e)}function u_(n,e){n.uniform2uiv(this.addr,e)}function d_(n,e){n.uniform3uiv(this.addr,e)}function f_(n,e){n.uniform4uiv(this.addr,e)}function p_(n,e,t){let i=this.cache,s=e.length,r=sh(t,s);bn(i,r)||(n.uniform1iv(this.addr,r),vn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=rh(bm):a=ym;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function m_(n,e,t){let i=this.cache,s=e.length,r=sh(t,s);bn(i,r)||(n.uniform1iv(this.addr,r),vn(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Mm,r[a])}function g_(n,e,t){let i=this.cache,s=e.length,r=sh(t,s);bn(i,r)||(n.uniform1iv(this.addr,r),vn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=rh(vm):a=Sm;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function x_(n,e,t){let i=this.cache,s=e.length,r=sh(t,s);bn(i,r)||(n.uniform1iv(this.addr,r),vn(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||_m,r[a])}function y_(n){switch(n){case 5126:return Qv;case 35664:return e_;case 35665:return t_;case 35666:return n_;case 35674:return i_;case 35675:return s_;case 35676:return r_;case 5124:case 35670:return a_;case 35667:case 35671:return o_;case 35668:case 35672:return l_;case 35669:case 35673:return c_;case 5125:return h_;case 36294:return u_;case 36295:return d_;case 36296:return f_;case 35678:case 36198:case 36298:case 36306:case 35682:return p_;case 35679:case 36299:case 36307:return m_;case 35680:case 36300:case 36308:case 36293:return g_;case 36289:case 36303:case 36311:case 36292:return x_}}var ld=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Kv(t.type)}},cd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=y_(t.type)}},hd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},ad=/(\w+)(\])?(\[|\.)?/g;function nm(n,e){n.seq.push(e),n.map[e.id]=e}function b_(n,e,t){let i=n.name,s=i.length;for(ad.lastIndex=0;;){let r=ad.exec(i),a=ad.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){nm(t,c===void 0?new ld(o,n,e):new cd(o,n,e));break}else{let h=t.map[o];h===void 0&&(h=new hd(o),nm(t,h)),t=h}}}var oa=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);b_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function im(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var v_=37297,__=0;function M_(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var sm=new it;function S_(n){ct._getMatrix(sm,ct.workingColorSpace,n);let e=`mat3( ${sm.elements.map(t=>t.toFixed(4))} )`;switch(ct.getTransfer(n)){case Wa:return[e,"LinearTransferOETF"];case At:return[e,"sRGBTransferOETF"];default:return Ye("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function rm(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+M_(n.getShaderSource(e),o)}else return r}function w_(n,e){let t=S_(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var E_={[xo]:"Linear",[yo]:"Reinhard",[bo]:"Cineon",[ar]:"ACESFilmic",[vo]:"AgX",[_o]:"Neutral",[Gu]:"Custom"};function T_(n,e){let t=E_[e];return t===void 0?(Ye("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var th=new I;function A_(){ct.getLuminanceCoefficients(th);let n=th.x.toFixed(4),e=th.y.toFixed(4),t=th.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function R_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Io).join(`
`)}function C_(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function P_(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Io(n){return n!==""}function am(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function om(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var I_=/^[ \t]*#include +<([\w\d./]+)>/gm;function ud(n){return n.replace(I_,L_)}function L_(n,e){let t=ot[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ud(t)}var D_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function lm(n){return n.replace(D_,k_)}function k_(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function cm(n){let e=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var N_={[go]:"SHADOWMAP_TYPE_PCF",[ia]:"SHADOWMAP_TYPE_VSM"};function U_(n){return N_[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var F_={[ra]:"ENVMAP_MODE_REFRACTION"};function O_(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":F_[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var B_={[zu]:"ENVMAP_BLENDING_MULTIPLY",[Ap]:"ENVMAP_BLENDING_MIX",[Rp]:"ENVMAP_BLENDING_ADD"};function H_(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":B_[n.combine]||"ENVMAP_BLENDING_NONE"}function z_(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=U_(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=O_(t),h=H_(t),d=R_(t),f=C_(r),p=s.createProgram(),x,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Io).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Io).join(`
`),g.length>0&&(g+=`
`)):(x=[cm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Io).join(`
`),g=[cm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==$i?"#define TONE_MAPPING":"",t.toneMapping!==$i?ot.tonemapping_pars_fragment:"",t.toneMapping!==$i?T_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,w_("linearToOutputTexel",t.outputColorSpace),A_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Io).join(`
`)),a=ud(a),a=am(a,t),a=om(a,t),o=ud(o),o=am(o,t),o=om(o,t),a=lm(a),o=lm(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",t.glslVersion===Qu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Qu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=m+x+a,M=m+g+o,v=im(s,s.VERTEX_SHADER,y),_=im(s,s.FRAGMENT_SHADER,M);s.attachShader(p,v),s.attachShader(p,_),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function S(A){if(n.debug.checkShaderErrors){let U=s.getProgramInfoLog(p)||"",B=s.getShaderInfoLog(v)||"",D=s.getShaderInfoLog(_)||"",H=U.trim(),W=B.trim(),Q=D.trim(),Y=!0,F=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(Y=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,v,_);else{let k=rm(s,v,"vertex"),J=rm(s,_,"fragment");nt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+H+`
`+k+`
`+J)}else H!==""?Ye("WebGLProgram: Program Info Log:",H):(W===""||Q==="")&&(F=!1);F&&(A.diagnostics={runnable:Y,programLog:H,vertexShader:{log:W,prefix:x},fragmentShader:{log:Q,prefix:g}})}s.deleteShader(v),s.deleteShader(_),b=new oa(s,p),E=P_(s,p)}let b;this.getUniforms=function(){return b===void 0&&S(this),b};let E;this.getAttributes=function(){return E===void 0&&S(this),E};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(p,v_)),P},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=__++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=v,this.fragmentShader=_,this}var G_=0,dd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new fd(e),t.set(e,i)),i}},fd=class{constructor(e){this.id=G_++,this.code=e,this.usedTimes=0}};function V_(n){return n===Ns||n===Ao||n===Ro}function W_(n,e,t,i,s,r){let a=new qa,o=new dd,l=new Set,c=[],u=new Map,h=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(b){return l.add(b),b===0?"uv":`uv${b}`}function p(b,E,P,A,U,B){let D=A.fog,H=U.geometry,W=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?A.environment:null,Q=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,Y=e.get(b.envMap||W,Q),F=d[b.type],k=i.precision;b.precision!==null&&(k=i.getMaxPrecision(b.precision),k!==b.precision&&Ye("WebGLProgram.getParameters:",b.precision,"not supported, using",k,"instead."));let J=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,z=J!==void 0?J.length:0,K=0;H.morphAttributes.position!==void 0&&(K=1),H.morphAttributes.normal!==void 0&&(K=2),H.morphAttributes.color!==void 0&&(K=3);let Ee,V,ue,Ae;if(F){let Re=Yi[F];Ee=Re.vertexShader,V=Re.fragmentShader}else{Ee=b.vertexShader,V=b.fragmentShader;let Re=o.getVertexShaderStage(b),dt=o.getFragmentShaderStage(b);o.update(b,Re,dt),ue=Re.id,Ae=dt.id}let Le=n.getRenderTarget(),me=n.state.buffers.depth.getReversed(),Ke=U.isInstancedMesh===!0,Xt=U.isBatchedMesh===!0,qe=!!b.map,ae=!!b.matcap,He=!!Y,De=He&&Y.isPMREMTexture===!0,We=!!b.aoMap,Ve=!!b.lightMap,mt=!!b.bumpMap&&b.wireframe===!1,Mt=!!b.normalMap,on=!!b.displacementMap,dn=!!b.emissiveMap,Jn=!!b.metalnessMap,si=!!b.roughnessMap,ri=b.anisotropy>0,O=b.clearcoat>0,ai=b.diffuseRoughness>0,zt=b.dispersion>0,Gt=b.retroreflectivity>0,be=b.iridescence>0,fn=b.sheen>0,Qe=b.transmission>0,st=ri&&!!b.anisotropyMap,R=O&&!!b.clearcoatMap,w=O&&!!b.clearcoatNormalMap,q=O&&!!b.clearcoatRoughnessMap,de=ai&&!!b.diffuseRoughnessMap,se=be&&!!b.iridescenceMap,xe=be&&!!b.iridescenceThicknessMap,ve=fn&&!!b.sheenColorMap,te=fn&&!!b.sheenRoughnessMap,ie=!!b.specularMap,ye=!!b.specularColorMap,Ue=!!b.specularIntensityMap,L=Qe&&!!b.transmissionMap,ee=Qe&&!!b.thicknessMap,le=!!b.gradientMap,pe=!!b.alphaMap,we=b.alphaTest>0,Te=!!b.alphaHash,et=!!b.extensions,ce=$i;b.toneMapped&&(Le===null||Le.isXRRenderTarget===!0)&&(ce=n.toneMapping);let at=De?Y.isCompressedCubeTexture?Y.image[0].mipmaps:Y.mipmaps:null,Ge={shaderID:F,shaderType:b.type,shaderName:b.name,vertexShader:Ee,fragmentShader:V,defines:b.defines,customVertexShaderID:ue,customFragmentShaderID:Ae,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:k,batching:Xt,batchingColor:Xt&&U._colorsTexture!==null,instancing:Ke,instancingColor:Ke&&U.instanceColor!==null,instancingMorph:Ke&&U.morphTexture!==null,outputColorSpace:Le===null?n.outputColorSpace:Le.isXRRenderTarget===!0?Le.texture.colorSpace:ct.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:qe,matcap:ae,envMap:He,envMapMode:He&&Y.mapping,envMapPMREM:De,envMapMaxLod:De?at.length-1:null,envMapSize:De?at[0].width:null,aoMap:We,lightMap:Ve,bumpMap:mt,normalMap:Mt,displacementMap:on,emissiveMap:dn,normalMapObjectSpace:Mt&&b.normalMapType===Ip,normalMapTangentSpace:Mt&&b.normalMapType===Qc,packedNormalMap:Mt&&b.normalMapType===Qc&&V_(b.normalMap.format),metalnessMap:Jn,roughnessMap:si,anisotropy:ri,anisotropyMap:st,clearcoat:O,clearcoatMap:R,clearcoatNormalMap:w,clearcoatRoughnessMap:q,diffuseRoughness:ai,diffuseRoughnessMap:de,dispersion:zt,retroreflection:Gt,iridescence:be,iridescenceMap:se,iridescenceThicknessMap:xe,sheen:fn,sheenColorMap:ve,sheenRoughnessMap:te,specularMap:ie,specularColorMap:ye,specularIntensityMap:Ue,transmission:Qe,transmissionMap:L,thicknessMap:ee,gradientMap:le,opaque:b.transparent===!1&&b.blending===sa&&b.alphaToCoverage===!1,alphaMap:pe,alphaTest:we,alphaHash:Te,combine:b.combine,mapUv:qe&&f(b.map.channel),aoMapUv:We&&f(b.aoMap.channel),lightMapUv:Ve&&f(b.lightMap.channel),bumpMapUv:mt&&f(b.bumpMap.channel),normalMapUv:Mt&&f(b.normalMap.channel),displacementMapUv:on&&f(b.displacementMap.channel),emissiveMapUv:dn&&f(b.emissiveMap.channel),metalnessMapUv:Jn&&f(b.metalnessMap.channel),roughnessMapUv:si&&f(b.roughnessMap.channel),anisotropyMapUv:st&&f(b.anisotropyMap.channel),clearcoatMapUv:R&&f(b.clearcoatMap.channel),clearcoatNormalMapUv:w&&f(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&f(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:de&&f(b.diffuseRoughnessMap.channel),iridescenceMapUv:se&&f(b.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&f(b.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&f(b.sheenColorMap.channel),sheenRoughnessMapUv:te&&f(b.sheenRoughnessMap.channel),specularMapUv:ie&&f(b.specularMap.channel),specularColorMapUv:ye&&f(b.specularColorMap.channel),specularIntensityMapUv:Ue&&f(b.specularIntensityMap.channel),transmissionMapUv:L&&f(b.transmissionMap.channel),thicknessMapUv:ee&&f(b.thicknessMap.channel),alphaMapUv:pe&&f(b.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(Mt||ri),vertexNormals:!!H.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!H.attributes.uv&&(qe||pe),fog:!!D,useFog:b.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||H.attributes.normal===void 0&&Mt===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:me,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:H.attributes.position!==void 0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:z,morphTextureStride:K,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:B.filter(Re=>Re.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:ce,decodeVideoTexture:qe&&b.map.isVideoTexture===!0&&ct.getTransfer(b.map.colorSpace)===At,decodeVideoTextureEmissive:dn&&b.emissiveMap.isVideoTexture===!0&&ct.getTransfer(b.emissiveMap.colorSpace)===At,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Xn,flipSided:b.side===yn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:et&&b.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(et&&b.extensions.multiDraw===!0||Xt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Ge.vertexUv1s=l.has(1),Ge.vertexUv2s=l.has(2),Ge.vertexUv3s=l.has(3),l.clear(),Ge}function x(b){let E=[];if(b.shaderID?E.push(b.shaderID):(E.push(b.customVertexShaderID),E.push(b.customFragmentShaderID)),b.defines!==void 0)for(let P in b.defines)E.push(P),E.push(b.defines[P]);return b.isRawShaderMaterial===!1&&(g(E,b),m(E,b),E.push(n.outputColorSpace)),E.push(b.customProgramCacheKey),E.join()}function g(b,E){b.push(E.precision),b.push(E.outputColorSpace),b.push(E.envMapMode),b.push(E.envMapPMREM),b.push(E.envMapMaxLod),b.push(E.envMapSize),b.push(E.mapUv),b.push(E.alphaMapUv),b.push(E.lightMapUv),b.push(E.aoMapUv),b.push(E.bumpMapUv),b.push(E.normalMapUv),b.push(E.displacementMapUv),b.push(E.emissiveMapUv),b.push(E.metalnessMapUv),b.push(E.roughnessMapUv),b.push(E.anisotropyMapUv),b.push(E.clearcoatMapUv),b.push(E.clearcoatNormalMapUv),b.push(E.clearcoatRoughnessMapUv),b.push(E.diffuseRoughnessMapUv),b.push(E.iridescenceMapUv),b.push(E.iridescenceThicknessMapUv),b.push(E.sheenColorMapUv),b.push(E.sheenRoughnessMapUv),b.push(E.specularMapUv),b.push(E.specularColorMapUv),b.push(E.specularIntensityMapUv),b.push(E.transmissionMapUv),b.push(E.thicknessMapUv),b.push(E.combine),b.push(E.fogExp2),b.push(E.sizeAttenuation),b.push(E.morphTargetsCount),b.push(E.numSunLights),b.push(E.numDirLights),b.push(E.numPointLights),b.push(E.numSpotLights),b.push(E.numSpotLightMaps),b.push(E.numHemiLights),b.push(E.numRectAreaLights),b.push(E.numSunLightShadows),b.push(E.numDirLightShadows),b.push(E.numPointLightShadows),b.push(E.numSpotLightShadows),b.push(E.numSpotLightShadowsWithMaps),b.push(E.numLightProbeGrids),b.push(E.shadowMapType),b.push(E.toneMapping),b.push(E.numClippingPlanes),b.push(E.numClipIntersection),b.push(E.depthPacking)}function m(b,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),b.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),b.push(a.mask)}function y(b){let E=d[b.type],P;if(E){let A=Yi[E];P=ps.clone(A.uniforms)}else P=b.uniforms;return P}function M(b,E){let P=u.get(E);return P!==void 0?++P.usedTimes:(P=new z_(n,E,b,s),c.push(P),u.set(E,P)),P}function v(b){if(--b.usedTimes===0){let E=c.indexOf(b);c[E]=c[c.length-1],c.pop(),u.delete(b.cacheKey),b.destroy()}}function _(b){o.remove(b)}function S(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:y,acquireProgram:M,releaseProgram:v,releaseShaderCache:_,programs:c,dispose:S}}function X_(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function $_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function hm(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function um(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,x,g,m){let y=n[e];return y===void 0?(y={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:g,group:m},n[e]=y):(y.id=d.id,y.object=d,y.geometry=f,y.material=p,y.materialVariant=a(d),y.groupOrder=x,y.renderOrder=d.renderOrder,y.z=g,y.group=m),e++,y}function l(d,f,p,x,g,m,y){y.reversedDepth===!0&&(g=-g);let M=o(d,f,p,x,g,m);p.transmission>0?i.push(M):p.transparent===!0?s.push(M):t.push(M)}function c(d,f,p,x,g,m){let y=o(d,f,p,x,g,m);p.transmission>0?i.unshift(y):p.transparent===!0?s.unshift(y):t.unshift(y)}function u(d,f){t.length>1&&t.sort(d||$_),i.length>1&&i.sort(f||hm),s.length>1&&s.sort(f||hm)}function h(){for(let d=e,f=n.length;d<f;d++){let p=n[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function q_(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new um,n.set(i,[a])):s>=r.length?(a=new um,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Y_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new I,color:new Se};break;case"SpotLight":t={position:new I,direction:new I,color:new Se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new Se,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new Se,groundColor:new Se};break;case"RectAreaLight":t={color:new Se,position:new I,halfWidth:new I,halfHeight:new I};break}return n[e.id]=t,t}}}function J_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var j_=0;function Z_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function K_(n){let e=new Y_,t=J_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new I,r=new Et,a=new Et;function o(c){let u=0,h=0,d=0,f=0,p=0,x=0,g=0,m=0,y=0,M=0,v=0,_=0,S=0,b=0,E=0,P=0;c.sort(Z_);for(let U=0,B=c.length;U<B;U++){let D=c[U],H=D.color,W=D.intensity,Q=D.distance,Y=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Ns?Y=D.shadow.map.texture:Y=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)u+=H.r*W,h+=H.g*W,d+=H.b*W;else if(D.isSunLight){let F=e.get(D);if(F.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let k=D.shadow,J=t.get(D);J.shadowIntensity=k.intensity,J.shadowBias=k.bias,J.shadowNormalBias=k.normalBias,J.shadowRadius=k.radius,J.shadowMapSize.copy(k.mapSize).multiply(k.getFrameExtents()),i.sunShadow[p]=J,i.sunShadowMap[p]=Y;let z=k.getViewportCount();for(let K=0;K<z;K++)i.sunShadowMatrix[x+K]=k.getMatrix(K),i.sunShadowCascade[x+K]=k._cascadeData[K];x+=z,p++}i.sun[f]=F,f++}else if(D.isDirectionalLight){let F=e.get(D);if(F.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let k=D.shadow,J=t.get(D);J.shadowIntensity=k.intensity,J.shadowBias=k.bias,J.shadowNormalBias=k.normalBias,J.shadowRadius=k.radius,J.shadowMapSize=k.mapSize,i.directionalShadow[g]=J,i.directionalShadowMap[g]=Y,i.directionalShadowMatrix[g]=D.shadow.matrix,_++}i.directional[g]=F,g++}else if(D.isSpotLight){let F=e.get(D);F.position.setFromMatrixPosition(D.matrixWorld),F.color.copy(H).multiplyScalar(W),F.distance=Q,F.coneCos=Math.cos(D.angle),F.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),F.decay=D.decay,i.spot[y]=F;let k=D.shadow;if(D.map&&(i.spotLightMap[E]=D.map,E++,k.updateMatrices(D),D.castShadow&&P++),i.spotLightMatrix[y]=k.matrix,D.castShadow){let J=t.get(D);J.shadowIntensity=k.intensity,J.shadowBias=k.bias,J.shadowNormalBias=k.normalBias,J.shadowRadius=k.radius,J.shadowMapSize=k.mapSize,i.spotShadow[y]=J,i.spotShadowMap[y]=Y,b++}y++}else if(D.isRectAreaLight){let F=e.get(D);F.color.copy(H).multiplyScalar(W),F.halfWidth.set(D.width*.5,0,0),F.halfHeight.set(0,D.height*.5,0),i.rectArea[M]=F,M++}else if(D.isPointLight){let F=e.get(D);if(F.color.copy(D.color).multiplyScalar(D.intensity),F.distance=D.distance,F.decay=D.decay,D.castShadow){let k=D.shadow,J=t.get(D);J.shadowIntensity=k.intensity,J.shadowBias=k.bias,J.shadowNormalBias=k.normalBias,J.shadowRadius=k.radius,J.shadowMapSize=k.mapSize,J.shadowCameraNear=k.camera.near,J.shadowCameraFar=k.camera.far,i.pointShadow[m]=J,i.pointShadowMap[m]=Y,i.pointShadowMatrix[m]=D.shadow.matrix,S++}i.point[m]=F,m++}else if(D.isHemisphereLight){let F=e.get(D);F.skyColor.copy(D.color).multiplyScalar(W),F.groundColor.copy(D.groundColor).multiplyScalar(W),i.hemi[v]=F,v++}}M>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ce.LTC_FLOAT_1,i.rectAreaLTC2=Ce.LTC_FLOAT_2):(i.rectAreaLTC1=Ce.LTC_HALF_1,i.rectAreaLTC2=Ce.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;let A=i.hash;(A.sunLength!==f||A.directionalLength!==g||A.pointLength!==m||A.spotLength!==y||A.rectAreaLength!==M||A.hemiLength!==v||A.numSunShadows!==p||A.numDirectionalShadows!==_||A.numPointShadows!==S||A.numSpotShadows!==b||A.numSpotMaps!==E)&&(i.sun.length=f,i.directional.length=g,i.spot.length=y,i.rectArea.length=M,i.point.length=m,i.hemi.length=v,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.directionalShadowMatrix.length=_,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=b,i.spotShadowMap.length=b,i.spotLightMatrix.length=b+E-P,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=P,A.sunLength=f,A.directionalLength=g,A.pointLength=m,A.spotLength=y,A.rectAreaLength=M,A.hemiLength=v,A.numSunShadows=p,A.numDirectionalShadows=_,A.numPointShadows=S,A.numSpotShadows=b,A.numSpotMaps=E,i.version=j_++)}function l(c,u){let h=0,d=0,f=0,p=0,x=0,g=0,m=u.matrixWorldInverse;for(let y=0,M=c.length;y<M;y++){let v=c[y];if(v.isSunLight){let _=i.sun[h];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(m),h++}else if(v.isDirectionalLight){let _=i.directional[d];_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),d++}else if(v.isSpotLight){let _=i.spot[p];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),p++}else if(v.isRectAreaLight){let _=i.rectArea[x];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),a.identity(),r.copy(v.matrixWorld),r.premultiply(m),a.extractRotation(r),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),x++}else if(v.isPointLight){let _=i.point[f];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),f++}else if(v.isHemisphereLight){let _=i.hemi[g];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:i}}function dm(n){let e=new K_(n),t=[],i=[],s=[];function r(h){u.camera=h,t.length=0,i.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):t.push(h)}function o(h){i.push(h)}function l(){e.setup(t),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Q_(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new dm(n),e.set(s,[o])):r>=a.length?(o=new dm(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var e1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,t1=`uniform sampler2D shadow_pass;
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
}`,n1=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],i1=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],fm=new Et,Po=new I,od=new I;function s1(n,e,t){let i=new Ps,s=new Be,r=new Be,a=new Vt,o=new Kl,l=new Ql,c={},u=t.maxTextureSize,h={[ks]:yn,[yn]:ks,[Xn]:Xn},d=new Jt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Be},radius:{value:4}},vertexShader:e1,fragmentShader:t1}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new Ct;p.setAttribute("position",new $t(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new fe(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=go;let m=this.type;this.render=function(S,b,E){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;this.type===dc&&(Ye("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=go);let P=n.getRenderTarget(),A=n.getActiveCubeFace(),U=n.getActiveMipmapLevel(),B=n.state;B.setBlending(hs),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let D=m!==this.type;D&&b.traverse(function(H){H.material&&(Array.isArray(H.material)?H.material.forEach(W=>W.needsUpdate=!0):H.material.needsUpdate=!0)});for(let H=0,W=S.length;H<W;H++){let Q=S[H],Y=Q.shadow;if(Y===void 0){Ye("WebGLShadowMap:",Q,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);let F=Y.getFrameExtents();s.multiply(F),r.copy(Y.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/F.x),s.x=r.x*F.x,Y.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/F.y),s.y=r.y*F.y,Y.mapSize.y=r.y));let k=n.state.buffers.depth.getReversed();if(Y.camera._reversedDepth=k,Y.map===null||D===!0){if(Y.map!==null&&(Y.map.depthTexture!==null&&(Y.map.depthTexture.dispose(),Y.map.depthTexture=null),Y.map.dispose()),this.type===ia){if(Q.isPointLight){Ye("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Y.map=new mn(s.x,s.y,{format:Ns,type:Tn,minFilter:Hn,magFilter:Hn,generateMipmaps:!1}),Y.map.texture.name=Q.name+".shadowMap",Y.map.depthTexture=new ls(s.x,s.y,ui),Y.map.depthTexture.name=Q.name+".shadowMapDepth",Y.map.depthTexture.format=os,Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=En,Y.map.depthTexture.magFilter=En}else Q.isPointLight?(Y.map=new Lo(s.x),Y.map.depthTexture=new no(s.x,Ri)):(Y.map=new mn(s.x,s.y),Y.map.depthTexture=new ls(s.x,s.y,Ri)),Y.map.depthTexture.name=Q.name+".shadowMap",Y.map.depthTexture.format=os,this.type===go?(Y.map.depthTexture.compareFunction=k?Zu:ju,Y.map.depthTexture.minFilter=Hn,Y.map.depthTexture.magFilter=Hn):(Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=En,Y.map.depthTexture.magFilter=En);Y.camera.updateProjectionMatrix()}Y.map.isWebGLCubeRenderTarget!==!0&&(Y.map.width!==s.x||Y.map.height!==s.y)&&Y.map.setSize(s.x,s.y);let J=Y.map.isWebGLCubeRenderTarget?6:Y.getViewportCount();Q.isPointLight!==!0&&Y.updateMatrices(Q,E);let z=(Y.camera.layers.mask&4294967294)!==0?Y.camera.layers:E.layers;for(let K=0;K<J;K++){let Ee=Y.getCamera(K);if(Q.isPointLight){let V=Y.camera,ue=Y.matrix,Ae=Q.distance||V.far;Ae!==V.far&&(V.far=Ae,V.updateProjectionMatrix()),Po.setFromMatrixPosition(Q.matrixWorld),V.position.copy(Po),od.copy(V.position),od.add(n1[K]),V.up.copy(i1[K]),V.lookAt(od),V.updateMatrixWorld(),ue.makeTranslation(-Po.x,-Po.y,-Po.z),fm.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),Y._frustum.setFromProjectionMatrix(fm,V.coordinateSystem,V.reversedDepth)}if(Y.map.isWebGLCubeRenderTarget)n.setRenderTarget(Y.map,K),n.clear();else{K===0&&(n.setRenderTarget(Y.map),n.clear());let V=Y.getViewport(K);a.set(r.x*V.x,r.y*V.y,r.x*V.z,r.y*V.w),B.viewport(a)}i=Y.getFrustum(K),v(b,E,Ee,Q,z,this.type)}Y.isPointLightShadow!==!0&&this.type===ia&&y(Y,E),Y.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(P,A,U)};function y(S,b){let E=e.update(x);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new mn(s.x,s.y,{format:Ns,type:Tn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(b,null,E,d,x,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(b,null,E,f,x,null)}function M(S,b,E,P){let A=null,U=E.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(U!==void 0)A=U;else if(A=E.isPointLight===!0?l:o,n.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let B=A.uuid,D=b.uuid,H=c[B];H===void 0&&(H={},c[B]=H);let W=H[D];W===void 0&&(W=A.clone(),H[D]=W,b.addEventListener("dispose",_)),A=W}if(A.visible=b.visible,A.wireframe=b.wireframe,P===ia?A.side=b.shadowSide!==null?b.shadowSide:b.side:A.side=b.shadowSide!==null?b.shadowSide:h[b.side],A.alphaMap=b.alphaMap,A.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,A.map=b.map,A.clipShadows=b.clipShadows,A.clippingPlanes=b.clippingPlanes,A.clipIntersection=b.clipIntersection,A.displacementMap=b.displacementMap,A.displacementScale=b.displacementScale,A.displacementBias=b.displacementBias,A.wireframeLinewidth=b.wireframeLinewidth,A.linewidth=b.linewidth,E.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let B=n.properties.get(A);B.light=E}return A}function v(S,b,E,P,A,U){if(S.visible===!1)return;if(S.layers.test(A)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&U===ia)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,S.matrixWorld);let H=e.update(S),W=S.material;if(Array.isArray(W)){let Q=H.groups;for(let Y=0,F=Q.length;Y<F;Y++){let k=Q[Y],J=W[k.materialIndex];if(J&&J.visible){let z=M(S,J,P,U);S.onBeforeShadow(n,S,b,E,H,z,k),n.renderBufferDirect(E,null,H,z,S,k),S.onAfterShadow(n,S,b,E,H,z,k)}}}else if(W.visible){let Q=M(S,W,P,U);S.onBeforeShadow(n,S,b,E,H,Q,null),n.renderBufferDirect(E,null,H,Q,S,null),S.onAfterShadow(n,S,b,E,H,Q,null)}}let D=S.children;for(let H=0,W=D.length;H<W;H++)v(D[H],b,E,P,A,U)}function _(S){S.target.removeEventListener("dispose",_);for(let E in c){let P=c[E],A=S.target.uuid;A in P&&(P[A].dispose(),delete P[A])}}}function r1(n,e){function t(){let L=!1,ee=new Vt,le=null,pe=new Vt(0,0,0,0);return{setMask:function(we){le!==we&&!L&&(n.colorMask(we,we,we,we),le=we)},setLocked:function(we){L=we},setClear:function(we,Te,et,ce,at){at===!0&&(we*=ce,Te*=ce,et*=ce),ee.set(we,Te,et,ce),pe.equals(ee)===!1&&(n.clearColor(we,Te,et,ce),pe.copy(ee))},reset:function(){L=!1,le=null,pe.set(-1,0,0,0)}}}function i(){let L=!1,ee=!1,le=null,pe=null,we=null;return{setReversed:function(Te){if(ee!==Te){let et=e.get("EXT_clip_control");Te?et.clipControlEXT(et.LOWER_LEFT_EXT,et.ZERO_TO_ONE_EXT):et.clipControlEXT(et.LOWER_LEFT_EXT,et.NEGATIVE_ONE_TO_ONE_EXT),ee=Te;let ce=we;we=null,this.setClear(ce)}},getReversed:function(){return ee},setTest:function(Te){Te?me(n.DEPTH_TEST):Ke(n.DEPTH_TEST)},setMask:function(Te){le!==Te&&!L&&(n.depthMask(Te),le=Te)},setFunc:function(Te){if(ee&&(Te=Gp[Te]),pe!==Te){switch(Te){case Ul:n.depthFunc(n.NEVER);break;case Fl:n.depthFunc(n.ALWAYS);break;case Ol:n.depthFunc(n.LESS);break;case $r:n.depthFunc(n.LEQUAL);break;case Bl:n.depthFunc(n.EQUAL);break;case Hl:n.depthFunc(n.GEQUAL);break;case zl:n.depthFunc(n.GREATER);break;case Gl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}pe=Te}},setLocked:function(Te){L=Te},setClear:function(Te){we!==Te&&(we=Te,ee&&(Te=1-Te),n.clearDepth(Te))},reset:function(){L=!1,le=null,pe=null,we=null,ee=!1}}}function s(){let L=!1,ee=null,le=null,pe=null,we=null,Te=null,et=null,ce=null,at=null;return{setTest:function(Ge){L||(Ge?me(n.STENCIL_TEST):Ke(n.STENCIL_TEST))},setMask:function(Ge){ee!==Ge&&!L&&(n.stencilMask(Ge),ee=Ge)},setFunc:function(Ge,Re,dt){(le!==Ge||pe!==Re||we!==dt)&&(n.stencilFunc(Ge,Re,dt),le=Ge,pe=Re,we=dt)},setOp:function(Ge,Re,dt){(Te!==Ge||et!==Re||ce!==dt)&&(n.stencilOp(Ge,Re,dt),Te=Ge,et=Re,ce=dt)},setLocked:function(Ge){L=Ge},setClear:function(Ge){at!==Ge&&(n.clearStencil(Ge),at=Ge)},reset:function(){L=!1,ee=null,le=null,pe=null,we=null,Te=null,et=null,ce=null,at=null}}}let r=new t,a=new i,o=new s,l={},c=new WeakMap,u={},h={},d={},f=new WeakMap,p=[],x=null,g=!1,m=null,y=null,M=null,v=null,_=null,S=null,b=null,E=new Se(0,0,0),P=0,A=!1,U=null,B=null,D=null,H=null,W=null,Q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,F=0,k=n.getParameter(n.VERSION);k.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(k)[1]),Y=F>=1):k.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),Y=F>=2);let J=null,z={},K=n.getParameter(n.SCISSOR_BOX),Ee=n.getParameter(n.VIEWPORT),V=new Vt().fromArray(K),ue=new Vt().fromArray(Ee);function Ae(L,ee,le,pe){let we=new Uint8Array(4),Te=n.createTexture();n.bindTexture(L,Te),n.texParameteri(L,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(L,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let et=0;et<le;et++)L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY?n.texImage3D(ee,0,n.RGBA,1,1,pe,0,n.RGBA,n.UNSIGNED_BYTE,we):n.texImage2D(ee+et,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,we);return Te}let Le={};Le[n.TEXTURE_2D]=Ae(n.TEXTURE_2D,n.TEXTURE_2D,1),Le[n.TEXTURE_CUBE_MAP]=Ae(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Le[n.TEXTURE_2D_ARRAY]=Ae(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Le[n.TEXTURE_3D]=Ae(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),me(n.DEPTH_TEST),a.setFunc($r),Mt(!1),on(Uu),me(n.CULL_FACE),Ve(hs);function me(L){u[L]!==!0&&(n.enable(L),u[L]=!0)}function Ke(L){u[L]!==!1&&(n.disable(L),u[L]=!1)}function Xt(L,ee){return L===n.FRAMEBUFFER?d[n.DRAW_FRAMEBUFFER]===ee&&d[n.READ_FRAMEBUFFER]===ee?!1:(n.bindFramebuffer(n.FRAMEBUFFER,ee),d[n.DRAW_FRAMEBUFFER]=ee,d[n.READ_FRAMEBUFFER]=ee,!0):d[L]===ee?!1:(n.bindFramebuffer(L,ee),d[L]=ee,!0)}function qe(L){return L===n.FRAMEBUFFER&&(L=n.DRAW_FRAMEBUFFER),d[L]||null}function ae(L,ee){let le=p,pe=!1;if(L){le=f.get(ee),le===void 0&&(le=[],f.set(ee,le));let we=L.textures;if(le.length!==we.length||le[0]!==n.COLOR_ATTACHMENT0){for(let Te=0,et=we.length;Te<et;Te++)le[Te]=n.COLOR_ATTACHMENT0+Te;le.length=we.length,pe=!0}}else le[0]!==n.BACK&&(le[0]=n.BACK,pe=!0);pe&&n.drawBuffers(le)}function He(L){return x!==L?(n.useProgram(L),x=L,!0):!1}let De={[rr]:n.FUNC_ADD,[hp]:n.FUNC_SUBTRACT,[up]:n.FUNC_REVERSE_SUBTRACT};De[dp]=n.MIN,De[fp]=n.MAX;let We={[pp]:n.ZERO,[mp]:n.ONE,[gp]:n.SRC_COLOR,[Bu]:n.SRC_ALPHA,[Mp]:n.SRC_ALPHA_SATURATE,[vp]:n.DST_COLOR,[yp]:n.DST_ALPHA,[xp]:n.ONE_MINUS_SRC_COLOR,[Hu]:n.ONE_MINUS_SRC_ALPHA,[_p]:n.ONE_MINUS_DST_COLOR,[bp]:n.ONE_MINUS_DST_ALPHA,[Sp]:n.CONSTANT_COLOR,[wp]:n.ONE_MINUS_CONSTANT_COLOR,[Ep]:n.CONSTANT_ALPHA,[Tp]:n.ONE_MINUS_CONSTANT_ALPHA};function Ve(L,ee,le,pe,we,Te,et,ce,at,Ge){if(L===hs){g===!0&&(Ke(n.BLEND),g=!1);return}if(g===!1&&(me(n.BLEND),g=!0),L!==cp){if(L!==m||Ge!==A){if((y!==rr||_!==rr)&&(n.blendEquation(n.FUNC_ADD),y=rr,_=rr),Ge)switch(L){case sa:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case hi:n.blendFunc(n.ONE,n.ONE);break;case Fu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ou:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:nt("WebGLState: Invalid blending: ",L);break}else switch(L){case sa:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case hi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Fu:nt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ou:nt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:nt("WebGLState: Invalid blending: ",L);break}M=null,v=null,S=null,b=null,E.set(0,0,0),P=0,m=L,A=Ge}return}we=we||ee,Te=Te||le,et=et||pe,(ee!==y||we!==_)&&(n.blendEquationSeparate(De[ee],De[we]),y=ee,_=we),(le!==M||pe!==v||Te!==S||et!==b)&&(n.blendFuncSeparate(We[le],We[pe],We[Te],We[et]),M=le,v=pe,S=Te,b=et),(ce.equals(E)===!1||at!==P)&&(n.blendColor(ce.r,ce.g,ce.b,at),E.copy(ce),P=at),m=L,A=!1}function mt(L,ee){L.side===Xn?Ke(n.CULL_FACE):me(n.CULL_FACE);let le=L.side===yn;ee&&(le=!le),Mt(le),L.blending===sa&&L.transparent===!1?Ve(hs):Ve(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let pe=L.stencilWrite;o.setTest(pe),pe&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Jn(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?me(n.SAMPLE_ALPHA_TO_COVERAGE):Ke(n.SAMPLE_ALPHA_TO_COVERAGE)}function Mt(L){U!==L&&(L?n.frontFace(n.CW):n.frontFace(n.CCW),U=L)}function on(L){L!==op?(me(n.CULL_FACE),L!==B&&(L===Uu?n.cullFace(n.BACK):L===lp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ke(n.CULL_FACE),B=L}function dn(L){L!==D&&(Y&&n.lineWidth(L),D=L)}function Jn(L,ee,le){L?(me(n.POLYGON_OFFSET_FILL),(H!==ee||W!==le)&&(H=ee,W=le,a.getReversed()&&(ee=-ee,le=-le),n.polygonOffset(ee,le))):Ke(n.POLYGON_OFFSET_FILL)}function si(L){L?me(n.SCISSOR_TEST):Ke(n.SCISSOR_TEST)}function ri(L){L===void 0&&(L=n.TEXTURE0+Q-1),J!==L&&(n.activeTexture(L),J=L)}function O(L,ee,le){le===void 0&&(J===null?le=n.TEXTURE0+Q-1:le=J);let pe=z[le];pe===void 0&&(pe={type:void 0,texture:void 0},z[le]=pe),(pe.type!==L||pe.texture!==ee)&&(J!==le&&(n.activeTexture(le),J=le),n.bindTexture(L,ee||Le[L]),pe.type=L,pe.texture=ee)}function ai(){let L=z[J];L!==void 0&&L.type!==void 0&&(n.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function zt(){try{n.compressedTexImage2D(...arguments)}catch(L){nt("WebGLState:",L)}}function Gt(){try{n.compressedTexImage3D(...arguments)}catch(L){nt("WebGLState:",L)}}function be(){try{n.texSubImage2D(...arguments)}catch(L){nt("WebGLState:",L)}}function fn(){try{n.texSubImage3D(...arguments)}catch(L){nt("WebGLState:",L)}}function Qe(){try{n.compressedTexSubImage2D(...arguments)}catch(L){nt("WebGLState:",L)}}function st(){try{n.compressedTexSubImage3D(...arguments)}catch(L){nt("WebGLState:",L)}}function R(){try{n.texStorage2D(...arguments)}catch(L){nt("WebGLState:",L)}}function w(){try{n.texStorage3D(...arguments)}catch(L){nt("WebGLState:",L)}}function q(){try{n.texImage2D(...arguments)}catch(L){nt("WebGLState:",L)}}function de(){try{n.texImage3D(...arguments)}catch(L){nt("WebGLState:",L)}}function se(L){return h[L]!==void 0?h[L]:n.getParameter(L)}function xe(L,ee){h[L]!==ee&&(n.pixelStorei(L,ee),h[L]=ee)}function ve(L){V.equals(L)===!1&&(n.scissor(L.x,L.y,L.z,L.w),V.copy(L))}function te(L){ue.equals(L)===!1&&(n.viewport(L.x,L.y,L.z,L.w),ue.copy(L))}function ie(L,ee){let le=c.get(ee);le===void 0&&(le=new WeakMap,c.set(ee,le));let pe=le.get(L);pe===void 0&&(pe=n.getUniformBlockIndex(ee,L.name),n.uniformBlockBinding(ee,pe,pe),le.set(L,pe))}function ye(L,ee,le){let we=c.get(ee).get(L);l[we]!==le&&(n.bindBufferBase(n.UNIFORM_BUFFER,we,le),l[we]=le)}function Ue(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},h={},J=null,z={},d={},l={},f=new WeakMap,p=[],x=null,g=!1,m=null,y=null,M=null,v=null,_=null,S=null,b=null,E=new Se(0,0,0),P=0,A=!1,U=null,B=null,D=null,H=null,W=null,V.set(0,0,n.canvas.width,n.canvas.height),ue.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:me,disable:Ke,bindFramebuffer:Xt,getBoundFramebuffer:qe,drawBuffers:ae,useProgram:He,setBlending:Ve,setMaterial:mt,setFlipSided:Mt,setCullFace:on,setLineWidth:dn,setPolygonOffset:Jn,setScissorTest:si,activeTexture:ri,bindTexture:O,unbindTexture:ai,compressedTexImage2D:zt,compressedTexImage3D:Gt,texImage2D:q,texImage3D:de,pixelStorei:xe,getParameter:se,updateUBOMapping:ie,uniformBlockBinding:ye,texStorage2D:R,texStorage3D:w,texSubImage2D:be,texSubImage3D:fn,compressedTexSubImage2D:Qe,compressedTexSubImage3D:st,scissor:ve,viewport:te,reset:Ue}}function a1(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Be,u=new WeakMap,h=new Set,d,f=new WeakMap,p=new Set,x=new FinalizationRegistry(R=>p.delete(R)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,w){return g?new OffscreenCanvas(R,w):Xa("canvas")}function y(R,w,q){let de=1,se=st(R);if((se.width>q||se.height>q)&&(de=q/Math.max(se.width,se.height)),de<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let xe=Math.floor(de*se.width),ve=Math.floor(de*se.height);d===void 0&&(d=m(xe,ve));let te=w?m(xe,ve):d;return te.width=xe,te.height=ve,te.getContext("2d").drawImage(R,0,0,xe,ve),Ye("WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+xe+"x"+ve+")."),te}else return"data"in R&&Ye("WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),R;return R}function M(R){return R.generateMipmaps}function v(R){n.generateMipmap(R)}function _(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(R,w,q,de,se,xe=!1){if(R!==null){if(n[R]!==void 0)return n[R];Ye("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ve;de&&(ve=e.get("EXT_texture_norm16"),ve||Ye("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let te=w;if(w===n.RED&&(q===n.FLOAT&&(te=n.R32F),q===n.HALF_FLOAT&&(te=n.R16F),q===n.UNSIGNED_BYTE&&(te=n.R8),q===n.UNSIGNED_SHORT&&ve&&(te=ve.R16_EXT),q===n.SHORT&&ve&&(te=ve.R16_SNORM_EXT)),w===n.RED_INTEGER&&(q===n.UNSIGNED_BYTE&&(te=n.R8UI),q===n.UNSIGNED_SHORT&&(te=n.R16UI),q===n.UNSIGNED_INT&&(te=n.R32UI),q===n.BYTE&&(te=n.R8I),q===n.SHORT&&(te=n.R16I),q===n.INT&&(te=n.R32I)),w===n.RG&&(q===n.FLOAT&&(te=n.RG32F),q===n.HALF_FLOAT&&(te=n.RG16F),q===n.UNSIGNED_BYTE&&(te=n.RG8),q===n.UNSIGNED_SHORT&&ve&&(te=ve.RG16_EXT),q===n.SHORT&&ve&&(te=ve.RG16_SNORM_EXT)),w===n.RG_INTEGER&&(q===n.UNSIGNED_BYTE&&(te=n.RG8UI),q===n.UNSIGNED_SHORT&&(te=n.RG16UI),q===n.UNSIGNED_INT&&(te=n.RG32UI),q===n.BYTE&&(te=n.RG8I),q===n.SHORT&&(te=n.RG16I),q===n.INT&&(te=n.RG32I)),w===n.RGB_INTEGER&&(q===n.UNSIGNED_BYTE&&(te=n.RGB8UI),q===n.UNSIGNED_SHORT&&(te=n.RGB16UI),q===n.UNSIGNED_INT&&(te=n.RGB32UI),q===n.BYTE&&(te=n.RGB8I),q===n.SHORT&&(te=n.RGB16I),q===n.INT&&(te=n.RGB32I)),w===n.RGBA_INTEGER&&(q===n.UNSIGNED_BYTE&&(te=n.RGBA8UI),q===n.UNSIGNED_SHORT&&(te=n.RGBA16UI),q===n.UNSIGNED_INT&&(te=n.RGBA32UI),q===n.BYTE&&(te=n.RGBA8I),q===n.SHORT&&(te=n.RGBA16I),q===n.INT&&(te=n.RGBA32I)),w===n.RGB&&(q===n.UNSIGNED_SHORT&&ve&&(te=ve.RGB16_EXT),q===n.SHORT&&ve&&(te=ve.RGB16_SNORM_EXT),q===n.UNSIGNED_INT_5_9_9_9_REV&&(te=n.RGB9_E5),q===n.UNSIGNED_INT_10F_11F_11F_REV&&(te=n.R11F_G11F_B10F)),w===n.RGBA){let ie=xe?Wa:ct.getTransfer(se);q===n.FLOAT&&(te=n.RGBA32F),q===n.HALF_FLOAT&&(te=n.RGBA16F),q===n.UNSIGNED_BYTE&&(te=ie===At?n.SRGB8_ALPHA8:n.RGBA8),q===n.UNSIGNED_SHORT&&ve&&(te=ve.RGBA16_EXT),q===n.SHORT&&ve&&(te=ve.RGBA16_SNORM_EXT),q===n.UNSIGNED_SHORT_4_4_4_4&&(te=n.RGBA4),q===n.UNSIGNED_SHORT_5_5_5_1&&(te=n.RGB5_A1)}return(te===n.R16F||te===n.R32F||te===n.RG16F||te===n.RG32F||te===n.RGBA16F||te===n.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function b(R,w){let q;return R?w===null||w===Ri||w===lr?q=n.DEPTH24_STENCIL8:w===ui?q=n.DEPTH32F_STENCIL8:w===aa&&(q=n.DEPTH24_STENCIL8,Ye("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Ri||w===lr?q=n.DEPTH_COMPONENT24:w===ui?q=n.DEPTH_COMPONENT32F:w===aa&&(q=n.DEPTH_COMPONENT16),q}function E(R,w){return M(R)===!0||R.isFramebufferTexture&&R.minFilter!==En&&R.minFilter!==Hn?Math.log2(Math.max(w.width,w.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?w.mipmaps.length:1}function P(R){let w=new WeakRef(R);i.get(R).__ref=w,p.add(w),x.register(R,w,w)}function A(R){let w=i.get(R).__ref;w!==void 0&&(p.delete(w),x.unregister(w))}function U(R){D(R.target)}function B(R){H(R.target)}function D(R){R.removeEventListener("dispose",U),A(R),Q(R),R.isVideoTexture&&u.delete(R),R.isHTMLTexture&&h.delete(R)}function H(R){R.removeEventListener("dispose",B),A(R),F(R)}function W(){for(let R of p){let w=R.deref();w!==void 0&&(w.isRenderTarget===!0?H(w):D(w))}p.clear(),h.clear()}function Q(R){let w=i.get(R);if(w.__webglInit===void 0)return;let q=R.source,de=f.get(q);if(de){let se=de[w.__cacheKey];se.usedTimes--,se.usedTimes===0&&Y(R),Object.keys(de).length===0&&f.delete(q)}i.remove(R)}function Y(R){let w=i.get(R);n.deleteTexture(w.__webglTexture);let q=R.source,de=f.get(q);delete de[w.__cacheKey],a.memory.textures--}function F(R){let w=i.get(R);w.__depthDisposeCallback&&w.__depthDisposeCallback();let q=R.depthTexture;if(q&&q.renderTarget===R&&D(q),R.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(w.__webglFramebuffer[se]))for(let xe=0;xe<w.__webglFramebuffer[se].length;xe++)n.deleteFramebuffer(w.__webglFramebuffer[se][xe]);else n.deleteFramebuffer(w.__webglFramebuffer[se]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[se])}else{if(Array.isArray(w.__webglFramebuffer))for(let se=0;se<w.__webglFramebuffer.length;se++)n.deleteFramebuffer(w.__webglFramebuffer[se]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let se=0;se<w.__webglColorRenderbuffer.length;se++)w.__webglColorRenderbuffer[se]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[se]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let de=R.textures;for(let se=0,xe=de.length;se<xe;se++){let ve=i.get(de[se]);ve.__webglTexture&&(n.deleteTexture(ve.__webglTexture),a.memory.textures--),i.remove(de[se])}i.remove(R)}let k=0;function J(){k=0}function z(){return k}function K(R){k=R}function Ee(){let R=k;return R>=s.maxTextures&&Ye("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),k+=1,R}function V(R){let w=[];return w.push(R.wrapS),w.push(R.wrapT),w.push(R.wrapR||0),w.push(R.magFilter),w.push(R.minFilter),w.push(R.anisotropy),w.push(R.internalFormat),w.push(R.format),w.push(R.type),w.push(R.generateMipmaps),w.push(R.mipmapsAutoUpdate),w.push(R.premultiplyAlpha),w.push(R.flipY),w.push(R.unpackAlignment),w.push(R.colorSpace),w.join()}function ue(R,w){let q=i.get(R);if(R.isVideoTexture&&fn(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&q.__version!==R.version){let de=R.image;if(de===null)Ye("WebGLRenderer: Texture marked for update but no image data found.");else if(de.complete===!1)Ye("WebGLRenderer: Texture marked for update but image is incomplete");else{Ve(q,R,w);return}}else R.isExternalTexture&&(q.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,q.__webglTexture,n.TEXTURE0+w)}function Ae(R,w){let q=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&q.__version!==R.version){Ve(q,R,w);return}else R.isExternalTexture&&(q.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,q.__webglTexture,n.TEXTURE0+w)}function Le(R,w){let q=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&q.__version!==R.version){Ve(q,R,w);return}t.bindTexture(n.TEXTURE_3D,q.__webglTexture,n.TEXTURE0+w)}function me(R,w){let q=i.get(R);if(R.version>0&&q.__version!==R.version){mt(q,R,w);return}t.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture,n.TEXTURE0+w)}let Ke={[Cs]:n.REPEAT,[Bi]:n.CLAMP_TO_EDGE,[Vl]:n.MIRRORED_REPEAT},Xt={[En]:n.NEAREST,[Cp]:n.NEAREST_MIPMAP_NEAREST,[Mo]:n.NEAREST_MIPMAP_LINEAR,[Hn]:n.LINEAR,[mc]:n.LINEAR_MIPMAP_NEAREST,[us]:n.LINEAR_MIPMAP_LINEAR},qe={[Dp]:n.NEVER,[Ku]:n.ALWAYS,[kp]:n.LESS,[ju]:n.LEQUAL,[Np]:n.EQUAL,[Zu]:n.GEQUAL,[Up]:n.GREATER,[Fp]:n.NOTEQUAL};function ae(R,w){if(w.type===ui&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===Hn||w.magFilter===mc||w.magFilter===Mo||w.magFilter===us||w.minFilter===Hn||w.minFilter===mc||w.minFilter===Mo||w.minFilter===us)&&Ye("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,Ke[w.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,Ke[w.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,Ke[w.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,Xt[w.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,Xt[w.minFilter]),w.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,qe[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===En||w.minFilter!==Mo&&w.minFilter!==us||w.type===ui&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let q=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function He(R,w){let q=!1;R.__webglInit===void 0&&(R.__webglInit=!0,w.addEventListener("dispose",U),P(w));let de=w.source,se=f.get(de);se===void 0&&(se={},f.set(de,se));let xe=V(w);if(xe!==R.__cacheKey){se[xe]===void 0&&(se[xe]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,q=!0),se[xe].usedTimes++;let ve=se[R.__cacheKey];ve!==void 0&&(se[R.__cacheKey].usedTimes--,ve.usedTimes===0&&Y(w)),R.__cacheKey=xe,R.__webglTexture=se[xe].texture}return q}function De(R,w,q){return Math.floor(Math.floor(R/q)/w)}function We(R,w,q,de){let xe=R.updateRanges;if(xe.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,w.width,w.height,q,de,w.data);else{xe.sort((Ue,L)=>Ue.start-L.start);let ve=0;for(let Ue=1;Ue<xe.length;Ue++){let L=xe[ve],ee=xe[Ue],le=L.start+L.count,pe=De(ee.start,w.width,4),we=De(L.start,w.width,4);ee.start<=le+1&&pe===we&&De(ee.start+ee.count-1,w.width,4)===pe?L.count=Math.max(L.count,ee.start+ee.count-L.start):(++ve,xe[ve]=ee)}xe.length=ve+1;let te=t.getParameter(n.UNPACK_ROW_LENGTH),ie=t.getParameter(n.UNPACK_SKIP_PIXELS),ye=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,w.width);for(let Ue=0,L=xe.length;Ue<L;Ue++){let ee=xe[Ue],le=Math.floor(ee.start/4),pe=Math.ceil(ee.count/4),we=le%w.width,Te=Math.floor(le/w.width),et=pe,ce=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,we),t.pixelStorei(n.UNPACK_SKIP_ROWS,Te),t.texSubImage2D(n.TEXTURE_2D,0,we,Te,et,ce,q,de,w.data)}R.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,te),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ie),t.pixelStorei(n.UNPACK_SKIP_ROWS,ye)}}function Ve(R,w,q){let de=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(de=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(de=n.TEXTURE_3D);let se=He(R,w),xe=w.source;t.bindTexture(de,R.__webglTexture,n.TEXTURE0+q);let ve=i.get(xe);if(xe.version!==ve.__version||se===!0){if(t.activeTexture(n.TEXTURE0+q),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let ce=ct.getPrimaries(ct.workingColorSpace),at=w.colorSpace===fs?null:ct.getPrimaries(w.colorSpace),Ge=w.colorSpace===fs||ce===at?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ge)}t.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment);let ie=y(w.image,!1,s.maxTextureSize);ie=Qe(w,ie);let ye=r.convert(w.format,w.colorSpace),Ue=r.convert(w.type),L=S(w.internalFormat,ye,Ue,w.normalized,w.colorSpace,w.isVideoTexture);ae(de,w);let ee,le=w.mipmaps,pe=w.isVideoTexture!==!0,we=ve.__version===void 0||se===!0,Te=xe.dataReady,et=E(w,ie);if(w.isDepthTexture)L=b(w.format===ds,w.type),we&&(pe?t.texStorage2D(n.TEXTURE_2D,1,L,ie.width,ie.height):t.texImage2D(n.TEXTURE_2D,0,L,ie.width,ie.height,0,ye,Ue,null));else if(w.isDataTexture)if(le.length>0){pe&&we&&t.texStorage2D(n.TEXTURE_2D,et,L,le[0].width,le[0].height);for(let ce=0,at=le.length;ce<at;ce++)ee=le[ce],pe?Te&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,ee.width,ee.height,ye,Ue,ee.data):t.texImage2D(n.TEXTURE_2D,ce,L,ee.width,ee.height,0,ye,Ue,ee.data);w.generateMipmaps=!1}else pe?(we&&t.texStorage2D(n.TEXTURE_2D,et,L,ie.width,ie.height),Te&&We(w,ie,ye,Ue)):t.texImage2D(n.TEXTURE_2D,0,L,ie.width,ie.height,0,ye,Ue,ie.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){pe&&we&&t.texStorage3D(n.TEXTURE_2D_ARRAY,et,L,le[0].width,le[0].height,ie.depth);for(let ce=0,at=le.length;ce<at;ce++)if(ee=le[ce],w.format!==Ci)if(ye!==null)if(pe){if(Te)if(w.layerUpdates.size>0){let Ge=rd(ee.width,ee.height,w.format,w.type);for(let Re of w.layerUpdates){let dt=ee.data.subarray(Re*Ge/ee.data.BYTES_PER_ELEMENT,(Re+1)*Ge/ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,Re,ee.width,ee.height,1,ye,dt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,0,ee.width,ee.height,ie.depth,ye,ee.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ce,L,ee.width,ee.height,ie.depth,0,ee.data,0,0);else Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pe?Te&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,0,ee.width,ee.height,ie.depth,ye,Ue,ee.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ce,L,ee.width,ee.height,ie.depth,0,ye,Ue,ee.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{pe&&we&&t.texStorage2D(n.TEXTURE_2D,et,L,le[0].width,le[0].height);for(let ce=0,at=le.length;ce<at;ce++)ee=le[ce],w.format!==Ci?ye!==null?pe?Te&&t.compressedTexSubImage2D(n.TEXTURE_2D,ce,0,0,ee.width,ee.height,ye,ee.data):t.compressedTexImage2D(n.TEXTURE_2D,ce,L,ee.width,ee.height,0,ee.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pe?Te&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,ee.width,ee.height,ye,Ue,ee.data):t.texImage2D(n.TEXTURE_2D,ce,L,ee.width,ee.height,0,ye,Ue,ee.data)}else if(w.isDataArrayTexture)if(pe){if(we&&t.texStorage3D(n.TEXTURE_2D_ARRAY,et,L,ie.width,ie.height,ie.depth),Te)if(w.layerUpdates.size>0){let ce=rd(ie.width,ie.height,w.format,w.type);for(let at of w.layerUpdates){let Ge=ie.data.subarray(at*ce/ie.data.BYTES_PER_ELEMENT,(at+1)*ce/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,at,ie.width,ie.height,1,ye,Ue,Ge)}w.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,ye,Ue,ie.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,L,ie.width,ie.height,ie.depth,0,ye,Ue,ie.data);else if(w.isData3DTexture)pe?(we&&t.texStorage3D(n.TEXTURE_3D,et,L,ie.width,ie.height,ie.depth),Te&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,ye,Ue,ie.data)):t.texImage3D(n.TEXTURE_3D,0,L,ie.width,ie.height,ie.depth,0,ye,Ue,ie.data);else if(w.isFramebufferTexture){if(we)if(pe)t.texStorage2D(n.TEXTURE_2D,et,L,ie.width,ie.height);else{let ce=ie.width,at=ie.height;for(let Ge=0;Ge<et;Ge++)t.texImage2D(n.TEXTURE_2D,Ge,L,ce,at,0,ye,Ue,null),ce>>=1,at>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in n){let ce=n.canvas;if(ce.hasAttribute("layoutsubtree")||ce.setAttribute("layoutsubtree","true"),ie.parentNode!==ce){ce.appendChild(ie),h.add(w),ce.onpaint=at=>{let Ge=at.changedElements;for(let Re of h)Ge.includes(Re.image)&&(Re.needsUpdate=!0)},ce.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,ie);else{let Ge=n.RGBA,Re=n.RGBA,dt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Ge,Re,dt,ie)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(le.length>0){if(pe&&we){let ce=st(le[0]);t.texStorage2D(n.TEXTURE_2D,et,L,ce.width,ce.height)}for(let ce=0,at=le.length;ce<at;ce++)ee=le[ce],pe?Te&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,ye,Ue,ee):t.texImage2D(n.TEXTURE_2D,ce,L,ye,Ue,ee);w.generateMipmaps=!1}else if(pe){if(we){let ce=st(ie);t.texStorage2D(n.TEXTURE_2D,et,L,ce.width,ce.height)}Te&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ye,Ue,ie)}else t.texImage2D(n.TEXTURE_2D,0,L,ye,Ue,ie);M(w)&&w.mipmapsAutoUpdate===!0&&v(de),ve.__version=xe.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function mt(R,w,q){if(w.image.length!==6)return;let de=He(R,w),se=w.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+q);let xe=i.get(se);if(se.version!==xe.__version||de===!0){t.activeTexture(n.TEXTURE0+q);let ve=ct.getPrimaries(ct.workingColorSpace),te=w.colorSpace===fs?null:ct.getPrimaries(w.colorSpace),ie=w.colorSpace===fs||ve===te?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let ye=w.isCompressedTexture||w.image[0].isCompressedTexture,Ue=w.image[0]&&w.image[0].isDataTexture,L=[];for(let Re=0;Re<6;Re++)!ye&&!Ue?L[Re]=y(w.image[Re],!0,s.maxCubemapSize):L[Re]=Ue?w.image[Re].image:w.image[Re],L[Re]=Qe(w,L[Re]);let ee=L[0],le=r.convert(w.format,w.colorSpace),pe=r.convert(w.type),we=S(w.internalFormat,le,pe,w.normalized,w.colorSpace),Te=w.isVideoTexture!==!0,et=xe.__version===void 0||de===!0,ce=se.dataReady,at=E(w,ee);ae(n.TEXTURE_CUBE_MAP,w);let Ge;if(w.isDepthTexture){if(we=b(w.format===ds,w.type),et)if(Te)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,we,ee.width,ee.height);else for(let Re=0;Re<6;Re++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,we,ee.width,ee.height,0,le,pe,null)}else if(ye){Te&&et&&t.texStorage2D(n.TEXTURE_CUBE_MAP,at,we,ee.width,ee.height);for(let Re=0;Re<6;Re++){Ge=L[Re].mipmaps;for(let dt=0;dt<Ge.length;dt++){let Sn=Ge[dt];w.format!==Ci?le!==null?Te?ce&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,dt,0,0,Sn.width,Sn.height,le,Sn.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,dt,we,Sn.width,Sn.height,0,Sn.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Te?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,dt,0,0,Sn.width,Sn.height,le,pe,Sn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,dt,we,Sn.width,Sn.height,0,le,pe,Sn.data)}}}else{if(Ge=w.mipmaps,Te&&et){Ge.length>0&&at++;let Re=st(L[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,at,we,Re.width,Re.height)}for(let Re=0;Re<6;Re++)if(Ue){Te?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,L[Re].width,L[Re].height,le,pe,L[Re].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,we,L[Re].width,L[Re].height,0,le,pe,L[Re].data);for(let dt=0;dt<Ge.length;dt++){let Ms=Ge[dt].image[Re].image;Te?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,dt+1,0,0,Ms.width,Ms.height,le,pe,Ms.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,dt+1,we,Ms.width,Ms.height,0,le,pe,Ms.data)}}else{Te?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,le,pe,L[Re]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,we,le,pe,L[Re]);for(let dt=0;dt<Ge.length;dt++){let Sn=Ge[dt];Te?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,dt+1,0,0,le,pe,Sn.image[Re]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Re,dt+1,we,le,pe,Sn.image[Re])}}}M(w)&&w.mipmapsAutoUpdate===!0&&v(n.TEXTURE_CUBE_MAP),xe.__version=se.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function Mt(R,w,q,de,se,xe){let ve=r.convert(q.format,q.colorSpace),te=r.convert(q.type),ie=S(q.internalFormat,ve,te,q.normalized,q.colorSpace),ye=i.get(w),Ue=i.get(q);if(Ue.__renderTarget=w,!ye.__hasExternalTextures){let L=Math.max(1,w.width>>xe),ee=Math.max(1,w.height>>xe);se===n.TEXTURE_3D||se===n.TEXTURE_2D_ARRAY?t.texImage3D(se,xe,ie,L,ee,w.depth,0,ve,te,null):t.texImage2D(se,xe,ie,L,ee,0,ve,te,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),be(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,de,se,Ue.__webglTexture,0,Gt(w)):(se===n.TEXTURE_2D||se>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,de,se,Ue.__webglTexture,xe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function on(R,w,q){if(n.bindRenderbuffer(n.RENDERBUFFER,R),w.depthBuffer){let de=w.depthTexture,se=de&&de.isDepthTexture?de.type:null,xe=b(w.stencilBuffer,se),ve=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;be(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Gt(w),xe,w.width,w.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,Gt(w),xe,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,xe,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ve,n.RENDERBUFFER,R)}else{let de=w.textures;for(let se=0;se<de.length;se++){let xe=de[se],ve=r.convert(xe.format,xe.colorSpace),te=r.convert(xe.type),ie=S(xe.internalFormat,ve,te,xe.normalized,xe.colorSpace);be(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Gt(w),ie,w.width,w.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,Gt(w),ie,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,ie,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function dn(R,w,q){let de=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let se=i.get(w.depthTexture);se.__renderTarget=w;let xe=de?w.depthTexture.image[0]:w.depthTexture.image;(!se.__webglTexture||xe.width!==w.width||xe.height!==w.height)&&(xe.width=w.width,xe.height=w.height,w.depthTexture.needsUpdate=!0),de?me(w.depthTexture,0):ue(w.depthTexture,0);let ve=se.__webglTexture,te=Gt(w),ie=de?n.TEXTURE_CUBE_MAP_POSITIVE_X+q:n.TEXTURE_2D,ye=w.depthTexture.format===ds?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(w.depthTexture.format===os)be(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ye,ie,ve,0,te):n.framebufferTexture2D(n.FRAMEBUFFER,ye,ie,ve,0);else if(w.depthTexture.format===ds)be(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ye,ie,ve,0,te):n.framebufferTexture2D(n.FRAMEBUFFER,ye,ie,ve,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Jn(R){let w=i.get(R),q=R.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==R.depthTexture){let de=R.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),de){let se=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,de.removeEventListener("dispose",se)};de.addEventListener("dispose",se),w.__depthDisposeCallback=se}w.__boundDepthTexture=de}if(R.depthTexture&&!w.__autoAllocateDepthBuffer)if(q)for(let de=0;de<6;de++)dn(w.__webglFramebuffer[de],R,de);else R.texture.mipmaps.length>0?dn(w.__webglFramebuffer[0],R,0):dn(w.__webglFramebuffer,R,0);else if(q){w.__webglDepthbuffer=[];for(let de=0;de<6;de++)if(t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[de]),w.__webglDepthbuffer[de]===void 0)w.__webglDepthbuffer[de]=n.createRenderbuffer(),on(w.__webglDepthbuffer[de],R,!1);else{let se=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xe=w.__webglDepthbuffer[de];n.bindRenderbuffer(n.RENDERBUFFER,xe),n.framebufferRenderbuffer(n.FRAMEBUFFER,se,n.RENDERBUFFER,xe)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),on(w.__webglDepthbuffer,R,!1);else{let se=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xe=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,xe),n.framebufferRenderbuffer(n.FRAMEBUFFER,se,n.RENDERBUFFER,xe)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function si(R,w,q){let de=i.get(R);w!==void 0&&Mt(de.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),q!==void 0&&Jn(R)}function ri(R){let w=R.texture,q=i.get(R),de=i.get(w);R.addEventListener("dispose",B),P(R);let se=R.textures,xe=R.isWebGLCubeRenderTarget===!0,ve=se.length>1;if(ve||(de.__webglTexture===void 0&&(de.__webglTexture=n.createTexture()),de.__version=w.version,a.memory.textures++),xe){q.__webglFramebuffer=[];for(let te=0;te<6;te++)if(w.mipmaps.length>0){q.__webglFramebuffer[te]=[];for(let ie=0;ie<w.mipmaps.length;ie++)q.__webglFramebuffer[te][ie]=n.createFramebuffer()}else q.__webglFramebuffer[te]=n.createFramebuffer()}else{if(w.mipmaps.length>0){q.__webglFramebuffer=[];for(let te=0;te<w.mipmaps.length;te++)q.__webglFramebuffer[te]=n.createFramebuffer()}else q.__webglFramebuffer=n.createFramebuffer();if(ve)for(let te=0,ie=se.length;te<ie;te++){let ye=i.get(se[te]);ye.__webglTexture===void 0&&(ye.__webglTexture=n.createTexture(),a.memory.textures++)}if(R.samples>0&&be(R)===!1){q.__webglMultisampledFramebuffer=n.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let te=0;te<se.length;te++){let ie=se[te];q.__webglColorRenderbuffer[te]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,q.__webglColorRenderbuffer[te]);let ye=r.convert(ie.format,ie.colorSpace),Ue=r.convert(ie.type),L=S(ie.internalFormat,ye,Ue,ie.normalized,ie.colorSpace,R.isXRRenderTarget===!0),ee=Gt(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,ee,L,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+te,n.RENDERBUFFER,q.__webglColorRenderbuffer[te])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(q.__webglDepthRenderbuffer=n.createRenderbuffer(),on(q.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(xe){t.bindTexture(n.TEXTURE_CUBE_MAP,de.__webglTexture),ae(n.TEXTURE_CUBE_MAP,w);for(let te=0;te<6;te++)if(w.mipmaps.length>0)for(let ie=0;ie<w.mipmaps.length;ie++)Mt(q.__webglFramebuffer[te][ie],R,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+te,ie);else Mt(q.__webglFramebuffer[te],R,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0);M(w)?v(n.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(ve){for(let te=0,ie=se.length;te<ie;te++){let ye=se[te],Ue=i.get(ye),L=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(L=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(L,Ue.__webglTexture),ae(L,ye),Mt(q.__webglFramebuffer,R,ye,n.COLOR_ATTACHMENT0+te,L,0),M(ye)&&v(L)}t.unbindTexture()}else{let te=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(te=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(te,de.__webglTexture),ae(te,w),w.mipmaps.length>0)for(let ie=0;ie<w.mipmaps.length;ie++)Mt(q.__webglFramebuffer[ie],R,w,n.COLOR_ATTACHMENT0,te,ie);else Mt(q.__webglFramebuffer,R,w,n.COLOR_ATTACHMENT0,te,0);M(w)?v(te):w.mipmaps.length>0&&n.texParameteri(te,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&Jn(R)}function O(R){let w=R.textures;for(let q=0,de=w.length;q<de;q++){let se=w[q];if(M(se)&&se.mipmapsAutoUpdate===!0){let xe=_(R),ve=i.get(se).__webglTexture;t.bindTexture(xe,ve),v(xe),t.unbindTexture()}}}let ai=[];function zt(R){if(R.samples>0){if(be(R)===!1){let w=R.textures,q=R.width,de=R.height,se=n.COLOR_BUFFER_BIT,xe=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ve=i.get(R),te=w.length>1;if(te)for(let ye=0;ye<w.length;ye++)t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let ye=0;ye<w.length;ye++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(se|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(se|=n.STENCIL_BUFFER_BIT)),te){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ve.__webglColorRenderbuffer[ye]);let Ue=i.get(w[ye]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ue,0)}n.blitFramebuffer(0,0,q,de,0,0,q,de,se,n.NEAREST),l===!0&&(ai.length=0,ai.push(n.COLOR_ATTACHMENT0+ye),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&ai.push(xe),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ai))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),te)for(let ye=0;ye<w.length;ye++){t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.RENDERBUFFER,ve.__webglColorRenderbuffer[ye]);let Ue=i.get(w[ye]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.TEXTURE_2D,Ue,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let w=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function Gt(R){return Math.min(s.maxSamples,R.samples)}function be(R){let w=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function fn(R){let w=a.render.frame;u.get(R)!==w&&(u.set(R,w),R.update())}function Qe(R,w){let q=R.colorSpace,de=R.format,se=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||q!==Va&&q!==fs&&(ct.getTransfer(q)===At?(de!==Ci||se!==$n)&&Ye("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):nt("WebGLTextures: Unsupported texture color space:",q)),w}function st(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Ee,this.resetTextureUnits=J,this.getTextureUnits=z,this.setTextureUnits=K,this.setTexture2D=ue,this.setTexture2DArray=Ae,this.setTexture3D=Le,this.setTextureCube=me,this.rebindTextures=si,this.setupRenderTarget=ri,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=zt,this.setupDepthRenderbuffer=Jn,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=be,this.dispose=W}function o1(n,e){function t(i,s=fs){let r,a=ct.getTransfer(s);if(i===$n)return n.UNSIGNED_BYTE;if(i===xc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===yc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===$u)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===qu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Wu)return n.BYTE;if(i===Xu)return n.SHORT;if(i===aa)return n.UNSIGNED_SHORT;if(i===gc)return n.INT;if(i===Ri)return n.UNSIGNED_INT;if(i===ui)return n.FLOAT;if(i===Tn)return n.HALF_FLOAT;if(i===Yu)return n.ALPHA;if(i===Ju)return n.RGB;if(i===Ci)return n.RGBA;if(i===os)return n.DEPTH_COMPONENT;if(i===ds)return n.DEPTH_STENCIL;if(i===bc)return n.RED;if(i===vc)return n.RED_INTEGER;if(i===Ns)return n.RG;if(i===_c)return n.RG_INTEGER;if(i===Mc)return n.RGBA_INTEGER;if(i===So||i===wo||i===Eo||i===To)if(a===At)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===So)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===To)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===So)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===wo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Eo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===To)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Sc||i===wc||i===Ec||i===Tc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Sc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===wc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ec)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Tc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ac||i===Rc||i===Cc||i===Pc||i===Ic||i===Ao||i===Lc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ac||i===Rc)return a===At?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Cc)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Pc)return r.COMPRESSED_R11_EAC;if(i===Ic)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Ao)return r.COMPRESSED_RG11_EAC;if(i===Lc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Dc||i===kc||i===Nc||i===Uc||i===Fc||i===Oc||i===Bc||i===Hc||i===zc||i===Gc||i===Vc||i===Wc||i===Xc||i===$c)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Dc)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===kc)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Nc)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Uc)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Fc)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Oc)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Bc)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Hc)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===zc)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Gc)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Vc)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Wc)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Xc)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===$c)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===qc||i===Yc||i===Jc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===qc)return a===At?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Yc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Jc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===jc||i===Zc||i===Ro||i===Kc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===jc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Zc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ro)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Kc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===lr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var l1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,c1=`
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

}`,pd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new io(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Jt({vertexShader:l1,fragmentShader:c1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new fe(new Xi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},md=class extends Hi{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,p=null,x=typeof XRWebGLBinding<"u",g=new pd,m={},y=t.getContextAttributes(),M=null,v=null,_=[],S=[],b=new Be,E=null,P=null,A=new Nn;A.viewport=new Vt;let U=new Nn;U.viewport=new Vt;let B=[A,U],D=new hc,H=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let ue=_[V];return ue===void 0&&(ue=new jr,_[V]=ue),ue.getTargetRaySpace()},this.getControllerGrip=function(V){let ue=_[V];return ue===void 0&&(ue=new jr,_[V]=ue),ue.getGripSpace()},this.getHand=function(V){let ue=_[V];return ue===void 0&&(ue=new jr,_[V]=ue),ue.getHandSpace()};function Q(V){let ue=S.indexOf(V.inputSource);if(ue===-1)return;let Ae=_[ue];Ae!==void 0&&(Ae.update(V.inputSource,V.frame,c||a),Ae.dispatchEvent({type:V.type,data:V.inputSource}))}function Y(){s.removeEventListener("select",Q),s.removeEventListener("selectstart",Q),s.removeEventListener("selectend",Q),s.removeEventListener("squeeze",Q),s.removeEventListener("squeezestart",Q),s.removeEventListener("squeezeend",Q),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",F);for(let V=0;V<_.length;V++){let ue=S[V];ue!==null&&(S[V]=null,_[V].disconnect(ue))}H=null,W=null,g.reset();for(let V in m)delete m[V];if(e.setRenderTarget(M),f=null,d=null,h=null,s=null,v=null,Ee.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(b.width,b.height,!1),P!==null){let V=P.camera;V.fov=P.fov,V.zoom=P.zoom,V.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,i.isPresenting===!0&&Ye("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){o=V,i.isPresenting===!0&&Ye("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(V){c=V},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(V){if(s=V,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",Q),s.addEventListener("selectstart",Q),s.addEventListener("selectend",Q),s.addEventListener("squeeze",Q),s.addEventListener("squeezestart",Q),s.addEventListener("squeezeend",Q),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",F),y.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(b),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ae=null,Le=null,me=null;y.depth&&(me=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ae=y.stencil?ds:os,Le=y.stencil?lr:Ri);let Ke={colorFormat:t.RGBA8,depthFormat:me,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(Ke),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new mn(d.textureWidth,d.textureHeight,{format:Ci,type:$n,depthTexture:new ls(d.textureWidth,d.textureHeight,Le,void 0,void 0,void 0,void 0,void 0,void 0,Ae),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Ae={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Ae),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new mn(f.framebufferWidth,f.framebufferHeight,{format:Ci,type:$n,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ee.setContext(s),Ee.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function F(V){for(let ue=0;ue<V.removed.length;ue++){let Ae=V.removed[ue],Le=S.indexOf(Ae);Le>=0&&(S[Le]=null,_[Le].disconnect(Ae))}for(let ue=0;ue<V.added.length;ue++){let Ae=V.added[ue],Le=S.indexOf(Ae);if(Le===-1){for(let Ke=0;Ke<_.length;Ke++)if(Ke>=S.length){S.push(Ae),Le=Ke;break}else if(S[Ke]===null){S[Ke]=Ae,Le=Ke;break}if(Le===-1)break}let me=_[Le];me&&me.connect(Ae)}}function k(V,ue){ue===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(ue.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(s===null)return;let ue=V.near,Ae=V.far;g.texture!==null&&(g.depthNear>0&&(ue=g.depthNear),g.depthFar>0&&(Ae=g.depthFar)),D.near=U.near=A.near=ue,D.far=U.far=A.far=Ae,(H!==D.near||W!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),H=D.near,W=D.far),D.layers.mask=V.layers.mask|6,A.layers.mask=D.layers.mask&-5,U.layers.mask=D.layers.mask&-3;let Le=V.parent,me=D.cameras;k(D,Le);for(let Ke=0;Ke<me.length;Ke++)k(me[Ke],Le);D.projectionMatrix.copy(A.projectionMatrix),D.projectionMatrixInverse.copy(A.projectionMatrixInverse),P===null&&V.isPerspectiveCamera&&(P={camera:V,fov:V.fov,zoom:V.zoom}),J(V,D,Le)};function J(V,ue,Ae){Ae===null?V.matrix.copy(ue.matrixWorld):(V.matrix.copy(Ae.matrixWorld),V.matrix.invert(),V.matrix.multiply(ue.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(ue.projectionMatrix),V.projectionMatrixInverse.copy(ue.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=Xl*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(V){l=V,d!==null&&(d.fixedFoveation=V),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=V)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(D)},this.getCameraTexture=function(V){return m[V]};let z=null;function K(V,ue){if(u=ue.getViewerPose(c||a),p=ue,u!==null){let Ae=u.views;f!==null&&(e.setRenderTargetFramebuffer(v,f.framebuffer),e.setRenderTarget(v));let Le=!1;Ae.length!==D.cameras.length&&(D.cameras.length=0,Le=!0);for(let qe=0;qe<Ae.length;qe++){let ae=Ae[qe],He=null;if(f!==null)He=f.getViewport(ae);else{let We=h.getViewSubImage(d,ae);He=We.viewport,qe===0&&(e.setRenderTargetTextures(v,We.colorTexture,We.depthStencilTexture),e.setRenderTarget(v))}let De=B[qe];De===void 0&&(De=new Nn,De.layers.enable(qe),De.viewport=new Vt,B[qe]=De),De.matrix.fromArray(ae.transform.matrix),De.matrix.decompose(De.position,De.quaternion,De.scale),De.projectionMatrix.fromArray(ae.projectionMatrix),De.projectionMatrixInverse.copy(De.projectionMatrix).invert(),De.viewport.set(He.x,He.y,He.width,He.height),qe===0&&(D.matrix.copy(De.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Le===!0&&D.cameras.push(De)}let me=s.enabledFeatures;if(me&&me.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=i.getBinding();let qe=h.getDepthInformation(Ae[0]);qe&&qe.isValid&&qe.texture&&g.init(qe,s.renderState)}if(me&&me.includes("camera-access")&&x){e.state.unbindTexture(),h=i.getBinding();for(let qe=0;qe<Ae.length;qe++){let ae=Ae[qe].camera;if(ae){let He=m[ae];He||(He=new io,m[ae]=He);let De=h.getCameraImage(ae);He.sourceTexture=De}}}}for(let Ae=0;Ae<_.length;Ae++){let Le=S[Ae],me=_[Ae];Le!==null&&me!==void 0&&me.update(Le,ue,c||a)}z&&z(V,ue),ue.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ue}),p=null}let Ee=new pm;Ee.setAnimationLoop(K),this.setAnimationLoop=function(V){z=V},this.dispose=function(){}}},h1=new Et,wm=new it;wm.set(-1,0,0,0,1,0,0,0,1);function u1(n,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,nd(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,y,M,v){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),h(g,m)):m.isMeshPhongMaterial?(r(g,m),u(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,v)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,y,M):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===yn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===yn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let y=e.get(m),M=y.envMap,v=y.envMapRotation;M&&(g.envMap.value=M,g.envMapRotation.value.setFromMatrix4(h1.makeRotationFromEuler(v)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(wm),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,y,M){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*y,g.scale.value=M*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function h(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,y){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===yn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let y=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function d1(n,e,t,i){let s={},r={};function a(y,M){let v=M.program;i.uniformBlockBinding(y,v,s[y.id])}function o(y,M){let v=s[y.id];v===void 0&&(p(y),v=l(y),s[y.id]=v,y.addEventListener("dispose",g));let _=M.program;i.updateUBOMapping(y,_);let S=e.render.frame;r[y.id]!==S&&(c(y),r[y.id]=S)}function l(y){let M=n.createBuffer(),v=y.__size,_=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,v,_),n.bindBuffer(n.UNIFORM_BUFFER,null),M}function c(y){let M=s[y.id],v=y.uniforms,_=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let S=0,b=v.length;S<b;S++){let E=v[S];if(Array.isArray(E))for(let P=0,A=E.length;P<A;P++)u(E[P],S,P,_);else u(E,S,0,_)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(y,M,v,_){if(d(y,M,v,_)===!0){let S=y.__offset,b=y.value;if(Array.isArray(b)){let E=0;for(let P=0;P<b.length;P++){let A=b[P],U=x(A,!0);h(A,y.__data,E),E+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else h(b,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,S,y.__data)}}function h(y,M,v){typeof y=="number"||typeof y=="boolean"?M[v]=y:y.isMatrix3?(M[v]=y.elements[0],M[v+1]=y.elements[1],M[v+2]=y.elements[2],M[v+3]=0,M[v+4]=y.elements[3],M[v+5]=y.elements[4],M[v+6]=y.elements[5],M[v+7]=0,M[v+8]=y.elements[6],M[v+9]=y.elements[7],M[v+10]=y.elements[8],M[v+11]=0):ArrayBuffer.isView(y)?M.set(y.subarray(0,M.length-v),v):y.toArray(M,v)}function d(y,M,v,_){let S=y.value,b=M+"_"+v;if(Array.isArray(S)){_[b]===void 0&&(_[b]=[]);let E=_[b],P=!1;for(let A=0;A<S.length;A++)f(S[A],E,A)===!0&&(P=!0);return P}return f(S,_,b)}function f(y,M,v){if(M[v]===void 0)return typeof y=="number"||typeof y=="boolean"?M[v]=y:ArrayBuffer.isView(y)?M[v]=y.slice():M[v]=y.clone(),!0;{let _=M[v];if(typeof y=="number"||typeof y=="boolean"){if(_!==y)return M[v]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(_.equals(y)===!1)return _.copy(y),!0}}return!1}function p(y){let M=y.uniforms,v=0,_=16;for(let b=0,E=M.length;b<E;b++){let P=Array.isArray(M[b])?M[b]:[M[b]];for(let A=0,U=P.length;A<U;A++){let B=P[A],D=Array.isArray(B.value)?B.value:[B.value],H=Array.isArray(M[b])||Array.isArray(B.value),W=v;for(let Y=0,F=D.length;Y<F;Y++){let k=D[Y],J=x(k,H),z=v%_,K=z%J.boundary,Ee=z+K;v+=K,Ee!==0&&_-Ee<J.storage&&(v+=_-Ee),Y===0&&(W=v),v+=J.storage}let Q=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new Q((v-W)/Float32Array.BYTES_PER_ELEMENT),B.__offset=W}}let S=v%_;return S>0&&(v+=_-S),y.__size=v,y.__cache={},this}function x(y,M){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=16,v.storage=48):y.isMatrix4?(v.boundary=16,v.storage=64):y.isTexture?Ye("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(v.boundary=16,v.storage=y.byteLength):Ye("WebGLRenderer: Unsupported uniform value type.",y),M===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function g(y){let M=y.target;M.removeEventListener("dispose",g),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function m(){for(let y in s)n.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:m}}var f1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),qi=null;function p1(){return qi===null&&(qi=new Ka(f1,16,16,Ns,Tn),qi.name="DFG_LUT",qi.minFilter=Hn,qi.magFilter=Hn,qi.wrapS=Bi,qi.wrapT=Bi,qi.generateMipmaps=!1,qi.needsUpdate=!0),qi}var ih=class{constructor(e={}){let{canvas:t=Bp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=$n}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let x=f,g=new Set([Mc,_c,vc]),m=new Set([$n,Ri,aa,lr,xc,yc]),y=new Uint32Array(4),M=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},_=null,S=null,b=[],E=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$i,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,U=!1,B=null,D=null,H=null,W=null;this._outputColorSpace=Bn;let Q=0,Y=0,F=null,k=-1,J=null,z=new Vt,K=new Vt,Ee=null,V=new Se(0),ue=0,Ae=t.width,Le=t.height,me=1,Ke=null,Xt=null,qe=new Vt(0,0,Ae,Le),ae=new Vt(0,0,Ae,Le),He=!1,De=new Ps,We=new Jl,Ve=!1,mt=!1,Mt=new Et,on=new I,dn=new Vt,Jn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},si=!1;function ri(){return F===null?me:1}let O=i;function ai(T,N){return t.getContext(T,N)}let zt,Gt,be,fn,Qe,st,R,w,q,de,se,xe,ve,te,ie,ye,Ue,L,ee,le,pe,we,Te;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${uc}`),t.addEventListener("webglcontextlost",at,!1),t.addEventListener("webglcontextrestored",Ge,!1),t.addEventListener("webglcontextcreationerror",Re,!1),O===null){let N="webgl2";if(O=ai(N,T),O===null)throw ai(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}et()}catch(T){throw t.removeEventListener("webglcontextlost",at,!1),t.removeEventListener("webglcontextrestored",Ge,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),nt("WebGLRenderer: "+T.message),T}function et(){zt=new Ev(O),zt.init(),pe=new o1(O,zt),Gt=new pv(O,zt,e,pe),be=new r1(O,zt),Gt.reversedDepthBuffer&&d&&be.buffers.depth.setReversed(!0),D=O.createFramebuffer(),H=O.createFramebuffer(),W=O.createFramebuffer(),fn=new Rv(O),Qe=new X_,st=new a1(O,zt,be,Qe,Gt,pe,fn),R=new wv(A),w=new Px(O),we=new dv(O,w),q=new Tv(O,w,fn,we),de=new Pv(O,q,w,we,fn),L=new Cv(O,Gt,st),ie=new mv(Qe),se=new W_(A,R,zt,Gt,we,ie),xe=new u1(A,Qe),ve=new q_,te=new Q_(zt),Ue=new uv(A,R,be,de,p,l),ye=new s1(A,de,Gt),Te=new d1(O,fn,Gt,be),ee=new fv(O,zt,fn),le=new Av(O,zt,fn),fn.programs=se.programs,A.capabilities=Gt,A.extensions=zt,A.properties=Qe,A.renderLists=ve,A.shadowMap=ye,A.state=be,A.info=fn}x!==$n&&(P=new Lv(x,t.width,t.height,o,s,r));let ce=new md(A,O);this.xr=ce,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let T=zt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=zt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return me},this.setPixelRatio=function(T){T!==void 0&&(me=T,this.setSize(Ae,Le,!1))},this.getSize=function(T){return T.set(Ae,Le)},this.setSize=function(T,N,Z=!0){if(ce.isPresenting){Ye("WebGLRenderer: Can't change size while VR device is presenting.");return}Ae=T,Le=N,t.width=Math.floor(T*me),t.height=Math.floor(N*me),Z===!0&&(t.style.width=T+"px",t.style.height=N+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,T,N)},this.getDrawingBufferSize=function(T){return T.set(Ae*me,Le*me).floor()},this.setDrawingBufferSize=function(T,N,Z){Ae=T,Le=N,me=Z,t.width=Math.floor(T*Z),t.height=Math.floor(N*Z),this.setViewport(0,0,T,N)},this.setEffects=function(T){if(x===$n){nt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let N=0;N<T.length;N++)if(T[N].isOutputPass===!0){Ye("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(z)},this.getViewport=function(T){return T.copy(qe)},this.setViewport=function(T,N,Z,X){T.isVector4?qe.set(T.x,T.y,T.z,T.w):qe.set(T,N,Z,X),be.viewport(z.copy(qe).multiplyScalar(ri()).round())},this.getScissor=function(T){return T.copy(ae)},this.setScissor=function(T,N,Z,X){T.isVector4?ae.set(T.x,T.y,T.z,T.w):ae.set(T,N,Z,X),be.scissor(K.copy(ae).multiplyScalar(ri()).round())},this.getScissorTest=function(){return He},this.setScissorTest=function(T){be.setScissorTest(He=T)},this.setOpaqueSort=function(T){Ke=T},this.setTransparentSort=function(T){Xt=T},this.getClearColor=function(T){return T.copy(Ue.getClearColor())},this.setClearColor=function(){Ue.setClearColor(...arguments)},this.getClearAlpha=function(){return Ue.getClearAlpha()},this.setClearAlpha=function(){Ue.setClearAlpha(...arguments)},this.clear=function(T=!0,N=!0,Z=!0){let X=0;if(T){let j=!1;if(F!==null){let _e=F.texture.format;j=g.has(_e)}if(j){let _e=F.texture.type,Fe=m.has(_e),Me=Ue.getClearColor(),Ie=Ue.getClearAlpha(),Xe=Me.r,tt=Me.g,gt=Me.b;Fe?(y[0]=Xe,y[1]=tt,y[2]=gt,y[3]=Ie,O.clearBufferuiv(O.COLOR,0,y)):(M[0]=Xe,M[1]=tt,M[2]=gt,M[3]=Ie,O.clearBufferiv(O.COLOR,0,M))}else X|=O.COLOR_BUFFER_BIT}N&&(X|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(X|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&O.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),B=T},this.dispose=function(){t.removeEventListener("webglcontextlost",at,!1),t.removeEventListener("webglcontextrestored",Ge,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),Ue.dispose(),ve.dispose(),te.dispose(),st.dispose(),Qe.dispose(),R.dispose(),de.dispose(),q.dispose(),we.dispose(),Te.dispose(),se.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",Mf),ce.removeEventListener("sessionend",Sf),qs.stop()};function at(T){T.preventDefault(),ed("WebGLRenderer: Context Lost."),U=!0}function Ge(){ed("WebGLRenderer: Context Restored."),U=!1;let T=fn.autoReset,N=ye.enabled,Z=ye.autoUpdate,X=ye.needsUpdate,j=ye.type;et(),fn.autoReset=T,ye.enabled=N,ye.autoUpdate=Z,ye.needsUpdate=X,ye.type=j}function Re(T){nt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function dt(T){let N=T.target;N.removeEventListener("dispose",dt),Sn(N)}function Sn(T){Ms(T),Qe.remove(T)}function Ms(T){let N=Qe.get(T).programs;N!==void 0&&(N.forEach(function(Z){se.releaseProgram(Z)}),T.isShaderMaterial&&se.releaseShaderCache(T))}this.renderBufferDirect=function(T,N,Z,X,j,_e){N===null&&(N=Jn);let Fe=j.isMesh&&j.matrixWorld.determinantAffine()<0,Me=Hg(T,N,Z,X,j);be.setMaterial(X,Fe);let Ie=Z.index,Xe=1;if(X.wireframe===!0){if(Ie=q.getWireframeAttribute(Z),Ie===void 0)return;Xe=2}let tt=Z.drawRange,gt=Z.attributes.position,ze=tt.start*Xe,lt=(tt.start+tt.count)*Xe;_e!==null&&(ze=Math.max(ze,_e.start*Xe),lt=Math.min(lt,(_e.start+_e.count)*Xe)),Ie!==null?(ze=Math.max(ze,0),lt=Math.min(lt,Ie.count)):gt!=null&&(ze=Math.max(ze,0),lt=Math.min(lt,gt.count));let Zt=lt-ze;if(Zt<0||Zt===1/0)return;we.setup(j,X,Me,Z,Ie);let Nt,Dt=ee;if(Ie!==null&&(Nt=w.get(Ie),Dt=le,Dt.setIndex(Nt)),j.isMesh)X.wireframe===!0?(be.setLineWidth(X.wireframeLinewidth*ri()),Dt.setMode(O.LINES)):Dt.setMode(O.TRIANGLES);else if(j.isLine){let In=X.linewidth;In===void 0&&(In=1),be.setLineWidth(In*ri()),j.isLineSegments?Dt.setMode(O.LINES):j.isLineLoop?Dt.setMode(O.LINE_LOOP):Dt.setMode(O.LINE_STRIP)}else j.isPoints?Dt.setMode(O.POINTS):j.isSprite&&Dt.setMode(O.TRIANGLES);if(j.isBatchedMesh)if(zt.get("WEBGL_multi_draw"))Dt.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let In=j._multiDrawStarts,Oe=j._multiDrawCounts,On=j._multiDrawCount,Rt=Ie?w.get(Ie).bytesPerElement:1,Ys=Qe.get(X).currentProgram.getUniforms();for(let Ln=0;Ln<On;Ln++)Ys.setValue(O,"_gl_DrawID",Ln),Dt.render(In[Ln]/Rt,Oe[Ln])}else if(j.isInstancedMesh)Dt.renderInstances(ze,Zt,j.count);else if(Z.isInstancedBufferGeometry){let In=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Oe=Math.min(Z.instanceCount,In);Dt.renderInstances(ze,Zt,Oe)}else Dt.render(ze,Zt)};function _f(T,N,Z,X){B!==null&&T.isNodeMaterial&&B.setObject(X,T),Ve===!0&&ie.setState(T,Z,!1),T.transparent===!0&&T.side===Xn&&T.forceSinglePass===!1?(T.side=yn,T.needsUpdate=!0,Da(T,N,X),T.side=ks,T.needsUpdate=!0,Da(T,N,X),T.side=Xn):Da(T,N,X)}this.compile=function(T,N,Z=null){Z===null&&(Z=T),B!==null&&B.renderStart(T,N,Z),S=te.get(Z),S.init(N),E.push(S),Z.traverseVisible(function(j){j.isLight&&j.layers.test(N.layers)&&(S.pushLight(j),j.castShadow&&S.pushShadow(j))}),T!==Z&&T.traverseVisible(function(j){j.isLight&&j.layers.test(N.layers)&&(S.pushLight(j),j.castShadow&&S.pushShadow(j))}),S.setupLights(),B!==null&&B.updateLights(S.state.lightsArray),mt=this.localClippingEnabled,Ve=ie.init(this.clippingPlanes,mt),Ve===!0&&ie.setGlobalState(this.clippingPlanes,N),B!==null&&ye.render(S.state.shadowsArray,Z,N);let X=new Set;return T.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let _e=j.material;if(_e)if(Array.isArray(_e))for(let Fe=0;Fe<_e.length;Fe++){let Me=_e[Fe];_f(Me,Z,N,j),X.add(Me)}else _f(_e,Z,N,j),X.add(_e)}),S=E.pop(),B!==null&&B.renderEnd(),X},this.compileAsync=function(T,N,Z=null){let X=this.compile(T,N,Z);return new Promise(j=>{function _e(){if(X.forEach(function(Fe){let Ie=Qe.get(Fe).currentProgram;(Ie===void 0||Ie.isReady())&&X.delete(Fe)}),X.size===0){j(T);return}setTimeout(_e,10)}zt.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let nu=null;function Og(T){nu&&nu(T)}function Mf(){qs.stop()}function Sf(){qs.start()}let qs=new pm;qs.setAnimationLoop(Og),typeof self<"u"&&qs.setContext(self),this.setAnimationLoop=function(T){nu=T,ce.setAnimationLoop(T),T===null?qs.stop():qs.start()},ce.addEventListener("sessionstart",Mf),ce.addEventListener("sessionend",Sf),this.render=function(T,N){if(N!==void 0&&N.isCamera!==!0){nt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;B!==null&&B.renderStart(T,N);let Z=ce.enabled===!0&&ce.isPresenting===!0,X=P!==null&&(F===null||Z)&&P.begin(A,F);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(N),N=ce.getCamera()),T.isScene===!0&&T.onBeforeRender(A,T,N,F),S=te.get(T,E.length),S.init(N),S.state.textureUnits=st.getTextureUnits(),E.push(S),Mt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?We.setFromArrayCamera(N):De.setFromProjectionMatrix(Mt,li,N.reversedDepth),mt=this.localClippingEnabled,Ve=ie.init(this.clippingPlanes,mt),_=ve.get(T,b.length),_.init(),b.push(_),this.info.render.frame++,ce.enabled===!0&&ce.isPresenting===!0){let Fe=A.xr.getDepthSensingMesh();Fe!==null&&iu(Fe,N,-1/0,A.sortObjects)}iu(T,N,0,A.sortObjects),_.finish(),B!==null&&B.updateLights(S.state.lightsArray),A.sortObjects===!0&&_.sort(Ke,Xt),si=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,si&&Ue.addToRenderList(_,T),this.info.autoReset===!0&&this.info.reset(),Ve===!0&&ie.beginShadows();let j=S.state.shadowsArray;if(ye.render(j,T,N),Ve===!0&&ie.endShadows(),(X&&P.hasRenderPass())===!1){let Fe=_.opaque,Me=_.transmissive;if(S.setupLights(),N.isArrayCamera){let Ie=N.cameras;if(Me.length>0)for(let Xe=0,tt=Ie.length;Xe<tt;Xe++){let gt=Ie[Xe];Ef(Fe,Me,T,gt)}si&&Ue.render(T);for(let Xe=0,tt=Ie.length;Xe<tt;Xe++){let gt=Ie[Xe];wf(_,T,gt,gt.viewport)}}else Me.length>0&&Ef(Fe,Me,T,N),si&&Ue.render(T),wf(_,T,N)}F!==null&&Y===0&&(st.updateMultisampleRenderTarget(F),st.updateRenderTargetMipmap(F)),X&&P.end(A),T.isScene===!0&&T.onAfterRender(A,T,N),we.resetDefaultState(),k=-1,J=null,E.pop(),E.length>0?(S=E[E.length-1],st.setTextureUnits(S.state.textureUnits),Ve===!0&&ie.setGlobalState(A.clippingPlanes,S.state.camera)):S=null,b.pop(),b.length>0?_=b[b.length-1]:_=null,B!==null&&B.renderEnd()};function iu(T,N,Z,X){if(T.visible===!1)return;if(T.layers.test(N.layers)){if(T.isGroup)Z=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(N);else if(T.isLight)S.pushLight(T),T.castShadow&&S.pushShadow(T);else if(T.isSprite){let Fe=N.isArrayCamera?We:De;if(!T.frustumCulled||T.intersectsFrustum(Fe)){X&&dn.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Mt);let Me=de.update(T),Ie=T.material;Ie.visible&&_.push(T,Me,Ie,Z,dn.z,null,N)}}else if(T.isMesh||T.isLine||T.isPoints){let Fe=N.isArrayCamera?We:De;if(!T.frustumCulled||T.intersectsFrustum(Fe)){let Me=de.update(T),Ie=T.material;if(X&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),dn.copy(T.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),dn.copy(Me.boundingSphere.center)),dn.applyMatrix4(T.matrixWorld).applyMatrix4(Mt)),Array.isArray(Ie)){let Xe=Me.groups;for(let tt=0,gt=Xe.length;tt<gt;tt++){let ze=Xe[tt],lt=Ie[ze.materialIndex];lt&&lt.visible&&_.push(T,Me,lt,Z,dn.z,ze,N)}}else Ie.visible&&_.push(T,Me,Ie,Z,dn.z,null,N)}}}let _e=T.children;for(let Fe=0,Me=_e.length;Fe<Me;Fe++)iu(_e[Fe],N,Z,X)}function wf(T,N,Z,X){let{opaque:j,transmissive:_e,transparent:Fe}=T;S.setupLightsView(Z),Ve===!0&&ie.setGlobalState(A.clippingPlanes,Z),X&&be.viewport(z.copy(X)),j.length>0&&al(j,N,Z),_e.length>0&&al(_e,N,Z),Fe.length>0&&al(Fe,N,Z),be.buffers.depth.setTest(!0),be.buffers.depth.setMask(!0),be.buffers.color.setMask(!0),be.setPolygonOffset(!1)}function Ef(T,N,Z,X){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[X.id]===void 0){let ze=zt.has("EXT_color_buffer_half_float")||zt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[X.id]=new mn(1,1,{generateMipmaps:!0,type:ze?Tn:$n,minFilter:us,samples:Math.max(4,Gt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ct.workingColorSpace})}let _e=S.state.transmissionRenderTarget[X.id],Fe=X.viewport||z;_e.setSize(Fe.z*A.transmissionResolutionScale,Fe.w*A.transmissionResolutionScale);let Me=A.getRenderTarget(),Ie=A.getActiveCubeFace(),Xe=A.getActiveMipmapLevel();A.setRenderTarget(_e),A.getClearColor(V),ue=A.getClearAlpha(),ue<1&&A.setClearColor(16777215,.5),A.clear(),si&&Ue.render(Z);let tt=A.toneMapping;A.toneMapping=$i;let gt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),S.setupLightsView(X),Ve===!0&&ie.setGlobalState(A.clippingPlanes,X),al(T,Z,X),st.updateMultisampleRenderTarget(_e),st.updateRenderTargetMipmap(_e),zt.has("WEBGL_multisampled_render_to_texture")===!1){let ze=!1;for(let lt=0,Zt=N.length;lt<Zt;lt++){let Nt=N[lt],{object:Dt,geometry:In,material:Oe,group:On}=Nt;if(Oe.side===Xn&&Dt.layers.test(X.layers)){let Rt=Oe.side;Oe.side=yn,Oe.needsUpdate=!0,Tf(Dt,Z,X,In,Oe,On),Oe.side=Rt,Oe.needsUpdate=!0,ze=!0}}ze===!0&&(st.updateMultisampleRenderTarget(_e),st.updateRenderTargetMipmap(_e))}A.setRenderTarget(Me,Ie,Xe),A.setClearColor(V,ue),gt!==void 0&&(X.viewport=gt),A.toneMapping=tt}function al(T,N,Z){let X=N.isScene===!0?N.overrideMaterial:null;for(let j=0,_e=T.length;j<_e;j++){let Fe=T[j],{object:Me,geometry:Ie,group:Xe}=Fe,tt=Fe.material;tt.allowOverride===!0&&X!==null&&(tt=X),Me.layers.test(Z.layers)&&Tf(Me,N,Z,Ie,tt,Xe)}}function Tf(T,N,Z,X,j,_e){B!==null&&j.isNodeMaterial&&B.setObject(T,j),T.onBeforeRender(A,N,Z,X,j,_e),T.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),j.onBeforeRender(A,N,Z,X,T,_e),j.transparent===!0&&j.side===Xn&&j.forceSinglePass===!1?(j.side=yn,j.needsUpdate=!0,A.renderBufferDirect(Z,N,X,j,T,_e),j.side=ks,j.needsUpdate=!0,A.renderBufferDirect(Z,N,X,j,T,_e),j.side=Xn):A.renderBufferDirect(Z,N,X,j,T,_e),T.onAfterRender(A,N,Z,X,j,_e)}function Af(T){let N=0;for(let Z of T)Z.texture!==null&&N++;return N}function Da(T,N,Z){N.isScene!==!0&&(N=Jn);let X=Qe.get(T),j=S.state.lights,_e=S.state.shadowsArray,Fe=j.state.version,Me=se.getParameters(T,j.state,_e,N,Z,S.state.lightProbeGridArray),Ie=se.getProgramCacheKey(Me),Xe=X.programs;X.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?N.environment:null,X.fog=N.fog;let tt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;X.envMap=R.get(T.envMap||X.environment,tt),X.envMapRotation=X.environment!==null&&T.envMap===null?N.environmentRotation:T.envMapRotation,Xe===void 0&&(T.addEventListener("dispose",dt),Xe=new Map,X.programs=Xe,X.programVariants=new Map);let gt=Xe.get(Ie);if(gt!==void 0){if(X.currentProgram===gt&&X.lightsStateVersion===Fe)return Cf(T,Me),gt}else Me.uniforms=se.getUniforms(T),B!==null&&T.isNodeMaterial&&B.build(T,Z,Me),T.onBeforeCompile(Me,A),gt=se.acquireProgram(Me,Ie),Xe.set(Ie,gt),X.uniforms=Me.uniforms;let ze=X.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(ze.clippingPlanes=ie.uniform),Cf(T,Me),X.needsLights=Gg(T),X.lightsStateVersion=Fe,X.needsLights&&(ze.ambientLightColor.value=j.state.ambient,ze.sunLights.value=j.state.sun,ze.sunLightShadows.value=j.state.sunShadow,ze.directionalLights.value=j.state.directional,ze.directionalLightShadows.value=j.state.directionalShadow,ze.spotLights.value=j.state.spot,ze.spotLightShadows.value=j.state.spotShadow,ze.rectAreaLights.value=j.state.rectArea,ze.ltc_1.value=j.state.rectAreaLTC1,ze.ltc_2.value=j.state.rectAreaLTC2,ze.pointLights.value=j.state.point,ze.pointLightShadows.value=j.state.pointShadow,ze.hemisphereLights.value=j.state.hemi,ze.sunShadowMatrix.value=j.state.sunShadowMatrix,ze.sunShadowCascade.value=j.state.sunShadowCascade,ze.directionalShadowMatrix.value=j.state.directionalShadowMatrix,ze.spotLightMatrix.value=j.state.spotLightMatrix,ze.spotLightMap.value=j.state.spotLightMap,ze.pointShadowMatrix.value=j.state.pointShadowMatrix),X.numLightProbeGrids=Af(S.state.lightProbeGridArray),X.currentProgram=gt,X.uniformsList=null,gt}function Bg(T,N,Z,X,j){let _e=Qe.get(T),Fe=_e.currentProgram.id+","+X+","+j,Me=_e.programVariants.get(Fe);return Me===void 0?(Me=Da(T,N,Z),_e.programVariants.set(Fe,Me)):(_e.currentProgram=Me,_e.uniformsList=null,_e.outputColorSpace=X,_e.toneMapping=j),Me}function Rf(T){if(T.uniformsList===null){let N=T.currentProgram.getUniforms();T.uniformsList=oa.seqWithValue(N.seq,T.uniforms)}return T.uniformsList}function Cf(T,N){let Z=Qe.get(T);Z.outputColorSpace=N.outputColorSpace,Z.batching=N.batching,Z.batchingColor=N.batchingColor,Z.instancing=N.instancing,Z.instancingColor=N.instancingColor,Z.instancingMorph=N.instancingMorph,Z.skinning=N.skinning,Z.morphTargets=N.morphTargets,Z.morphNormals=N.morphNormals,Z.morphColors=N.morphColors,Z.morphTargetsCount=N.morphTargetsCount,Z.numClippingPlanes=N.numClippingPlanes,Z.numIntersection=N.numClipIntersection,Z.vertexAlphas=N.vertexAlphas,Z.vertexTangents=N.vertexTangents,Z.toneMapping=N.toneMapping}function Hg(T,N,Z,X,j){N.isScene!==!0&&(N=Jn),st.resetTextureUnits();let _e=N.fog,Fe=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?N.environment:null,Me=F===null?A.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:ct.workingColorSpace,Ie=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,Xe=R.get(X.envMap||Fe,Ie),tt=X.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,gt=!!Z.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),ze=!!Z.morphAttributes.position,lt=!!Z.morphAttributes.normal,Zt=!!Z.morphAttributes.color,Nt=$i;X.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(Nt=A.toneMapping);let Dt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,In=Dt!==void 0?Dt.length:0,Oe=Qe.get(X),On=S.state.lights;if(Ve===!0&&(mt===!0||T!==J)){let Ut=T===J&&X.id===k;ie.setState(X,T,Ut)}let Rt=!1,Ys=!1;X.version===Oe.__version?Oe.needsLights&&Oe.lightsStateVersion!==On.state.version||j.isBatchedMesh&&Oe.batching===!1||!j.isBatchedMesh&&Oe.batching===!0||j.isBatchedMesh&&Oe.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&Oe.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&Oe.instancing===!1||!j.isInstancedMesh&&Oe.instancing===!0||j.isSkinnedMesh&&Oe.skinning===!1||!j.isSkinnedMesh&&Oe.skinning===!0||j.isInstancedMesh&&Oe.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Oe.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Oe.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Oe.instancingMorph===!1&&j.morphTexture!==null||Oe.envMap!==Xe||X.fog===!0&&Oe.fog!==_e||Oe.numClippingPlanes!==void 0&&(Oe.numClippingPlanes!==ie.numPlanes||Oe.numIntersection!==ie.numIntersection)||Oe.vertexAlphas!==tt||Oe.vertexTangents!==gt||Oe.morphTargets!==ze||Oe.morphNormals!==lt||Oe.morphColors!==Zt||Oe.morphTargetsCount!==In||Oe.numLightProbeGrids!==Af(S.state.lightProbeGridArray)?Rt=!0:(Oe.outputColorSpace!==Me||Oe.toneMapping!==Nt)&&(Ys=!0):(Rt=!0,Oe.__version=X.version);let Ln=Oe.currentProgram;(Rt===!0||Ys===!0)&&(Ln=Ys===!0?Bg(X,N,j,Me,Nt):Da(X,N,j),B&&X.isNodeMaterial&&B.onUpdateProgram(X,Ln,Oe));let ol=!1,Ss=!1,Js=!1,wt=Ln.getUniforms(),wn=Oe.uniforms;if(be.useProgram(Ln.program)&&(ol=!0,Ss=!0,Js=!0),X.id!==k&&(k=X.id,Ss=!0),ol||J!==T){be.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),wt.setValue(O,"projectionMatrix",T.projectionMatrix),wt.setValue(O,"viewMatrix",T.matrixWorldInverse);let pn=wt.map.cameraPosition;pn!==void 0&&pn.setValue(O,on.setFromMatrixPosition(T.matrixWorld)),Gt.logarithmicDepthBuffer&&wt.setValue(O,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&wt.setValue(O,"isOrthographic",T.isOrthographicCamera===!0),J!==T&&(J=T,Ss=!0,Js=!0)}if(Oe.needsLights&&(On.state.sunShadowMap.length>0&&wt.setValue(O,"sunShadowMap",On.state.sunShadowMap,st),On.state.directionalShadowMap.length>0&&wt.setValue(O,"directionalShadowMap",On.state.directionalShadowMap,st),On.state.spotShadowMap.length>0&&wt.setValue(O,"spotShadowMap",On.state.spotShadowMap,st),On.state.pointShadowMap.length>0&&wt.setValue(O,"pointShadowMap",On.state.pointShadowMap,st)),j.isSkinnedMesh){wt.setOptional(O,j,"bindMatrix"),wt.setOptional(O,j,"bindMatrixInverse");let Ut=j.skeleton;Ut&&(Ut.boneTexture===null&&Ut.computeBoneTexture(),wt.setValue(O,"boneTexture",Ut.boneTexture,st))}j.isBatchedMesh&&(wt.setOptional(O,j,"batchingTexture"),wt.setValue(O,"batchingTexture",j._matricesTexture,st),wt.setOptional(O,j,"batchingIdTexture"),wt.setValue(O,"batchingIdTexture",j._indirectTexture,st),wt.setOptional(O,j,"batchingColorTexture"),j._colorsTexture!==null&&wt.setValue(O,"batchingColorTexture",j._colorsTexture,st));let _i=Z.morphAttributes;if((_i.position!==void 0||_i.normal!==void 0||_i.color!==void 0)&&L.update(j,Z,Ln),(Ss||Oe.receiveShadow!==j.receiveShadow)&&(Oe.receiveShadow=j.receiveShadow,wt.setValue(O,"receiveShadow",j.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&N.environment!==null&&(wn.envMapIntensity.value=N.environmentIntensity),wn.dfgLUT!==void 0&&(wn.dfgLUT.value=p1()),Ss){if(wt.setValue(O,"toneMappingExposure",A.toneMappingExposure),Oe.needsLights&&zg(wn,Js),_e&&X.fog===!0&&xe.refreshFogUniforms(wn,_e),xe.refreshMaterialUniforms(wn,X,me,Le,S.state.transmissionRenderTarget[T.id]),Oe.needsLights&&Oe.numLightProbeGrids>0){let Ut=v,pn=0;for(let Ui of S.state.lightProbeGridArray)Ui.texture!==null&&(Ut.textures[pn]=Ui.texture,Ut.min[pn]=Ui.boundingBox.min,Ut.max[pn]=Ui.boundingBox.max,Ut.resolution[pn]=Ui.resolution,Ut.intensity[pn]=Ui.intensity,pn++);for(let Ui in Ut)Ut[Ui].length=pn;wn.probesSH.value=Ut.textures,wn.probesMin.value=Ut.min,wn.probesMax.value=Ut.max,wn.probesResolution.value=Ut.resolution,wn.probesIntensity.value=Ut.intensity}oa.upload(O,Rf(Oe),wn,st)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(oa.upload(O,Rf(Oe),wn,st),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&wt.setValue(O,"center",j.center),wt.setValue(O,"modelViewMatrix",j.modelViewMatrix),wt.setValue(O,"normalMatrix",j.normalMatrix),wt.setValue(O,"modelMatrix",j.matrixWorld),X.uniformsGroups!==void 0){let Ut=X.uniformsGroups;for(let pn=0,Ui=Ut.length;pn<Ui;pn++){let If=Ut[pn];Te.update(If,Ln),Te.bind(If,Ln)}}return Ln}function zg(T,N){T.ambientLightColor.needsUpdate=N,T.sunLights.needsUpdate=N,T.sunLightShadows.needsUpdate=N,T.directionalLights.needsUpdate=N,T.directionalLightShadows.needsUpdate=N,T.pointLights.needsUpdate=N,T.pointLightShadows.needsUpdate=N,T.spotLights.needsUpdate=N,T.spotLightShadows.needsUpdate=N,T.rectAreaLights.needsUpdate=N,T.hemisphereLights.needsUpdate=N}function Gg(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return Q},this.getActiveMipmapLevel=function(){return Y},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(T,N,Z){let X=Qe.get(T);X.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Qe.get(T.texture).__webglTexture=N,Qe.get(T.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:Z,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,N){let Z=Qe.get(T);Z.__webglFramebuffer=N,Z.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(T,N=0,Z=0){F=T,Q=N,Y=Z;let X=null,j=!1,_e=!1;if(T){let Me=Qe.get(T);if(Me.__useDefaultFramebuffer!==void 0){be.bindFramebuffer(O.FRAMEBUFFER,Me.__webglFramebuffer),z.copy(T.viewport),K.copy(T.scissor),Ee=T.scissorTest,be.viewport(z),be.scissor(K),be.setScissorTest(Ee),k=-1;return}else if(Me.__webglFramebuffer===void 0)st.setupRenderTarget(T);else if(Me.__hasExternalTextures)st.rebindTextures(T,Qe.get(T.texture).__webglTexture,Qe.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let tt=T.depthTexture;if(Me.__boundDepthTexture!==tt){if(tt!==null&&Qe.has(tt)&&(T.width!==tt.image.width||T.height!==tt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");st.setupDepthRenderbuffer(T)}}let Ie=T.texture;(Ie.isData3DTexture||Ie.isDataArrayTexture||Ie.isCompressedArrayTexture)&&(_e=!0);let Xe=Qe.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Xe[N])?X=Xe[N][Z]:X=Xe[N],j=!0):T.samples>0&&st.useMultisampledRTT(T)===!1?X=Qe.get(T).__webglMultisampledFramebuffer:Array.isArray(Xe)?X=Xe[Z]:X=Xe,z.copy(T.viewport),K.copy(T.scissor),Ee=T.scissorTest}else z.copy(qe).multiplyScalar(me).floor(),K.copy(ae).multiplyScalar(me).floor(),Ee=He;if(Z!==0&&(X=D),be.bindFramebuffer(O.FRAMEBUFFER,X)&&be.drawBuffers(T,X),be.viewport(z),be.scissor(K),be.setScissorTest(Ee),j){let Me=Qe.get(T.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+N,Me.__webglTexture,Z)}else if(_e){let Me=N;for(let Ie=0;Ie<T.textures.length;Ie++){let Xe=Qe.get(T.textures[Ie]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Ie,Xe.__webglTexture,Z,Me)}}else if(T!==null&&Z!==0){let Me=Qe.get(T.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Me.__webglTexture,Z)}k=-1};function Pf(T){let N=Qe.get(T);return(N.__readFormat!==T.format||N.__readType!==T.type)&&(N.__readFormat=T.format,N.__readType=T.type,N.__formatReadable=Gt.textureFormatReadable(T.format),N.__typeReadable=Gt.textureTypeReadable(T.type)),N}this.readRenderTargetPixels=function(T,N,Z,X,j,_e,Fe,Me=0){if(!(T&&T.isWebGLRenderTarget)){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ie=Qe.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Fe!==void 0&&(Ie=Ie[Fe]),Array.isArray(Ie)&&(Ie=Ie[0]),Ie){let Xe=be.getBoundFramebuffer(O.READ_FRAMEBUFFER);be.bindFramebuffer(O.READ_FRAMEBUFFER,Ie);try{let tt=T.textures[Me],gt=tt.format,ze=tt.type;T.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Me);let lt=Pf(tt);if(lt.__formatReadable===!1){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(lt.__typeReadable===!1){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=T.width-X&&Z>=0&&Z<=T.height-j&&O.readPixels(N,Z,X,j,pe.convert(gt),pe.convert(ze),_e)}finally{be.bindFramebuffer(O.READ_FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(T,N,Z,X,j,_e,Fe,Me=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ie=Qe.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Fe!==void 0&&(Ie=Ie[Fe]),Array.isArray(Ie)&&(Ie=Ie[0]),Ie)if(N>=0&&N<=T.width-X&&Z>=0&&Z<=T.height-j){let Xe=be.getBoundFramebuffer(O.READ_FRAMEBUFFER);be.bindFramebuffer(O.READ_FRAMEBUFFER,Ie);let tt=T.textures[Me],gt=tt.format,ze=tt.type;T.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Me);let lt=Pf(tt);if(lt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(lt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Zt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Zt),O.bufferData(O.PIXEL_PACK_BUFFER,_e.byteLength,O.STREAM_READ),O.readPixels(N,Z,X,j,pe.convert(gt),pe.convert(ze),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),be.bindFramebuffer(O.READ_FRAMEBUFFER,Xe);let Nt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await zp(O,Nt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Zt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,_e),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(Zt),O.deleteSync(Nt),_e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,N=null,Z=0){let X=Math.pow(2,-Z),j=Math.floor(T.image.width*X),_e=Math.floor(T.image.height*X),Fe=N!==null?N.x:0,Me=N!==null?N.y:0;st.setTexture2D(T,0),be.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,Z,0,0,Fe,Me,j,_e),be.unbindTexture()},this.copyTextureToTexture=function(T,N,Z=null,X=null,j=0,_e=0){let Fe,Me,Ie,Xe,tt,gt,ze,lt,Zt,Nt=T.isCompressedTexture?T.mipmaps[_e]:T.image;if(Z!==null)Fe=Z.max.x-Z.min.x,Me=Z.max.y-Z.min.y,Ie=Z.isBox3?Z.max.z-Z.min.z:1,Xe=Z.min.x,tt=Z.min.y,gt=Z.isBox3?Z.min.z:0;else{let wt=Math.pow(2,-j);Fe=Math.floor(T.width*wt),Me=Math.floor(T.height*wt),T.isDataArrayTexture?Ie=Nt.depth:T.isData3DTexture?Ie=Math.floor(Nt.depth*wt):Ie=1,Xe=0,tt=0,gt=0}X!==null?(ze=X.x,lt=X.y,Zt=X.z):(ze=0,lt=0,Zt=0);let Dt=pe.convert(N.format),In=pe.convert(N.type),Oe;N.isData3DTexture?(st.setTexture3D(N,0),Oe=O.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(st.setTexture2DArray(N,0),Oe=O.TEXTURE_2D_ARRAY):(st.setTexture2D(N,0),Oe=O.TEXTURE_2D),be.activeTexture(O.TEXTURE0),be.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,N.flipY),be.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),be.pixelStorei(O.UNPACK_ALIGNMENT,N.unpackAlignment);let On=be.getParameter(O.UNPACK_ROW_LENGTH),Rt=be.getParameter(O.UNPACK_IMAGE_HEIGHT),Ys=be.getParameter(O.UNPACK_SKIP_PIXELS),Ln=be.getParameter(O.UNPACK_SKIP_ROWS),ol=be.getParameter(O.UNPACK_SKIP_IMAGES);be.pixelStorei(O.UNPACK_ROW_LENGTH,Nt.width),be.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Nt.height),be.pixelStorei(O.UNPACK_SKIP_PIXELS,Xe),be.pixelStorei(O.UNPACK_SKIP_ROWS,tt),be.pixelStorei(O.UNPACK_SKIP_IMAGES,gt);let Ss=T.isDataArrayTexture||T.isData3DTexture,Js=N.isDataArrayTexture||N.isData3DTexture;if(T.isDepthTexture){let wt=Qe.get(T),wn=Qe.get(N),_i=Qe.get(wt.__renderTarget),Ut=Qe.get(wn.__renderTarget);be.bindFramebuffer(O.READ_FRAMEBUFFER,_i.__webglFramebuffer),be.bindFramebuffer(O.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let pn=0;pn<Ie;pn++)Ss&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Qe.get(T).__webglTexture,j,gt+pn),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Qe.get(N).__webglTexture,_e,Zt+pn)),O.blitFramebuffer(Xe,tt,Xe+Fe,tt+Me,ze,lt,ze+Fe,lt+Me,O.DEPTH_BUFFER_BIT,O.NEAREST);be.bindFramebuffer(O.READ_FRAMEBUFFER,null),be.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(j!==0||T.isRenderTargetTexture||Qe.has(T)){let wt=Qe.get(T),wn=Qe.get(N);be.bindFramebuffer(O.READ_FRAMEBUFFER,H),be.bindFramebuffer(O.DRAW_FRAMEBUFFER,W);for(let _i=0;_i<Ie;_i++)Ss?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,wt.__webglTexture,j,gt+_i):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,wt.__webglTexture,j),Js?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,wn.__webglTexture,_e,Zt+_i):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,wn.__webglTexture,_e),j!==0?O.blitFramebuffer(Xe,tt,Xe+Fe,tt+Me,ze,lt,ze+Fe,lt+Me,O.COLOR_BUFFER_BIT,O.NEAREST):Js?O.copyTexSubImage3D(Oe,_e,ze,lt,Zt+_i,Xe,tt,Fe,Me):O.copyTexSubImage2D(Oe,_e,ze,lt,Xe,tt,Fe,Me);be.bindFramebuffer(O.READ_FRAMEBUFFER,null),be.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Js?T.isDataTexture||T.isData3DTexture?O.texSubImage3D(Oe,_e,ze,lt,Zt,Fe,Me,Ie,Dt,In,Nt.data):N.isCompressedArrayTexture?O.compressedTexSubImage3D(Oe,_e,ze,lt,Zt,Nt.width,Nt.height,Ie,Dt,Nt.data):O.texSubImage3D(Oe,_e,ze,lt,Zt,Fe,Me,Ie,Dt,In,Nt):T.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,_e,ze,lt,Fe,Me,Dt,In,Nt.data):T.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,_e,ze,lt,Nt.width,Nt.height,Dt,Nt.data):O.texSubImage2D(O.TEXTURE_2D,_e,ze,lt,Fe,Me,Dt,In,Nt);be.pixelStorei(O.UNPACK_ROW_LENGTH,On),be.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Rt),be.pixelStorei(O.UNPACK_SKIP_PIXELS,Ys),be.pixelStorei(O.UNPACK_SKIP_ROWS,Ln),be.pixelStorei(O.UNPACK_SKIP_IMAGES,ol),_e===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&O.generateMipmap(Oe),be.unbindTexture()},this.initRenderTarget=function(T){Qe.get(T).__webglFramebuffer===void 0&&st.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?st.setTextureCube(T,0):T.isData3DTexture?st.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?st.setTexture2DArray(T,0):st.setTexture2D(T,0),be.unbindTexture()},this.resetState=function(){Q=0,Y=0,F=null,be.reset(),we.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=ct._getUnpackColorSpace()}};var ah={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var ti=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},m1=new sr(-1,1,1,-1,0,1),gd=class extends Ct{constructor(){super(),this.setAttribute("position",new rt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new rt([0,2,0,0,2,0],2))}},g1=new gd,Us=class{constructor(e){this._mesh=new fe(g1,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,m1)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var ca=class extends ti{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof Jt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ps.clone(e.uniforms),this.material=new Jt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Us(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var ko=class extends ti{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},oh=class extends ti{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var lh=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new Be);this._width=i.width,this._height=i.height,t=new mn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Tn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ca(ah),this.copyPass.material.blending=hs,this.clock=new mo}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}ko!==void 0&&(a instanceof ko?i=!0:a instanceof oh&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Be);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var ch=class extends ti{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Se}render(e,t,i){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var Em={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Se(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var ha=class n extends ti{constructor(e,t,i,s){super(),this.strength=t!==void 0?t:1,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new Be(e.x,e.y):new Be(256,256),this.clearColor=new Se(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new mn(r,a,{type:Tn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let d=new mn(r,a,{type:Tn});d.texture.name="UnrealBloomPass.h"+h,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let f=new mn(r,a,{type:Tn});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}let o=Em;this.highPassUniforms=ps.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Jt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Be(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let u=ah;this.copyUniforms=ps.clone(u.uniforms),this.blendMaterial=new Jt({uniforms:this.copyUniforms,vertexShader:u.vertexShader,fragmentShader:u.fragmentShader,blending:hi,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Se,this.oldClearAlpha=1,this.basic=new qt,this.fsQuad=new Us(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Be(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(i),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeperableBlurMaterial(e){let t=[];for(let i=0;i<e;i++)t.push(.39894*Math.exp(-.5*i*i/(e*e))/e);return new Jt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Be(.5,.5)},direction:{value:new Be(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new Jt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};ha.BlurDirectionX=new Be(1,0);ha.BlurDirectionY=new Be(0,1);var Tm={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var hh=class extends ti{constructor(){super();let e=Tm;this.uniforms=ps.clone(e.uniforms),this.material=new ea({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Us(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ct.getTransfer(this._outputColorSpace)===At&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===xo?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===yo?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===bo?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ar?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===vo?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===_o&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Am=[{name:"Crooked Peak",biome:"peak",rhyme:"Up on the crook where the cold winds croon.",scenes:[["Grumble's Lopsided Lair","Wake up, grumble about the noise below."],["The Sneer Stairs","Count the 999 steps. Complain about each."],["Icicle Orchard","Dodge falling icicles while picking frost-apples."],["Jax's Pantry","Find your hound's buried bones."],["The Echo Ledge","Shout at the valley and hear it shout back."],["Wobbly Wind Bridge","Cross the bridge that sways to a tune."],["Soot Chimney Peak","Practice your chimney hops."],["The Gripe Garden","Water the grumpy weeds."],["Binocular Bluff","Spy on the village festival plans."],["Sled Launch","Rocket down the mountain."]]},{name:"Whisper Woods",biome:"woods",rhyme:"Where the trees lean in to gossip and sway.",scenes:[["Gossip Grove","Eavesdrop on talkative trees."],["Candy-Cane Copse","Chop no canes. Just look."],["The Hush Clearing","A quiet minigame. Grumble loves it."],["Mossy Mushroom Ring","Bounce on mushrooms."],["Owl Post Oak","Collect owl-delivered letters."],["Fox Fiddle Glade","Rhythm duel with a fiddling fox."],["Tangle Thicket","Untangle fairy lights."],["Berry Bog Trail","Pick berries without squishing."],["The Whispering Well","Make a wish you won't admit."],["Lantern Moth Meadow","Follow glowing moths."]]},{name:"Candy-Cane Marsh",biome:"marsh",rhyme:"Where the puddles are peppermint swirls.",scenes:[["Peppermint Puddles","Hop across swirly stones."],["Gumdrop Gully","Roll gumdrops into holes."],["Taffy Pull Pond","Stretch the taffy bridge."],["Licorice Lane","Race along sticky rails."],["Marshmallow Mounds","Bounce and build snow-puffs."],["Sugar Crunch Crossing","Sneak past crunchy ground."],["Cocoa Spring","Fill mugs from a hot spring."],["Wafer Wobble Walk","Balance on cookie planks."],["Syrup Slide","Sled down a syrup slope."],["Candy Crane Camp","Operate a silly crane."]]},{name:"Jollywobble Square",biome:"square",rhyme:"Where Wobblers wobble and wiggle with cheer.",scenes:[["The Great Glimmertree Lot","Meet the Wobblers."],["Fountain of Fizz","Toss coins, win jokes."],["Bakery Bumble","Cookie rhythm challenge."],["Carol Corner","Sing with the choir."],["The Tilted Town Hall","Stop the mayor's speech."],["Snowball Alley","Classic target practice."],["Skate Pond Plaza","Slalom between Wobblers."],["Wreath Row","Hang wreaths on crooked doors."],["Hot Chestnut Cart","Dodge flying chestnuts."],["Clocktower Chimes","Climb and ring the bells."]]},{name:"Toy Workshop Row",biome:"workshop",rhyme:"Where whirring and clacking make toys by the ton.",scenes:[["Gear & Gadget Gate","Open the clockwork gate."],["Doll Dressing Hall","Dress a doll in a hurry."],["Rocking Horse Run","Race rocking horses."],["Train Set Tangle","Switch the tracks."],["Paint Pot Pandemonium","Splatter the right colors."],["Block Tower Trouble","Stack without toppling."],["Wind-Up Wonderland","Wind up and release the herd."],["The Squeak Foundry","Silence the squeakers."],["Jack-in-the-Box Jumble","Predict the pop."],["Gift Wrap Gauntlet","Wrap fast, wrap neat."]]},{name:"Frostlake",biome:"lake",rhyme:"Where the ice sings low and the fishes wear scarves.",scenes:[["Singing Ice Shore","Step on notes to play a tune."],["Fishing Hole Hollow","Fish for tasseled trout."],["Curling Cove","Slide stones to the bullseye."],["Snow Fort Skirmish","Defend the fort."],["Aurora Point","Take a photo of the lights."],["Frozen Waterfall","Climb the frozen falls."],["Penguin Parade Path","Lead the penguin parade."],["Crack-the-Ice Cavern","Cross before it cracks."],["The Skater's Ballad","Rhythm skating."],["Ice Lantern Isle","Light the ice lanterns."]]},{name:"Lantern Hills",biome:"hills",rhyme:"Where lanterns hang low and the hilltops glow.",scenes:[["First Light Field","Light the first lantern."],["Kite Crest","Fly a kite through hoops."],["Shepherd's Sled-Dogs","Herd the sled-dogs."],["Snowman Studio","Build and decorate snowmen."],["Wind Chime Wall","Match the chimes."],["Glow-Worm Glen","Collect glow-worms."],["Haystack Hop","Parkour on hay bales."],["Telescope Terrace","Find constellations."],["The Warm Cottage","A cozy rest stop."],["Beacon Hill","Light the beacon."]]},{name:"Cloud Docks",biome:"docks",rhyme:"Where ships made of fluff sail to who-knows-where.",scenes:[["Cumulus Pier","Board a cloud-ship."],["Rope & Rigging Rush","Climb the rigging."],["Parcel Port","Sort the floating parcels."],["Sky Whale Watch","Photograph the sky whale."],["Cannon of Confetti","Aim the confetti cannon."],["Gull Gossip Gantry","Bribe gulls with crumbs."],["Anchor Away","Dodge the anchor swing."],["The Weather Vane Wheel","Spin to change the wind."],["Cargo Crate Chaos","Chase runaway crates."],["Lighthouse Lullaby","Light the lighthouse."]]},{name:"Clockwork Caves",biome:"caves",rhyme:"Where the ticking is thick and the tocking is deep.",scenes:[["Tick-Tock Tunnel","Time your dashes."],["Cog Cavern","Ride the rotating cogs."],["Crystal Chime Chamber","Play the crystal keyboard."],["Bat Belfry","Avoid sleepy bats."],["Rust & Ruckus Rail","Mine-cart race."],["The Pendulum Pit","Swing across."],["Gear Garden","Grow tiny gears."],["Echo Escape","Follow the echo."],["The Great Mainspring","Wind the mainspring."],["Dark Doubts Den","Face Grumble's doubts."]]},{name:"Glimmermas Heights",biome:"heights",rhyme:"Where the brightest of bright lights wait for the night.",scenes:[["Star Stair Landing","Climb the star stairs."],["Garland Gorge","Zip along garlands."],["Bell Tower Balcony","Ring the bells."],["The Sleigh Hangar","Repair the great sleigh."],["Ribbon River","Surf the ribbon."],["Candle Cliff","Light candles in a gale."],["Reindeer-ish Ranch","Befriend the odd deer-things."],["The Last Gift Gate","Return a stolen gift."],["Heart Hill","Grumble's heart moment."],["Glimmermas Eve Feast","The finale feast."]]}];var No=n=>n.focus==="challenge"||n.focus==="both",Rm=["minigame","challenge","minigame","both","challenge","minigame","challenge","both"],di={snowball:"Snowball Alley",stardash:"Star Dash",carol:"Carol Duel",cookie:"Cookie Rush",chimes:"Chime Memory",stacker:"Snowman Stacker",fishing:"Tassel-Trout Fishing",slalom:"Sled Slalom",lanterns:"Lantern Lighting",wrap:"Gift Wrap Rush",whack:"Snow-Gopher Whack",match:"Memory Match",catcher:"Cookie Catch",balance:"Plank Balance",maze:"Snow Maze",pop:"Ornament Pop",lights:"String Lights",dodge:"Reindeer Dodge",ttt:"Tic-Tac-Toe",slide:"Sliding Gifts",rhyme:"Rhyme Words",cocoa:"Hot Cocoa Pour",rope:"Rope Climb",reaction:"Reaction Lights",sort:"Present Sort"},oe=140,Uo=10,Fo=Am,Cm=["snowball","stardash","carol","cookie","chimes","stacker","fishing","slalom","lanterns","wrap","whack","match","catcher","balance","maze","pop","lights","dodge","ttt","slide","rhyme","cocoa","rope","reaction","sort"],Pm=["snow","clear","snow","blizzard","fog"];function Fs(n){return()=>{n|=0,n=n+1831565813|0;let e=Math.imul(n^n>>>15,1|n);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function y1(){let n=[],e=0;return Fo.forEach((t,i)=>{t.scenes.forEach(([s,r],a)=>{let o=i*10+a,l=i,c=a,u=Fs(o*7919+13),h=a===0||a===9?"story":Rm[(a-1+i)%Rm.length];n.push({id:o,region:i,regionName:t.name,biome:t.biome,name:s,gx:l,gz:c,seed:Math.floor(u()*1e9),hook:r,minigame:h==="minigame"||h==="both"?Cm[e++%Cm.length]:"none",focus:h,difficulty:1+Math.floor(i/3)+(a>6?1:0),props:18+Math.floor(u()*22),weather:Pm[(o+i)%Pm.length],act:Math.min(8,1+Math.floor(i*.8)+(a>6?1:0)),stars:3,rhyme:t.rhyme})})}),n}var St=y1();function hr(n,e){let t=Math.floor(n/oe),i=Math.floor(e/oe);return St.find(s=>s.gx===t&&s.gz===i)}var xd={acts:["Act 1: The Grumble Wakes","Act 2: Whispers in the Woods","Act 3: A Sticky Plan","Act 4: Down in the Square","Act 5: The Workshop Heist","Act 6: Cold Water, Warm Lessons","Act 7: The Gears of the Heart","Act 8: Glimmermas Eve"],beats:[{id:"wake",act:1,scene:0,speaker:"Narrator",lines:["High on the Crook, in a cave none could find, lived a Grumble of the grumpiest kind.","He hated the bells, and the bows, and the cheer, and the jingle-jangle that rang every year."]},{id:"jax",act:1,scene:3,speaker:"Grumble",lines:["Jax, old hound, you have four good legs and one job: sit still and agree with me.","(Jax wags. This is not agreement. It is joy.)"],merry:1},{id:"binoculars",act:1,scene:8,speaker:"Grumble",lines:["Look at them down there, hanging lights on a tree. The noise! The glitter! It is pestering me!","Time for a plan. A small one. A sneaky one. A GREEN one."],mischief:1},{id:"woods",act:2,scene:10,speaker:"The Trees",lines:["Psst, did you hear? The Grumble is near!","He plans to take Glimmermas. Oh dear, oh dear!","We would gossip more, but we are trees, you see. We mostly just lean and look knowingly."]},{id:"fox",act:2,scene:15,speaker:"Fox Fiddler",lines:["A duel, you say? With fiddle and bow? You lose, you big grump, but you lose with a glow."],merry:1},{id:"marsh",act:3,scene:20,speaker:"Grumble",lines:["To steal the lights, I need sugar and stealth. A peppermint plan for my grumpiest wealth."],mischief:1},{id:"taffy",act:3,scene:22,speaker:"Wobbler Pip",lines:["Oh! You are stuck in the taffy? Hold on, let me help!","...Why are you glaring? I only wanted to help."],merry:2},{id:"square",act:4,scene:30,speaker:"Mayor Wobblesworth",lines:["Welcome, dear stranger, to Jollywobble Hollow! Glimmermas starts in three nights, so do follow!","Do you like cookies? Everyone does."]},{id:"choir",act:4,scene:33,speaker:"Choir",lines:["La la la lumpy, the carol goes round, the worst singer here makes the best sound!"],merry:2},{id:"heist",act:5,scene:40,speaker:"Grumble",lines:["The workshop is full of the toys and the cheer. If I take it all, the Glimmermas disappears."],mischief:2},{id:"wrap",act:5,scene:49,speaker:"Narrator",lines:["He wrapped every gift with a scowl and a sigh, but the ribbons were neat and he could not say why."],merry:1},{id:"lake",act:6,scene:50,speaker:"Narrator",lines:["On Frostlake he slipped, and he slid, and he fell, and a penguin helped up the Grumble as well."],merry:2},{id:"aurora",act:6,scene:54,speaker:"Grumble",lines:["...It is rather pretty. The lights. In the sky. I suppose I might look at it. Just once. Just I."],merry:3},{id:"lantern",act:6,scene:60,speaker:"Jax",lines:["(Jax drops a lantern at your feet. Glow, glow. Hound knows.)"],merry:1},{id:"docks",act:7,scene:70,speaker:"Gull",lines:["Squawk! The Grumble stole nothing! The Grumble helps carry!","Squawk! The Grumble has feelings!"],merry:1},{id:"caves",act:7,scene:80,speaker:"Grumble",lines:["What if they hate me? What if I stay up here, ticking and tocking, alone?"]},{id:"doubts",act:7,scene:89,speaker:"Narrator",lines:["The doubts in the dark were no bigger than him, and he faced them, and found them quite small, and quite dim."],merry:3},{id:"heights",act:8,scene:90,speaker:"Grumble",lines:["The sleigh is broken, the bells have gone quiet. I could fix it. I could. I might even try it."]},{id:"gate",act:8,scene:97,speaker:"Grumble",lines:["Here is your gift back, with a bow that is crooked. I made it myself, and I did not much look it."],merry:3},{id:"heart",act:8,scene:98,speaker:"Narrator",lines:["And the Grumble found out that Glimmermas, somehow, was not about stuff, but about right here, right now.","His heart, which was two sizes too small for a coat, grew three sizes, and gave him a lump in his throat."],merry:5},{id:"feast",act:8,scene:99,speaker:"Mayor Wobblesworth",lines:["Sit, dear Grumble! The seat by the tree is for you, for a feast is not a feast without you."],merry:5}]};var ur=xd.acts,hn=xd.beats;function Im(n,e){return e>=40&&n<=8?{title:"The Warmest Hearth",text:"Grumble carves the roast, tells a terrible joke, and everybody laughs. Even Jax."}:e>=40?{title:"The Reformed Rascal",text:"Grumble apologises for the sabotage. The Wobblers make him promise to keep pranking, but only on Tuesdays."}:e>=20?{title:"The Grumpy Guest",text:"Grumble stays for exactly one cookie. He stays for six. He will deny it."}:{title:"The Crooked Compromise",text:"Grumble waves from the hilltop, still grumbling, but a little less. Next year, maybe."}}var yd={value:0},dr=null;function fr(){if(dr||typeof document>"u")return dr;let n=document.createElement("canvas");n.width=n.height=256;let e=n.getContext("2d");e.fillStyle="#808080",e.fillRect(0,0,256,256);for(let i=0;i<260;i++){let s=Math.random()*256,r=Math.random()*256,a=3+Math.random()*16,o=e.createRadialGradient(s,r,0,s,r,a),l=Math.random()>.5;o.addColorStop(0,l?"rgba(255,255,255,0.22)":"rgba(0,0,0,0.22)"),o.addColorStop(1,"rgba(128,128,128,0)"),e.fillStyle=o,e.beginPath(),e.arc(s,r,a,0,6.283),e.fill()}e.strokeStyle="rgba(0,0,0,0.16)",e.lineWidth=1.4;for(let i=0;i<7;i++){let s=Math.random()*256,r=Math.random()*256,a=Math.random()*3;for(let o=3;o<20;o+=2.6)e.beginPath(),e.ellipse(s,r,o,o*.8,a,.4,5.6),e.stroke()}let t=e.getImageData(0,0,256,256);for(let i=0;i<t.data.length;i+=4){let s=(Math.random()-.5)*18;t.data[i]+=s,t.data[i+1]+=s,t.data[i+2]+=s}return e.putImageData(t,0,0),dr=new nr(n),dr.wrapS=dr.wrapT=Cs,dr.repeat.set(4,4),dr}function Bo(n,e){let t=n.attributes.position;for(let i=0;i<t.count;i++){let s=t.getX(i),r=t.getY(i),a=t.getZ(i);t.setXYZ(i,s+Math.sin(r*7.1+a*4.3)*e,r+Math.sin(s*5.7+a*6.1)*e,a+Math.sin(s*4.9+r*7.7)*e)}n.computeVertexNormals()}function Lm(n,e=.07){n.onBeforeCompile=t=>{t.uniforms.uTime=yd,t.vertexShader=`uniform float uTime;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
#ifdef USE_INSTANCING
  float swPh = instanceMatrix[3].x * 0.13 + instanceMatrix[3].z * 0.11;
  float swH = max(0.0, position.y + 0.5);
  transformed.x += sin(uTime * 1.3 + swPh) * swH * ${e.toFixed(3)};
  transformed.z += cos(uTime * 1.1 + swPh * 1.3) * swH * ${(e*.7).toFixed(3)};
#endif`)}}var uh=new qt({color:6969920,fog:!0});uh.userData.shared=!0;function Dm(n){uh.color.setHex(8022608).lerp(new Se(16762475),Math.min(1,n*1.3))}function km(n){return new ca({uniforms:{tDiffuse:{value:null},res:{value:new Be(1280,720)},time:{value:0},edge:{value:n},grain:{value:.035},vig:{value:.32}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D tDiffuse; uniform vec2 res; uniform float time, edge, grain, vig; varying vec2 vUv;
      float lum(vec3 c){ return log2(1.0 + dot(c, vec3(0.299, 0.587, 0.114))); }
      float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
      void main(){
        vec2 px = 1.0 / res; float stepT = floor(time * 10.0); vec2 wob = vec2(sin(vUv.y * 38.0 + stepT * 1.7), cos(vUv.x * 33.0 + stepT * 2.3)) * 0.0011; vec2 uvw = vUv + wob; vec4 c = texture2D(tDiffuse, uvw);
        float a = lum(texture2D(tDiffuse, uvw + vec2(px.x, 0.0)).rgb), b = lum(texture2D(tDiffuse, uvw - vec2(px.x, 0.0)).rgb), d = lum(texture2D(tDiffuse, uvw + vec2(0.0, px.y)).rgb), e = lum(texture2D(tDiffuse, uvw - vec2(0.0, px.y)).rgb);
        float g = length(vec2(a - b, d - e));
        float ink = smoothstep(0.07, 0.26, g) * edge;
        vec3 col = mix(c.rgb, c.rgb * 0.38 + vec3(0.03, 0.015, 0.01), ink);
        col = mix(vec3(dot(col, vec3(0.333))), col, 1.18); col *= vec3(1.04, 1.0, 0.94);
        col += (h(vUv * res + stepT) - 0.5) * grain;
        vec2 q = vUv - 0.5; col *= 1.0 - dot(q, q) * vig * 2.0;
        gl_FragColor = vec4(col, c.a);
      }`})}var Oo=class{constructor(e,t,i,s,r,a=.35){this.max=t;this.life=r;this.pos=new Float32Array(t*3),this.age=new Float32Array(t).fill(2),this.vel=new Float32Array(t*3);let o=new Ct;o.setAttribute("position",new $t(this.pos,3)),o.setAttribute("aAge",new $t(this.age,1));let l=new Jt({transparent:!0,depthWrite:!1,uniforms:{uColor:{value:new Se(i)},uSize:{value:s},uOp:{value:a}},vertexShader:"attribute float aAge; varying float vA; uniform float uSize; void main(){ vA = aAge; vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_PointSize = aAge >= 1.0 ? 0.0 : uSize * (1.0 + aAge * 2.2) * (260.0 / -mv.z); gl_Position = projectionMatrix * mv; }",fragmentShader:"varying float vA; uniform vec3 uColor; uniform float uOp; void main(){ float d = length(gl_PointCoord - 0.5); if (d > 0.5) discard; gl_FragColor = vec4(uColor, (1.0 - vA) * smoothstep(0.5, 0.1, d) * uOp); }"});this.pts=new ci(o,l),this.pts.frustumCulled=!1,e.add(this.pts)}max;life;pts;pos;age;vel;i=0;emit(e,t,i,s=0,r=0){let a=this.i++%this.max;this.pos.set([e,t,i],a*3),this.vel.set([s+(Math.random()-.5)*.4,1.2+Math.random()*.6,r+(Math.random()-.5)*.4],a*3),this.age[a]=0}update(e){for(let t=0;t<this.max;t++)this.age[t]>=1||(this.age[t]+=e/this.life,this.pos[t*3]+=this.vel[t*3]*e,this.pos[t*3+1]+=this.vel[t*3+1]*e,this.pos[t*3+2]+=this.vel[t*3+2]*e);this.pts.geometry.attributes.position.needsUpdate=!0,this.pts.geometry.attributes.aAge.needsUpdate=!0}};var Nm=new Map;function _n(n,e=.7,t=0){let i=`${n}-${e}-${t}`,s=Nm.get(i);return s||(s=new ut({color:n,roughness:e,emissive:t?n:0,emissiveIntensity:t}),s.userData.shared=!0,Nm.set(i,s)),s}var pr=null;function v1(){if(pr)return pr;let n=document.createElement("canvas");n.width=n.height=64;let e=n.getContext("2d");for(let t=0;t<8;t++)e.fillStyle=t%2?"#ffffff":"#c8102e",e.fillRect(0,t*8,64,8);return pr=new nr(n),pr.wrapS=pr.wrapT=Cs,pr.colorSpace=Bn,pr}var jt={cyl:new cn(1,1,1,8),box:new gn(1,1,1),sph:new Je(1,10,8),cone:new Tt(1,1,7),tor:new oo(1,.28,48,6),oct:new cs(1),tor2:new Yt(1,.3,6,12)};Object.values(jt).forEach(n=>{n.userData.shared=!0});var Um=(n,e,t=8)=>{let i=n.gx*oe+t+e()*(oe-t*2),s=n.gz*oe+t+e()*(oe-t*2);return new I(i,je(i,s),s)},Qt=(n,e,t,i,s=0,r=0)=>(e.position.copy(t),e.scale.set(...i),e.rotation.set(r,s,r*.7),e.castShadow=!0,n.add(e),e);function Ho(n,e,t){let i=_n(16054527,1);[[1.1,1.1],[.8,2.6],[.55,3.8]].forEach(([s,r])=>Qt(n,new fe(jt.sph,i),e.clone().add(new I(0,r-.3,0)),[s,s,s])),Qt(n,new fe(jt.cone,_n(16747546)),e.clone().add(new I(.6,3.8,0)),[.12,.9,.12]).rotation.z=-Math.PI/2,Qt(n,new fe(jt.cyl,_n(2236962)),e.clone().add(new I(0,4.45,0)),[.5,.5,.5],0,(t()-.5)*.4)}function dh(n,e,t){let i=v1().clone();i.needsUpdate=!0,i.repeat.set(1,3);let s=new ut({map:i,roughness:.4});Qt(n,new fe(jt.cyl,s),e.clone().add(new I(0,3,0)),[.35,3,.35],0,(t()-.5)*.3);let r=new fe(jt.tor2,s);Qt(n,r,e.clone().add(new I(.6,6,0)),[.6,.6,.6])}function fh(n,e,t){let i=[13111342,2849339,16765786,3829728,16732024],s=.9+t()*1.4;Qt(n,new fe(jt.box,_n(i[Math.floor(t()*5)],.5)),e.clone().add(new I(0,s/2,0)),[s,s,s],t()*3),Qt(n,new fe(jt.box,_n(16777215,.4)),e.clone().add(new I(0,s/2,0)),[s*1.02,s*1.02,s*.18],0)}function zo(n,e,t){Qt(n,new fe(jt.cyl,_n(2763322)),e.clone().add(new I(0,2.5,0)),[.14,2.5,.14],0,(t()-.5)*.25),Qt(n,new fe(jt.sph,_n(16770186,.3,1.4)),e.clone().add(new I(0,5.2,0)),[.45,.45,.45])}function ua(n,e,t,i){let s=Qt(n,new fe(jt.tor,_n(i,.35)),e.clone().add(new I(0,3.5+t()*2,0)),[1.6,1.6,1.6],t()*6);s.userData.spin=.2}function Fm(n,e,t,i){let s=.8+t()*1.8;Qt(n,new fe(jt.oct,_n(i,.15,.55)),e.clone().add(new I(0,s*1.2,0)),[s*.6,s*1.6,s*.6],t()*3,(t()-.5)*.3)}function _1(n,e,t){let i=[16732024,7077790,16765786,11561983],s=.8+t()*1.2;Qt(n,new fe(jt.sph,_n(i[Math.floor(t()*4)],.25)),e.clone().add(new I(0,s*.6,0)),[s,s*.75,s])}function M1(n,e,t){for(let i=0;i<4;i++)Qt(n,new fe(jt.sph,_n(16777215,1)),e.clone().add(new I((i-1.5)*1.4,3+t(),t())),[1.6,1.2,1.4])}function Om(n,e,t){let i=Qt(n,new fe(jt.cyl,_n(14262363,.4)),e.clone().add(new I(0,2.2,0)),[1.8,.35,1.8],0,Math.PI/2);i.userData.spin=.6*(t()<.5?1:-1);for(let s=0;s<8;s++){let r=s/8*6.28;Qt(n,new fe(jt.box,_n(14262363,.4)),e.clone().add(new I(Math.cos(r)*1.9,2.2+Math.sin(r)*1.9,0)),[.35,.35,.4],r)}}function Bm(n,e,t){let i=1+t()*2.5;Qt(n,new fe(jt.cone,new ut({color:13627135,roughness:.05,transparent:!0,opacity:.8,emissive:4491468,emissiveIntensity:.25})),e.clone().add(new I(0,i*1.5,0)),[i*.6,i*3,i*.6],0,(t()-.5)*.2)}function ph(n,e,t){Qt(n,new fe(jt.cyl,_n(7031343)),e.clone().add(new I(0,2,0)),[.1,2,.1]),Qt(n,new fe(jt.sph,_n(16757575,.3,1.6)),e.clone().add(new I(0,4.3,0)),[.6,.8,.6],t())}function S1(n,e){Qt(n,new fe(jt.cyl,_n(15392712)),e.clone().add(new I(0,4,0)),[1.8,4,1.8]);let t=Qt(n,new fe(jt.box,_n(13111342)),e.clone().add(new I(0,8.4,1.8)),[7,.5,.2]);t.userData.spinZ=.8}var w1={peak:[Ho,(n,e,t)=>Bm(n,e,t),(n,e,t)=>ua(n,e,t,10466265),zo],woods:[(n,e,t)=>ph(n,e,t),(n,e,t)=>ua(n,e,t,3112266),fh,Ho],marsh:[_1,dh,(n,e,t)=>ua(n,e,t,16732024)],square:[zo,Ho,fh,dh],workshop:[(n,e,t)=>Om(n,e,t),fh,zo,(n,e,t)=>ua(n,e,t,14716719)],lake:[(n,e,t)=>Bm(n,e,t),Ho,(n,e,t)=>ph(n,e,t)],hills:[(n,e,t)=>ph(n,e,t),(n,e)=>S1(n,e),Ho,dh],docks:[(n,e,t)=>M1(n,e,t),(n,e,t)=>ua(n,e,t,12110062),zo],caves:[(n,e,t)=>Fm(n,e,t,7035903),(n,e,t)=>Om(n,e,t),(n,e,t)=>Fm(n,e,t,16747737)],heights:[zo,dh,fh,(n,e,t)=>ph(n,e,t),(n,e,t)=>ua(n,e,t,16726876)]};function Hm(n,e,t,i){let s=w1[e.biome],r=Math.round((14+e.props*.5)*i),a=n.children.length;for(let l=0;l<r;l++)s[Math.floor(t()*s.length)](n,Um(e,t),t,e);if(e.biome==="lake"){let l=Um(e,t,30),c=new fe(new Wi(16+t()*8,24),new ut({color:11462399,roughness:.04,metalness:.4,transparent:!0,opacity:.85}));c.rotation.x=-Math.PI/2,c.position.set(l.x,l.y+.15,l.z),c.userData.ice=!0,n.add(c)}if(e.biome==="square"){let l=new I(e.gx*oe+oe/2,0,e.gz*oe+oe/2);l.y=je(l.x,l.z),e.name.includes("Glimmertree")&&(Qt(n,new fe(jt.cone,_n(2062906)),l.clone().add(new I(0,12,0)),[7,22,7]),Qt(n,new fe(jt.oct,_n(16765786,.2,2)),l.clone().add(new I(0,24.5,0)),[1.4,1.4,1.4]).userData.spin=1)}let o=[];for(let l=a;l<n.children.length;l++){let c=n.children[l];(c.userData.spin||c.userData.spinZ)&&o.push(c)}return o}var mr={rock:new so(1,0),blade:new Tt(.12,1,3),drift:new Je(1,8,5),berry:new Je(1,5,4),pebble:new ro(1,0),flower:new cs(1,0)},E1={peak:{rock:9279661,grass:13623551,accent:16777215},woods:{rock:7305834,grass:4954712,accent:13111342},marsh:{rock:14196916,grass:16748464,accent:16765786},square:{rock:10132136,grass:14674165,accent:13111342},workshop:{rock:9075302,grass:13221806,accent:14716719},lake:{rock:10470622,grass:14217471,accent:7128306},hills:{rock:11050112,grass:14076042,accent:16757575},docks:{rock:11582168,grass:15659775,accent:16777215},caves:{rock:6445688,grass:9075368,accent:16747737},heights:{rock:12101768,grass:15786672,accent:16726876}};Object.values(mr).forEach(n=>{n.userData.shared=!0});var zm=new Map,da=(n,e=.9,t=0)=>{let i=`${n}-${e}-${t}`,s=zm.get(i);return s||(s=new ut({color:n,roughness:e,emissive:t?n:0,emissiveIntensity:t}),s.userData.shared=!0,zm.set(i,s)),s};function Gm(n,e,t,i){if(i.clutter<=0)return 0;let s=E1[e.biome],r=e.gx*oe,a=e.gz*oe,o=y=>Math.max(1,Math.round(y*i.clutter)),l=0,c=new Et,u=new Wn,h=new Kn,d=new I,f=new I,p=new Se,x=(y,M,v,_,S=!1,b)=>{let E=new Qn(y,M,v);for(let P=0;P<v;P++){let A=r+2+t()*(oe-4),U=a+2+t()*(oe-4);_(A,U,je(A,U)),E.setMatrixAt(P,c),b&&(p.setHex(b()),E.setColorAt(P,p))}return E.castShadow=S,n.add(E),l+=v,E},g=(y,M,v,_,S,b,E=0,P=0,A=0)=>{h.set(E,P,A),u.setFromEuler(h),c.compose(d.set(y,M,v),u,f.set(_,S,b))},m=[s.rock,new Se(s.rock).multiplyScalar(.8).getHex(),new Se(s.rock).multiplyScalar(1.15).getHex()];return x(mr.rock,da(16777215,.95),o(40),(y,M,v)=>{let _=.3+t()*t()*2.2;g(y,v+_*.3,M,_*(.8+t()*.6),_*(.5+t()*.5),_*(.8+t()*.6),t()*3,t()*3,t()*3)},i.clutter>=2,()=>m[Math.floor(t()*3)]),x(mr.blade,da(16777215,.8),o(160),(y,M,v)=>{let _=.5+t()*1.1;g(y,v+_*.5,M,.6+t()*.8,_,.6+t()*.8,(t()-.5)*.5,t()*3,(t()-.5)*.5)},!1,()=>new Se(s.grass).multiplyScalar(.75+t()*.5).getHex()),x(mr.drift,da(16185855,1),o(30),(y,M,v)=>{let _=1+t()*2.6;g(y,v-_*.1,M,_*1.4,_*.35,_,0,t()*3,0)}),x(mr.berry,da(16777215,.35,.25),o(34),(y,M,v)=>{let _=.08+t()*.12;g(y,v+.2+t()*.5,M,_,_,_)},!1,()=>t()<.6?s.accent:16777215),x(mr.pebble,da(16777215,.9),o(70),(y,M,v)=>{let _=.06+t()*.16;g(y,v+_*.4,M,_*1.2,_*.7,_,t()*3,t()*3,0)},!1,()=>m[Math.floor(t()*3)]),x(mr.flower,da(16777215,.5,.3),o(26),(y,M,v)=>{let _=.1+t()*.14;g(y,v+.45,M,_,_*1.4,_,0,t()*3,0)},!1,()=>[s.accent,16765786,16777215,11561983][Math.floor(t()*4)]),l}var ms={mobile:{id:"mobile",label:"Mobile (iPhone)",pr:2,aa:!0,shadows:!0,shadowSize:1024,bloom:0,seg:40,props:.7,clutter:1,snow:1e3,radius:1,far:600,npcs:.75,particles:.6,outline:!0,sprite:1.5},potato:{id:"potato",label:"Potato",pr:.6,aa:!1,shadows:!1,shadowSize:512,bloom:0,seg:14,props:.25,clutter:0,snow:250,radius:1,far:320,npcs:.5,particles:.3,outline:!1,sprite:.1},low:{id:"low",label:"Low",pr:.8,aa:!1,shadows:!1,shadowSize:1024,bloom:0,seg:24,props:.5,clutter:.3,snow:700,radius:1,far:480,npcs:.75,particles:.5,outline:!1,sprite:.3},medium:{id:"medium",label:"Medium",pr:1,aa:!0,shadows:!0,shadowSize:1024,bloom:.25,seg:40,props:.8,clutter:1,snow:1500,radius:2,far:700,npcs:1,particles:.8,outline:!0,sprite:1},high:{id:"high",label:"High",pr:1.25,aa:!0,shadows:!0,shadowSize:2048,bloom:.4,seg:64,props:1,clutter:2,snow:2600,radius:2,far:900,npcs:1,particles:1,outline:!0,sprite:3},ultra:{id:"ultra",label:"Ultra",pr:2,aa:!0,shadows:!0,shadowSize:4096,bloom:.5,seg:96,props:1.3,clutter:4,snow:4500,radius:2,far:1200,npcs:1.25,particles:1.5,outline:!0,sprite:6},super:{id:"super",label:"Super Computer",pr:2.5,aa:!0,shadows:!0,shadowSize:4096,bloom:.6,seg:160,props:2,clutter:10,snow:9e3,radius:3,far:1600,npcs:1.5,particles:2.5,outline:!0,sprite:10}},Go=["mobile","potato","low","medium","high","ultra","super"],bd="high";function mh(){let n=navigator.userAgent;return/iPhone|iPad|iPod|Android/i.test(n)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1||matchMedia("(pointer:coarse)").matches}function gr(n){if(n&&n in ms)return ms[n];let e=navigator.deviceMemory;return!mh()&&e&&e<=2?ms.low:ms[mh()?"mobile":bd]}var T1={peak:{ground:15266303,accent:9085128,prop:10466265},woods:{ground:14019800,accent:3112266,prop:2055994},marsh:{ground:16770798,accent:16732024,prop:16750515},square:{ground:16053503,accent:13111342,prop:16765786},workshop:{ground:15525596,accent:8018490,prop:14716719},lake:{ground:12576511,accent:7128306,prop:14677759},hills:{ground:16184032,accent:16757575,prop:16767114},docks:{ground:14674687,accent:15922943,prop:12110062},caves:{ground:11907272,accent:7035797,prop:14262363},heights:{ground:16773846,accent:16726876,prop:16770186}};function je(n,e){let t=Math.max(0,1-n/(oe*2));return 6+(Math.sin(n*.021)*Math.cos(e*.017)*9+Math.sin(n*.07+e*.05)*2.2+Math.cos(e*.043-n*.03)*3)*(.55+t*1.1)+t*28}var gh=class{constructor(e){this.three=e;e.add(this.root),Object.values(this.geos).forEach(t=>{t.userData.shared=!0}),Bo(this.geos.cone,.025),Bo(this.geos.cyl,.02),Bo(this.geos.box,.012),Bo(this.geos.sph,.03)}three;root=new Ne;chunks=new Map;mats=new Map;geos={cone:new Tt(1,1,7),cyl:new cn(1,1,1,8),box:new gn(1,1,1),sph:new Je(1,10,8),ring:new Yt(2.4,.22,8,20),win:new Xi(1.5,2.1)};gfx=gr("ultra");get quality(){return this.gfx.props}mat(e,t=.8,i=0,s=0){let r=`${e}-${t}-${i}-${s}`,a=this.mats.get(r);if(!a){if(a=new lo({color:e,roughness:i?t:.58,clearcoat:i||this.gfx.id==="potato"||this.gfx.id==="low"?0:.3,clearcoatRoughness:.55,metalness:0,emissive:i?e:0,emissiveIntensity:i}),!i&&this.gfx.id!=="potato"&&this.gfx.id!=="low"){let o=fr();o&&(a.bumpMap=o,a.bumpScale=1.2)}s&&Lm(a,s),a.userData.shared=!0,this.mats.set(r,a)}return a}build(e,t=0){let i=new Ne,s=T1[e.biome],r=Fs(e.seed),a=e.gx*oe,o=e.gz*oe,l=t>=2,c=l?Math.max(16,Math.round(this.gfx.seg/2)):this.gfx.seg,u=new Xi(oe,oe,c,c);u.rotateX(-Math.PI/2);let h=u.attributes.position,d=new Float32Array(h.count*3),f=new Se(s.ground),p=new Se(s.accent);for(let ae=0;ae<h.count;ae++){let He=h.getX(ae)+a+oe/2,De=h.getZ(ae)+o+oe/2,We=je(He,De);h.setY(ae,We);let Ve=Math.min(1,Math.max(0,(Math.sin(He*.11)*Math.cos(De*.09)+1)*.12)),mt=(Math.sin(He*1.7)*Math.cos(De*1.3)+Math.sin(He*4.1+De*3.3))*.025*(this.gfx.seg/40),Mt=f.clone().lerp(p,Ve).offsetHSL(0,0,mt);d[ae*3]=Mt.r,d[ae*3+1]=Mt.g,d[ae*3+2]=Mt.b}u.setAttribute("color",new $t(d,3)),u.computeVertexNormals();let x=new fe(u,new ut({vertexColors:!0,roughness:1,bumpMap:this.gfx.id==="potato"||this.gfx.id==="low"?null:(()=>{let ae=fr();return ae&&ae.repeat.set(24,24),ae})(),bumpScale:1.4}));x.position.set(a+oe/2,0,o+oe/2),x.receiveShadow=!0,i.add(x);let g=Math.round(e.props*this.gfx.props),m=[];for(let ae=0;ae<g;ae++)m.push({x:a+6+r()*(oe-12),z:o+6+r()*(oe-12),s:.7+r()*1.6,r:r()*6.28});let y=new Qn(this.geos.cyl,this.mat(7031343,.8,0,.03),g),M=new Qn(this.geos.cone,this.mat(s.prop,.7,0,.09),g),v=new Qn(this.geos.sph,this.mat(s.accent,.7,.15,.12),g),_=new Et,S=new Wn,b=new Kn,E=new I,P=new I,A=[];m.forEach((ae,He)=>{let De=je(ae.x,ae.z);A.push({x:ae.x,z:ae.z,r:.7*ae.s,top:De+(e.biome==="woods"||e.biome==="marsh"?7:e.biome==="workshop"?5:4)*ae.s});let We=e.biome==="woods"||e.biome==="marsh"?7:e.biome==="workshop"?5:4,Ve=(r()-.5)*.5;b.set(Ve,ae.r,Ve*.8),S.setFromEuler(b),_.compose(E.set(ae.x,De+We*ae.s*.25,ae.z),S,P.set(.35*ae.s,We*ae.s*.5,.35*ae.s)),y.setMatrixAt(He,_),_.compose(E.set(ae.x+Ve*We*ae.s*.4,De+We*ae.s*.9,ae.z),S,P.set(1.8*ae.s,We*ae.s*.9,1.8*ae.s)),M.setMatrixAt(He,_),_.compose(E.set(ae.x+Ve*We*ae.s*.6,De+We*ae.s*1.45,ae.z),S,P.set(.4*ae.s,.4*ae.s,.4*ae.s)),v.setMatrixAt(He,_)}),[y,M,v].forEach(ae=>{ae.castShadow=this.gfx.shadows,i.add(ae)});let U=new Ne,B=a+oe/2+(r()-.5)*30,D=o+oe/2+(r()-.5)*30,H=je(B,D),W=new fe(this.geos.box,this.mat(s.accent,.6));W.scale.set(8+r()*6,10+r()*10,8+r()*6),W.position.y=W.scale.y/2;let Q=new fe(this.geos.cone,this.mat(13111342,.5));Q.scale.set(W.scale.x*.8,8+r()*6,W.scale.z*.8),Q.position.y=W.scale.y+Q.scale.y/2,Q.rotation.z=(r()-.5)*.3;let Y=W.scale.x,F=W.scale.y,k=W.scale.z,J=this.geos.win;for(let[ae,He,De]of[[-Y*.28,F*.62,0],[Y*.28,F*.62,0],[-Y*.28,F*.28,1],[Y*.28,F*.62,1]]){let We=new fe(J,uh);De===0?We.position.set(ae,He,k/2+.06):(We.position.set(Y/2+.06,He,ae*.4),We.rotation.y=Math.PI/2),U.add(We);let Ve=new fe(this.geos.box,this.mat(5913119,.9));Ve.scale.set(1.8,2.4,.08),Ve.position.copy(We.position),Ve.position.z+=De===0?-.03:0,Ve.rotation.y=We.rotation.y,De===1&&(Ve.position.x-=.03),U.add(Ve)}{let ae=new fe(this.geos.box,this.mat(8014370,.9));ae.scale.set(2.2,3.6,.2),ae.position.set(0,1.8,k/2+.05),U.add(ae);let He=new fe(this.geos.ring,this.mat(2849339,.9));He.scale.setScalar(.34),He.position.set(0,2.9,k/2+.2),U.add(He);let De=new fe(this.geos.sph,this.mat(13111342,.6));De.scale.set(.25,.25,.1),De.position.set(0,2.15,k/2+.22),U.add(De)}let z=new fe(this.geos.box,this.mat(8018506,.95));z.scale.set(1.6,4.5,1.6);let K=F+Q.scale.y*.35;z.position.set(Y*.25,K+2,0),U.add(z);let Ee=new I(Y*.25,K+4.6,0);A.push({x:B,z:D,r:Math.max(W.scale.x,W.scale.z)*.62,top:H+W.scale.y+Q.scale.y}),U.add(W,Q),U.position.set(B,H,D),U.rotation.set((r()-.5)*.18,r()*6,(r()-.5)*.18),U.updateMatrixWorld(!0);let V=Ee.clone().applyMatrix4(U.matrixWorld);U.traverse(ae=>{ae.castShadow=this.gfx.shadows}),i.add(U);for(let ae=0;ae<Math.min(6,g-1);ae++){let He=m[ae],De=m[ae+1],We=[];for(let Ve=0;Ve<=8;Ve++){let mt=Ve/8;We.push(new I(He.x+(De.x-He.x)*mt,Math.max(je(He.x,He.z),je(De.x,De.z))+6-Math.sin(mt*Math.PI)*-1.5,He.z+(De.z-He.z)*mt))}i.add(new eo(new Ct().setFromPoints(We),new Kr({color:16770186})))}let ue=[],Ae=(ae,He,De,We,Ve,mt=1.4)=>{let Mt=new fe(ae==="star"?new cs(mt):new cn(mt,mt,9,12,1,!0),this.mat(We,.2,.9)),on=je(He,De)+(ae==="star"?2.2:4.5);Mt.position.set(He,on,De),i.add(Mt);let dn={kind:ae,pos:new I(He,on,De),mesh:Mt,scene:e,id:Ve};ue.push(dn)};e.minigame!=="none"&&Ae("minigame",a+oe/2+10,o+oe/2+10,16732024,`mg-${e.id}`,2.2),Ae("story",a+oe/2,o+oe/2-12,7077790,`story-${e.id}`,1.8),e.id%10===5&&(Ae("secret",a+20+r()*(oe-40),o+20+r()*(oe-40),16765786,`secret-${e.region}`,1.6),ue[ue.length-1].mesh.visible=!1),No(e)&&Ae("challenge",a+oe/2-12,o+oe/2+12,4892927,`ch-${e.id}`,2);let Le,me=null;if(e.id%3===1){let ae=a+oe/2+16,He=o+oe/2-20;Ae("hearth",ae,He,16751162,`hearth-${e.id}`,1.3);let De=je(ae,He);Le=new I(ae,De+1,He),me=new Ne,me.position.set(ae,De,He);for(let We=0;We<6;We++){let Ve=new fe(this.geos.sph,this.mat(9079442,.95));Ve.scale.set(.5,.35,.5);let mt=We/6*6.283;Ve.position.set(Math.cos(mt)*1.5,.2,Math.sin(mt)*1.5),me.add(Ve)}for(let We=0;We<3;We++){let Ve=new fe(this.geos.cyl,this.mat(5913119,.95));Ve.scale.set(.22,2.2,.22),Ve.rotation.set(Math.PI/2,We*1.05,0),Ve.position.y=.4,me.add(Ve)}for(let[We,Ve,mt,Mt]of[[0,0,1.5,16734746],[.35,.2,1,16752682],[-.3,-.2,.8,16765786]]){let on=new fe(this.geos.cone,new qt({color:Mt,transparent:!0,opacity:.92,fog:!1}));on.scale.set(.8*mt,1.8*mt,.8*mt),on.position.set(We,1.2*mt,Ve),on.userData.flick=mt,on.userData.phase=We*7,me.add(on)}i.add(me)}for(let ae=0;ae<e.stars;ae++)Ae("star",a+15+r()*(oe-30),o+15+r()*(oe-30),16765786,`star-${e.id}-${ae}`,.9);let Ke=[],Xt=[];if(e.gz<Uo-1){let ae=new qt({color:16765786,transparent:!0,opacity:.85,fog:!1});for(let He=0;He<4;He++){let De=o+oe*(.58+He*.1),We=a+oe/2+Math.sin(He*1.4+e.id)*6,Ve=je(We,De)+3.2,mt=new fe(this.geos.ring,ae);mt.position.set(We,Ve,De),mt.userData.spin=0,i.add(mt),Ke.push(new I(We,Ve,De)),Xt.push(mt)}}let qe=Hm(i,e,r,this.quality*(l?.4:1));return me&&me.children.forEach(ae=>{ae.userData.flick&&qe.push(ae)}),l||Gm(i,e,r,this.gfx),this.root.add(i),{group:i,scene:e,items:ue,spinners:qe,colliders:A,boosts:Ke,chimney:V,hearth:Le,landmark:new I(B,H+6,D)}}rebuild(){for(let e of this.chunks.values())this.root.remove(e.group);this.chunks.clear()}pending=[];lastCollected=new Set;update(e,t,i,s=1){this.lastCollected=i;let r=Math.floor(e/oe),a=Math.floor(t/oe),o=new Set,l=this.gfx.radius,c=[];for(let u=-l;u<=l;u++)for(let h=-l;h<=l;h++){let d=r+u,f=a+h;if(d<0||f<0||d>=Uo||f>=Uo)continue;let p=St.find(x=>x.gx===d&&x.gz===f);p&&(o.add(p.id),this.chunks.has(p.id)||c.push({s:p,d:Math.abs(u)+Math.abs(h)}))}c.sort((u,h)=>u.d-h.d),this.pending=c.map(u=>u.s);for(let u=0;u<s&&this.pending.length;u++){let h=this.pending.shift(),d=Math.max(Math.abs(h.gx-r),Math.abs(h.gz-a)),f=this.build(h,d);this.chunks.set(h.id,f),f.items.forEach(p=>{i.has(p.id)&&(p.taken=!0,p.mesh.visible=!1)})}for(let[u,h]of this.chunks)o.has(u)||(this.root.remove(h.group),h.group.traverse(d=>{let f=d;f.isInstancedMesh&&f.dispose(),f.geometry&&!f.geometry.userData.shared&&f.geometry.dispose();let p=f.material;p&&!p.userData.shared&&p.dispose()}),this.chunks.delete(u));return this.pending.length}resolve(e,t=.9){let i=null,s=Math.floor(e.x/oe),r=Math.floor(e.z/oe);for(let a of this.chunks.values())if(!(Math.abs(a.scene.gx-s)>1||Math.abs(a.scene.gz-r)>1))for(let o of a.colliders){let l=e.x-o.x,c=e.z-o.z,u=Math.hypot(l,c),h=o.r+t;if(u<h&&e.y<o.top-.3){let d=u>1e-4?l/u:1,f=u>1e-4?c/u:0;e.x=o.x+d*h,e.z=o.z+f*h,i={nx:d,nz:f}}}return i}blocked(e,t,i){let s=Math.floor(e/oe),r=Math.floor(i/oe);for(let a of this.chunks.values())if(!(Math.abs(a.scene.gx-s)>1||Math.abs(a.scene.gz-r)>1)){for(let o of a.colliders)if(Math.hypot(e-o.x,i-o.z)<o.r&&t<o.top)return!0}return!1}revealSecrets(e,t=55){let i=0;for(let s of this.chunks.values())for(let r of s.items)r.kind==="secret"&&!r.taken&&!r.mesh.visible&&r.pos.distanceTo(e)<t&&(r.mesh.visible=!0,i++,setTimeout(()=>{r.taken||(r.mesh.visible=!1)},25e3));return i}landmarkOf(e){return this.chunks.get(e)?.landmark??null}nearest(e,t=6){let i=null,s=t;for(let r of this.chunks.values())for(let a of r.items){if(a.taken||!a.mesh.visible)continue;let o=a.pos.distanceTo(e);o<s&&(s=o,i=a)}return i}animate(e,t=.016){for(let i of this.chunks.values())for(let s of i.spinners){if(s.userData.flick){s.scale.y=1.8*s.userData.flick*(1+Math.sin(e*9+s.userData.phase)*.18+Math.sin(e*17)*.08);continue}s.userData.spin&&(s.rotation.y+=s.userData.spin*t),s.userData.spinZ&&(s.rotation.z+=s.userData.spinZ*t)}for(let i of this.chunks.values())for(let s of i.items)s.taken||(s.mesh.rotation.y=e,s.kind==="star"&&(s.mesh.position.y=s.pos.y+Math.sin(e*2+s.pos.x)*.4))}},fa=oe*Uo;Vo();var Xm=()=>({volume:.25,subtitle:20,reducedMotion:!1,fov:60,sensitivity:1,invertY:!1,graphics:"",touchControls:!1,musicVol:1,sfxVol:1,voiceVol:1,lang:"en",highContrast:!1,colorblind:"none",leftHanded:!1,touchScale:1,touchOpacity:.8,batterySaver:!1,unlockAll:!1,keys:{}});var $m="grumble-save-v1",xr=()=>({version:3,stars:[],visited:[],beats:[],mischief:0,merry:0,medals:{},playSeconds:0,pos:[70,12,70],achievements:[],hat:"none",quests:[],finished:!1,settings:Xm(),talked:0,bestMG:{},coins:0,owned:["none"],outfit:{scarf:"red",collar:"green"},cards:[],secrets:[],challenges:[],trials:{},hard:{},daily:{date:"",done:!1},tutorial:[],ngPlus:0,pins:[],photos:[],choices:{},npcStage:{}});function qm(n){if(!n||typeof n!="object")return xr();let e=n,t=typeof e.version=="number"?e.version:1;t<2&&Array.isArray(e.beats)&&(e.beats=e.beats.map(r=>r==="pickle"?"jax":r)),t<3&&Array.isArray(e.stars)&&(e.stars=[...new Set(e.stars.filter(r=>Number.isInteger(r)&&r>=0&&r<300))]);let i=xr(),s={...i,...e,version:3,settings:{...Xm(),...e.settings??{}}};return(!Array.isArray(s.pos)||s.pos.length!==3||s.pos.some(r=>!Number.isFinite(r)))&&(s.pos=i.pos),s.owned.includes("none")||s.owned.push("none"),s}function pa(n=localStorage){try{let e=n.getItem($m);return e?qm(JSON.parse(e)):null}catch{return null}}function _d(n,e=localStorage){try{e.setItem($m,JSON.stringify(n))}catch{}}function Ym(n,e){return n>=e[2]?3:n>=e[1]?2:n>=e[0]?1:0}function Jm(n){return btoa(unescape(encodeURIComponent(JSON.stringify(n))))}function jm(n){try{return qm(JSON.parse(decodeURIComponent(escape(atob(n.trim())))))}catch{return null}}var Sd="grumble-errors-v1";function Md(){try{return JSON.parse(localStorage.getItem(Sd)??"[]")}catch{return[]}}function Zm(n){try{let e=Md();e.push(n),localStorage.setItem(Sd,JSON.stringify(e.slice(-30)))}catch{}}function Km(){addEventListener("error",n=>Zm({t:new Date().toISOString(),msg:n.message,src:`${n.filename}:${n.lineno}`})),addEventListener("unhandledrejection",n=>Zm({t:new Date().toISOString(),msg:String(n.reason&&n.reason.message||n.reason)}))}function R1(){try{localStorage.removeItem(Sd)}catch{}}var xh=class{constructor(e,t){this.renderer=e;this.extra=t;this.el=document.createElement("div"),this.el.id="debug",this.el.style.cssText="position:fixed;left:8px;bottom:8px;z-index:30;display:none;background:rgba(0,0,0,.72);color:#9dffb0;font:11px/1.35 ui-monospace,Menlo,monospace;padding:6px;border:1px solid rgba(255,255,255,.2);max-width:92vw;pointer-events:auto",this.cv=document.createElement("canvas"),this.cv.width=240,this.cv.height=50,this.txt=document.createElement("pre"),this.txt.style.margin="4px 0 0";let i=document.createElement("button");i.textContent="Copy diagnostics",i.style.cssText="font-size:11px!important;padding:3px 8px!important;margin-right:6px",i.onclick=()=>{navigator.clipboard?.writeText(this.report()).catch(()=>{})};let s=document.createElement("button");s.textContent="Clear errors",s.style.cssText="font-size:11px!important;padding:3px 8px!important",s.onclick=()=>{R1()},this.el.append(this.cv,this.txt,i,s),document.body.appendChild(this.el)}renderer;extra;el;cv;txt;on=!1;hist=new Float32Array(120);idx=0;toggle(){this.on=!this.on,this.el.style.display=this.on?"block":"none"}report(){let e=this.renderer.info;return JSON.stringify({ua:navigator.userAgent,dpr:devicePixelRatio,size:[innerWidth,innerHeight],calls:e.render.calls,triangles:e.render.triangles,geometries:e.memory.geometries,textures:e.memory.textures,...this.extra(),errors:Md()},null,1)}frame(e){if(!this.on||(this.hist[this.idx++%this.hist.length]=e,this.idx%6))return;let t=this.cv.getContext("2d");t.clearRect(0,0,240,50),t.fillStyle="rgba(255,255,255,.15)",t.fillRect(0,50-16.7*1.2,240,1),t.fillStyle="#9dffb0";for(let a=0;a<this.hist.length;a++){let o=this.hist[(this.idx+a)%this.hist.length],l=Math.min(50,o*1.2);t.fillStyle=o>33?"#ff6b6b":o>20?"#ffd35a":"#9dffb0",t.fillRect(a*2,50-l,1.6,l)}let i=this.renderer.info,s=this.hist.reduce((a,o)=>a+o,0)/this.hist.length,r=Md();this.txt.textContent=`${(1e3/s).toFixed(0)} fps  ${s.toFixed(1)} ms
calls ${i.render.calls}  tris ${(i.render.triangles/1e3).toFixed(0)}k
geo ${i.memory.geometries}  tex ${i.memory.textures}
`+Object.entries(this.extra()).map(([a,o])=>`${a} ${o}`).join("  ")+`
errors logged: ${r.length}${r.length?`
last: `+r[r.length-1].msg.slice(0,80):""}`}};var yh=class{constructor(e,t,i,s){this.scene=e;this.hemi=t;this.sun=i;let r=new Jt({side:yn,depthWrite:!1,fog:!1,uniforms:{top:{value:new Se(725040)},mid:{value:new Se(2767994)},bot:{value:new Se(16753515)}},vertexShader:"varying vec3 p; void main(){ p = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0);}",fragmentShader:"varying vec3 p; uniform vec3 top; uniform vec3 mid; uniform vec3 bot; void main(){ float h = clamp(p.y,0.0,1.0); vec3 c = mix(bot, mid, smoothstep(0.0,0.35,h)); c = mix(c, top, smoothstep(0.3,0.9,h)); gl_FragColor = vec4(c,1.0);}"});this.dome=new fe(new Je(800,24,12),r),e.add(this.dome),this.moon=new fe(new Je(18,20,14),new qt({color:16774873,fog:!1})),e.add(this.moon),this.aurora=new fe(new Xi(900,160,32,1),new Jt({transparent:!0,depthWrite:!1,side:Xn,fog:!1,blending:hi,uniforms:{t:{value:0},a:{value:0}},vertexShader:"varying vec2 uv2; uniform float t; void main(){ uv2=uv; vec3 p=position; p.y += sin(p.x*0.01+t*0.5)*18.0; gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.0);}",fragmentShader:"varying vec2 uv2; uniform float t; uniform float a; void main(){ float band = sin(uv2.x*18.0+t)*0.5+0.5; vec3 c = mix(vec3(0.2,1.0,0.6), vec3(0.6,0.3,1.0), uv2.y+band*0.3); float fade = smoothstep(0.0,0.3,uv2.y)*(1.0-uv2.y); gl_FragColor = vec4(c, fade*0.35*a*(0.6+band*0.4));}"})),this.aurora.position.set(0,190,-420),e.add(this.aurora);let a=(u,h,d,f,p=.9)=>{let x=new Float32Array(u*3);for(let y=0;y<u;y++)x[y*3]=(Math.random()-.5)*f[0],x[y*3+1]=Math.random()*f[1],x[y*3+2]=(Math.random()-.5)*f[2];let g=new Ct;g.setAttribute("position",new $t(x,3));let m=new ci(g,new Ai({color:d,size:h,transparent:!0,opacity:p,depthWrite:!1,blending:hi}));return e.add(m),{m,pos:x}},o=a(Math.round(120*s),.5,14221163,[70,8,70]);this.fireflies=o.m,this.ffPos=o.pos,this.fireflies.visible=!1;let l=a(Math.round(80*s),1.1,16777215,[4,14,4],.35);this.smoke=l.m,this.smPos=l.pos,this.smoke.visible=!1;let c=a(Math.round(200*s),.25,16777215,[60,2,60],.9);this.glitter=c.m,this.glPos=c.pos,this.twinkle=a(0,1,16777215,[1,1,1]).m}scene;hemi;sun;dome;moon;aurora;fireflies;glitter;smoke;twinkle;ffPos;smPos;glPos;time=.18;tint=new Se(6990079);tintGoal=new Se(6990079);setRegion(e){this.tintGoal.setHex([6990079,4168282,16743080,16756810,15900730,4905192,14196794,12044543,10119903,16738922][e%10])}get night(){return .5+.5*Math.cos((this.time-0)*Math.PI*2-Math.PI)*-1}setTime(e){this.time=(e%1+1)%1}update(e,t,i,s,r){this.time=(this.time+e/900)%1;let a=this.time*Math.PI*2,o=Math.max(0,Math.sin(a-.4)),l=1-o,c=this.dome.material.uniforms,u=Math.max(0,1-Math.abs(o-.12)*6);c.top.value.setHex(725040).lerp(new Se(4885208),o),c.mid.value.setHex(1845866).lerp(new Se(10143999),o),c.bot.value.setHex(2767994).lerp(new Se(16753515),u).lerp(new Se(14675711),o*.7),this.tint.lerp(this.tintGoal,Math.min(1,e*.6)),c.top.value.lerp(this.tint,.22),c.mid.value.lerp(this.tint,.3*(.4+o*.6)),c.bot.value.lerp(this.tint,.18),this.dome.position.copy(t),this.hemi.intensity=.8+o*1,this.sun.intensity=.5+o*2,this.sun.color.setHex(16769712).lerp(new Se(16751194),u),this.scene.fog.color.copy(c.mid.value),this.moon.position.set(t.x-300*Math.cos(a),200+160*Math.sin(a+Math.PI),t.z-380),this.moon.material.opacity=1,this.moon.visible=l>.35;let d=this.aurora.material;if(d.uniforms.t.value+=e*(r?.1:1),d.uniforms.a.value=Math.max(0,l-.3),this.aurora.position.x=t.x,this.aurora.position.z=t.z-420,this.fireflies.visible=(i==="woods"||i==="marsh"||i==="hills")&&l>.25,this.fireflies.visible&&!r){this.fireflies.position.set(t.x,0,t.z);let f=performance.now()/1e3;for(let p=0;p<this.ffPos.length/3;p++)this.ffPos[p*3]+=Math.sin(f+p)*e*2,this.ffPos[p*3+1]=t.y+1.5+p%5+Math.sin(f*1.3+p*2)*1.2,this.ffPos[p*3+2]+=Math.cos(f*.8+p)*e*2;this.fireflies.geometry.attributes.position.needsUpdate=!0}this.glitter.position.set(t.x,t.y-.5,t.z),this.glitter.material.opacity=.35+Math.sin(performance.now()/150)*.3,this.glPos,this.smPos,this.smoke.visible=!1}};function ma(n,e,t,i,s,r=1,a=.7,o=.4){let l=Math.sin(i)*a,c=Math.cos(i)*a,u=je(e,t),h=je(e+l,t+c),d=je(e-l,t-c),f=je(e+c,t-l),p=je(e-c,t+l),x=M=>Math.max(-o,Math.min(o,M)),g=x(-Math.atan2(h-d,a*2))*r,m=x(Math.atan2(f-p,a*2))*r;n.rotation.order="YXZ";let y=Math.min(1,s*10);return n.rotation.x+=(g-n.rotation.x)*y,n.rotation.z+=(m-n.rotation.z)*y,Math.max(u,(h+d)/2,(f+p)/2)}var he={RUDOLPH:"Rudolph the Red-Nosed Reindeer",TOY:"The Christmas Toy",EMMET:"Emmet Otter's Jug-Band Christmas",CAROL:"The Muppet Christmas Carol",STORY:"A Christmas Story"},Li=[{id:"rudolph",name:"Rudolph",show:he.RUDOLPH,kind:"quad",body:12159582,accent:16777215,scale:1.05,tail:"puff",feat:["antlers","glownose","whitepatch","smallhooves"],line:"My nose glows. I used to hide it. Now I mostly stand where the fog is thickest."},{id:"sam",name:"Sam the Snowman",show:he.RUDOLPH,kind:"object",obj:"snowman",body:16777215,accent:13111342,line:"Pull up a snowdrift! I keep a banjo and a few stories, and the stories are better."},{id:"hermey",name:"Hermey",show:he.RUDOLPH,kind:"human",body:2849339,skin:15976867,hair:15254618,pants:7031339,scale:.75,feat:["elfears","elfhat","dentist"],line:"Toys are fine, but have you ever looked at a molar? Truly beautiful engineering."},{id:"yukon",name:"Yukon Cornelius",show:he.RUDOLPH,kind:"human",body:11674146,skin:15249546,hair:7031339,pants:3815994,scale:1.25,big:!0,feat:["beard","furhat","pickaxe","checks"],line:"Bumbles bounce, friend, and gold is somewhere under all this snow. Probably."},{id:"clarice",name:"Clarice",show:he.RUDOLPH,kind:"quad",body:13213818,accent:16777215,scale:.9,tail:"puff",feat:["lashes","bow","smallhooves"],line:"I think your nose is lovely. I would say so louder, but my father is listening."},{id:"santa",name:"Santa Claus",show:he.RUDOLPH,kind:"human",body:13111342,skin:15976867,hair:16777215,pants:13111342,scale:1.3,big:!0,feat:["beard","santahat","belt"],line:"Foggy night, long list, tight sleigh. Do you know any bright-nosed reindeer?"},{id:"mrsclaus",name:"Mrs. Claus",show:he.RUDOLPH,kind:"human",body:11022898,skin:15976867,hair:14211288,pants:11022898,scale:1.05,feat:["bun","apron","glasses"],line:"Eat something. Nobody saves Christmas on an empty stomach."},{id:"donner",name:"Donner",show:he.RUDOLPH,kind:"quad",body:9067064,accent:16777215,scale:1.25,big:!0,tail:"puff",feat:["antlers","smallhooves"],line:"A reindeer has his duties, and a father has his worries. I have both, in a harness."},{id:"mrsdonner",name:"Mrs. Donner",show:he.RUDOLPH,kind:"quad",body:10514762,accent:16777215,scale:1,tail:"puff",feat:["lashes","smallhooves"],line:"You are welcome at our table, glow and all."},{id:"comet",name:"Coach Comet",show:he.RUDOLPH,kind:"quad",body:8015664,accent:16777215,scale:1.2,tail:"puff",feat:["antlers","whistle","smallhooves"],line:"Again! Higher! Knees up! A reindeer who stops is a reindeer who sits."},{id:"fireball",name:"Fireball",show:he.RUDOLPH,kind:"quad",body:12948832,accent:16777215,scale:.7,tail:"puff",feat:["antlernubs","smallhooves"],line:"Race you to the next snowbank! Do not look at my hooves, they are cheating."},{id:"clarice_dad",name:"Clarice's Father",show:he.RUDOLPH,kind:"quad",body:10251848,accent:16777215,scale:1.15,tail:"puff",feat:["antlers","frown","smallhooves"],line:"Hmph. A deer must think of the herd. Also of curfews."},{id:"headelf",name:"Head Elf",show:he.RUDOLPH,kind:"human",body:2849339,skin:15976867,hair:3811866,pants:13111342,scale:.8,feat:["elfears","elfhat","clipboard"],line:"Toys by Tuesday, sleigh by Friday, and nobody touches the glue pot."},{id:"bumble",name:"The Bumble",show:he.RUDOLPH,kind:"human",body:16054008,skin:16054008,hair:16054008,pants:16054008,scale:2.4,big:!0,fur:!0,feat:["bumble"],line:"ROAAR! ...sorry. Do you happen to have a dentist? Asking for a Bumble."},{id:"moonracer",name:"King Moonracer",show:he.RUDOLPH,kind:"quad",body:14263872,accent:16773312,scale:1.4,tail:"long",feat:["wings","mane","crown"],line:"Every toy on my island is wanted somewhere. We only need someone to come and say so."},{id:"charlie",name:"Charlie-in-the-Box",show:he.RUDOLPH,kind:"object",obj:"jackbox",body:3829728,accent:16765786,line:"Why a Charlie? Nobody can say. I wonder, but I do spring nicely."},{id:"dolly",name:"Dolly",show:he.RUDOLPH,kind:"human",body:16743080,skin:16176056,hair:15909198,pants:16743080,scale:.7,feat:["bow","dress","sadeyes"],line:"I am not broken, I am just waiting. It is a long wait but the cocoa is good."},{id:"spotted",name:"Spotted Elephant",show:he.RUDOLPH,kind:"quad",body:10135752,accent:15224938,scale:1.3,big:!0,tail:"long",feat:["trunk","bigears","spots"],line:"Spots are fashion. Anybody who says otherwise has not been spotted properly."},{id:"cowboy",name:"Cowboy on an Ostrich",show:he.RUDOLPH,kind:"object",obj:"ostrich",body:14207136,accent:11561786,line:"Yee-haw... slowly. This bird has opinions about speed."},{id:"squaretrain",name:"Train with Square Wheels",show:he.RUDOLPH,kind:"object",obj:"train",body:13111342,accent:2849339,line:"Clack-a-clack-clunk! Square wheels. We call it character."},{id:"boat",name:"Boat That Cannot Stay Afloat",show:he.RUDOLPH,kind:"object",obj:"boat",body:3829728,accent:16777215,line:"I would love a pond. A short one. With a floor not too far down."},{id:"birdfish",name:"Bird-Fish",show:he.RUDOLPH,kind:"object",obj:"birdfish",body:5941464,accent:16765786,line:"Half this, half that, entirely delighted about it."},{id:"plane",name:"Plane That Cannot Fly",show:he.RUDOLPH,kind:"object",obj:"plane",body:13111342,accent:16777215,line:"I have wings and a propeller and a very firm attitude toward the ground."},{id:"rugby",name:"Rugby the Tiger",show:he.TOY,kind:"animal",body:15241786,accent:1710618,scale:1,ears:"round",snout:!0,tail:"long",fur:!0,feat:["stripes","stitches"],line:"This year I am sure they will unwrap me again. Any minute now. Any... hour."},{id:"mew",name:"Mew",show:he.TOY,kind:"animal",body:10526888,accent:16751280,scale:.45,ears:"round",snout:!0,tail:"long",fur:!0,feat:["whiskers","squeak"],line:"Squeak! That means hello, goodbye and please share the catnip."},{id:"apple",name:"Apple",show:he.TOY,kind:"human",body:14174266,skin:16176056,hair:14174266,pants:16050376,scale:.8,feat:["pigtails","dress","stitches"],line:"Rescues need a plan, a lantern, and someone sensible. I volunteered."},{id:"balthazar",name:"Balthazar",show:he.TOY,kind:"animal",body:10121288,accent:15257768,scale:1.1,ears:"round",snout:!0,tail:"puff",fur:!0,feat:["bowtie","stitches","patch"],line:"In my long years as a bear I have learned one thing: ask the youngest toy first."},{id:"meteora",name:"Meteora, Queen of the Asteroids",show:he.TOY,kind:"human",body:5914272,skin:12110040,hair:15263999,pants:5914272,scale:.9,feat:["cape","helmet","ray"],line:"I come in peace. Possibly. Where am I, and why is everything so large and fluffy?"},{id:"belmont",name:"Belmont",show:he.TOY,kind:"object",obj:"rockinghorse",body:11565128,accent:7027226,line:"Oh dear. Oh dear oh dear. Is it a long way? It sounds like a long way."},{id:"ditz",name:"Ditz",show:he.TOY,kind:"human",body:16765786,skin:16777215,hair:16734778,pants:3829728,scale:.85,feat:["clownnose","ruff","cone"],line:"I was going to say something clever. Something about... hats? Hats!"},{id:"cruiser",name:"Cruiser",show:he.TOY,kind:"object",obj:"taxi",body:16763938,accent:2236962,line:"Hop in! Meter is off, horn is on, and no, I do not know the way either."},{id:"bleep",name:"Bleep",show:he.TOY,kind:"object",obj:"robot",body:10135736,accent:13111342,line:"BLEEP. Translation: I am delighted. BLEEP. Translation: also nervous."},{id:"dingaling",name:"Ding-a-ling",show:he.TOY,kind:"object",obj:"phone",body:13111342,accent:1118481,line:"Ring-a-ding! Whoever is calling, I will pick up. Eventually. When I find my hand."},{id:"dragon",name:"Dauntless Dragon",show:he.TOY,kind:"quad",body:3840602,accent:16765786,scale:1.2,tail:"long",feat:["wings","spikes","smallhooves"],line:"I am Dauntless! Mostly. I have a small cough that is not smoke."},{id:"jackbox",name:"Jack-in-the-Box",show:he.TOY,kind:"object",obj:"jackbox",body:906e4,accent:16765786,line:"Boing! There is no surprise like me, and I am usually the one surprised."},{id:"leader",name:"Leader of the Pack",show:he.TOY,kind:"human",body:2236962,skin:15249546,hair:2236962,pants:3815994,scale:.8,feat:["bikehelmet","jacket","bike"],line:"We ride in rhyme and we ride in a line, we ride on a carpet and say it is fine."},{id:"mandi",name:"Best Dressed Mandi",show:he.TOY,kind:"human",body:16732058,skin:16176056,hair:15909198,pants:16732058,scale:.8,feat:["dress","bow"],line:"This outfit is last minute. The next one is even more last minute."},{id:"eggie",name:"Eggie",show:he.TOY,kind:"object",obj:"egg",body:16773832,accent:16751162,line:"Do not worry about my crack. It is a smile that went a little sideways."},{id:"ouija",name:"Ouija",show:he.TOY,kind:"object",obj:"board",body:7031339,accent:15257768,line:"The spirits say: M... E... R... R... Y. They also say hurry, they have plans."},{id:"sockmonkey",name:"Sock Monkey",show:he.TOY,kind:"animal",body:11573898,accent:13111342,scale:.7,ears:"round",snout:!0,tail:"long",fur:!0,feat:["stitches","redlips","bigears"],line:"Heel, toe, heel, toe, monkey business. Do not ask where my other sock is."},{id:"magician",name:"Toy Rabbit Magician",show:he.TOY,kind:"animal",body:16053492,accent:2236962,scale:.9,ears:"long",snout:!0,tail:"puff",fur:!0,feat:["tophat","cape","wand"],line:"For my next trick I will pull a hat out of a... hat. Ta-da."},{id:"jamie",name:"Jamie Jones",show:he.TOY,kind:"human",body:6986456,skin:16176056,hair:7031339,pants:3816042,scale:.85,feat:["pigtails"],line:"Have you seen my tiger? He is orange and fuzzy and ever so slightly worried."},{id:"jesse",name:"Jesse Jones",show:he.TOY,kind:"human",body:3836506,skin:16176056,hair:4864554,pants:3815994,scale:.9,feat:[],line:"I will share my toys. Mostly. The shiny ones are on loan."},{id:"mrjones",name:"Mr. Jones",show:he.TOY,kind:"human",body:6969930,skin:15249546,hair:3811866,pants:3816010,scale:1.2,feat:["sweater"],line:"Presents under the tree and the tree under the ceiling. I call it a good year."},{id:"mrsjones",name:"Mrs. Jones",show:he.TOY,kind:"human",body:10115706,skin:15976867,hair:7027226,pants:4864602,scale:1.1,feat:["apron"],line:"Please wipe your paws. Whichever kind you have."},{id:"emmet",name:"Emmet Otter",show:he.EMMET,kind:"animal",body:8016432,accent:14268554,scale:.8,ears:"round",snout:!0,tail:"long",fur:!0,feat:["overalls","washtub"],line:"A washtub, a string and a broom handle. Add friends and you have music."},{id:"maotter",name:"Ma Otter",show:he.EMMET,kind:"animal",body:8016432,accent:14268554,scale:.95,ears:"round",snout:!0,tail:"long",fur:!0,feat:["dress","apron","bonnet"],line:"Clean laundry, warm kitchen, kind neighbours: what more does a body need?"},{id:"paotter",name:"Pa Otter (portrait)",show:he.EMMET,kind:"animal",body:6964264,accent:14268554,scale:1,ears:"round",snout:!0,tail:"long",fur:!0,feat:["hat","smile"],line:"He is a portrait, so he only says: well, well. Quite proud of you both."},{id:"kermit",name:"Kermit the Frog",show:"Muppet specials (host)",kind:"animal",body:4892730,accent:16777215,scale:.8,ears:"none",snout:!1,tail:"none",feat:["frogeyes","collar","widemouth"],line:"Hi-ho! Welcome to the Hollow. Please do not feed the narrator."},{id:"wendell",name:"Wendell Porcupine",show:he.EMMET,kind:"animal",body:7035466,accent:15257768,scale:.85,ears:"round",snout:!0,tail:"none",fur:!0,feat:["quills","jug"],line:"I play the jug. Mind the quills if you sit close."},{id:"harvey",name:"Harvey Beaver",show:he.EMMET,kind:"animal",body:9067056,accent:16053492,scale:.9,ears:"round",snout:!0,tail:"long",fur:!0,feat:["buckteeth","washboard","flattail"],line:"A band needs three things: noise, nerve and a washboard."},{id:"charlie_m",name:"Charlie Muskrat",show:he.EMMET,kind:"animal",body:5917242,accent:14268554,scale:.75,ears:"round",snout:!0,tail:"long",fur:!0,feat:["kazoo","cap"],line:"Kazoo! It is a serious instrument and you may quote me."},{id:"chuck",name:"Chuck Stoat",show:he.EMMET,kind:"animal",body:14207136,accent:3807834,scale:1.05,ears:"point",snout:!0,tail:"long",fur:!0,feat:["sunglasses","jacket","keytar"],line:"We are loud, we are late, and we are never sorry. That is rock and roll."},{id:"stanley",name:"Stanley Weasel",show:he.EMMET,kind:"animal",body:11569754,accent:3807834,scale:1,ears:"point",snout:!0,tail:"long",fur:!0,feat:["guitar","sunglasses"],line:"Six strings, two hands, zero apologies."},{id:"fred_l",name:"Fred Lizard",show:he.EMMET,kind:"animal",body:5937722,accent:3807834,scale:.95,ears:"none",snout:!0,tail:"long",feat:["drums","crest"],line:"Bang bang bang. That was my whole opinion."},{id:"howard",name:"Howard Snake",show:he.EMMET,kind:"animal",body:6982202,accent:3807834,scale:1.1,ears:"none",snout:!1,tail:"long",feat:["bass","coil"],line:"Low notes, long scales, no feet to tap. Still counts."},{id:"catfish",name:"Pop-Eyed Catfish",show:he.EMMET,kind:"animal",body:6974090,accent:16777215,scale:.9,ears:"none",snout:!1,tail:"none",feat:["popeyes","whiskers","widemouth"],line:"(Says nothing at all. Dances with enormous enthusiasm.)"},{id:"docbullfrog",name:"Doc Bullfrog",show:he.EMMET,kind:"animal",body:6986298,accent:16777215,scale:1.15,ears:"none",snout:!1,tail:"none",feat:["frogeyes","apronchef","widemouth"],line:"Order up! Best catfish chowder in Frogtown Hollow, and the only one."},{id:"mayorfox",name:"Mayor Harrison Fox",show:he.EMMET,kind:"animal",body:14186538,accent:16777215,scale:1.1,ears:"point",snout:!0,tail:"puff",fur:!0,feat:["monocle","sash","tophat"],line:"As mayor, I judge everything, including this conversation."},{id:"gretchen",name:"Gretchen Fox",show:he.EMMET,kind:"animal",body:14186538,accent:16777215,scale:1,ears:"point",snout:!0,tail:"puff",fur:!0,feat:["fancyhat","pearls"],line:"Do not mind me. I am simply sniffing at everything."},{id:"hetty",name:"Hetty Muskrat",show:he.EMMET,kind:"animal",body:5917242,accent:14268554,scale:.9,ears:"round",snout:!0,tail:"long",fur:!0,feat:["bonnet","basket"],line:"Clean shirts and clean manners, that is what I ask. Laundry day is Monday."},{id:"willpossum",name:"Will Possum",show:he.EMMET,kind:"animal",body:14211272,accent:15249584,scale:1,ears:"round",snout:!0,tail:"long",fur:!0,feat:["apron","guitarshop"],line:"Come and look at the guitars. Looking is free. The shine is expensive."},{id:"yancy",name:"Yancy Woodchuck",show:he.EMMET,kind:"animal",body:9071162,accent:16053492,scale:1,ears:"round",snout:!0,tail:"puff",fur:!0,feat:["overalls","cap","buckteeth"],line:"One person junk is another person washtub. Take a look around."},{id:"squirrel",name:"Madame Squirrel",show:he.EMMET,kind:"animal",body:11560250,accent:16053492,scale:.8,ears:"point",snout:!0,tail:"puff",fur:!0,feat:["fluffytail","bonnet"],line:"Nuts, notes and neighbours! I collect all three."},{id:"scrooge",name:"Ebenezer Scrooge",show:he.CAROL,kind:"human",body:2763322,skin:15249546,hair:13684944,pants:2236962,scale:1.15,feat:["nightcap","scarf","lantern"],line:"Humbug! ...although that cocoa smells surprisingly honest. A small cup. Only a small one."},{id:"gonzo",name:"Charles Dickens (Gonzo)",show:he.CAROL,kind:"animal",body:6982360,accent:16777215,scale:.9,ears:"none",snout:!0,tail:"none",feat:["hornnose","bowtie","quill","bigeyes"],line:"Allow me to narrate your approach. You came. You stood. A pause, for drama."},{id:"rizzo",name:"Rizzo the Rat",show:he.CAROL,kind:"animal",body:9071178,accent:16050376,scale:.5,ears:"round",snout:!0,tail:"long",fur:!0,feat:["scarf","whiskers"],line:"Is there cheese? There had better be cheese. I came for the story."},{id:"fred",name:"Fred",show:he.CAROL,kind:"human",body:9058874,skin:15976867,hair:7031339,pants:3816010,scale:1.1,feat:["topcoat"],line:"Come to dinner! There is room for one more. There is always room for one more."},{id:"bobcratchit",name:"Bob Cratchit",show:he.CAROL,kind:"animal",body:4892730,accent:16777215,scale:.8,ears:"none",snout:!1,tail:"none",feat:["frogeyes","collar","scarf","widemouth"],line:"A small salary and a large family. I would not swap either."},{id:"emily",name:"Emily Cratchit",show:he.CAROL,kind:"animal",body:15771832,accent:16777215,scale:.85,ears:"point",snout:!0,tail:"none",feat:["bonnet","lashes","apron"],line:"Hi-YAH! ...I mean, good evening. Dinner is nearly ready and nobody is late."},{id:"tinytim",name:"Tiny Tim",show:he.CAROL,kind:"animal",body:4892730,accent:16777215,scale:.5,ears:"none",snout:!1,tail:"none",feat:["frogeyes","crutch","scarf","widemouth"],line:"God bless us, every one. And everyone is a big word for such a small night."},{id:"fozziwig",name:"Fozziwig",show:he.CAROL,kind:"animal",body:11565626,accent:16053492,scale:1.1,ears:"round",snout:!0,tail:"none",fur:!0,feat:["hat","bowtie","chicken"],line:"Waka-waka! Party at the factory! Bring a rubber chicken, or two."},{id:"statler",name:"Marley and Marley",show:he.CAROL,kind:"human",body:12105928,skin:13687008,hair:15263984,pants:12105928,scale:1.1,feat:["chains","ghostly","glasses"],line:"We were terrible in life. We are marginally better as ghosts. Nice chains, though."},{id:"ghostpast",name:"Ghost of Christmas Past",show:he.CAROL,kind:"human",body:15266047,skin:16316671,hair:16316671,pants:15266047,scale:.75,feat:["glow","floaty"],line:"Come back with me a moment. Do bring a mitten."},{id:"ghostpresent",name:"Ghost of Christmas Present",show:he.CAROL,kind:"human",body:13111342,skin:15249546,hair:7031339,pants:13111342,scale:1.9,big:!0,feat:["beard","holly","fur"],line:"Look about you! Feasts, fiddles and one forgetful giant. Where was I?"},{id:"ghostfuture",name:"Ghost of Christmas Yet to Come",show:he.CAROL,kind:"human",body:1710626,skin:657934,hair:657934,pants:1710626,scale:1.8,big:!0,feat:["hood","floaty"],line:"(The tall figure points. Slowly. Toward a pie.)"},{id:"beanbunny",name:"Bean Bunny",show:he.CAROL,kind:"animal",body:15788248,accent:16751280,scale:.45,ears:"long",snout:!0,tail:"puff",fur:!0,feat:["muffler","bigeyes"],line:"Hi! Is that a wreath? Please do not throw it."},{id:"swedishchef",name:"The Swedish Chef",show:he.CAROL,kind:"human",body:16777215,skin:15249546,hair:15909198,pants:3815994,scale:1.05,feat:["chefhat","moustache","bignose","apron"],line:"Bork bork bork! Stirri-stirri, hurdy-gurdy, boom. Gooda soupy!"},{id:"drteeth",name:"Dr. Teeth",show:he.CAROL,kind:"human",body:906e4,skin:15249546,hair:2759178,pants:906e4,scale:1.1,feat:["bighat","grin","moustache"],line:"Funky, merry and bright. The Mayhem plays all night."},{id:"animal",name:"Animal",show:he.CAROL,kind:"animal",body:13129018,accent:16777215,scale:.95,ears:"round",snout:!0,tail:"none",fur:!0,feat:["shaggy","wildeyes","drumsticks"],line:"DRUMS! DRUMS! DRUMS! Also: cookie."},{id:"fraggle",name:"Fraggle Friend",show:"Fraggle-style cameo",kind:"animal",body:14182458,accent:16053492,scale:.55,ears:"none",snout:!0,tail:"puff",fur:!0,feat:["shaggy","bigeyes"],line:"Dance your cares away! The Hollow has plenty of care to spare."},{id:"turkey",name:"The Christmas Turkey",show:he.CAROL,kind:"object",obj:"turkey",body:9067050,accent:13111342,line:"Gobble gobble. Please decide whether I am dinner or company."},{id:"richmond",name:"Richmond the Horse",show:he.CAROL,kind:"quad",body:9067064,accent:1710618,scale:1.4,big:!0,tail:"long",feat:["mane","harness"],line:"Neigh. Meaning: the carriage is waiting, and so am I."},{id:"ralphie",name:"Ralphie Parker",show:he.STORY,kind:"human",body:15771840,skin:16176056,hair:7031339,pants:15771840,scale:.8,feat:["glasses","bunnypj","earflaps"],line:"There is one thing I want: a Red Ryder BB gun. You will shoot your eye out, they say."},{id:"randy",name:"Randy Parker",show:he.STORY,kind:"human",body:13130298,skin:16176056,hair:7031339,pants:13130298,scale:.7,big:!0,feat:["snowsuit","earflaps"],line:"I cannot put my arms down. Can anybody put my arms down?"},{id:"oldman",name:"The Old Man",show:he.STORY,kind:"human",body:6969914,skin:15249546,hair:2759178,pants:3816010,scale:1.2,feat:["robe","scowl","lamp"],line:"Fra-GEE-leh. It must be Italian! (He holds a leg-shaped lamp, proudly.)"},{id:"mother",name:"Mother Parker",show:he.STORY,kind:"human",body:6982304,skin:15976867,hair:7027226,pants:4872810,scale:1.1,feat:["apron","curls"],line:"Eat your cabbage. Wear your hat. Do not hold that lamp near the curtains."},{id:"flick",name:"Flick",show:he.STORY,kind:"human",body:4876938,skin:16176056,hair:4864554,pants:4876938,scale:.75,feat:["earflaps","snowsuit"],line:"I am not going to lick the flagpole. ...Mine is not frozen. Yet."},{id:"schwartz",name:"Schwartz",show:he.STORY,kind:"human",body:6965818,skin:16176056,hair:2759178,pants:6965818,scale:.75,feat:["earflaps","snowsuit"],line:"Triple-dog-dare. It is a legal contract, in snow."},{id:"farkus",name:"Scut Farkus",show:he.STORY,kind:"human",body:4864554,skin:15249546,hair:4864554,pants:3811866,scale:1,feat:["coonskin","yelloweyes","scowl"],line:"Grr! Everyone in this town has one weakness, and it is snowballs."},{id:"grover",name:"Grover Dill",show:he.STORY,kind:"human",body:6974010,skin:15249546,hair:3811866,pants:3815978,scale:.8,feat:["earflaps","smirk"],line:"Scut says it, I say it louder. That is my whole job."},{id:"missshields",name:"Miss Shields",show:he.STORY,kind:"human",body:9067130,skin:15976867,hair:3811866,pants:5913178,scale:1.05,feat:["glasses","bun","pointer"],line:"Your theme is delightful. Grade: C plus. Mind your eyes."},{id:"santastore",name:"Department Store Santa",show:he.STORY,kind:"human",body:11674146,skin:15249546,hair:16777215,pants:11674146,scale:1.2,feat:["beard","santahat","tired"],line:"Next! Quickly. My knee is sore and your line is long."},{id:"storeelf",name:"Store Elf",show:he.STORY,kind:"human",body:2849339,skin:15976867,hair:3811866,pants:2849339,scale:.85,feat:["elfears","elfhat","scowl"],line:"Single file! Eyes forward! No peeking at the slide."},{id:"treeman",name:"Christmas Tree Man",show:he.STORY,kind:"human",body:6961706,skin:15249546,hair:2759178,pants:3815994,scale:1.15,feat:["flatcap","tree"],line:"This one is the best tree we have. Also the only one left."},{id:"bumpus",name:"Bumpus Hound",show:he.STORY,kind:"quad",body:7031339,accent:15257768,scale:.9,tail:"long",feat:["floppyears","smallhooves"],line:"Woof. Roughly: is that a turkey?"},{id:"blackbart",name:"Black Bart",show:he.STORY,kind:"human",body:1710618,skin:15249546,hair:1710618,pants:1710618,scale:1.1,feat:["cowboyhat","bandana","scowl"],line:"Reach for the sky! Or the cocoa, I am flexible."}],ni=he.RUDOLPH,Wo=he.TOY,Ii=he.EMMET,xt=he.CAROL,qn=he.STORY,Ji=(n,e,t,i,s=["antlers","smallhooves"],r=1)=>({id:n,name:e,show:ni,kind:"quad",body:t,accent:16777215,scale:r,tail:"puff",feat:s,line:i}),It=(n,e,t,i,s,r,a,o=.7,l="puff")=>({id:n,name:e,show:t,kind:"animal",body:i,accent:16053492,scale:o,ears:r,snout:!0,tail:l,fur:!0,feat:a,line:s}),kt=(n,e,t,i,s,r={})=>({id:n,name:e,show:t,kind:"human",body:i,skin:15976867,hair:4864554,pants:3816010,scale:1,feat:[],line:s,...r}),C1=[Ji("dasher","Dasher",9067064,"First in line and first to say so. Dash dash dash!"),Ji("dancer","Dancer",10119748,"Left, right, spin, bow. A reindeer must have rhythm."),Ji("prancer","Prancer",8015664,"Pick up your hooves. Pick them up! Prance is a verb."),Ji("vixen","Vixen",10514762,"Nobody pulls straighter than I do. Do not check.",["antlers","lashes","smallhooves"]),Ji("cupid","Cupid",10251848,"Love is in the air. So is snow. So is a reindeer, soon."),Ji("blitzen","Blitzen",6964264,"Blitz, flash, boom: that is the whole plan."),Ji("youngbuck","Young Buck",12159582,"We are the future of the Games! Mostly the shouting part.",["antlernubs","smallhooves"],.8),Ji("younddoe","Young Doe",13213818,"Practice makes prancing. Prancing makes friends.",["lashes","smallhooves"],.8),{...Ji("sleddog1","Yukon's Sled Dog",9075306,"Woof! Roughly: pulling is my favourite thing, second only to stopping.",["floppyears","smallhooves"],.75),tail:"long"},{...Ji("sleddog2","Yukon's Other Sled Dog",15261904,"Woof! Roughly: I am the one who actually knows where we are.",["floppyears","smallhooves"],.75),tail:"long"},It("snowrabbit","Forest Rabbit",ni,15788256,"We gather round Sam the Snowman. His songs are warm and his stories are long.","long",["bigeyes"],.5),It("snowsquirrel","Forest Squirrel",ni,11560250,"Acorns, snow and one very good banjo song.","point",["fluffytail"],.45),It("snowchip","Forest Chipmunk",ni,10119738,"Chip chip! Chipmunks keep the best hiding places.","round",["stripes","bigeyes"],.35),{id:"owl",name:"Forest Owl",show:ni,kind:"animal",body:9071178,accent:15257768,scale:.6,ears:"point",snout:!1,tail:"none",fur:!0,feat:["beak","bigeyes"],line:"Who, who, who gets to tell the story tonight? Sam does. Obviously."},kt("workshopelf","Workshop Elf",ni,2849339,"Hammer, hammer, tap, tap. Toys do not build themselves, and neither do jokes.",{scale:.75,hair:14196800,pants:13111342,feat:["elfears","elfhat"]}),kt("workshopelf2","Singing Elf",ni,13111342,"La la la! We harmonise by shouting at the same time.",{scale:.75,hair:3811866,pants:2849339,feat:["elfears","elfhat"]}),{id:"jellygun",name:"Gun That Shoots Jelly",show:ni,kind:"object",obj:"robot",body:14174266,accent:10500824,line:"Splat! It is not a weapon, it is breakfast with ambition."},{id:"windup",name:"Wind-Up Toy",show:ni,kind:"object",obj:"robot",body:14207056,accent:13111342,line:"Click-click-click... could somebody turn my key? I get very philosophical when I slow down."},{id:"toyclown",name:"Misfit Clown",show:ni,kind:"human",body:3829728,skin:16777215,hair:16734778,pants:16765786,scale:.8,feat:["clownnose","ruff","cone"],line:"I am not funny and I am not sad. I am a clown who is waiting for a good child."},{id:"toybear",name:"Misfit Bear",show:ni,kind:"animal",body:11569754,accent:15257768,scale:.7,ears:"round",snout:!0,tail:"puff",fur:!0,feat:["stitches"],line:"I roar like a mouse. The island is very understanding about it."},{id:"scooter",name:"Toy Scooter",show:ni,kind:"object",obj:"taxi",body:13111342,accent:2236962,line:"Zoom! ...zoom? Somebody has to push me. Zoom. Thank you."},{id:"penguintoy",name:"Penguin Toy",show:ni,kind:"animal",body:2239034,accent:16777215,scale:.6,ears:"none",snout:!1,tail:"none",feat:["beak","bigeyes"],line:"Waddle waddle! I am a bird. A little. Possibly."},kt("molly","Molly Jones",Wo,16304344,'Goo! (She is a baby. She says "goo" with enormous authority.)',{scale:.45,hair:15909198,feat:["dress"]}),It("shirley","Shirley Muskrat",Ii,6969930,"Frogtown Hollow gossip travels faster than the river.","round",["bonnet","apron"],.85,"long"),It("nat","Nat Muskrat",Ii,5917242,"I have lived here all my life, and I still get lost on the way to the store.","round",["cap","overalls"],.85,"long"),It("lindsay","Lindsay Mole",Ii,3816010,"I do not see so well, but I hear everything. Lovely band.","none",["glasses","bigeyes"],.6,"none"),It("deirdre","Deirdre Mole",Ii,4868698,"Please speak up! No, not that loud!","none",["glasses","scarf"],.6,"none"),It("oldladypossum","Old Lady Possum",Ii,14211272,"That fence has stood forty years. Emmet mended it in forty minutes.","round",["bonnet","apron","glasses"],.9,"long"),It("mrsmink","Mrs. Mink",Ii,4864554,"My dress is perfect. My dress will always be perfect. Do not splash me.","round",["fancyhat","pearls"],.9,"long"),{id:"samturtle",name:"Sam Turtle",show:Ii,kind:"animal",body:5933642,accent:13152376,scale:.8,ears:"none",snout:!1,tail:"none",feat:["widemouth","bigeyes","hat"],line:"Stairs are built to be climbed. Slowly. Very slowly. Thank you for fixing them."},It("georgerabbit","George Rabbit",Ii,15788248,"One two, cha-cha-cha! A rabbit can always dance.","long",["tophat","bowtie"],.8),It("melissarabbit","Melissa Rabbit",Ii,16050400,"We danced in a trunk once. It did not go well, but the cheering did.","long",["bow","lashes"],.8),It("jamesbadger","James Badger",Ii,5921370,"I have a talent. It is not a loud talent, but it is a talent.","round",["stripes","tophat"],.9,"puff"),kt("clara","Clara",xt,14196920,"Fred is a good husband and an even better cook. Please stay for dinner.",{scale:1,hair:7027226,feat:["dress","bun"]}),kt("belle","Belle",xt,9071258,"We were young. He was warm. Then there was a lot of counting.",{scale:1,hair:7031339,feat:["dress","bun"]}),kt("youngscrooge","Young Scrooge",xt,4872810,"One day I will have a shop of my own. Then I will have time to be happy. Later.",{scale:.8,hair:7031339,feat:["scarf"]}),{id:"peter",name:"Peter Cratchit",show:xt,kind:"animal",body:4892730,accent:16777215,scale:.6,ears:"none",snout:!1,tail:"none",feat:["frogeyes","collar","widemouth"],line:"I will have my first proper job soon. Father says collars are important."},{id:"belinda",name:"Belinda Cratchit",show:xt,kind:"animal",body:15771832,accent:16777215,scale:.5,ears:"point",snout:!0,tail:"none",feat:["bonnet","lashes"],line:"Betina and I finish each other's sentences. Betina and I finish each other's\u2014"},{id:"betina",name:"Betina Cratchit",show:xt,kind:"animal",body:15771832,accent:16777215,scale:.5,ears:"point",snout:!0,tail:"none",feat:["bonnet","lashes"],line:"\u2014dinners. Yes. Exactly that."},It("mafozziwig","Ma Fozziwig",xt,11565626,"Waka waka! Come and dance. Feet first, then the rest of you.","round",["bonnet","apron"],.9,"none"),{id:"headmaster",name:"Headmaster Eagle",show:xt,kind:"animal",body:2767466,accent:16053492,scale:1.1,ears:"none",snout:!1,tail:"none",fur:!0,feat:["beak","bigeyes","bowtie","sash"],line:"Education is serious business. So is patriotism. So is lunch. Sit up straight."},kt("bunsen","Dr. Bunsen Honeydew",xt,16777215,"Our collection is for the poor. Its results are, so far, inconclusive.",{scale:.95,hair:15900730,feat:["glasses","bignose"]}),{id:"beaker",name:"Beaker",show:xt,kind:"animal",body:15247512,accent:16738874,scale:.85,ears:"none",snout:!1,tail:"none",feat:["bigeyes","shaggy","widemouth"],line:"Meep! Meep meep meep. (He means: please do not experiment on me.)"},It("floyd","Floyd Pepper",xt,6982202,"Hey man, we play at the party. You are on the list.","none",["hat","moustache","bass"],.9,"none"),It("janice","Janice",xt,15909198,"Oh wow, far out. Everything is so, like, sparkly.","none",["lashes","bigeyes","guitar"],.9,"none"),It("zoot","Zoot",xt,5925530,"Mmm. (He plays a saxophone note and nods.)","none",["sunglasses","trumpet"],.9,"none"),It("lips","Lips",xt,15249536,"Toot toot! The trumpet is my voice and my voice is loud.","none",["trumpet","bigeyes"],.9,"none"),It("lew","Lew Zealand",xt,14196816,"Watch this! Boomerang fish! It always comes back. Well, sometimes.","none",["fish","moustache"],.85,"none"),It("pops","Pops",xt,13158600,"Back in my day, we had snow. Same as now, honestly.","none",["glasses","moustache"],.85,"none"),{id:"rowlf",name:"Rowlf the Dog",show:xt,kind:"animal",body:9071178,accent:4864554,scale:1,ears:"none",snout:!0,tail:"none",fur:!0,feat:["floppy","bignose","bowtie"],line:"Pull up a stool. I play piano, I give advice, and I charge nothing for either."},It("hogthrob","Link Hogthrob",xt,15773872,"A dashing pig in a topcoat. You may kiss my hoof. Not that one.","point",["hat","moustache","topcoat"],.95,"none"),kt("georgejanitor","George the Janitor",xt,5925514,"I sweep. I mop. Occasionally I am in the plot.",{scale:1.1,hair:8947848,feat:["moustache","cap"]}),It("bookrat1","Bookkeeper Rat",xt,8022618,"Squeak. The ledger balances. Mostly in the favour of the cheese.","round",["glasses","collar"],.4,"long"),It("bookrat2","Clerk Rat",xt,9075306,"Scritch. Scritch. Seven mice, three crumbs, one very long shift.","round",["scarf","cap"],.4,"long"),It("mousefather","Father Mouse",xt,10526880,"Please, sir, a little cheese, a little warmth? We are small and cold.","round",["hat","scarf"],.4,"long"),It("mousemother","Mother Mouse",xt,11577512,"We make do. Hold the baby, will you? Mind the tail.","round",["bonnet","apron"],.4,"long"),It("mousedaughter","Daughter Mouse",xt,12630200,"Is that a Christmas pudding? Is it real? May I smell it?","round",["bow","bigeyes"],.3,"long"),kt("oldjoe","Old Joe",xt,6969914,"Everything has a price. Even a bed curtain. Even a... you do not want to know.",{scale:.95,hair:8947848,feat:["hat","moustache"]}),It("mrsdilber","Mrs. Dilber",xt,9071242,"Waste not, want not. Pass the bundle.","round",["bonnet","apron"],.9,"none"),kt("undertaker","The Undertaker",xt,1710618,"Business is slow. Humbug is good for business. ...Sorry.",{scale:1.1,hair:2236962,feat:["tophat","scowl"]}),kt("laundress","The Laundress",xt,8030880,"Every sheet comes clean eventually. Even yours, Mr. Scrooge.",{scale:1,hair:7027226,feat:["apron","bun"]}),{id:"inkspot",name:"Inkspot",show:xt,kind:"object",obj:"egg",body:2236979,accent:16751162,line:"I am a talking vegetable. Or an inkspot. Nobody asked, so I never specified."},{id:"carrotsing",name:"Singing Carrot",show:xt,kind:"object",obj:"egg",body:16747050,accent:2849339,line:"It feels like Christmas! Everything feels like Christmas if you sing it loudly enough."},{id:"wander",name:"Wander McMooch",show:xt,kind:"animal",body:14182458,accent:16053492,scale:.55,ears:"none",snout:!0,tail:"puff",fur:!0,feat:["shaggy","bigeyes","scarf"],line:"Mooch, mooch, mooch. I go where the music goes, and the music goes everywhere."},{id:"brool",name:"Brool",show:xt,kind:"animal",body:9067162,accent:16053492,scale:.9,ears:"none",snout:!0,tail:"none",fur:!0,feat:["shaggy","bigeyes","widemouth"],line:"Rooooar? No, no, just kidding. Hello. Nice scarf."},{id:"penguinlondon",name:"London Penguin",show:xt,kind:"animal",body:2239034,accent:16777215,scale:.6,ears:"none",snout:!1,tail:"none",feat:["beak","bigeyes","scarf"],line:"Do not ask why there are penguins in London. It has been a strange year."},{id:"pig",name:"London Pig",show:xt,kind:"animal",body:15773872,accent:15243416,scale:.7,ears:"point",snout:!0,tail:"puff",feat:["scarf","bigeyes"],line:"Oink! That is hello, goodbye, and pass the cake."},kt("auntclara","Aunt Clara",qn,15771840,"You never see me, but the pink bunny pajamas are from me, with love.",{scale:1.05,hair:14211288,feat:["dress","bun","glasses"]}),kt("adultralphie","Adult Ralphie (the narrator)",qn,6974058,"I remember it like it was yesterday. Mostly I remember the snow, the lamp and the BB gun.",{scale:1.1,hair:7031339,feat:["glasses","robe"]}),kt("kidgoggles","Kid with Goggles",qn,4876938,"I like The Wizard of Oz. Can I tell you about it? I will keep it short.",{scale:.7,hair:4864554,feat:["glasses","earflaps"]}),kt("headelfstore","Head Elf (Store)",qn,2849339,"No cutting! No shoving! Santa is a very busy man and you are a very small child.",{scale:.85,hair:3811866,pants:13111342,feat:["elfears","elfhat","clipboard"]}),kt("freightman","Freight Man",qn,6969930,"Signature here. Fragile. It says so on the crate. In very large letters.",{scale:1.15,hair:2759178,feat:["flatcap","moustache"]}),kt("restaurantowner","Restaurant Owner",qn,13111342,"Welcome, welcome! We have a special tonight. It is the same special as every night.",{scale:1,hair:2759178,skin:15255704,feat:["apron"]}),kt("waiter","Singing Waiter",qn,16053492,"Fa ra ra ra! We sing it our way, and our way is lovely.",{scale:.95,hair:2759178,skin:15255704,feat:["apron"]}),kt("wickedwitch","The Wicked Witch (daydream)",qn,1710618,"I'll get you, my pretty! ...and your theme paper, too. C-plus.",{scale:1.1,skin:8042608,hair:1118481,feat:["hood","bignose","scowl"]}),kt("flashgordon","Flash Gordon (daydream)",qn,3829728,"Flash! Ah-ah! He saved every one of us. Mostly from boredom.",{scale:1.2,hair:15909198,feat:["cape","belt"]}),kt("ming","Ming the Merciless (daydream)",qn,9050650,"I am Ming! I rule the galaxy, or at least this snowbank.",{scale:1.3,skin:14207128,hair:1118481,feat:["moustache","cape","scowl"]}),{id:"bumpus2",name:"Bumpus's Other Hound",show:qn,kind:"quad",body:3811866,accent:15257768,scale:.9,tail:"long",feat:["floppyears","smallhooves"],line:"Woof. Roughly: someone has left a turkey unattended."},{id:"bumpus3",name:"Bumpus's Third Hound",show:qn,kind:"quad",body:10518624,accent:15257768,scale:.8,tail:"long",feat:["floppyears","smallhooves"],line:"Woof woof. Roughly: there are many of us and we are very organised."},It("plushbunny1","Plush Bunny",Wo,16050408,"We are the background bunnies. We have no lines, but we have excellent ears.","long",["bigeyes","bow"],.5),It("plushbunny2","Plush Bunny (Blue)",Wo,12112112,"Hop, hop. Somebody has to hold the shelf up.","long",["bigeyes","bowtie"],.5),kt("ragdoll","Rag Doll",Wo,15245472,"Stitched with love and a little bit of string.",{scale:.65,hair:14174266,feat:["pigtails","dress","stitches"]}),kt("porcelaindoll","Porcelain Doll",Wo,11061488,"Do be careful. I chip if you so much as look at me firmly.",{scale:.65,skin:16773352,hair:3811866,feat:["dress","bow"]}),kt("jacobmarley","Jacob Marley",xt,12105928,"Mind the chains, mind the ledger, and mind my brother. He has the better jokes.",{scale:1.1,skin:13687008,hair:15263984,feat:["chains","ghostly","glasses"]}),kt("robertmarley","Robert Marley",xt,11053240,"Jacob forgets that I was a partner too. Waldorf-ishly speaking.",{scale:1.1,skin:13687008,hair:15263984,feat:["chains","ghostly","moustache"]}),It("squirrel2","Squirrel Chorus",Ii,11560250,"We sing together, a little late, and extremely fluffy.","point",["fluffytail","bigeyes"],.4),kt("waiter2","Singing Waiter (Tall)",qn,16053492,"Fa ra ra ra! Carolling is better on a full stomach.",{scale:1.05,hair:2759178,skin:15255704,feat:["apron","moustache"]}),kt("waiter3","Singing Waiter (Small)",qn,16053492,"Ra ra ra! I sing the high part. It is the only part I know.",{scale:.8,hair:2759178,skin:15255704,feat:["apron"]})];Li.push(...C1);var en=3,Qm=15976867,wd=[],P1=[.6,.8,1,1.4,1.8,2.2,2.6],ji=()=>P1[Math.max(0,Math.min(6,en))];function I1(){return fr()}var $=(n,e=.95,t=0)=>{let i=new ut({color:n,roughness:e,metalness:t});if(en>=2&&e>=.5&&t===0){i.roughness=Math.min(e,.6);let s=I1();s&&(i.bumpMap=s,i.bumpScale=en>=5?1.6:1.1)}return i},Xo=n=>new ut({color:n,emissive:n,emissiveIntensity:1.6,roughness:.3});function C(n,e,t,i=[0,0,0],s=[1,1,1],r=[0,0,0]){let a=new fe(e,t);return a.position.set(...i),a.scale.set(...s),a.rotation.set(...r),a.castShadow=!0,n.add(a),a}var Pe=(n,e=14,t=10)=>new Je(n,Math.round(e*ji()),Math.round(t*ji())),bt=(n,e)=>new xn(n,e,Math.round(4*ji()),Math.round(10*ji())),Pt=(n,e,t=10)=>new Tt(n,e,Math.max(3,Math.round(t*ji()))),yt=(n,e,t)=>new gn(n,e,t),$e=(n,e,t,i=12)=>new cn(n,e,t,Math.max(5,Math.round(i*ji()))),rn=(n,e)=>new Yt(n,e,Math.round(8*ji()),Math.round(18*ji())),fi=$(16777215,.3),Wt=$(1118481,.2);function L1(n,e,t,i,s,r=0){i=Math.round(i*(en>=5?3:en>=3?1.8:en>=2?1:.4));let a=new Qn(Pt(.028,.085,4),$(e),i),o=new Kt,l=s,c=()=>(l=l*16807%2147483647)/2147483647;for(let u=0;u<i;u++){let h=c()*6.283,d=Math.acos(2*c()-1);o.position.set(Math.sin(d)*Math.cos(h)*t*.97,Math.cos(d)*t*1.19,Math.sin(d)*Math.sin(h)*t*.94),o.lookAt(o.position.clone().multiplyScalar(2)),o.position.y+=r,o.rotateX(Math.PI/2),o.updateMatrix(),a.setMatrixAt(u,o.matrix)}n.add(a)}function gs(n,e,t,i,s,r=16777215,a=1118481){for(let o of[-1,1]){let l=new Ne;l.position.set(i*o,e,t),n.add(l),wd.push(l),C(l,Pe(s),$(r,.2)),en>=2&&r===16777215&&(C(l,Pe(s*.74),$(6965802,.25),[0,0,s*.3]),C(l,rn(s*.5,s*.04),$(2759178,.3),[0,0,s*.95])),C(l,Pe(s*.45),$(a,.2),[0,0,s*(en>=2?.92:.7)]),C(l,Pe(s*.18),fi,[-s*.15,s*.2,s*1.1]),en>=3&&C(l,Pe(s*.09),fi,[s*.2,-s*.2,s*1.05]),en>=2&&(C(l,new Je(s*1.07,Math.round(14*ji()),Math.round(8*ji()),0,Math.PI*2,0,Math.PI/2.3),$(Qm,.8),[0,0,0],[1,1,1],[.5,0,0]),en>=3&&C(l,bt(s*.09,s*1.5),$(2759178,.9),[0,s*1.15,s*.35],[1,1,1],[0,0,Math.PI/2-.1*o]))}}function Ed(n,e,t,i,s){let r=new Set(n.feat??[]),a=n.accent??16777215;if(r.has("antlers")||r.has("antlernubs"))for(let o of[-1,1]){let l=$(14271642,.8),c=r.has("antlernubs")?.2:.55;if(C(e,$e(.05,.08,c,6),l,[.2*o,i+s*.9+c/2,0],[1,1,1],[0,0,-.35*o]),!r.has("antlernubs"))for(let u=0;u<3;u++)C(e,$e(.03,.05,.28,6),l,[(.35+u*.1)*o,i+s+.15+u*.16,0],[1,1,1],[0,0,-.9*o])}if(r.has("glownose")){C(e,Pe(.15,16,12),Xo(16722474),[0,i-.06,s+.3]);let o=new ir(16724016,6,9);o.position.set(0,i-.06,s+.5),e.add(o)}if(r.has("beard")&&C(e,Pe(s*.75),$(n.hair??16777215),[0,i-s*.75,s*.35],[1.25,1.5,.95]),r.has("santahat")&&(C(e,Pt(s*.9,s*1.5),$(13111342),[0,i+s*1.2,-.05],[1,1,1],[-.3,0,0]),C(e,rn(s*.85,.12),$(16777215),[0,i+s*.55,0],[1,1,1],[Math.PI/2,0,0]),C(e,Pe(.14),fi,[0,i+s*1.9,-.4])),r.has("elfhat")&&C(e,Pt(s*.9,s*1.4),$(13111342),[0,i+s*1.3,-.02]),r.has("elfears"))for(let o of[-1,1])C(e,Pt(.11,.5,6),$(n.skin??15976867),[s*.95*o,i,0],[1,1,.5],[0,0,-Math.PI/2*o]);if(r.has("furhat")&&C(e,$e(s*.9,s*1.05,s*.9,12),$(7031339),[0,i+s*.75,0]),r.has("tophat")&&(C(e,$e(s*.7,s*.7,s*1.1,14),Wt,[0,i+s*1.4,0]),C(e,$e(s*1.1,s*1.1,.05,16),Wt,[0,i+s*.9,0])),r.has("chefhat")&&C(e,$e(s*.75,s*.6,s*1.4,14),fi,[0,i+s*1.2,0]),r.has("glasses")||r.has("sunglasses"))for(let o of[-1,1])C(e,rn(s*.28,.025),r.has("sunglasses")?Wt:$(2236962,.3,.6),[s*.38*o,i+s*.1,s*.92]);if(r.has("bowtie"))for(let o of[-1,1])C(t,Pt(.14,.3,4),$(a===16777215?13111342:a),[.15*o,i-s-.1,.35],[1,1,1],[0,0,Math.PI/2*o]);if(r.has("scarf")&&C(t,rn(.42,.11),$(13111342),[0,i-s*.95,0],[1,1,1],[Math.PI/2,0,0]),r.has("moustache"))for(let o of[-1,1])C(e,bt(.06,.28),$(n.hair??3355443),[.16*o,i-s*.35,s*.92],[1,1,1],[0,0,Math.PI/2+.2*o]);if(r.has("bignose")&&C(e,Pe(.18),$(15241354),[0,i-.05,s+.05]),r.has("clownnose")&&C(e,Pe(.16),$(16722474),[0,i-.05,s+.05]),r.has("hornnose")&&C(e,Pt(.15,.7,8),$(9087208),[0,i-.1,s+.35],[1,1,1],[Math.PI/2,0,0]),r.has("crown")&&C(e,Pt(.25,.35,5),$(16765786,.3,.8),[0,i+s+.15,0]),r.has("wings"))for(let o of[-1,1])C(t,yt(.05,.9,1.2),$(n.accent??16777215,.7),[.5*o,.9,-.2],[1,1,1],[.3,0,.8*o]);if(r.has("mane")&&C(e,Pe(s*1.15,12,8),$(n.accent??7031339),[0,i,-.15],[1.1,1.1,.9]),r.has("cape")&&C(t,yt(.9,1.2,.05),$(n.accent??13111342),[0,.1,-.5],[1,1,1],[.2,0,0]),r.has("coonskin")&&(C(e,Pe(s*.95,12,8),$(5917242),[0,i+s*.45,-.02],[1,.7,1]),C(e,bt(.1,.5),$(5917242),[0,i+s*.4,-s*1.1],[1,1,1],[.6,0,0])),r.has("earflaps")){C(e,Pe(s*.95,12,8),$(9067066),[0,i+s*.4,0],[1,.7,1]);for(let o of[-1,1])C(e,yt(.2,.35,.15),$(9067066),[s*.95*o,i-.05,0])}if(r.has("hood")&&C(e,Pt(s*1.3,s*2.6,10),$(n.body,.9),[0,i+.1,-.1]),r.has("bun")&&C(e,Pe(.22),$(n.hair??14211288),[0,i+s*.9,-s*.6]),r.has("pigtails"))for(let o of[-1,1])C(e,Pe(.2),$(n.hair??7031339),[s*1*o,i-.1,0]);if(r.has("bigears")||n.ears==="round")for(let o of[-1,1])C(e,Pe(s*(r.has("bigears")?.6:.32),10,8),$(n.body),[s*.75*o,i+s*.8,-.05],[1,1,.5]);if(n.ears==="long")for(let o of[-1,1])C(e,bt(.12,.7),$(n.body),[.2*o,i+s+.4,0],[1,1,.5],[0,0,-.2*o]);if(n.ears==="point")for(let o of[-1,1])C(e,Pt(.18,.4,6),$(n.body),[.3*o,i+s*.9,0]);if((r.has("hat")||r.has("flatcap")||r.has("cap"))&&(C(e,$e(s*.75,s*.85,s*.5,12),$(4864554),[0,i+s*.85,0]),C(e,$e(s*1.1,s*1.1,.04,14),$(4864554),[0,i+s*.62,.03])),(r.has("bonnet")||r.has("fancyhat"))&&(C(e,Pe(s*.9,12,8),$(r.has("fancyhat")?9058922:15259840),[0,i+s*.5,-.04],[1.05,.7,1.05]),C(e,Pe(.1),$(13111342),[.25,i+s*.85,.1])),r.has("sash")&&C(t,yt(.15,1.1,.04),$(13111342),[0,1,.5],[1,1,1],[0,0,.7]),r.has("pearls")&&C(t,rn(.4,.04),fi,[0,i-s*.95,0],[1,1,1],[Math.PI/2,0,0]),r.has("beak")&&C(e,Pt(.16,.4,6),$(16752688),[0,i-s*.3,s+.15],[1,.8,1],[Math.PI/2,0,0]),r.has("floppy"))for(let o of[-1,1])C(e,bt(.12,.5),$(n.accent??4864554),[s*.95*o,i-.1,0],[1,1,.5]);if(r.has("frogeyes"))for(let o of[-1,1])C(e,Pe(.22),$(n.body),[.22*o,i+s*.85,s*.5]),C(e,Pe(.14),fi,[.22*o,i+s*.9,s*.5+.12]),C(e,Pe(.07),Wt,[.22*o,i+s*.9,s*.5+.23]);if(r.has("widemouth")&&C(e,rn(.28,.025),Wt,[0,i-.15,s*.75],[1,.5,1],[0,0,Math.PI]),r.has("quills"))for(let o=0;o<24;o++)C(t,Pt(.03,.55,4),$(2761240),[Math.sin(o*1.7)*.4,.6+o%5*.12,-.45-o%3*.05],[1,1,1],[-1.2,0,Math.sin(o)*.5]);if(r.has("buckteeth")&&C(e,yt(.12,.14,.04),fi,[0,i-s*.55,s*.9]),r.has("stitches")&&C(t,rn(.52,.015),$(2763306),[0,.98,0],[1,1,1],[Math.PI/2,0,0]),r.has("stripes"))for(let o=-2;o<=2;o++){let l=.57*Math.sqrt(Math.max(.1,1-Math.pow(o*.2/.66,2)))+.01;C(t,$e(l,l,.06,18),Wt,[0,1+o*.2,0])}if((r.has("shaggy")||n.fur)&&L1(t,n.body,.55,90,n.id.length*977+13,n.kind==="animal"?.95:n.kind==="human"?1.2:1.1),r.has("yelloweyes"))for(let o of[-1,1])C(e,Pe(.1),$(16766976,.3),[.2*o,i+.05,s*.85])}function D1(n,e){let t=e.rig,i=n.big?1.3:1,s=new Set(n.feat??[]);C(t,bt(.42*i,.55),$(n.body),[0,1.2,0]),(s.has("dress")||s.has("apron")||s.has("robe")||s.has("ghostly")||s.has("floaty")||s.has("hood"))&&C(t,Pt(.65*i,1.1,14),$(n.body),[0,.6,0],[1,1,1]);let r=new Ne;r.position.set(0,0,0),t.add(r);let a=.38;C(r,Pe(a,18,14),$(n.skin??16176056,.7),[0,2,0]),C(r,Pe(.07),$(14916234),[0,1.93,a]),gs(r,2.05,a*.8,.14,.07),s.has("sadeyes")||C(r,rn(.1,.012),Wt,[0,1.84,a*.85],[1,.5,1],[0,0,Math.PI]),n.hair!==void 0&&!s.has("hood")&&C(r,Pe(a*1.04,14,10),$(n.hair,.9),[0,2.08,-.05],[1,.85,1]);let o=$(n.pants??3355443);for(let l of[-1,1]){let c=new Ne;c.position.set(.2*l*i,.85,0),t.add(c),C(c,bt(.15*i,.5),o,[0,-.35,0]),C(c,yt(.22,.12,.34),$(2759178),[0,-.78,.07]),e.legs.push({p:c,s:l});let u=new Ne;u.position.set(.55*l*i,1.55,0),t.add(u),C(u,bt(.11*i,.5),$(n.body),[0,-.3,0]),C(u,Pe(.12),$(n.skin??16176056),[0,-.68,0]),e.arms.push({p:u,s:l})}if(s.has("belt")&&C(t,rn(.45*i,.06),Wt,[0,1,0],[1,1,1],[Math.PI/2,0,0]),s.has("cone")&&C(r,Pt(.25,.6,8),$(16734778),[0,2.55,0]),s.has("ruff")&&C(t,rn(.4,.14),fi,[0,1.65,0],[1,1,1],[Math.PI/2,0,0]),s.has("pickaxe")){let l=e.arms[1].p;C(l,$e(.03,.03,1.4,6),$(7031339),[.05,-.4,.3]),C(l,yt(.8,.07,.07),$(9079450,.4,.8),[.05,.3,.3])}if(s.has("clipboard")&&C(e.arms[1].p,yt(.3,.4,.03),$(14207136),[0,-.6,.15]),s.has("lamp")){let l=e.arms[1].p;C(l,$e(.05,.05,.9,8),$(16765786),[0,-.9,.2]),C(l,$e(.22,.32,.4,10),$(16767136,.5),[0,-.3,.2])}s.has("lantern")&&C(e.arms[1].p,$e(.1,.12,.3,8),Xo(16765786),[0,-.8,.1]),s.has("tree")&&C(e.arms[1].p,Pt(.5,1.6,8),$(2845243),[0,-.2,.3]),s.has("chains")&&C(t,rn(.5,.05),$(7829367,.4,.9),[0,1,0],[1,1,1],[Math.PI/2,.3,0]),(s.has("ghostly")||s.has("glow")||s.has("floaty"))&&(t.traverse(l=>{let c=l;if(c.material){let u=c.material.clone();u.transparent=!0,u.opacity=s.has("glow")?.8:.65,u.emissive=new Se(s.has("glow")?10075135:4478310),u.emissiveIntensity=.5,c.material=u}}),e.legs.length=0),Ed(n,r,t,2,a)}function k1(n,e){let t=e.rig,i=C(t,bt(.45,.9),$(n.body),[0,1.1,0],[1,1,1],[Math.PI/2,0,0]),s=new Ne;s.position.set(0,1.35,.7),s.rotation.x=-.5,t.add(s),C(s,bt(.22,.4),$(n.body),[0,.2,0]);let r=new Ne;r.position.set(0,.45,.15),s.add(r);let a=.3;C(r,Pe(a),$(n.body),[0,0,0]),C(r,bt(.16,.25),$(n.body),[0,-.1,.3],[1,1,1],[Math.PI/2,0,0]),gs(r,.08,.22,.17,.07),C(r,Pe(.09),Wt,[0,-.07,.55]);for(let c of[-1,1])C(r,Pt(.1,.32,6),$(n.body),[.2*c,.25,-.08],[1,1,.5],[0,0,-.5*c]);let o=new Set(n.feat??[]);o.has("whitepatch")&&C(t,Pe(.3),fi,[0,1.1,-.95],[1,1,.6]),n.tail==="puff"?C(t,Pe(.18),$(n.accent??16777215),[0,1.35,-1.05]):n.tail==="long"&&C(t,bt(.07,.9),$(n.body),[0,1,-1.35],[1,1,1],[1.1,0,0]);let l=$(2761240);for(let[c,u,h]of[[-.28,.55,1],[.28,.55,-1],[-.28,-.55,-1],[.28,-.55,1]]){let d=new Ne;d.position.set(c,.85,u),t.add(d),C(d,bt(.1,.55),$(n.body),[0,-.4,0]),C(d,$e(.11,.12,.14,8),l,[0,-.85,0]),e.legs.push({p:d,s:h})}if(o.has("trunk")&&C(r,bt(.1,.6),$(n.body),[0,-.3,.45],[1,1,1],[.9,0,0]),o.has("spots"))for(let c=0;c<12;c++)C(i,Pe(.12,8,6),$(n.accent??15224938),[Math.sin(c*2.3)*.42,Math.cos(c*1.9)*.6,Math.sin(c*1.3)*.4],[1,1,.3]);if(o.has("floppyears"))for(let c of[-1,1])C(r,bt(.1,.4),$(4864554),[.3*c,-.1,-.05],[1,1,.5]);if(o.has("harness")&&C(t,rn(.5,.05),$(6957594),[0,1.1,.2],[1,1,1],[0,0,0]),o.has("bow")&&C(r,Pt(.12,.22,4),$(16732024),[.1,.34,.1],[1,1,1],[0,0,Math.PI/2]),o.has("lashes"))for(let c of[-1,1])C(r,$e(.01,.01,.12,4),Wt,[.17*c,.17,.27],[1,1,1],[0,0,.6*c]);if(o.has("whistle")&&C(r,$e(.03,.03,.18,6),$(12632256,.3,.8),[0,-.25,.55],[1,1,1],[Math.PI/2,0,0]),o.has("spikes"))for(let c=0;c<6;c++)C(t,Pt(.07,.2,4),$(n.accent??16765786),[0,1.6,.6-c*.28]);Ed(n,r,t,0,a)}function N1(n,e){let t=e.rig,i=new Set(n.feat??[]);C(t,Pe(.55,16,12),$(n.body),[0,.95,0],[1,1.2,.95]);let s=new Se(n.body).lerp(new Se(16777215),.5).getHex();i.has("stripes")||C(t,Pe(.4,12,10),$(s,.95),[0,.9,.3],[1,1.1,.6]);let r=new Ne;t.add(r);let a=.42;if(C(r,Pe(a,18,14),$(n.body),[0,1.9,0]),n.snout&&(C(r,Pe(.22),$(s),[0,1.78,.34],[1,.85,1]),C(r,Pe(.07),Wt,[0,1.84,.54])),gs(r,1.98,.3,.17,i.has("bigeyes")?.12:.085),!i.has("widemouth")&&!i.has("frogeyes")&&C(r,rn(.08,.012),Wt,[0,1.7,.5],[1,.5,1],[0,0,Math.PI]),i.has("whiskers"))for(let l of[-1,1])for(let c=0;c<3;c++)C(r,$e(.005,.005,.4,3),fi,[.28*l,1.78+c*.04,.45],[1,1,1],[0,0,Math.PI/2+(c-1)*.18*l]);for(let l of[-1,1]){let c=new Ne;c.position.set(.25*l,.5,0),t.add(c),C(c,bt(.15,.3),$(n.body),[0,-.2,0]),C(c,Pe(.18),$(n.body),[0,-.5,.06],[1,.6,1.4]),e.legs.push({p:c,s:l});let u=new Ne;u.position.set(.55*l,1.35,0),t.add(u),C(u,bt(.12,.45),$(n.body),[0,-.3,0]),C(u,Pe(.14),$(n.accent??n.body),[0,-.65,0]),e.arms.push({p:u,s:l})}if(n.tail==="puff")C(t,Pe(.2),$(n.accent??n.body),[0,.6,-.6]);else if(n.tail==="long"){let l=new Ne;l.position.set(0,.6,-.5),t.add(l),C(l,bt(.08,.9),$(n.body),[0,.3,-.3],[1,1,1],[-1,0,0]),e.tail=l}if(i.has("overalls")){C(t,$e(.56,.5,.7,14),$(3824282),[0,.7,0]);for(let l of[-1,1])C(t,yt(.08,.7,.05),$(3824282),[.22*l,1.35,.4])}(i.has("dress")||i.has("apron"))&&C(t,Pt(.68,1,14),$(i.has("apron")?16053492:10115706),[0,.55,0]),i.has("jacket")&&C(t,$e(.58,.55,.85,14),$(1706538),[0,1,0]),i.has("collar")&&C(t,rn(.42,.06),fi,[0,1.55,0],[1,1,1],[Math.PI/2,0,0]),i.has("washtub")&&(C(e.arms[0].p,$e(.4,.3,.35,14),$(10132136,.4,.8),[0,-.8,.35]),C(e.arms[0].p,$e(.02,.02,1.3,6),$(7031339),[0,-.2,.35]));let o=l=>{let c=e.arms[1].p;l==="jug"&&C(c,$e(.18,.2,.45,10),$(9067050),[0,-.7,.2]),l==="washboard"&&C(c,yt(.3,.5,.04),$(10132136,.4,.8),[0,-.7,.2]),l==="kazoo"&&C(c,$e(.04,.05,.4,8),$(12632264,.3,.9),[0,-.7,.2],[1,1,1],[Math.PI/2,0,0]),l==="guitar"&&(C(c,Pe(.3),$(13129018),[0,-.6,.2],[1,1.2,.3]),C(c,$e(.03,.03,.7,6),$(3811866),[0,-.1,.2])),l==="keytar"&&C(c,yt(.8,.12,.2),$(15263976),[0,-.6,.2]),l==="bass"&&C(c,$e(.03,.03,1.1,6),$(3811866),[0,-.1,.2]),l==="drumsticks"&&C(c,$e(.02,.02,.6,6),$(14207136),[0,-.9,.15]),l==="wand"&&C(c,$e(.02,.02,.6,6),Wt,[0,-.9,.15]),l==="quill"&&C(c,Pt(.03,.5,4),fi,[0,-.9,.15]),l==="crutch"&&C(c,$e(.025,.025,1.1,6),$(7031339),[0,-.5,.15]),l==="basket"&&C(c,$e(.25,.2,.25,10),$(11569738),[0,-.75,.2]),l==="fish"&&C(c,Pe(.2),$(8042712),[0,-.75,.2],[1.5,.7,.4]),l==="trumpet"&&C(c,Pt(.12,.5,8),$(14200896,.3,.9),[0,-.75,.2],[1,1,1],[Math.PI/2,0,0]),l==="chicken"&&C(c,Pe(.18),$(16765786),[0,-.75,.2],[1,1.3,1])};for(let l of["jug","washboard","kazoo","guitar","keytar","bass","drumsticks","wand","quill","crutch","basket","chicken","fish","trumpet"])i.has(l)&&o(l);if(i.has("drums")&&C(t,$e(.4,.4,.35,14),$(13111342),[0,.35,.55]),i.has("coil"))for(let l=0;l<4;l++)C(t,rn(.45-l*.06,.12),$(n.body),[0,.12+l*.2,0],[1,1,1],[Math.PI/2,0,0]);i.has("flattail")&&C(t,yt(.5,.06,.8),$(3811866),[0,.5,-.8]),i.has("fluffytail")&&C(t,Pe(.5,12,10),$(n.body),[0,1.1,-.65],[.6,1.2,.6]),Ed(n,r,t,1.9,a)}function U1(n,e){let t=e.rig,i=n.obj??"",s=$(n.accent??16777215),r=$(n.body,.5),a=(l,c,u,h=.3,d=!1)=>{let f=new Ne;f.position.set(l,c,u),t.add(f),C(f,d?yt(h*1.6,h*1.6,.14):$e(h,h,.14,14),Wt,[0,0,0],[1,1,1],d?[0,0,0]:[0,0,Math.PI/2]),e.legs.push({p:f,s:1})},o=(l,c,u=.14)=>{let h=new Ne;t.add(h),gs(h,l,c,u,u*.55),C(h,rn(u*.7,.015),Wt,[0,l-u*1.3,c],[1,.5,1],[0,0,Math.PI])};if(i==="snowman"){C(t,Pe(.8,18,14),r,[0,.8,0]),C(t,Pe(.6,16,12),r,[0,1.8,0]);let l=new Ne;t.add(l),C(l,Pe(.42,16,12),r,[0,2.65,0]),gs(l,2.72,.32,.14,.06,1118481,0),C(l,Pt(.07,.42,6),$(16742938),[0,2.6,.5],[1,1,1],[Math.PI/2,0,0]),C(l,$e(.28,.28,.5,14),Wt,[0,3.2,0]),C(l,$e(.45,.45,.05,14),Wt,[0,2.97,0]),C(t,rn(.45,.12),s,[0,2.25,0],[1,1,1],[Math.PI/2,0,0]);for(let c of[-1,1])C(t,$e(.025,.025,.9,5),$(5913114),[.75*c,1.9,0],[1,1,1],[0,0,1*c]);C(t,$e(.28,.28,.12,14),$(14203018),[.5,1.5,.6],[1,1,1],[Math.PI/2,0,0]),C(t,$e(.025,.025,1,5),$(5913114),[.5,1.9,.6],[1,1,1],[0,0,.5]);for(let c=0;c<3;c++)C(t,Pe(.07,8,6),Wt,[0,1.6+c*.25,.58])}else if(i==="jackbox"){C(t,yt(1,.9,1),r,[0,.45,0]),C(t,yt(1.08,.12,1.08),s,[0,.9,0]);for(let c=0;c<6;c++)C(t,rn(.14,.03),$(11184810,.3,.9),[0,1+c*.12,0],[1,1,1],[Math.PI/2,0,0]);let l=new Ne;l.position.y=0,t.add(l),e.nose=void 0,C(l,Pe(.4,16,12),$(16176056),[0,1.95,0]),o(1.98,.3),C(l,Pt(.4,.6,12),s,[0,2.55,0]),C(l,Pe(.12),$(16722474),[0,1.9,.4]),e.tail=l}else if(i==="taxi"){C(t,yt(1.5,.6,2.6),r,[0,.65,0]),C(t,yt(1.3,.55,1.3),r,[0,1.2,-.1]),C(t,yt(1.25,.4,1.25),$(11197951,.1),[0,1.22,-.1]),C(t,yt(.5,.2,.25),s,[0,1.6,-.1]),C(t,yt(1.52,.12,2.62),s,[0,.65,0]);for(let l of[-1,1])C(t,Pe(.14),Xo(16777164),[.5*l,.7,1.3]),a(.78*l,.32,.8,.32),a(.78*l,.32,-.8,.32);o(.85,1.31,.12)}else if(i==="robot"){C(t,yt(.9,1,.7),$(n.body,.3,.8),[0,.9,0]),C(t,yt(.7,.55,.6),$(n.body,.3,.8),[0,1.65,0]),o(1.7,.31,.11),C(t,$e(.02,.02,.4,5),$(8947848),[0,2.1,0]),C(t,Pe(.07),Xo(16722474),[0,2.32,0]);for(let l=0;l<3;l++)C(t,Pe(.07,8,6),Xo([16731983,5242703,5197823][l]),[-.25+l*.25,1,.36]);for(let l of[-1,1]){let c=new Ne;c.position.set(.6*l,1.2,0),t.add(c),C(c,$e(.06,.06,.6,8),s,[0,-.3,0]),C(c,Pt(.1,.2,3),s,[0,-.7,0]),e.arms.push({p:c,s:l});let u=new Ne;u.position.set(.25*l,.4,0),t.add(u),C(u,$e(.1,.1,.5,8),$(7829367,.3,.8),[0,-.1,0]),C(u,yt(.3,.1,.4),s,[0,-.38,.05]),e.legs.push({p:u,s:l})}}else if(i==="phone"){C(t,yt(1.2,.35,1),r,[0,.2,0]),C(t,$e(.38,.4,.08,18),$(16053480),[0,.42,.1]);for(let c=0;c<10;c++){let u=-.4+c*.4+Math.PI;C(t,Pe(.04,6,5),Wt,[Math.sin(u)*.28,.48,.1+Math.cos(u)*.28])}C(t,$e(.07,.07,1,8),r,[.35,.95,-.2],[1,1,1],[0,0,0]),C(t,bt(.12,.8),s,[0,.75,-.3],[1,1,1],[0,0,Math.PI/2]);for(let c of[-1,1])C(t,Pe(.19),s,[.55*c,.75,-.3]);let l=new Ne;t.add(l),gs(l,.4,.5,.2,.09),C(l,rn(.12,.02),Wt,[0,.18,.5],[1,.5,1],[0,0,Math.PI]);for(let c of[-1,1]){let u=new Ne;u.position.set(.4*c,.1,0),t.add(u),C(u,Pe(.14),Wt,[0,-.02,.05],[1,.5,1.3]),e.legs.push({p:u,s:c})}C(t,$e(.02,.02,.6,6),Wt,[0,.3,-.7],[1,1,1],[.8,0,0])}else if(i==="rockinghorse"){for(let c of[-1,1])C(t,rn(1.1,.07),$(5913114),[.5*c,.55,0],[1,1,1],[0,Math.PI/2,0]).scale.set(1,.4,1);C(t,bt(.35,.8),r,[0,1.15,0],[1,1,1],[Math.PI/2,0,0]);for(let[c,u]of[[-.3,.4],[.3,.4],[-.3,-.4],[.3,-.4]])C(t,$e(.07,.05,.7,6),r,[c,.6,u],[1,1,1],[0,0,c*.4]);let l=new Ne;l.position.set(0,1.45,.6),t.add(l),C(l,bt(.2,.5),r,[0,.3,.1],[1,1,1],[-.5,0,0]),C(l,Pe(.24),r,[0,.7,.3]),C(l,bt(.14,.2),r,[0,.62,.5],[1,1,1],[Math.PI/2,0,0]),gs(l,.78,.4,.16,.06);for(let c of[-1,1])C(l,Pt(.07,.2,5),r,[.12*c,.98,.25]);C(l,bt(.08,.4),s,[0,.5,-.05],[1,1,1],[-.4,0,0]),C(t,bt(.07,.7),s,[0,1.1,-.9],[1,1,1],[.9,0,0]),e.tail=t}else if(i==="ostrich"){C(t,Pe(.6,14,10),$(15260864),[0,1.2,0],[1,1,1.2]),C(t,bt(.08,1.1),$(15249552),[0,2,.5],[1,1,1],[-.2,0,0]),C(t,Pe(.18),$(15249552),[0,2.7,.65],[1,.8,1.3]),C(t,Pt(.07,.3,5),$(16752688),[0,2.65,.95],[1,1,1],[Math.PI/2,0,0]),gs(t,2.75,.75,.1,.05);for(let l of[-1,1]){let c=new Ne;c.position.set(.3*l,.9,0),t.add(c),C(c,bt(.06,.8),$(15249552),[0,-.4,0]),e.legs.push({p:c,s:l})}for(let l of[-1,1])C(t,bt(.2,.6),$(15260864),[.5*l,1.2,-.4],[1,1,.4],[.3,0,.5*l]);C(t,bt(.2,.5),$(n.accent??11561786),[0,2,-.1]),C(t,Pe(.22),$(16176056),[0,2.55,-.1]),C(t,$e(.3,.3,.05,14),$(7031322),[0,2.75,-.1]),C(t,$e(.2,.25,.25,12),$(7031322),[0,2.88,-.1])}else if(i==="train"){C(t,yt(.9,.7,2),r,[0,.8,0]),C(t,$e(.35,.35,1,14),s,[0,1.3,.6],[1,1,1],[Math.PI/2,0,0]),C(t,$e(.15,.2,.5,10),Wt,[0,1.8,.9]),C(t,yt(1,.1,1),$(3815994),[0,1.35,-.5]),o(.9,1.01,.14);for(let l of[-1,1])a(.5*l,.35,.7,.3),a(.5*l,.35,-.6,.3,!0)}else if(i==="boat")C(t,yt(1.2,.5,2.2),r,[0,.7,0],[1,1,1]),C(t,Pt(.7,.8,4),r,[0,.7,1.4],[1,1,1],[Math.PI/2,Math.PI/4,0]),C(t,$e(.04,.04,1.8,6),$(7031339),[0,1.8,0]),C(t,yt(.05,1.1,.9),s,[0,2,-.4]),o(.8,1.12,.14),C(t,$e(.3,.4,.1,14),$(3836632,.1),[0,.05,0],[3,1,3]),e.tail=t;else if(i==="birdfish"){C(t,Pe(.6,14,10),r,[0,1,0],[1.4,1,1]),C(t,Pt(.4,.8,5),$(n.body),[-.9,1,0],[1,1,.2],[0,0,Math.PI/2]),C(t,Pt(.1,.4,5),$(16752688),[.9,1,0],[1,1,1],[0,0,-Math.PI/2]);for(let l of[-1,1])C(t,bt(.15,.5),s,[0,1.1,.5*l],[1,1,.3],[.2,0,0]);o(1.1,.5,.15);for(let l of[-1,1]){let c=new Ne;c.position.set(.2*l,.6,0),t.add(c),C(c,$e(.04,.04,.5,5),$(16752688),[0,-.25,0]),e.legs.push({p:c,s:l})}}else if(i==="plane"){C(t,bt(.35,1.4),r,[0,1,0],[1,1,1],[Math.PI/2,0,0]),C(t,yt(3,.08,.7),s,[0,1.05,.1]),C(t,yt(1.1,.06,.4),s,[0,1.1,-.9]),C(t,yt(.06,.6,.4),s,[0,1.35,-.9]),C(t,yt(.08,1.2,.06),$(3355443),[0,1,1]),o(1.1,.34,.13);for(let l of[-1,1])a(.3*l,.35,.3,.2)}else if(i==="egg"){C(t,Pe(.55,18,14),r,[0,.8,0],[1,1.3,1]),C(t,yt(.5,.03,.03),Wt,[0,.8,.52],[1,1,1],[0,0,.5]),o(1,.5,.13);for(let l of[-1,1]){let c=new Ne;c.position.set(.2*l,.25,0),t.add(c),C(c,bt(.07,.3),s,[0,-.1,0]),e.legs.push({p:c,s:l})}}else if(i==="board"){C(t,yt(1.3,.1,1),r,[0,.9,0],[1,1,1],[-.25,0,0]),C(t,Pt(.2,.3,3),s,[0,1,.1],[1,1,1],[-1.3,0,0]),o(1.05,.15,.1);for(let l of[-1,1]){let c=new Ne;c.position.set(.4*l,.6,-.1),t.add(c),C(c,bt(.07,.4),$(3811866),[0,-.1,0]),e.legs.push({p:c,s:l})}}else if(i==="turkey"){C(t,Pe(.65,14,10),r,[0,1,0],[1,1,1.2]);for(let l=-3;l<=3;l++)C(t,bt(.1,.8),$([9067050,13129018,14196794][Math.abs(l)%3]),[l*.3,1.5+(3-Math.abs(l))*.1,-.6],[1,1,.3],[.3,0,-l*.2]);C(t,bt(.1,.5),r,[0,1.6,.6],[1,1,1],[-.3,0,0]),C(t,Pe(.22),r,[0,2,.75]),C(t,Pt(.06,.2,5),$(16752688),[0,1.95,1],[1,1,1],[Math.PI/2,0,0]),C(t,Pe(.1),s,[0,1.8,.95],[.5,1.3,.5]),gs(t,2.05,.92,.12,.045);for(let l of[-1,1]){let c=new Ne;c.position.set(.25*l,.5,0),t.add(c),C(c,$e(.04,.04,.5,5),$(16752688),[0,-.1,0]),e.legs.push({p:c,s:l})}}else C(t,Pe(.6),r,[0,.8,0])}function F1(n,e){let t=$(n.skin??n.body,.8),i=$(2759178,.9),s=$(15243930,.9),r=$(n.accent??8947848,.6),a=(o,l,c,u=3)=>{for(let h=0;h<u;h++)C(o,bt(.025,.07),c,[(h-(u-1)/2)*.05,l-.05,.06],[1,1,1],[.5,0,0]);C(o,bt(.025,.06),c,[.08,l+.02,.04],[1,1,1],[0,0,-.9])};if(n.kind==="human"){e.arms.forEach(l=>a(l.p,en>=4?-.74:-.72,t,3)),e.legs.forEach(l=>{C(l.p,yt(.24,.04,.38),i,[0,-.85,.07])});let o=e.rig;for(let l=0;l<3;l++)C(o,Pe(.035,8,6),r,[0,1.45-l*.2,.42*(n.big?1.3:1)-.01]);if(en>=4&&(C(o,yt(.2,.22,.03),$(n.body,.9),[.22,1,.4]),C(o,$e(.09,.09,.03,8),t,[0,1.62,.05])),en>=3)for(let l of[-1,1])C(o,Pe(.07,8,6),s,[.22*l,1.95,.32],[1,.6,.4])}else if(n.kind==="animal"){e.arms.forEach(l=>a(l.p,-.7,$(n.accent??n.body,.9),3)),e.legs.forEach(l=>{for(let c=-1;c<=1;c++)C(l.p,Pe(.04,8,6),i,[c*.07,-.54,.2],[1,.7,1])});let o=e.rig;for(let l of[-1,1])C(o,Pe(.015,6,4),i,[.05*l,1.86,.54]),en>=3&&C(o,Pe(.07,8,6),s,[.28*l,1.78,.38],[1,.6,.3]);if(en>=4&&n.fur)for(let l=0;l<3;l++)C(o,Pe(.03,6,5),r,[0,.75+l*.2,.52])}else if(n.kind==="quad"){let o=e.rig;e.legs.forEach(l=>{C(l.p,Pe(.13,8,6),$(n.body,.9),[0,-.12,0],[1,1.3,1]),C(l.p,$e(.12,.13,.03,8),r,[0,-.78,0])});for(let l of[-1,1])C(o,Pe(.34,10,8),$(n.body,.9),[.2*l,1.12,-.5],[.7,1,1.1]);if(en>=3&&C(o,rn(.46,.02),$(n.accent??16777215,.9),[0,1.1,.35],[1,1,1],[0,Math.PI/2,0]),en>=4)for(let l=0;l<14;l++)C(o,Pt(.05,.14,4),$(n.body,.95),[Math.sin(l*1.3)*.15,1.52-l*.012,.7-l*.12])}else{let o=e.rig;if(en>=3)for(let l=0;l<6;l++)C(o,Pe(.035,6,5),$(13158608,.3,.9),[Math.sin(l*1.05)*.4,.2+l%3*.28,.5],[1,1,.5]);en>=2&&C(o,Pe(.1,8,6),$(16777215,.1),[-.25,1.2,.3],[1,.4,.2])}}function e0(n,e=3){en=e,Qm=n.skin??n.body,wd=[];let t=new Ne,i=new Ne;t.add(i);let s={legs:[],arms:[],rig:i};t.userData={cast:n,ud:s};let r=wd;s.blink=r,n.kind==="human"?D1(n,s):n.kind==="quad"?k1(n,s):n.kind==="animal"?N1(n,s):U1(n,s),en>=2&&F1(n,s);let a=(n.scale??1)*1.35;t.scale.setScalar(a);let o=new fe(new Wi(.9,18),new qt({color:0,transparent:!0,opacity:.25,depthWrite:!1}));return o.rotation.x=-Math.PI/2,o.position.y=.03,t.add(o),t.traverse(l=>{l.castShadow=!0}),t}function t0(n,e,t,i){let s=n.userData.ud;if(!s)return;let a=(e*.4+n.id*.37)%1>.94?.1:1;s.blink?.forEach(c=>{c.scale.y+=(a-c.scale.y)*.6}),s.rig.scale.y=1+Math.sin(e*1.6+n.id)*.012;let o=t?1:0,l=e*7;s.legs.forEach(c=>{c.p.rotation.x=Math.sin(l+(c.s>0?0:Math.PI))*.7*o}),s.arms.forEach(c=>{c.p.rotation.x=i?-.8+Math.sin(e*8+c.s)*.3:-Math.sin(l+(c.s>0?0:Math.PI))*.5*o}),s.rig.position.y=Math.abs(Math.sin(l))*.08*o+Math.sin(e*2)*.02,s.rig.rotation.z=Math.sin(l)*.04*o,s.tail&&(s.tail.rotation.z=Math.sin(e*5)*.2)}var n0=["The snow is deep, the cocoa hot, I wobble more than I should not.","A bell, a bow, a bit of cheer: that is the sort of thing we hold dear.","I lost a mitten, found a hat, and nobody here minds a bit of that.","Step on a puddle, hear it go crunch, then hurry up home for the Glimmermas lunch.","The lights are crooked, the tree leans left, but that is the way, so we are bereft... of straight things.","Jax is wonderful! Do not tell Grumble I said so. Or do. He pretends not to know.","A cookie for you, a cookie for me, a cookie for everyone under the tree.","The Grumble upon the hill? I leave him a scarf. He leaves it outside. We both know the score.","If you hear a noise in the night, it is the sleigh. If you hear a bigger noise, it is Gran, in her way.","Count the stars, one, two, three: some hide in the places you are too grumpy to see.","My uncle ran off with a wheel of cheese. He said he would be back in a week. That was Wednesday, please.","The ice sings low and the fishes wear scarves. Do not ask me why. I only say what the lake carves.","Whisper a wish, then do not tell: a wish untold will ring like a bell.","Wind in the chimney, snow on the sill, and a mouse who has taken my best blue quill.","A gift is not the thing in the box. It is the box, the bow, and the knock-knock-knocks.","The clock in the cave goes tick, then tock, then occasionally hiccups: a very strange clock.","Hang a light high and a light down low, and the one in between will glow, glow, glow.","Sing it loud and sing it wrong: the worst-sung verse makes the best song.","The reindeer-ish things are a mystery to me. They are not deer. They are not a tree.","Glimmermas Eve is a night to be had, with a heart that is warm, and a scarf that is plaid."],O1=["sam","yukon","rugby","kermit","hermey","emmet","ralphie","cruiser","bleep","rudolph"],i0=["Pip","Dottle","Marzi","Bimble","Fenwick","Tansy","Oggle","Pomp","Nib","Wren","Mabbit","Toddle"],bh=[13111342,2849339,16765786,3829728,16732024,11561983];function s0(n,e,t,i=1){let s=Fs(e.seed^20973),r=[];for(let o=0;o<t;o++){let l=new Ne,c=new fe(new Je(.8,14,10),new ut({color:[16769218,14218239,16773816,15324159][Math.floor(s()*4)],roughness:.9}));c.scale.set(1,1.25,1),c.position.y=1;let u=new fe(new Tt(.55,1.1,8),new ut({color:bh[Math.floor(s()*bh.length)]}));u.position.y=2.2,u.rotation.z=(s()-.5)*.5;let h=new fe(new Je(.2,8,6),new ut({color:16777215}));if(h.position.set(u.rotation.z*-.9,2.8,0),l.add(c,u,h),i>=1){let g=new ut({color:1118498});for(let y of[-1,1]){let M=new fe(new Je(.09,8,6),g);M.position.set(.25*y,1.55,.7),l.add(M);let v=new fe(new xn(.14,.4,4,6),c.material);v.position.set(.85*y,1,0),v.rotation.z=.5*y,l.add(v);let _=new fe(new Je(.28,8,6),new ut({color:4863014}));_.position.set(.35*y,.12,.1),_.scale.set(1,.6,1.3),l.add(_)}let m=new fe(new Je(.12,8,6),new ut({color:16747130}));m.position.set(0,1.4,.8),l.add(m)}if(i>=3){let g=new fe(new Yt(.62,.13,6,14),new ut({color:bh[(o+2)%bh.length]}));g.position.y=1.7,g.rotation.x=Math.PI/2,l.add(g);let m=new fe(new Yt(.12,.02,4,8,Math.PI),new ut({color:3346705}));m.position.set(0,1.28,.78),m.rotation.z=Math.PI,l.add(m);for(let y=0;y<Math.min(40,Math.round(i*5));y++){let M=s()*6.283,v=new fe(new Tt(.06,.2,3),c.material);v.position.set(Math.cos(M)*.78,.5+s()*1.2,Math.sin(M)*.78),v.rotation.set(Math.sin(M)*1.3,0,-Math.cos(M)*1.3),l.add(v)}}l.traverse(g=>{g.castShadow=!0});let d=e.gx*oe+12+s()*(oe-24),f=e.gz*oe+12+s()*(oe-24);l.position.set(d,je(d,f),f),n.add(l);let p=i0[Math.floor(s()*i0.length)],x=n0[Math.floor(s()*n0.length)];r.push({mesh:l,name:`Wobbler ${p}`,line:`${x}

(${e.name}: ${e.hook})`,home:l.position.clone(),t:s()*10,speed:.4+s()*.6})}let a=e.focus==="story"?2:1;for(let o=0;o<a;o++){let l=e.id%2===0&&o===0?Li.find(d=>d.id===O1[e.region])??Li[0]:Li[(e.id*2+o*37)%Li.length],c=e0(l,i),u=e.gx*oe+14+s()*(oe-28),h=e.gz*oe+14+s()*(oe-28);c.position.set(u,je(u,h),h),n.add(c),r.push({mesh:c,name:l.name,cast:l,line:`${l.line}

(${l.show}, visiting ${e.name})`,home:c.position.clone(),t:s()*10,speed:.35+s()*.3})}return r}function r0(n,e,t,i){for(let s of n){if(s.cast){s.t+=e*s.speed;let a=s.mesh.position.distanceTo(t)<6,o=!1;if(!i&&!a){let l=s.home.x+Math.sin(s.t)*9,c=s.home.z+Math.cos(s.t*.8)*9;s.mesh.rotation.y=Math.atan2(l-s.mesh.position.x,c-s.mesh.position.z),s.mesh.position.set(l,ma(s.mesh,l,c,s.mesh.rotation.y,e,1,.9,.3),c),o=!0}else a&&(s.mesh.rotation.y=Math.atan2(t.x-s.mesh.position.x,t.z-s.mesh.position.z));t0(s.mesh,Math.floor(s.t*2.5*12)/12,o,a);continue}s.t+=e*s.speed;let r=s.mesh.position.distanceTo(t)<6;if(!i&&!r){let a=s.home.x+Math.sin(s.t)*7,o=s.home.z+Math.cos(s.t*.8)*7;s.mesh.rotation.y=Math.atan2(a-s.mesh.position.x,o-s.mesh.position.z),s.mesh.position.set(a,ma(s.mesh,a,o,s.mesh.rotation.y,e,1,.6,.3),o)}else r&&(s.mesh.rotation.y=Math.atan2(t.x-s.mesh.position.x,t.z-s.mesh.position.z));s.mesh.children[0].position.y=1+(i?0:Math.abs(Math.sin(s.t*6))*.12)}}var ga=[{id:"none",name:"No hat",need:0},{id:"cap",name:"Santa cap",need:10},{id:"topper",name:"Top hat",need:30},{id:"antlers",name:"Antlers",need:60},{id:"crown",name:"Tinsel crown",need:100},{id:"halo",name:"Star halo",need:200},{id:"beanie",name:"Striped beanie",need:9999},{id:"wizard",name:"Wizard hat",need:9999},{id:"pirate",name:"Pirate hat",need:9999},{id:"flower",name:"Flower crown",need:9999},{id:"chef",name:"Chef hat",need:9999},{id:"tiara",name:"Gem tiara",need:9999}],yr=[{id:"hat:beanie",kind:"hat",name:"Striped beanie",price:12,value:"beanie"},{id:"hat:flower",kind:"hat",name:"Flower crown",price:18,value:"flower"},{id:"hat:chef",kind:"hat",name:"Chef hat",price:20,value:"chef"},{id:"hat:pirate",kind:"hat",name:"Pirate hat",price:28,value:"pirate"},{id:"hat:wizard",kind:"hat",name:"Wizard hat",price:35,value:"wizard"},{id:"hat:tiara",kind:"hat",name:"Gem tiara",price:50,value:"tiara"},{id:"scarf:blue",kind:"scarf",name:"Blue scarf",price:6,value:"blue"},{id:"scarf:gold",kind:"scarf",name:"Gold scarf",price:10,value:"gold"},{id:"scarf:green",kind:"scarf",name:"Green scarf",price:6,value:"green"},{id:"scarf:pink",kind:"scarf",name:"Pink scarf",price:8,value:"pink"},{id:"scarf:purple",kind:"scarf",name:"Purple scarf",price:8,value:"purple"},{id:"scarf:black",kind:"scarf",name:"Midnight scarf",price:10,value:"black"},{id:"scarf:rainbow",kind:"scarf",name:"Rainbow scarf",price:40,value:"rainbow"},{id:"collar:red",kind:"collar",name:"Red collar for Jax",price:5,value:"red"},{id:"collar:blue",kind:"collar",name:"Blue collar for Jax",price:5,value:"blue"},{id:"collar:gold",kind:"collar",name:"Gold collar for Jax",price:12,value:"gold"},{id:"collar:purple",kind:"collar",name:"Purple collar for Jax",price:8,value:"purple"},{id:"collar:rainbow",kind:"collar",name:"Rainbow collar for Jax",price:30,value:"rainbow"}];function B1(n,e,t){let i=ga.find(s=>s.id===n);return!!i&&(e>=i.need||t.includes("hat:"+n))}var $o=(n=new Date)=>`${n.getFullYear()}-${n.getMonth()+1}-${n.getDate()}`;function xa(n,e){let t=0;for(let i of n)t=t*31+i.charCodeAt(0)>>>0;return{game:e[t%e.length],rewardCoins:10}}var a0=n=>Object.values(n.medals).filter(e=>e===3).length,br=[{id:"first-star",title:"Twinkle",desc:"Grab your first Glimmer Star.",test:n=>n.stars.length>=1},{id:"ten-stars",title:"Constellation",desc:"Collect 10 stars.",test:n=>n.stars.length>=10},{id:"fifty-stars",title:"Starry Night",desc:"Collect 50 stars.",test:n=>n.stars.length>=50},{id:"hundred-stars",title:"Galaxy Brain",desc:"Collect 100 stars.",test:n=>n.stars.length>=100},{id:"all-stars",title:"Sky Thief",desc:"Collect all 300 stars.",test:n=>n.stars.length>=300},{id:"explorer-10",title:"Wanderer",desc:"Visit 10 scenes.",test:n=>n.visited.length>=10},{id:"explorer-50",title:"Trailblazer",desc:"Visit 50 scenes.",test:n=>n.visited.length>=50},{id:"explorer-100",title:"Cartographer",desc:"Visit all 100 scenes.",test:n=>n.visited.length>=100},{id:"first-gold",title:"Gold Grump",desc:"Win a gold medal.",test:n=>a0(n)>=1},{id:"five-gold",title:"Medal Hoarder",desc:"Win 5 gold medals.",test:n=>a0(n)>=5},{id:"story-half",title:"Thawing",desc:"Complete half the story beats.",test:n=>n.beats.length>=11},{id:"story-done",title:"Grown Three Sizes",desc:"Finish the story.",test:n=>n.beats.includes("feast")},{id:"merry-20",title:"Warming Up",desc:"Reach 20 Merry.",test:n=>n.merry>=20},{id:"merry-50",title:"Positively Jolly",desc:"Reach 50 Merry.",test:n=>n.merry>=50},{id:"hour",title:"Settled In",desc:"Play for an hour.",test:n=>n.playSeconds>=3600}],ya=Fo.map((n,e)=>({id:`sq-${e}`,title:`Gather ${n.name}'s stars`,region:e,need:24,reward:8}));function ba(n,e){let t=new Set(St.filter(i=>i.region===n.region).map(i=>i.id));return e.stars.filter(i=>t.has(Math.floor(i/3))).length}function o0(n,e){return br.filter(t=>!e.includes(t.id)&&t.test(n))}function Td(n,e=[]){return ga.filter(t=>B1(t.id,n,e))}function qo(n){let e=[n.stars.length/300,n.visited.length/100,n.beats.length/22,Math.min(1,Object.keys(n.medals).length/80)];return Math.round(e.reduce((t,i)=>t+i,0)/e.length*100)}var H1=`
.panel{position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);width:min(680px,94vw);max-height:84vh;overflow:auto;background:rgba(10,14,40,.95);border:3px solid #ffd35a;padding:18px 24px;z-index:6;display:none;font-size:17px;line-height:1.45}
.panel h2{margin:0 0 10px;color:#8fe36b}.panel h3{margin:14px 0 4px;color:#ffd35a}.panel .row{display:flex;justify-content:space-between;gap:12px;align-items:center;margin:6px 0}
.panel .done{color:#8fe36b}.panel .todo{opacity:.6}.panel button{font-size:16px;padding:6px 16px}.bar{height:8px;background:#26305f;overflow:hidden;flex:1}.bar i{display:block;height:100%;background:#8fe36b}
#compass{position:fixed;top:56px;left:50%;transform:translateX(-50%);font-size:15px;background:rgba(10,14,40,.65);border:2px solid #ffd35a;padding:4px 12px;pointer-events:none}
#minimap{position:fixed;right:12px;top:56px;width:130px;height:130px;border:3px solid #ffd35a;background:#0b1030;pointer-events:none}
#fps{position:fixed;left:12px;top:56px;font-size:12px;opacity:.6;pointer-events:none}
.reduced *{transition:none!important}
`;function h0(){let n=document.createElement("style");n.textContent=H1,document.head.appendChild(n)}function Rd(n){let e=document.getElementById(n);return e||(e=document.createElement("div"),e.id=n,e.className="panel",document.body.appendChild(e)),e}var u0=n=>{let e=document.createElement("button");e.className="x-close",e.textContent="Close",e.onclick=()=>{n.style.display="none"},n.appendChild(e)};function pi(){document.querySelectorAll(".panel").forEach(n=>n.style.display="none")}function d0(){return[...document.querySelectorAll(".panel")].some(n=>n.style.display==="block")}var l0=(n,e)=>`<div class="bar"><i style="width:${Math.min(100,n/e*100)}%"></i></div>`;function f0(n){let e=Rd("questlog"),t=hn.find(i=>!n.beats.includes(i.id));e.innerHTML=`<h2>Quest Log</h2><div><b>Main story:</b> ${t?`${ur[t.act-1]}. Next: ${St[t.scene].name} (${St[t.scene].regionName}).`:"Complete! Roam free."}</div>${l0(n.beats.length,hn.length)}<small>${n.beats.length}/${hn.length} beats</small><h3>Region star hunts</h3>`+ya.map(i=>{let s=ba(i,n),r=n.quests.includes(i.id);return`<div class="row ${r?"done":""}"><span>${r?"\u2713 ":""}${i.title}</span>${l0(s,i.need)}<small>${s}/${i.need}</small></div>`}).join("")+"<p><small>Tab or Esc to close</small></p>",u0(e),e.style.display="block"}function p0(){let n=Rd("controls");n.innerHTML=`<h2>Controls</h2><div class="row"><span>Move</span><b>WASD / arrows</b></div><div class="row"><span>Run</span><b>Shift</b></div><div class="row"><span>Jump / double jump / glide</span><b>Space (hold to glide)</b></div><div class="row"><span>Dash</span><b>F</b></div>
  <div class="row"><span>Throw snowball</span><b>R</b></div><div class="row"><span>Interact / talk / grab</span><b>E</b></div><div class="row"><span>Bark with Jax (find nearest star)</span><b>B</b></div><div class="row"><span>Emote wave</span><b>G</b></div><div class="row"><span>Camera</span><b>Drag, Q/Z, wheel zoom</b></div>
  <div class="row"><span>Map (click a visited scene to fast travel)</span><b>M</b></div><div class="row"><span>Quest log / stats</span><b>Tab / I</b></div><div class="row"><span>Photo mode / filters</span><b>P / V</b></div><div class="row"><span>Music mute / night skip</span><b>N / T</b></div><div class="row"><span>Pause</span><b>Esc</b></div><p><small>H to close</small></p>`,u0(n),n.style.display="block"}function m0(n){let e=Rd("credits");e.innerHTML=`<h2>The Grumble of Jollywobble Hollow</h2><p>Grumble Grizzlethorpe grew three sizes and Glimmermas was saved.</p><p>Completion: <b>${qo(n)}%</b> \xB7 Stars ${n.stars.length}/300 \xB7 Scenes ${n.visited.length}/100 \xB7 ${Math.floor(n.playSeconds/60)} minutes played</p><p>Built with TypeScript, Vite and Three.js. All art, music and sound are generated in code.</p><p>Original characters and story. Thank you for playing!</p><p><button id="cr-close">Keep exploring</button></p>`,e.style.display="block",document.getElementById("cr-close").onclick=()=>e.style.display="none"}function g0(){let n=document.createElement("div");n.id="compass",document.body.appendChild(n);let e=document.createElement("canvas");e.id="minimap",e.width=e.height=130,document.body.appendChild(e);let t=document.createElement("div");return t.id="fps",document.body.appendChild(t),{compass:n,minimap:e,fps:t}}var z1=["#e8f1ff","#2f7d4a","#ff97b3","#ffd35a","#e08f2f","#6cc4f2","#ffb347","#b8c8ee","#6b5b95","#ff3b5c"];function x0(n,e,t,i,s,r){let a=n.getContext("2d");a.clearRect(0,0,130,130),a.save(),a.beginPath(),a.rect(2,2,126,126),a.clip(),a.fillStyle="#0b1030",a.fillRect(0,0,130,130);let o=130/(oe*3);a.translate(65,65);for(let l of St){let c=(l.gx*oe+oe/2-e)*o,u=(l.gz*oe+oe/2-t)*o;Math.abs(c)>120||Math.abs(u)>120||(a.fillStyle=s.visited.includes(l.id)?z1[l.region]:"#1c2550",a.globalAlpha=.8,a.fillRect(c-oe*o/2+1,u-oe*o/2+1,oe*o-2,oe*o-2))}if(a.globalAlpha=1,r){let l=Math.max(-58,Math.min(58,(r.x-e)*o)),c=Math.max(-58,Math.min(58,(r.z-t)*o));a.fillStyle="#ffd35a",a.fillRect(l-4,c-4,8,8)}a.rotate(i),a.fillStyle="#c8102e",a.beginPath(),a.moveTo(0,-8),a.lineTo(6,6),a.lineTo(-6,6),a.fill(),a.restore()}var Ad=null,Yn=1024,c0=[[232,241,255],[70,150,100],[255,140,175],[255,211,90],[224,143,47],[108,196,242],[255,179,71],[184,200,238],[120,100,160],[255,70,100]];function G1(){let n=Yn,e=new Float32Array(n*n),t=fa/n,i=1e9,s=-1e9;for(let a=0;a<n;a++)for(let o=0;o<n;o++){let l=je(o*t,a*t);e[a*n+o]=l,l<i&&(i=l),l>s&&(s=l)}let r=new ImageData(n,n);for(let a=0;a<n;a++)for(let o=0;o<n;o++){let l=a*n+o,c=e[l],u=(c-i)/(s-i),h=Math.max(0,Math.min(9,o*t/oe-.5)),d=Math.floor(h),f=Math.min(9,d+1),p=h-d,x=[0,1,2].map(S=>c0[d][S]*(1-p)+c0[f][S]*p),g=e[a*n+Math.min(n-1,o+1)]-e[a*n+Math.max(0,o-1)],m=e[Math.min(n-1,a+1)*n+o]-e[Math.max(0,a-1)*n+o],y=.78+(-g*.7-m*.7)*.16;y=Math.max(.45,Math.min(1.25,y));let M=Math.abs((c*.5%1+1)%1-.5)<.045?.82:1,v=1-u*.35,_=l*4;r.data[_]=Math.min(255,x[0]*y*M*v*.85+22),r.data[_+1]=Math.min(255,x[1]*y*M*v*.85+26),r.data[_+2]=Math.min(255,x[2]*y*M*v*.9+40),r.data[_+3]=255}return r}function y0(n,e,t,i,s=0,r=null){n.width!==Yn&&(n.width=Yn,n.height=Yn);let a=n.getContext("2d"),o=Yn/10;Ad||(Ad=G1()),a.putImageData(Ad,0,0);let l=c=>c/fa*Yn;for(let c of St){let u=c.gx*o,h=c.gz*o;i.visited.includes(c.id)||(a.fillStyle="rgba(8,12,36,.72)",a.fillRect(u,h,o,o),a.fillStyle="rgba(255,255,255,.22)",a.font="bold 40px -apple-system, sans-serif",a.textAlign="center",a.fillText("?",u+o/2,h+o/2+14),a.textAlign="left")}a.strokeStyle="rgba(255,255,255,.2)",a.lineWidth=1;for(let c=0;c<=10;c++)a.beginPath(),a.moveTo(c*o,0),a.lineTo(c*o,Yn),a.moveTo(0,c*o),a.lineTo(Yn,c*o),a.stroke();a.font="600 12px -apple-system, sans-serif",a.textBaseline="top";for(let c of St){let u=c.gx*o,h=c.gz*o;if(!i.visited.includes(c.id))continue;let d=i.stars.filter(x=>Math.floor(x/3)===c.id).length;a.fillStyle="rgba(0,0,0,.55)",a.fillRect(u+3,h+3,o-6,34),a.fillStyle="#fff",a.fillText(`${c.id+1} ${c.name}`.slice(0,19),u+7,h+6),a.fillStyle=d===3?"#ffd35a":"rgba(255,255,255,.7)",a.fillText("\u2605".repeat(d)+"\u2606".repeat(3-d),u+7,h+21);let f=Object.entries(i.medals).find(([x])=>x===`mg-${c.id}`);c.minigame!=="none"&&(a.font="18px serif",a.fillText(f?["\u{1F3AE}","\u{1F949}","\u{1F948}","\u{1F947}"][f[1]]:"\u{1F3AE}",u+o-28,h+o-26),a.font="600 12px -apple-system, sans-serif");let p=hn.find(x=>x.scene===c.id);p&&(a.font="18px serif",a.fillText(i.beats.includes(p.id)?"\u2705":"\u{1F4D6}",u+6,h+o-26),a.font="600 12px -apple-system, sans-serif")}if(a.textBaseline="alphabetic",a.fillStyle="rgba(0,0,0,.65)",a.fillRect(0,Yn-24,Yn,24),a.fillStyle="#fff",a.font="700 10px -apple-system, sans-serif",Fo.forEach((c,u)=>a.fillText(c.name.toUpperCase().replace("JOLLYWOBBLE ","").replace("GLIMMERMAS ","").replace("CANDY-CANE ","CANDY "),u*o+5,Yn-8)),r){let c=performance.now()/400,u=l(r.x),h=l(r.z);a.strokeStyle="#ffd35a",a.lineWidth=3;{let d=12+Math.sin(c)*4;a.strokeRect(u-d,h-d,d*2,d*2)}a.fillStyle="#ffd35a",a.fillRect(u-5,h-5,10,10)}a.save(),a.translate(l(e),l(t)),a.rotate(-s+Math.PI),a.fillStyle="#ff453a",a.strokeStyle="#fff",a.lineWidth=3,a.beginPath(),a.moveTo(0,-16),a.lineTo(11,12),a.lineTo(0,6),a.lineTo(-11,12),a.closePath(),a.fill(),a.stroke(),a.restore(),a.save(),a.translate(Yn-60,64),a.fillStyle="rgba(0,0,0,.55)",a.fillRect(-44,-44,88,88),a.strokeStyle="#fff",a.lineWidth=2,a.beginPath(),a.moveTo(0,-34),a.lineTo(0,34),a.moveTo(-34,0),a.lineTo(34,0),a.stroke(),a.fillStyle="#ff453a",a.beginPath(),a.moveTo(0,-34),a.lineTo(7,-8),a.lineTo(-7,-8),a.fill(),a.fillStyle="#fff",a.font="700 14px -apple-system, sans-serif",a.textAlign="center",a.fillText("N",0,-38),a.restore(),a.fillStyle="#fff",a.fillRect(20,Yn-52,l(100),4),a.font="600 12px -apple-system, sans-serif",a.fillText("100 m",24,Yn-58)}var b0=["lanterns","race","hotcold","bounce","deliver","photo"],v0={lanterns:{title:"Light the Lanterns",blurb:"Walk through every glowing lantern before time runs out."},race:{title:"Checkpoint Race",blurb:"Run through the rings in order. Your best time is saved."},hotcold:{title:"Treasure Dig",blurb:"Something is buried nearby. Follow the hot and cold hints, then dig with E."},bounce:{title:"Snowball Targets",blurb:"Hit every floating target with snowballs (R)."},deliver:{title:"Gift Delivery",blurb:"Pick up the gift, then carry it to the green ring."},photo:{title:"Landmark Photo",blurb:"Switch to photo mode (P), frame the big crooked building and take a photo."}},W1=["Frosty","Wobbly","Glimmering","Crooked","Merry","Sleepy","Jingly","Sparkly","Grumbly","Cozy","Twinkly","Snowy","Plucky","Cheery","Rusty","Giddy","Hushed","Tangled","Gleaming","Mossy"],X1=["Mitten","Lantern","Gumdrop","Snowglobe","Tinsel","Chimney","Sleigh","Pinecone","Ribbon","Icicle","Bauble","Scarf","Kettle","Bell","Wreath","Cookie","Teapot","Star","Clockwork","Gift"],_h=n=>`${W1[n%20]} ${X1[Math.floor(n/5)%20]}`,$1=n=>{let e=Fs(n.seed^50337);return{type:b0[(n.id*7+n.region*3)%b0.length],count:4+Math.floor(e()*4)+Math.floor(n.region/4),time:40+Math.floor(e()*25)}},vh=class{constructor(e){this.c=e;e.scene.add(this.g)}c;active=null;g=new Ne;targets=[];treasure=new I;digs=0;ring=null;dest=new I;clear(){this.g.traverse(e=>{let t=e;t.geometry?.dispose(),t.material?.dispose()}),this.g.clear(),this.targets=[],this.ring=null}cancel(e){this.active&&e&&this.c.toast(e),this.active=null,this.clear()}spot(e,t,i=14){let s=e.gx*oe+i+t()*(oe-i*2),r=e.gz*oe+i+t()*(oe-i*2);return new I(s,je(s,r),r)}orb(e,t,i=.9){let s=new fe(new Je(i,14,10),new ut({color:t,emissive:t,emissiveIntensity:1.4,roughness:.3}));return s.position.copy(e).add(new I(0,1.6,0)),this.g.add(s),s}start(e){this.active&&this.cancel();let t=$1(e),i=Fs(e.seed^Date.now()%997),s=v0[t.type];if(this.active={s:e,type:t.type,t:t.time,total:t.time,found:0,need:t.count,started:performance.now()},this.digs=0,t.type==="lanterns")for(let r=0;r<t.count;r++){let a=this.spot(e,i);this.targets.push({m:this.orb(a,16757575),v:a})}else if(t.type==="race"){this.active.need=6,this.active.t=t.time+15,this.active.total=this.active.t;let r=e.gx*oe+oe/2,a=e.gz*oe+oe/2;for(let o=0;o<6;o++){let l=o/6*6.283+i(),c=30+i()*25,u=r+Math.cos(l)*c,h=a+Math.sin(l)*c,d=new I(u,je(u,h),h),f=new fe(new Yt(2.4,.3,8,20),new ut({color:o===0?3199320:4892927,emissive:o===0?3199320:4892927,emissiveIntensity:1.2}));f.position.copy(d).add(new I(0,2.6,0)),this.g.add(f),this.targets.push({m:f,v:d})}}else if(t.type==="hotcold")this.active.t=90,this.active.total=90,this.active.need=1,this.treasure=this.spot(e,i,20);else if(t.type==="bounce")for(let r=0;r<t.count;r++){let a=this.spot(e,i,18),o=this.orb(a.clone().add(new I(0,2+i()*5,0)),16729402,1.1);this.targets.push({m:o,v:a})}else if(t.type==="deliver"){this.active.need=1;let r=this.spot(e,i,20),a=this.spot(e,i,20);this.dest.copy(a),this.targets.push({m:this.orb(r,16765786,1.1),v:r}),this.ring=new fe(new Yt(3,.35,8,24),new ut({color:3199320,emissive:3199320,emissiveIntensity:1.2})),this.ring.position.copy(a).add(new I(0,3,0)),this.ring.visible=!1,this.g.add(this.ring)}else t.type==="photo"&&(this.active.need=1,this.active.t=75,this.active.total=75);this.c.toast(`${s.title}: ${s.blurb}`),this.c.sfx("click")}win(){let e=this.active,t=this.c.save(),i=`ch-${e.s.id}`;if(!t.challenges.includes(i)?(t.challenges.push(i),this.c.reward(4+e.s.region,_h(e.s.id))):this.c.reward(1),e.type==="race"){let r=(performance.now()-e.started)/1e3,a=t.trials[i];(!a||r<a)&&(t.trials[i]=Math.round(r*10)/10,this.c.toast(`New best time: ${r.toFixed(1)}s`))}this.c.particles.confetti(this.c.pos.clone().add(new I(0,3,0))),this.c.sfx("win"),this.c.persist(),this.cancel()}onSnowball(e){let t=this.active;if(!t||t.type!=="bounce")return!1;for(let i of this.targets)if(!i.hit&&i.m.position.distanceTo(e)<1.9)return i.hit=!0,i.m.visible=!1,t.found++,this.c.particles.burst(i.m.position,16729402,30),this.c.sfx("hit"),t.found>=t.need&&this.win(),!0;return!1}dig(){let e=this.active;if(!e||e.type!=="hotcold")return!1;this.digs++;let t=Math.hypot(this.c.pos.x-this.treasure.x,this.c.pos.z-this.treasure.z);return t<4?(this.c.particles.burst(this.treasure.clone().add(new I(0,1,0)),16765786,60),this.win()):(this.c.toast(`Nothing here (${this.hint(t)}). Digs: ${this.digs}`),this.c.sfx("miss")),!0}hint(e){return e<6?"burning hot":e<14?"hot":e<30?"warm":e<55?"cool":"freezing"}shoot(){let e=this.active;if(!e||e.type!=="photo")return!1;let t=this.c.world.landmarkOf(e.s.id);if(!t)return!1;let i=new I;this.c.camera.getWorldDirection(i);let s=t.clone().sub(this.c.camera.position),r=s.length();return s.normalize(),r<90&&i.dot(s)>.9?(this.win(),!0):(this.c.toast(r>=90?"Too far from the landmark":"Frame the big crooked building in the centre"),!1)}hud(){let e=this.active;if(!e)return null;let t=Math.max(0,e.t).toFixed(0),i=v0[e.type];return e.type==="hotcold"?`${i.title}: ${this.hint(Math.hypot(this.c.pos.x-this.treasure.x,this.c.pos.z-this.treasure.z))} \xB7 ${t}s \xB7 [E] dig`:e.type==="deliver"?`${i.title}: ${e.carrying?"bring it to the green ring":"grab the gift"} \xB7 ${t}s`:e.type==="photo"?`${i.title}: P then take the photo \xB7 ${t}s`:`${i.title}: ${e.found}/${e.need} \xB7 ${t}s`}update(e,t,i){let s=this.active;if(!s)return;if(t!==s.s.id)return this.cancel("Challenge cancelled: you left the scene");if(s.t-=e,s.t<=0)return this.c.sfx("miss"),this.cancel("Out of time! Try again at the blue beacon.");let r=this.c.pos;for(let a of this.targets)if(!a.hit){if(s.type==="lanterns"&&Math.hypot(r.x-a.v.x,r.z-a.v.z)<3.2&&Math.abs(r.y-a.v.y)<6&&(a.hit=!0,a.m.visible=!1,s.found++,this.c.particles.burst(a.m.position,16757575,24),this.c.sfx("star"),s.found>=s.need))return this.win();s.type==="bounce"&&(a.m.position.y+=Math.sin(i*2+a.v.x)*.01)}if(s.type==="race"){let a=this.targets[s.found];if(a&&(a.m.rotation.y=i*2,Math.hypot(r.x-a.v.x,r.z-a.v.z)<4&&Math.abs(r.y-a.v.y)<6)){a.m.material.color.setHex(8947848),a.m.material.emissiveIntensity=0,s.found++,this.c.sfx("star");let o=this.targets[s.found];if(o)o.m.material.color.setHex(3199320),o.m.material.emissive.setHex(3199320);else return this.win()}}if(s.type==="deliver"){if(s.carrying){if(Math.hypot(r.x-this.dest.x,r.z-this.dest.z)<4)return this.win()}else{let a=this.targets[0];a&&Math.hypot(r.x-a.v.x,r.z-a.v.z)<3.5&&(s.carrying=!0,a.m.visible=!1,this.ring&&(this.ring.visible=!0),this.c.sfx("star"))}s.carrying&&this.ring&&(this.ring.rotation.y=i*2)}}},Cd=[{id:"jax",title:"A portrait of Jax"},{id:"wobbler",title:"A Wobbler caught mid-wobble"},{id:"landmark",title:"A crooked landmark"},{id:"moon",title:"The moon"},{id:"aurora",title:"The aurora"}];function _0(n,e){let t=new I;n.camera.getWorldDirection(t);let i=n.camera.position,s=[],r=(o,l,c=.93)=>{let u=o.clone().add(new I(0,1.5,0)).sub(i);return u.length()<l&&t.dot(u.normalize())>c};r(n.jaxPos(),22)&&s.push("jax"),n.npcPositions().some(o=>r(o,22))&&s.push("wobbler");let a=n.world.landmarkOf(e);return a&&r(a,90,.9)&&s.push("landmark"),n.night()>.5&&t.y>.45&&s.push("moon"),n.night()>.6&&t.y>.2&&t.y<.6&&s.push("aurora"),s}var M0={en:"English",es:"Espa\xF1ol",fr:"Fran\xE7ais",de:"Deutsch"},S0={paused:"Paused",resume:"Resume",graphics:"Graphics",options:"Options",controls:"Controls",shop:"Shop",jukebox:"Jukebox",diagnostics:"Diagnostics",resetSave:"Reset save",close:"Close",back:"Back",volume:"Master volume",music:"Music",sfx:"Effects",voice:"Voices",subtitle:"Subtitle size",fov:"Field of view",sens:"Camera sensitivity",invert:"Invert camera Y",reduced:"Reduced motion",touch:"Touch controls (mobile mode)",hat:"Hat",language:"Language",contrast:"High contrast",colorblind:"Colour-blind mode",leftHanded:"Left-handed touch layout",touchSize:"Touch button size",touchOpacity:"Touch button opacity",battery:"Battery saver (30 fps)",saveCodes:"Save codes",exportSave:"Copy save code",importSave:"Load save code",pasteHere:"Paste a save code here",imported:"Save loaded",badCode:"That code is not valid",copied:"Copied to clipboard",coins:"Glimmer Coins",buy:"Buy",owned:"Owned",equip:"Equip",equipped:"Equipped",notEnough:"Not enough coins",bought:"Purchased!",journal:"Journal",mainStory:"Main story",recap:"Story so far",hunts:"Region star hunts",daily:"Daily challenge",album:"Photo album",cards:"Wonder cards",trials:"Race times",stats:"Stats and Achievements",achievements:"Achievements",bindings:"Key bindings",pressKey:"Press a key\u2026",resetKeys:"Reset to defaults",none:"None",merry:"Merry",mischief:"Mischief",stars:"Stars",scenes:"Scenes",tutorial1:"Move with WASD or the joystick",tutorial2:"Drag the mouse or your finger to look around",tutorial3:"Press Space to jump. Press it again in the air for a double jump",tutorial4:"Walk to a glowing star and stand close to collect it",tutorial5:"Stand near a green beam and press E to talk",tutorial6:"Try a minigame: the pink beams",tutorialDone:"You are ready. Press H any time for controls.",hintStuck:"Stuck? Follow the compass arrow at the top, or press B and Jax will sniff out a star.",hintNight:"It is dark. Press T to skip to daytime.",hintQuest:"Open the Journal (Tab) to see what to do next."},q1={paused:"En pausa",resume:"Continuar",graphics:"Gr\xE1ficos",options:"Opciones",controls:"Controles",shop:"Tienda",jukebox:"Gramola",diagnostics:"Diagn\xF3stico",resetSave:"Borrar partida",close:"Cerrar",back:"Atr\xE1s",volume:"Volumen general",music:"M\xFAsica",sfx:"Efectos",voice:"Voces",subtitle:"Tama\xF1o de subt\xEDtulos",fov:"Campo de visi\xF3n",sens:"Sensibilidad de c\xE1mara",invert:"Invertir c\xE1mara Y",reduced:"Movimiento reducido",touch:"Controles t\xE1ctiles",hat:"Sombrero",language:"Idioma",contrast:"Alto contraste",colorblind:"Modo dalt\xF3nico",leftHanded:"Disposici\xF3n para zurdos",battery:"Ahorro de bater\xEDa (30 fps)",coins:"Monedas Brillo",buy:"Comprar",owned:"Comprado",equip:"Equipar",equipped:"Equipado",journal:"Diario",mainStory:"Historia principal",daily:"Reto diario",album:"\xC1lbum de fotos",cards:"Cartas maravilla",merry:"Alegr\xEDa",mischief:"Travesura",stars:"Estrellas",scenes:"Escenas",bindings:"Teclas",pressKey:"Pulsa una tecla\u2026",stats:"Estad\xEDsticas y logros",tutorial1:"Mu\xE9vete con WASD o el joystick",tutorial3:"Pulsa Espacio para saltar; otra vez en el aire para doble salto",hintStuck:"\xBFAtascado? Sigue la flecha de arriba o pulsa B para que Jax huela una estrella."},Y1={paused:"En pause",resume:"Reprendre",graphics:"Graphismes",options:"Options",controls:"Commandes",shop:"Boutique",jukebox:"Juke-box",diagnostics:"Diagnostic",resetSave:"Effacer la sauvegarde",close:"Fermer",back:"Retour",volume:"Volume g\xE9n\xE9ral",music:"Musique",sfx:"Effets",voice:"Voix",subtitle:"Taille des sous-titres",fov:"Champ de vision",sens:"Sensibilit\xE9 de la cam\xE9ra",invert:"Inverser la cam\xE9ra Y",reduced:"Mouvement r\xE9duit",touch:"Commandes tactiles",hat:"Chapeau",language:"Langue",contrast:"Contraste \xE9lev\xE9",colorblind:"Mode daltonien",leftHanded:"Disposition gaucher",battery:"\xC9conomie de batterie (30 fps)",coins:"Pi\xE8ces Scintillantes",buy:"Acheter",owned:"Poss\xE9d\xE9",equip:"\xC9quiper",equipped:"\xC9quip\xE9",journal:"Journal",mainStory:"Histoire principale",daily:"D\xE9fi du jour",album:"Album photo",cards:"Cartes merveilles",merry:"Joie",mischief:"Malice",stars:"\xC9toiles",scenes:"Sc\xE8nes",bindings:"Touches",pressKey:"Appuyez sur une touche\u2026",stats:"Statistiques et succ\xE8s",tutorial1:"D\xE9placez-vous avec WASD ou le joystick",tutorial3:"Espace pour sauter ; encore en l\u2019air pour un double saut",hintStuck:"Bloqu\xE9 ? Suivez la fl\xE8che en haut ou appuyez sur B : Jax flairera une \xE9toile."},J1={paused:"Pause",resume:"Weiter",graphics:"Grafik",options:"Optionen",controls:"Steuerung",shop:"Laden",jukebox:"Jukebox",diagnostics:"Diagnose",resetSave:"Spielstand l\xF6schen",close:"Schlie\xDFen",back:"Zur\xFCck",volume:"Gesamtlautst\xE4rke",music:"Musik",sfx:"Effekte",voice:"Stimmen",subtitle:"Untertitelgr\xF6\xDFe",fov:"Sichtfeld",sens:"Kameraempfindlichkeit",invert:"Kamera Y invertieren",reduced:"Reduzierte Bewegung",touch:"Touch-Steuerung",hat:"Hut",language:"Sprache",contrast:"Hoher Kontrast",colorblind:"Farbenblind-Modus",leftHanded:"Linksh\xE4nder-Layout",battery:"Akkusparmodus (30 fps)",coins:"Glitzerm\xFCnzen",buy:"Kaufen",owned:"Gekauft",equip:"Anlegen",equipped:"Angelegt",journal:"Tagebuch",mainStory:"Hauptgeschichte",daily:"Tagesaufgabe",album:"Fotoalbum",cards:"Wunderkarten",merry:"Freude",mischief:"Schabernack",stars:"Sterne",scenes:"Szenen",bindings:"Tasten",pressKey:"Taste dr\xFCcken\u2026",stats:"Statistik und Erfolge",tutorial1:"Bewege dich mit WASD oder dem Joystick",hintStuck:"Festgefahren? Folge dem Pfeil oben oder dr\xFCcke B, dann schn\xFCffelt Jax einen Stern auf."},w0={en:S0,es:q1,fr:Y1,de:J1},Pd="en";function E0(n){Pd=n in w0?n:"en",typeof document<"u"&&(document.documentElement.lang=Pd)}var ke=n=>w0[Pd][n]??S0[n];var va=[{id:"jump",label:"Jump / glide",key:" "},{id:"interact",label:"Interact / talk",key:"e"},{id:"dash",label:"Dash",key:"f"},{id:"throw",label:"Throw snowball",key:"r"},{id:"bark",label:"Bark (Jax sniffs)",key:"b"},{id:"wave",label:"Wave",key:"g"},{id:"sled",label:"Sled",key:"x"},{id:"map",label:"Map",key:"m"},{id:"journal",label:"Journal",key:"tab"},{id:"stats",label:"Stats",key:"i"},{id:"controls",label:"Controls",key:"h"},{id:"hint",label:"Where do I go?",key:"q"},{id:"photo",label:"Photo mode",key:"p"},{id:"filter",label:"Photo filter",key:"v"},{id:"music",label:"Mute music",key:"n"},{id:"time",label:"Skip day/night",key:"t"},{id:"shop",label:"Shop",key:"o"}],_a=(n,e)=>n.keys[e]??va.find(t=>t.id===e).key,T0=n=>n===" "?"Space":n.length===1?n.toUpperCase():n[0].toUpperCase()+n.slice(1);function Os(n){let e=document.getElementById(n);return e||(e=document.createElement("div"),e.id=n,e.className="panel",e.setAttribute("role","dialog"),document.body.appendChild(e)),e}var Id=(n,e)=>`<div class="bar"><i style="width:${Math.min(100,n/e*100)}%"></i></div>`,j1=n=>{n.style.display="none"},vr=(n,e=ke("close"),t)=>{let i=document.createElement("button");i.className="x-close",i.textContent=e,i.onclick=()=>{j1(n),t?.()},n.appendChild(i)},vt=n=>document.getElementById(n);function A0(n,e){let t=Os("pause"),i=n.settings,s=n.settings.unlockAll?ga:Td(n.stars.length,n.owned);t.innerHTML=`<h2>${ke("paused")}</h2>
  ${e.next?`<h3>Next up</h3>${e.next().map(r=>`<div class="row"><span>${r}</span></div>`).join("")}`:""}
  <div class="row"><label>${ke("graphics")}</label><select id="s-gfx">${Go.map(r=>`<option value="${r}" ${gr(i.graphics).id===r?"selected":""}>${ms[r].label}</option>`).join("")}</select></div>
  <div class="row"><label>${ke("volume")}</label><input id="s-vol" type="range" min="0" max="1" step="0.05" value="${i.volume}" aria-label="${ke("volume")}"></div>
  <div class="row"><label>${ke("hat")}</label><select id="s-hat">${ga.map(r=>`<option value="${r.id}" ${n.hat===r.id?"selected":""} ${s.includes(r)?"":"disabled"}>${r.name}${s.includes(r)?"":" \u{1F512}"}</option>`).join("")}</select></div>
  <div class="row grid"><button id="p-journal">${ke("journal")}</button><button id="p-shop">${ke("shop")}</button><button id="p-options">${ke("options")}</button><button id="p-keys">${ke("controls")}</button><button id="p-jukebox">${ke("jukebox")}</button><button id="p-diag">${ke("diagnostics")}</button>${i.unlockAll?'<button id="p-arcade">\u{1F579} Minigame arcade</button>':""}</div>
  <div class="row"><button id="s-resume">${ke("resume")}</button><button id="s-reset" style="background:#444">${ke("resetSave")}</button></div>`,t.style.display="block",vt("s-vol").addEventListener("input",()=>{i.volume=+vt("s-vol").value,e.onChange()}),vt("s-gfx").onchange=r=>e.onGfx(r.target.value),vt("s-hat").onchange=r=>e.onHat(r.target.value),vt("s-resume").onclick=e.onResume,vt("s-reset").onclick=()=>{confirm("Erase all progress?")&&e.onReset()},["journal","shop","options","keys","jukebox","diag","arcade"].forEach(r=>{let a=document.getElementById("p-"+r);a&&(a.onclick=()=>e.open(r))})}function Ld(n,e,t,i){let s=Os("options"),r=n.settings,a=(c,u,h,d,f,p)=>`<div class="row"><label for="${c}">${u}</label><input id="${c}" type="range" min="${d}" max="${f}" step="${p}" value="${h}"></div>`,o=(c,u,h)=>`<div class="row"><label for="${c}">${u}</label><input id="${c}" type="checkbox" ${h?"checked":""}></div>`;s.innerHTML=`<h2>${ke("options")}</h2><div class="row"><label for="o-lang">${ke("language")}</label><select id="o-lang">${Object.entries(M0).map(([c,u])=>`<option value="${c}" ${r.lang===c?"selected":""}>${u}</option>`).join("")}</select></div>`+a("o-music",ke("music"),r.musicVol,0,1,.05)+a("o-sfx",ke("sfx"),r.sfxVol,0,1,.05)+a("o-voice",ke("voice"),r.voiceVol,0,1,.05)+a("o-sub",ke("subtitle"),r.subtitle,14,34,1)+a("o-fov",ke("fov"),r.fov,45,95,1)+a("o-sens",ke("sens"),r.sensitivity,.3,2.5,.1)+o("o-inv",ke("invert"),r.invertY)+o("o-red",ke("reduced"),r.reducedMotion)+o("o-con",ke("contrast"),r.highContrast)+`<div class="row"><label for="o-cb">${ke("colorblind")}</label><select id="o-cb">${["none","protanopia","deuteranopia","tritanopia"].map(c=>`<option value="${c}" ${r.colorblind===c?"selected":""}>${c}</option>`).join("")}</select></div>`+o("o-touch",ke("touch"),r.touchControls)+o("o-left",ke("leftHanded"),r.leftHanded)+a("o-tsize",ke("touchSize"),r.touchScale,.7,1.5,.05)+a("o-top",ke("touchOpacity"),r.touchOpacity,.3,1,.05)+o("o-bat",ke("battery"),r.batterySaver)+o("o-unlock","\u{1F513} Unlock all (every scene, minigame, hat, scarf and collar)",r.unlockAll)+`<h3>${ke("saveCodes")}</h3><div class="row"><button id="o-exp">${ke("exportSave")}</button></div><div class="row"><input id="o-code" placeholder="${ke("pasteHere")}" style="flex:1;background:rgba(120,120,128,.3);color:#fff;border:none;padding:10px;font-size:15px"><button id="o-imp">${ke("importSave")}</button></div><p id="o-msg"></p>`,vr(s,ke("back"),i),s.style.display="block";let l=()=>{r.unlockAll=vt("o-unlock").checked,r.lang=vt("o-lang").value,r.musicVol=+vt("o-music").value,r.sfxVol=+vt("o-sfx").value,r.voiceVol=+vt("o-voice").value,r.subtitle=+vt("o-sub").value,r.fov=+vt("o-fov").value,r.sensitivity=+vt("o-sens").value,r.invertY=vt("o-inv").checked,r.reducedMotion=vt("o-red").checked,r.highContrast=vt("o-con").checked,r.colorblind=vt("o-cb").value,r.touchControls=vt("o-touch").checked,r.leftHanded=vt("o-left").checked,r.touchScale=+vt("o-tsize").value,r.touchOpacity=+vt("o-top").value,r.batterySaver=vt("o-bat").checked,e()};["o-lang","o-music","o-sfx","o-voice","o-sub","o-fov","o-sens","o-inv","o-red","o-con","o-cb","o-touch","o-left","o-tsize","o-top","o-bat","o-unlock"].forEach(c=>vt(c).addEventListener("input",l)),vt("o-lang").addEventListener("change",()=>{l(),Ld(n,e,t,i)}),vt("o-exp").onclick=async()=>{let c=Jm(n);vt("o-code").value=c;try{await navigator.clipboard.writeText(c),vt("o-msg").textContent=ke("copied")}catch{vt("o-msg").textContent=c.slice(0,40)+"\u2026"}},vt("o-imp").onclick=()=>{let c=jm(vt("o-code").value);if(!c){vt("o-msg").textContent=ke("badCode");return}t(c),vt("o-msg").textContent=ke("imported")}}function Dd(n,e,t){let i=Os("shop"),s=r=>{let a=n.settings.unlockAll||n.owned.includes(r.id),o=r.kind==="hat"?n.hat===r.value:r.kind==="scarf"?n.outfit.scarf===r.value:n.outfit.collar===r.value;return`<div class="row"><span>${r.name}</span>${a?`<button data-id="${r.id}" ${o?"disabled":""}>${o?ke("equipped"):ke("equip")}</button>`:`<button data-id="${r.id}">${ke("buy")} \xB7 ${r.price} \u{1FA99}</button>`}</div>`};i.innerHTML=`<h2>${ke("shop")}</h2><div class="row"><b>${ke("coins")}</b><b>\u{1FA99} ${n.coins}</b></div><h3>Hats</h3>${yr.filter(r=>r.kind==="hat").map(s).join("")}<h3>Grumble's scarf</h3>${yr.filter(r=>r.kind==="scarf").map(s).join("")}<h3>Jax's collar</h3>${yr.filter(r=>r.kind==="collar").map(s).join("")}<p id="shop-msg"></p>`,vr(i,ke("back"),t),i.style.display="block",i.querySelectorAll("button[data-id]").forEach(r=>{r.onclick=()=>{let a=e(r.dataset.id);Dd(n,e,t),vt("shop-msg").textContent=a}})}function Mh(n,e,t){let i=Os("keys");i.innerHTML=`<h2>${ke("bindings")}</h2>`+va.map(s=>`<div class="row"><span>${s.label}</span><button data-a="${s.id}">${T0(_a(n.settings,s.id))}</button></div>`).join("")+`<div class="row"><button id="k-reset">${ke("resetKeys")}</button></div><p><small>WASD / arrows move \xB7 Shift run \xB7 drag to look</small></p>`,vr(i,ke("back"),t),i.style.display="block",i.querySelectorAll("button[data-a]").forEach(s=>{s.onclick=()=>{s.textContent=ke("pressKey");let r=a=>{a.preventDefault(),a.stopPropagation();let o=a.key.toLowerCase();if(o!=="escape"){for(let l of va)l.id!==s.dataset.a&&_a(n.settings,l.id)===o&&(n.settings.keys[l.id]=" ");n.settings.keys[s.dataset.a]=o}window.removeEventListener("keydown",r,!0),e(),Mh(n,e,t)};window.addEventListener("keydown",r,!0)}}),vt("k-reset").onclick=()=>{n.settings.keys={},e(),Mh(n,e,t)}}function kd(n,e,t){let i=Os("questlog"),s=hn.find(o=>!n.beats.includes(o.id)),r=xa(n.daily.date,e),a=hn.filter(o=>n.beats.includes(o.id));i.innerHTML=`<h2>${ke("journal")}</h2><div><b>${ke("mainStory")}:</b> ${s?`${ur[s.act-1]}. Next: ${St[s.scene].name} (${St[s.scene].regionName}).`:"Complete! Roam free."}</div>${Id(n.beats.length,hn.length)}<small>${n.beats.length}/${hn.length}</small>
  <h3>${ke("daily")}</h3><div class="row ${n.daily.done?"done":""}"><span>${n.daily.done?"\u2713 ":""}Score a silver medal in ${di[r.game]??r.game}</span><b>+${r.rewardCoins} \u{1FA99}</b></div>
  <h3>${ke("hunts")}</h3>`+ya.map(o=>{let l=ba(o,n),c=n.quests.includes(o.id);return`<div class="row ${c?"done":""}"><span>${c?"\u2713 ":""}${o.title}</span>${Id(l,o.need)}<small>${l}/${o.need}</small></div>`}).join("")+`<h3>${ke("album")} (${n.photos.length}/${Cd.length})</h3>`+Cd.map(o=>`<div class="row ${n.photos.includes(o.id)?"done":"todo"}"><span>${n.photos.includes(o.id)?"\u{1F4F8}":"\u25AB\uFE0F"} ${o.title}</span></div>`).join("")+`<h3>${ke("cards")} (${n.cards.length})</h3><div>${n.cards.length?n.cards.map(o=>`<span style="display:inline-block;margin:2px 6px 2px 0;padding:2px 8px;border:1px solid rgba(255,255,255,.3)">\u{1F0CF} ${o}</span>`).join(""):"<small>Finish scene challenges (blue beacons) and find secrets to collect cards.</small>"}</div>`+(Object.keys(n.trials).length?`<h3>${ke("trials")}</h3>`+Object.entries(n.trials).map(([o,l])=>`<div class="row"><span>${St[+o.replace("ch-","")]?.name??o}</span><b>${l}s</b></div>`).join(""):"")+`<h3>${ke("recap")}</h3>`+(a.length?a.map(o=>`<div style="margin:6px 0"><b>${o.speaker}:</b> <span style="opacity:.8">${o.lines[0]}</span></div>`).join(""):"<small>Nothing yet. Press E at a green beam.</small>"),vr(i,ke("close"),t),i.style.display="block"}function R0(n){let e=Os("stats-panel"),t=Object.values(n.medals).filter(r=>r===3).length,i=Object.values(n.medals).filter(r=>r===2).length,s=Object.values(n.medals).filter(r=>r===1).length;e.innerHTML=`<h2>${ke("stats")}</h2><div class="row"><span>Completion</span>${Id(qo(n),100)}<b>${qo(n)}%</b></div><div class="row"><span>Play time</span><b>${Math.floor(n.playSeconds/3600)}h ${Math.floor(n.playSeconds/60)%60}m</b></div><div class="row"><span>${ke("stars")}</span><b>${n.stars.length}/300</b></div><div class="row"><span>${ke("scenes")}</span><b>${n.visited.length}/100</b></div>
  <div class="row"><span>Medals</span><b>\u{1F947}${t} \u{1F948}${i} \u{1F949}${s}</b></div><div class="row"><span>${ke("coins")}</span><b>\u{1FA99} ${n.coins}</b></div><div class="row"><span>Challenges</span><b>${n.challenges.length}/100</b></div><div class="row"><span>Secrets</span><b>${n.secrets.length}/10</b></div><div class="row"><span>${ke("merry")} / ${ke("mischief")}</span><b>${n.merry} / ${n.mischief}</b></div>
  <h3>${ke("achievements")} (${n.achievements.length}/${br.length})</h3>`+br.map(r=>`<div class="row ${n.achievements.includes(r.id)?"done":"todo"}"><span>${n.achievements.includes(r.id)?"\u{1F3C6}":"\u{1F512}"} <b>${r.title}</b> \u2014 ${r.desc}</span></div>`).join(""),vr(e),e.style.display="block"}function C0(n,e,t,i){let s=Os("jukebox");s.innerHTML=`<h2>${ke("jukebox")}</h2>`+n.map(r=>`<div class="row ${r.unlocked?"":"todo"}"><span>${r.unlocked?"\u{1F3B5}":"\u{1F512}"} ${r.name}</span>${r.unlocked?`<button data-t="${r.id}">\u25B6</button>`:""}</div>`).join("")+'<div class="row"><button id="jb-stop">\u25A0 Stop and return to the world music</button></div>',vr(s,ke("back"),i),s.style.display="block",s.querySelectorAll("button[data-t]").forEach(r=>{r.onclick=()=>e(r.dataset.t)}),vt("jb-stop").onclick=t}function P0(n,e,t){let i=Os("arcade");i.innerHTML="<h2>\u{1F579} Minigame arcade</h2>"+n.map(([s,r])=>`<div class="row"><span>${r}</span><button data-g="${s}">Play</button></div>`).join(""),vr(i,ke("back"),t),i.style.display="block",i.querySelectorAll("button[data-g]").forEach(s=>{s.onclick=()=>e(s.dataset.g)})}var Sh=class{constructor(e,t=1200){this.max=t;this.pos=new Float32Array(t*3),this.col=new Float32Array(t*3),this.vel=new Float32Array(t*3),this.life=new Float32Array(t),this.grav=new Float32Array(t),this.pos.fill(-9999);let i=new Ct;i.setAttribute("position",new $t(this.pos,3)),i.setAttribute("color",new $t(this.col,3)),this.pts=new ci(i,new Ai({size:.45,vertexColors:!0,transparent:!0,depthWrite:!1,blending:hi,sizeAttenuation:!0})),this.pts.frustumCulled=!1,e.add(this.pts)}max;pts;pos;col;vel;life;grav;next=0;burst(e,t,i=24,s=6,r=9){let a=new Se(t);for(let o=0;o<i;o++){let l=this.next++%this.max,c=Math.random()*6.283,u=Math.random()*3.14-1.2,h=s*(.4+Math.random()*.8);this.pos.set([e.x,e.y,e.z],l*3),this.vel.set([Math.cos(c)*Math.cos(u)*h,Math.sin(u)*h+2,Math.sin(c)*Math.cos(u)*h],l*3),this.col.set([a.r*(.7+Math.random()*.5),a.g*(.7+Math.random()*.5),a.b*(.7+Math.random()*.5)],l*3),this.life[l]=.9+Math.random()*.8,this.grav[l]=r}}confetti(e,t=120){let i=[13111342,2849339,16765786,3829728,16732024,16777215];for(let s=0;s<t;s+=20)this.burst(e,i[s/20%i.length],20,9,7)}update(e){for(let t=0;t<this.max;t++){if(this.life[t]<=0)continue;this.life[t]-=e;let i=t*3;this.vel[i+1]-=this.grav[t]*e,this.pos[i]+=this.vel[i]*e,this.pos[i+1]+=this.vel[i+1]*e,this.pos[i+2]+=this.vel[i+2]*e,this.life[t]<=0&&(this.pos[i+1]=-9999)}this.pts.geometry.attributes.position.needsUpdate=!0,this.pts.geometry.attributes.color.needsUpdate=!0}};var I0=()=>[...document.querySelectorAll(".panel")].find(n=>n.style.display==="block")??null,L0=n=>[...n.querySelectorAll("button, select, input, [tabindex]")].filter(e=>!e.disabled&&e.offsetParent!==null);function D0(n){document.addEventListener("click",t=>{t.target.closest("button")&&n(8)},!0),addEventListener("keydown",t=>{let i=I0();if(!i)return;let s=L0(i);if(!s.length)return;let r=s.indexOf(document.activeElement);if(t.key==="ArrowDown"||t.key==="ArrowUp"){t.preventDefault(),t.stopImmediatePropagation();let a=(r+(t.key==="ArrowDown"?1:-1)+s.length)%s.length;s[a].focus()}else((t.key==="ArrowLeft"||t.key==="ArrowRight")&&document.activeElement?.tagName==="INPUT"&&document.activeElement.type==="range"||t.key==="ArrowLeft"||t.key==="ArrowRight")&&t.stopImmediatePropagation()},!0);let e=null;new MutationObserver(()=>{let t=I0();if(t&&!t.contains(document.activeElement)){e=document.activeElement??null;let i=L0(t);(i.find(s=>s.tagName==="BUTTON")??i[0])?.focus()}else!t&&e&&(e.blur?.(),e=null)}).observe(document.body,{subtree:!0,attributes:!0,attributeFilter:["style"]})}var wh=(n,e,t)=>window.dispatchEvent(new KeyboardEvent(n,{key:e,code:t??(e.length===1?"Key"+e.toUpperCase():e),bubbles:!0}));function mi(n,e,t,i,s=""){let r=document.createElement("button");r.className="tbtn "+e,r.textContent=n,s&&r.setAttribute("aria-label",s),r.addEventListener("pointerdown",o=>{o.preventDefault(),r.classList.add("on");try{r.setPointerCapture(o.pointerId)}catch{}t()});let a=o=>{o.preventDefault(),r.classList.remove("on"),i?.()};return r.addEventListener("pointerup",a),r.addEventListener("pointercancel",a),r.addEventListener("contextmenu",o=>o.preventDefault()),r}function Eh(n){return mh()||n||new URLSearchParams(location.search).has("mobile")}function k0(n){let e=document.createElement("div");e.id="mobile-ui",document.body.appendChild(e);let t=!1,i=document.createElement("div");i.className="joy";let s=document.createElement("div");s.className="joy-knob",i.appendChild(s),e.appendChild(i);let r=-1,a=56,o=(m,y,M,v)=>{let _=M-m,S=v-y,b=Math.hypot(_,S);b>a&&(_=_/b*a,S=S/b*a),s.style.transform=`translate(${_}px,${S}px)`;let E=Math.min(1,b/a),P=E<.12;n.touch.x=P?0:_/a,n.touch.y=P?0:S/a,n.touch.mag=P?0:E};i.addEventListener("pointerdown",m=>{m.preventDefault(),r=m.pointerId,i.setPointerCapture(m.pointerId);let y=i.getBoundingClientRect();i._c=[y.left+y.width/2,y.top+y.height/2],o(...i._c,m.clientX,m.clientY)}),i.addEventListener("pointermove",m=>{m.pointerId===r&&o(...i._c,m.clientX,m.clientY)});let l=m=>{m.pointerId===r&&(r=-1,s.style.transform="translate(0,0)",n.touch.x=n.touch.y=n.touch.mag=0)};i.addEventListener("pointerup",l),i.addEventListener("pointercancel",l);let c=document.createElement("div");c.className="actions",c.append(mi("JUMP","big",n.jump,n.jumpRelease),mi("E","act",n.interact,void 0,"Interact"),mi("DASH","sm",n.dash),mi("SNOW","sm",n.throwBall,void 0,"Throw snowball"),mi("BARK","sm",n.bark)),e.appendChild(c);let u=document.createElement("div");u.className="topbar",u.append(mi("MENU","chip",n.menu),mi("MAP","chip",n.map),mi("QUESTS","chip",n.quests),mi("PHOTO","chip",n.photo)),e.appendChild(u);let h=document.createElement("div");h.id="mgpad",document.body.appendChild(h);function d(m){if(h.innerHTML="",!t)return;let y=document.createElement("div"),M=document.createElement("div");y.className="padL",M.className="padR";let v=(S,b,E,P="")=>mi(S,"pad "+P,()=>wh("keydown",b,E),()=>wh("keyup",b,E));["stardash","slalom","catcher","balance","sort","rope"].includes(m)?y.append(v("\u25C0","ArrowLeft"),v("\u25B6","ArrowRight")):m==="dodge"?y.append(v("\u25B2","ArrowUp"),v("\u25BC","ArrowDown")):m==="carol"||m==="maze"?(y.append(v("\u25C0","ArrowLeft"),v("\u25BC","ArrowDown")),M.append(v("\u25B2","ArrowUp"),v("\u25B6","ArrowRight"))):["cookie","stacker","fishing","cocoa","reaction"].includes(m)?M.append(v(m==="fishing"||m==="cocoa"?"HOLD":"TAP"," ","Space","wide")):m==="wrap"&&(y.append(v("R","r","KeyR","red"),v("G","g","KeyG","grn")),M.append(v("Y","y","KeyY","yel"),v("B","b","KeyB","blu")));let _=document.createElement("div");_.className="padM",_.append(mi("START","chip",()=>wh("keydown","Enter","Enter")),mi("QUIT","chip red",()=>wh("keydown","Escape","Escape"))),h.append(y,_,M),h.style.display="flex",e.style.display="none"}function f(){h.style.display="none",h.innerHTML="",t&&(e.style.display="block")}let p=document.createElement("div");p.id="rotate",p.innerHTML='<div><b>Rotate your phone</b><br>Landscape gives the best view.<br><button id="rot-go">Play anyway</button></div>',document.body.appendChild(p),p.querySelector("button").addEventListener("click",()=>p.classList.add("dismissed"));for(let m of["gesturestart","gesturechange","gestureend"])document.addEventListener(m,y=>y.preventDefault());document.addEventListener("touchmove",m=>{t&&!m.target.closest(".panel")&&m.preventDefault()},{passive:!1});let x=0;document.addEventListener("touchend",m=>{let y=Date.now();t&&y-x<350&&!m.target.closest("input,select,.panel")&&m.preventDefault(),x=y},{passive:!1}),document.addEventListener("contextmenu",m=>{t&&m.preventDefault()});function g(m){t=m,document.body.classList.toggle("mobile",m),e.style.display=m?"block":"none",m||(n.touch.x=n.touch.y=n.touch.mag=0,f())}return g(!1),{setEnabled:g,showMgPad:d,hideMgPad:f,get enabled(){return t}}}var Nd={red:13111342,blue:3108832,gold:15251747,green:2857546,pink:16736162,purple:9325526,black:1776420},tn=(n,e=.95,t={})=>{let i=new ut({color:n,roughness:Math.min(e,.62),...t}),s=e>=.5?fr():null;return s&&(i.bumpMap=s,i.bumpScale=1.1),i},K1=new qt({color:731666,side:yn});function Q1(n,e=1.045){let t=new fe(n.geometry,K1);return t.scale.setScalar(e),t.name="outline",n.add(t),n}function Ze(n,e,t,i,s=!1){let r=new fe(n,e);return r.castShadow=!0,i&&r.position.set(...i),s&&Q1(r),t?.add(r),r}function eM(n,e=20){return new ao(n.map(([t,i])=>new Be(t,i)),e)}function xs(n,e,t,i,s){let r=new Qn(new Tt(.09,.32,4),t,i),a=new Kt;for(let o=0;o<i;o++)s(o,a),a.updateMatrix(),r.setMatrixAt(o,a.matrix);return r.castShadow=!1,n.add(r),r}var Ot=(()=>{let n=7;return()=>(n=n*16807%2147483647,n/2147483647)})();function N0(n=1){let e=F=>Math.max(5,Math.round(F*Math.min(2.5,.7+.3*Math.pow(Math.max(n,.05),.7)))),t=F=>Math.max(0,Math.round(F*n)),i=new Ne,s=tn(6210122),r=tn(4168247),a=tn(11986314),o=tn(15317370,.7),l=tn(1325594,.6),c=tn(16769357,.3,{emissive:16769357,emissiveIntensity:.5}),u=tn(16777215,.4),h=tn(13111342,.8),d=new Ne;i.add(d);let f=Ze(eM([[.01,0],[.62,.05],[.95,.5],[.9,1],[.62,1.55],[.4,1.8],[.01,1.85]],e(24)),s,d,[0,.55,0],!0);f.scale.set(.68,1.06,.74),Ze(new Je(.62,16,12),a,f,[0,.65,.5]).scale.set(1,1.15,.5),xs(f,new Tt(.09,.3,4),r,t(90),(F,k)=>{let J=Ot()*6.283,z=.15+Ot()*1.5,K=(z<.5?.62+z/.5*.33:z<1?.95-(z-.5)*.1:.9-(z-1)*.5)+.02;k.position.set(Math.cos(J)*K,z,Math.sin(J)*K),k.rotation.set(Math.sin(J)*1.2,0,-Math.cos(J)*1.2),k.scale.setScalar(.7+Ot()*.8)});let x=new Ne;x.position.set(0,2.55,.05),d.add(x);let g=Ze(new Je(.78,e(24),e(18)),s,x,[0,0,0],!0);g.scale.set(1,.95,.95),xs(g,new Tt(.09,.3,4),r,t(60),(F,k)=>{let J=Ot()*6.283,z=.2+Ot()*1.1;k.position.set(Math.cos(J)*Math.sin(z)*.78,Math.cos(z)*.74,Math.sin(J)*Math.sin(z)*.74),k.lookAt(k.position.clone().multiplyScalar(2)),k.rotateX(Math.PI/2),k.scale.setScalar(.8+Ot()*.7)}),Ze(new Je(.34,14,10),a,x,[0,-.2,.62]).scale.set(1.15,.8,.85),Ze(new Je(.12,10,8),l,x,[0,-.06,.92]).scale.set(1.3,.9,1);let M=[-1,1].map(F=>{let k=new Ne;k.position.set(.58*F,.5,0);let J=Ze(new Tt(.28,.95,8),s,k,[.12*F,.35,0],!0);J.rotation.z=-.5*F;let z=Ze(new Tt(.17,.7,8),o,k,[.09*F,.32,.07]);return z.rotation.z=-.5*F,x.add(k),k}),v=[-1,1].map(F=>{let k=Ze(new Je(.2,14,10),c,x,[.3*F,.1,.62]);k.scale.set(1.1,.85,.6);let J=Ze(new Je(.075,10,8),tn(7998733,.4),k,[.02*F,-.01,.78]),z=Ze(new Je(.215,14,10,0,6.283,0,Math.PI/2),s,k,[0,.02,.05]);z.rotation.x=.35;let K=Ze(new gn(.42,.11,.12),l,x,[.3*F,.38,.64]);return{sc:k,lid:z,brow:K,pupil:J,s:F}}),_=new fe(new Yt(.2,.035,6,14,Math.PI),l);_.position.set(0,-.38,.72),x.add(_);let S=Ze(new Tt(.04,.12,5),u,x,[.1,-.42,.74]);S.rotation.x=Math.PI;let b=[-1,1].map(F=>{let k=new Ne;k.position.set(.66*F,2,0),d.add(k),Ze(new xn(.17,.5,4,8),s,k,[.1*F,-.35,0],!0);let J=new Ne;J.position.set(.1*F,-.75,0),k.add(J),Ze(new xn(.15,.45,4,8),s,J,[0,-.3,0],!0);let z=Ze(new Je(.18,10,8),r,J,[0,-.68,0]);for(let K=-1;K<=1;K++){let Ee=Ze(new xn(.045,.15,3,6),r,z,[K*.09,-.15,.03]);if(Ee.rotation.z=K*.25,n>=3){let V=Ze(new Tt(.03,.12,4),u,z,[K*.11,-.3,.04]);V.rotation.z=Math.PI+K*.25}}return{sh:k,el:J,s:F}}),E=[-1,1].map(F=>{let k=new Ne;k.position.set(.26*F,.7,0),d.add(k),Ze(new xn(.2,.4,4,8),s,k,[0,-.3,0],!0);let J=Ze(new Je(.28,12,8),r,k,[0,-.68,.1]);J.scale.set(.95,.5,1.45);for(let z=-1;z<=1;z++)Ze(new Je(.07,6,5),tn(16051408),J,[z*.14,0,.62]);return{hip:k,s:F}}),P=Ze(new Yt(.5,.17,10,20),h,d,[0,2.08,0]);P.rotation.x=Math.PI/2;for(let F=0;F<8;F++){let k=Ze(new gn(.1,.36,.3),u,P,[0,0,0]),J=F/8*6.283;k.position.set(Math.cos(J)*.66,Math.sin(J)*.66,0),k.rotation.z=J}let A=[0,1].map(F=>{let k=new Ne;k.position.set(.5-F*.3,1.85,-.5);let J=Ze(new gn(.28,.6,.08),h,k,[0,-.3,0]),z=new Ne;return z.position.y=-.6,k.add(z),Ze(new gn(.28,.55,.08),F?u:h,z,[0,-.28,0]),d.add(k),{p:k,seg2:z}});if(n>=3){xs(d,new Tt(.1,.38,4),s,t(18),(F,k)=>{let J=Ot()*6.283;k.position.set(Math.cos(J)*.74,2.1+Ot()*.25,Math.sin(J)*.74),k.rotation.set(Math.sin(J)*1.3,0,-Math.cos(J)*1.3),k.scale.setScalar(.9+Ot()*.7)});for(let F=0;F<7;F++){let k=Ze(new gn(.05,.07,.03),u,x,[-.18+F*.06,-.36+Math.abs(F-3)*.015,.73]);k.visible=!0}M.forEach(F=>xs(F,new Tt(.05,.2,3),r,t(10),(k,J)=>{J.position.set((Ot()-.5)*.3,.1+Ot()*.5,-.1-Ot()*.1),J.rotation.set(-1.2,0,0)})),A.forEach(F=>{for(let k=0;k<6;k++)Ze(new gn(.035,.18,.03),h,F.seg2,[-.12+k*.048,-.62,0])}),xs(f,new Tt(.07,.22,3),a,t(14),(F,k)=>{k.position.set((Ot()-.5)*.7,.4+Ot()*.8,.88-Math.abs(Ot()-.5)*.2),k.rotation.set(1.2,0,0)})}let U=new fe(new Wi(.95,20),new qt({color:0,transparent:!0,opacity:.25,depthWrite:!1}));U.rotation.x=-Math.PI/2,U.position.y=.04,i.add(U);let B=!1,D=3,H=0,W=null,Q=0,Y=0;return{group:i,setColor(F,k){k==="rainbow"?B=!0:(B=!1,h.color.setHex(Nd[k]??Nd.red))},setHat(F){W&&x.remove(W),W=F,F&&(F.position.set(0,.3,0),x.add(F))},update(F){B&&h.color.setHSL(F.t*.2%1,.85,.52),Q+=(F.merry-Q)*Math.min(1,F.dt*2);let k=Math.max(0,Math.min(1,Q/40)),J=Math.min(1,F.speed/9);Y+=F.dt*(4+F.speed*.9);let z=Y,K=!F.grounded;d.position.y=K?0:Math.abs(Math.sin(z))*.1*J+Math.sin(F.t*2)*.02,d.rotation.x=K?Math.max(-.35,Math.min(.35,-F.vy*.02)):J*.12,d.rotation.z=Math.sin(z)*.05*J,x.rotation.y=F.talking?Math.sin(F.t*8)*.12:Math.sin(F.t*.7)*.15*(1-J),x.rotation.x=-J*.1+(F.talking?Math.sin(F.t*12)*.05:0),E.forEach(V=>{V.hip.rotation.x=K?V.s*.5-.2:Math.sin(z+(V.s>0?0:Math.PI))*.9*J}),b.forEach(V=>{let ue=Math.sin(z+(V.s>0?Math.PI:0))*.7*J;F.glide?(V.sh.rotation.set(0,0,V.s*-1.4),V.el.rotation.set(0,0,V.s*-.2)):F.wave>0&&V.s<0?(V.sh.rotation.set(0,0,-2.4+Math.sin(F.t*14)*.3),V.el.rotation.set(0,0,Math.sin(F.t*14)*.5)):(V.sh.rotation.set(ue,0,V.s*(.2+(K?.9:0)+(F.dash?.6:0))),V.el.rotation.set(-.3-J*.5,0,0))}),D-=F.dt,D<=0&&(H=.14,D=2+Math.random()*3),H=Math.max(0,H-F.dt);let Ee=H>0?1:.35-k*.3;v.forEach(V=>{V.brow.rotation.z=V.s*(.45-k*.55),V.brow.position.y=.38+k*.07,V.lid.rotation.x=.35+Ee*.9,V.pupil.scale.setScalar(1+k*.3)}),_.rotation.z=k>.35?0:Math.PI,_.position.y=k>.35?-.3:-.4,_.scale.set(1+k*.5,1+k*.2,1),S.visible=k<.35,M.forEach((V,ue)=>{V.rotation.z=(ue?-1:1)*(.1+(K?.4:0)+Math.sin(F.t*1.3+ue)*.04)*-1,V.rotation.x=K?-.3:0}),A.forEach((V,ue)=>{let Ae=F.speed*.045+(K?.4:0);V.p.rotation.x=Ae+Math.sin(F.t*6+ue)*.1*(.3+J),V.seg2.rotation.x=Ae*.8+Math.sin(F.t*7+ue*2)*.2*(.3+J),V.p.rotation.z=Math.sin(F.t*3+ue)*.1}),d.scale.setScalar(1+Math.sin(F.t*1.8)*.01),U.material.opacity=K?.12:.28,U.scale.setScalar(K?.8:1)}}}function U0(n=1){let e=z=>Math.max(5,Math.round(z*Math.min(2.5,.7+.3*Math.pow(Math.max(n,.05),.7)))),t=z=>Math.max(0,Math.round(z*n)),i=new Ne,s=tn(14262619),r=tn(16180157),a=tn(8014370),o=tn(1839624,.5),l=tn(16743059,.6),c=tn(2849339,.5),u=tn(16765786,.25,{metalness:.6,emissive:16765786,emissiveIntensity:.2}),h=1,d=new Ne;i.add(d),d.position.y=1.15*h;let f=Ze(new xn(.42*h,.8*h,8,14),s,d,[0,0,0],!0);f.rotation.x=Math.PI/2,Ze(new Je(.46*h,14,10),r,d,[0,-.05,.42*h]).scale.set(.9,.95,.8),Ze(new Je(.3*h,12,8),a,d,[.25*h,.22*h,-.1*h]).scale.set(1,.4,1.4),xs(d,new Tt(.09,.3,4),s,t(55),(z,K)=>{let Ee=Ot()*6.283,V=(Ot()-.5)*1.1;K.position.set(Math.cos(Ee)*.42*h,Math.sin(Ee)*.42*h,V),K.rotation.set(0,0,Ee-Math.PI/2),K.scale.setScalar(.5+Ot()*.5)});let g=new Ne;g.position.set(0,.35*h,.62*h),d.add(g);let m=new Ne;m.position.set(0,.28*h,.25*h),g.add(m),Ze(new Je(.4*h,e(18),e(14)),s,m,[0,0,0],!0);let y=Ze(new xn(.17*h,.22*h,6,10),r,m,[0,-.1*h,.38*h]);y.rotation.x=Math.PI/2;let M=Ze(new Je(.1*h,10,8),o,m,[0,-.01*h,.66*h]);M.scale.set(1.3,.9,1),Ze(new Je(.025,6,5),tn(16777215,.1),M,[-.03,.04,.08]);let v=new Ne;v.position.set(0,-.2*h,.3*h),m.add(v);let _=Ze(new xn(.1*h,.2*h,5,8),r,v,[0,-.02,.15*h]);_.rotation.x=Math.PI/2;let S=Ze(new xn(.055*h,.12*h,4,6),l,v,[0,0,.2*h]);S.rotation.x=Math.PI/2,S.visible=!1;let b=[-1,1].map(z=>{let K=Ze(new Je(.11*h,12,10),tn(16777215,.2),m,[.18*h*z,.1*h,.32*h]),Ee=Ze(new Je(.075*h,10,8),o,K,[0,0,.05]);Ze(new Je(.022,6,5),tn(16777215,.1),Ee,[.025,.03,.06]);let V=Ze(new Je(.115*h,12,8,0,6.283,0,Math.PI/2),s,K,[0,.01,0]);V.rotation.x=-.9;let ue=Ze(new Je(.06*h,8,6),a,m,[.18*h*z,.24*h,.32*h]);return ue.scale.set(1.4,.5,.8),{lid:V,brow:ue,s:z}}),E=[-1,1].map(z=>{let K=new Ne;return K.position.set(.3*h*z,.28*h,0),m.add(K),Ze(new xn(.14*h,.34*h,5,8),a,K,[.08*h*z,-.18*h,0],!0).scale.set(.6,1,1.2),{p:K,s:z}}),P=Ze(new Yt(.31*h,.055*h,8,18),c,g,[0,0,0]);P.rotation.x=Math.PI/2-.4;let A=Ze(new cn(.07*h,.07*h,.02,12),u,d,[0,-.1*h,.78*h]);A.rotation.x=Math.PI/2;let U=[[-1,1],[1,1],[-1,-1],[1,-1]].map(([z,K])=>{let Ee=new Ne;Ee.position.set(.26*h*z,-.25*h,.5*h*K),d.add(Ee),Ze(new xn(.115*h,.5*h,5,8),s,Ee,[0,-.3*h,0],!0);let V=Ze(new Je(.16*h,10,8),r,Ee,[0,-.62*h,.04*h]);V.scale.set(.9,.55,1.25);for(let ue=-1;ue<=1;ue++)Ze(new Je(.025,5,4),o,V,[ue*.06,0,.18]);return{hip:Ee,front:K>0,sx:z,sz:K}}),B=new Ne;B.position.set(0,.2*h,-.8*h),d.add(B);let D=[],H=B;for(let z=0;z<4;z++){let K=new Ne;K.position.y=z?.2*h:0,H.add(K),Ze(new xn((.09-z*.012)*h,.2*h,4,6),z===3?r:s,K,[0,.1*h,0]),D.push(K),H=K}if(n>=3){for(let z of[-1,1])for(let K=0;K<3;K++){let Ee=Ze(new cn(.004,.002,.42,4),tn(16777215,.3),m,[.14*z,-.12-K*.025,.58]);Ee.rotation.set(.1*(K-1),0,Math.PI/2-z*(.15+K*.12)),Ee.position.x+=.18*z}U.forEach(z=>{for(let K=-1;K<=1;K++){let Ee=Ze(new Tt(.018,.07,4),tn(2760208),z.hip,[K*.06,-.68,.2]);Ee.rotation.x=Math.PI/2+.3}});for(let z=0;z<8;z++){let K=z/8*6.283;Ze(new Je(.018,5,4),u,P,[Math.cos(K)*.31,Math.sin(K)*.31,0])}xs(d,new Tt(.08,.3,4),r,t(12),(z,K)=>{let Ee=(Ot()-.5)*2.4;K.position.set(Math.sin(Ee)*.4,-.1-Ot()*.3,.7+Math.cos(Ee)*.1),K.rotation.set(2.2,0,0),K.scale.setScalar(.8+Ot()*.6)}),xs(D[3],new Tt(.05,.22,4),r,t(5),(z,K)=>{let Ee=Ot()*6.283;K.position.set(Math.cos(Ee)*.06,.12+Ot()*.2,Math.sin(Ee)*.06),K.rotation.set(Math.sin(Ee),0,-Math.cos(Ee))}),E.forEach(z=>xs(z.p,new Tt(.05,.2,3),a,t(6),(K,Ee)=>{Ee.position.set(.05*z.s+(Ot()-.5)*.12,-.3-Ot()*.25,-.1),Ee.rotation.set(-1.2,0,0)}))}let W=new fe(new Wi(.8,20),new qt({color:0,transparent:!0,opacity:.25,depthWrite:!1}));W.rotation.x=-Math.PI/2,W.position.y=.04,W.scale.set(.9,1.4,1),i.add(W);let Q=2,Y=0,F=0,k=0,J=!1;return{group:i,setColor(z,K){K==="rainbow"?J=!0:(J=!1,c.color.setHex(Nd[K]??2849339))},update(z){J&&c.color.setHSL(z.t*.25%1,.85,.5);let K=Math.min(1,z.speed/8);F+=z.dt*(5+z.speed*.9);let Ee=z.speed<.5&&z.grounded;k+=((Ee?1:0)-k)*Math.min(1,z.dt*3);let V=z.merry>20||z.wave>0;d.position.y=(1.15+(z.grounded?Math.abs(Math.sin(F))*.07*K:0)-k*.28)*h,d.rotation.x=-k*.5+(z.grounded?0:Math.max(-.4,Math.min(.4,-z.vy*.025))),U.forEach(Le=>{let me=Le.sx*Le.sz>0?0:Math.PI,Ke=Math.sin(F+me)*.95*K;Le.hip.rotation.x=z.grounded?(Le.front,Ke*(1-k)+(Le.front?0:k*1.1)):Le.front?-.7:.7}),g.rotation.x=-.2+k*.35+(z.talking?Math.sin(z.t*10)*.05:0),m.rotation.y=Math.sin(z.t*.8)*.2*k,m.rotation.x=z.glide?.2:0;let ue=Ee||z.speed>12;v.rotation.x=ue?.25+Math.sin(z.t*14)*.12:z.wave>0?.5+Math.sin(z.t*20)*.3:.02,S.visible=ue||z.wave>0,S.position.y=-.04-(ue?.04+Math.sin(z.t*14)*.02:0);let Ae=V?14:Ee?6:3;D.forEach((Le,me)=>{Le.rotation.z=Math.sin(z.t*Ae-me*.7)*(.25+me*.12)*(V?1.6:1),Le.rotation.x=me===0?-.9+K*.5:-.12}),E.forEach(Le=>{Le.p.rotation.z=Le.s*(.5+K*.5+(z.grounded?0:.6))+Math.sin(F*1.2+Le.s)*.12*K,Le.p.rotation.x=-K*.3}),Q-=z.dt,Q<=0&&(Y=.12,Q=2+Math.random()*3),Y=Math.max(0,Y-z.dt),b.forEach(Le=>{Le.lid.rotation.x=Y>0?.4:-.9-(V?.2:0),Le.brow.position.y=(.24+(V?.04:0)+Math.sin(z.t*3)*.004)*h}),W.material.opacity=z.grounded?.28:.12}}}var _t=n=>document.getElementById(n),bi=_t("game");Km();if(!bi.getContext("webgl2"))throw _t("title").innerHTML="<h1>WebGL 2 is needed</h1><p>This game draws in 3D with WebGL 2, which this browser or device has switched off or does not support. Try updating your browser, turning on hardware acceleration, or opening the page in Safari (iOS 15+), Chrome, Edge or Firefox.</p>",new Error("WebGL2 unavailable");var vA=matchMedia("(pointer:coarse)").matches,Lt=gr(pa()?.settings.graphics),_A=!Lt.shadows;{let n=_t("gfx");n.innerHTML=Go.map(e=>`<option value="${e}" ${e===Lt.id?"selected":""}>${ms[e].label}${e===bd?" (default)":""}</option>`).join(""),n.onchange=()=>{let e=pa()??xr();e.settings.graphics=n.value,_d(e),location.reload()}}h0();var Bh=g0(),vi=new ih({canvas:bi,antialias:Lt.aa,powerPreference:"high-performance"}),gi=Math.min(devicePixelRatio,Lt.pr);vi.setPixelRatio(gi);vi.shadowMap.enabled=Lt.shadows;vi.shadowMap.type=dc;bi.addEventListener("webglcontextlost",n=>{n.preventDefault(),df=!0});bi.addEventListener("webglcontextrestored",()=>{df=!1,an.rebuild(),pt("Graphics restored")});vi.toneMapping=ar;vi.toneMappingExposure=1.05;var Bt=new Ja;Bt.background=new Se(1318991);Bt.fog=new Ya(2767994,.003);var Mn=new Nn(60,1,.5,Lt.far),bg=new ho(14214911,10123896,1.55);Bt.add(bg);var ii=new po(16769712,2.1);ii.position.set(-80,120,60);ii.castShadow=Lt.shadows;ii.shadow.radius=4;ii.shadow.bias=-4e-4;ii.shadow.normalBias=.6;ii.shadow.mapSize.set(Lt.shadowSize,Lt.shadowSize);Object.assign(ii.shadow.camera,{left:-90,right:90,top:90,bottom:-90,near:1,far:400});ii.shadow.bias=-4e-4;Bt.add(ii,ii.target);var Rr=new lh(vi);Rr.addPass(new ch(Bt,Mn));var oM=new ha(new Be(512,512),Lt.bloom,.6,.85);Lt.bloom>0&&Rr.addPass(oM);var af=km(Lt.outline?.16:0);Lt.bloom>0&&Rr.addPass(af);Rr.addPass(new hh);function Ca(){let n=innerWidth,e=innerHeight;vi.setPixelRatio(gi),vi.setSize(n,e,!1),Rr.setSize(n,e),af.uniforms.res.value.set(n*gi,e*gi),Mn.aspect=n/e,Mn.updateProjectionMatrix()}addEventListener("resize",Ca);addEventListener("orientationchange",()=>setTimeout(Ca,250));window.visualViewport?.addEventListener("resize",Ca);Ca();var ki=new yh(Bt,bg,ii,Lt.particles);{let n=new Ct,e=[];for(let t=0;t<700;t++){let i=Math.random()*6.28,s=Math.random()*1.2;e.push(Math.cos(i)*Math.cos(s)*700,Math.sin(s)*700+40,Math.sin(i)*Math.cos(s)*700)}n.setAttribute("position",new rt(e,3)),window.__stars=new ci(n,new Ai({color:16777215,size:2,fog:!1,transparent:!0})),Bt.add(window.__stars)}var of=Lt.snow,Hh=new Float32Array(of*3);for(let n=0;n<of;n++)Hh[n*3]=(Math.random()-.5)*(Lt.id==="super"?170:120),Hh[n*3+1]=Math.random()*60,Hh[n*3+2]=(Math.random()-.5)*120;var lf=new Ct;lf.setAttribute("position",new $t(Hh,3));var vg=new ci(lf,new Ai({color:16777215,size:.35,transparent:!0,opacity:.85,depthWrite:!1}));Bt.add(vg);var el=[],_g=new Je(.25,6,5),lM=new qt({color:16777215,transparent:!0,opacity:.8}),an=new gh(Bt);an.gfx=Lt;var cf=new xh(vi,()=>({chunks:an.chunks.size,pending:an.pending.length,pr:gi.toFixed(2),gfx:Lt.id,errors:0})),nl=N0(Lt.sprite),hf=U0(Lt.sprite),wa=nl.group,nn=hf.group;Bt.add(wa,nn);function uf(n){nl.setHat?.(null);let e=new ut({color:13111342}),t=new ut({color:16765786,emissive:16765786,emissiveIntensity:.5}),i=new Ne;if(n==="cap"){let s=new fe(new Tt(.6,1.2,10),e);s.position.set(0,3.2,0),s.rotation.z=.25;let r=new fe(new Je(.17,8,6),new ut({color:16777215}));r.position.set(-.25,3.75,0),i.add(s,r)}else if(n==="topper"){let s=new fe(new cn(.4,.4,.8,12),new ut({color:1118498}));s.position.y=3.2;let r=new fe(new cn(.75,.75,.08,14),s.material);r.position.y=2.8,i.add(s,r)}else if(n==="antlers"){let s=new ut({color:9067051});for(let r of[-1,1]){let a=new fe(new cn(.05,.08,.9,6),s);a.position.set(.4*r,3.1,0),a.rotation.z=-.5*r;let o=new fe(new cn(.04,.06,.5,6),s);o.position.set(.65*r,3.35,0),o.rotation.z=-1.1*r,i.add(a,o)}}else if(n==="crown"){let s=new fe(new Yt(.5,.09,6,14),t);s.position.y=3,s.rotation.x=Math.PI/2,i.add(s);for(let r=0;r<5;r++){let a=new fe(new Tt(.1,.3,5),t),o=r/5*6.28;a.position.set(Math.cos(o)*.5,3.2,Math.sin(o)*.5),i.add(a)}}else if(n==="halo"){let s=new fe(new Yt(.6,.06,6,20),t);s.position.y=3.5,s.rotation.x=Math.PI/2,s.name="halo",i.add(s)}else return;i.children.forEach(s=>{s.position.y-=2.9}),nl.setHat?.(i)}var G=pa()??xr(),Pr=!1,yi=!1,Pn=!1,un=!1,bs=!1,Sr=!1,Vs=new Set,cM=n=>`star-${Math.floor(n/3)}-${n%3}`,jh=()=>{Vs.clear(),G.stars.forEach(n=>Vs.add(cM(n))),G.secrets.forEach(n=>Vs.add(n))};jh();var df=!1,sn=new Set,ne=new I(...G.pos),ft=new I,An=0,Rn=!1,Ni=0,xi=0,Ws=.35,Xs=12,ug=-1,jo=0,zs=0,Ch=2,wr=0,Tr=0,Ma=1,Hs=0,Od=0,dg=0,Mr=1,Cn=0,Bd=0,Hd=0,Ph=0,zd=0,Gs=0,il=0,Ih="",zh=[],Ar=[],Gh=new Ne;Bt.add(Gh);var fg=-1,Mg=[],Kd=!1,Qd=null,sl=0,pg=["none","sepia(.7) contrast(1.1)","grayscale(1) contrast(1.2)","saturate(1.7) contrast(1.05)","blur(0.6px) brightness(1.15) saturate(1.2)"],Lh=0;function hM(n){n.traverse(e=>{let t=e;t.geometry&&t.geometry.dispose();let i=t.material;i&&(Array.isArray(i)?i:[i]).forEach(s=>s.dispose())})}var Ta=16.7,Dh=0,Gd=0;function uM(){let n=G.settings.batterySaver?33.3:16.7;Gd+=1e3,Pr&&Gd>6e4&&!Dh&&(Dh=Ta),Ta>n*1.3&&gi>.5?(gi=Math.max(.5,gi-.1),Ca()):Ta<n*.85&&gi<Lt.pr&&(gi=Math.min(Lt.pr,gi+.05),Ca()),Dh&&Gd>24e4&&Ta>Dh*1.45&&gi<=.7&&!G.settings.batterySaver&&(G.settings.batterySaver=!0,pt("Your device is running hot: Battery saver (30 fps) is on"),Ht())}function ff(){let n=G.settings;E0(n.lang),Pg(),Mn.fov=n.fov,Mn.updateProjectionMatrix(),ge.setVolume(n.volume),_t("dialog").style.fontSize=n.subtitle+"px",document.body.classList.toggle("reduced",n.reducedMotion);let e=document.body.classList;e.toggle("hc",n.highContrast),e.toggle("lefty",n.leftHanded);for(let t of["protan","deutan","tritan"])e.toggle("cb-"+t,n.colorblind===t);document.body.style.setProperty("--ts",String(n.touchScale)),document.body.style.setProperty("--to",String(n.touchOpacity))}var Zh=(n=15)=>{try{navigator.vibrate?.(n)}catch{}};D0(Zh);function pt(n){Zh(10),Mg.push(n),Kd||Sg()}function Sg(){let n=Mg.shift();if(!n){Kd=!1,_t("toast").style.opacity="0";return}Kd=!0;let e=_t("toast");e.textContent=n,e.style.opacity="1",setTimeout(Sg,2e3)}function Ht(){G.pos=[ne.x,ne.y,ne.z],_d(G)}addEventListener("pagehide",()=>{Pr&&Ht()});document.addEventListener("visibilitychange",()=>{document.hidden&&Pr&&Ht()});var dM=n=>_a(G.settings,n),fM=n=>{let e=()=>wg();n==="options"?Ld(G,ff,t=>{G=t,jh(),Ht(),sessionStorage.setItem("autocont","1"),location.reload()},e):n==="arcade"?P0(Object.entries(di),t=>{let i=St.find(s=>s.minigame===t);i&&(pi(),yi=!1,tu(i,{id:"arcade-"+t}))},e):n==="shop"?Dd(G,mM,e):n==="keys"?Mh(G,()=>{Ht()},e):n==="journal"?kd(G,Object.keys(di),e):n==="jukebox"?C0(["square","forest","peak","lake","village","cave","market","meadow"].map(t=>({id:t,name:t[0].toUpperCase()+t.slice(1)+" theme",unlocked:!0})),t=>ge.setBiome(t),()=>ge.setBiome(Eg),e):n==="diag"&&(pi(),yi=!1,cf.toggle())};function pM(){let n=[],e=hn.find(i=>!G.beats.includes(i.id));e?n.push(`Story: go to ${St[e.scene].name} (${St[e.scene].regionName}). Follow the gold beam.`):n.push("Story complete! Collect every Glimmer Star.");let t=hr(ne.x,ne.z);if(t){let i=G.stars.filter(s=>Math.floor(s/3)===t.id).length;i<3?n.push(`Here: find ${3-i} more Glimmer Star${3-i>1?"s":""} (press B and Jax sniffs one out).`):No(t)&&!G.challenges.includes("ch-"+t.id)?n.push("Here: try the blue challenge beacon for coins and a card."):t.minigame!=="none"&&(G.medals["mg-"+t.id]??0)<3?n.push(`Here: beat the ${di[t.minigame]} for a better medal.`):n.push("This scene is done. Try the next one!")}if(bf()){let i=xa($o(),Object.keys(di)).game,s=St.find(r=>r.minigame===i);n.splice(1,0,`Daily: play ${di[i]}${s?" at "+s.name:""} for +10 coins.`)}return n.push(`You have ${G.coins} coins. Esc \u2192 Shop for hats and scarves.`),n.slice(0,3)}function wg(){pi(),A0(G,{onChange:ff,onGfx:n=>{G.settings.graphics=n,Ht(),sessionStorage.setItem("autocont","1"),location.reload()},onReset:()=>{G=xr(),jh(),Ht(),location.reload()},onHat:n=>{G.hat=n,uf(n),Ht()},onResume:()=>{pi(),yi=!1},next:pM,open:fM})}function mM(n){let e=yr.find(t=>t.id===n);if(!e)return"Unknown item";if(!G.settings.unlockAll&&!G.owned.includes(n)){if(G.coins<e.price)return`Need ${e.price-G.coins} more coins`;G.coins-=e.price,G.owned.push(n)}return e.kind==="hat"?(G.hat=e.value,uf(e.value)):e.kind==="scarf"?(G.outfit.scarf=e.value,nl.setColor?.("scarf",e.value)):(G.outfit.collar=e.value,hf.setColor?.("collar",e.value)),ge.sfx("win"),Ht(),`Equipped ${e.name}`}function pf(n,e){let t=Math.round(n*Vn().coin);G.coins+=t,pt(`+${t} coins${e?` \xB7 new card: ${e}`:""}`),e&&!G.cards.includes(e)&&G.cards.push(e),Ht()}var Di={speed:1,jump:1,gravity:1,glide:1,dashCd:1,wind:0,coin:1,reveal:1,sled:1,desc:""},gM=[{...Di,wind:1,sled:1.2,desc:"Gusting winds shove you around. Sleds fly here."},{...Di,glide:1.8,desc:"Tall trees: you glide much longer."},{...Di,speed:.88,jump:1.22,desc:"Sticky sugar: slower, but extra bouncy."},{...Di,coin:1.25,desc:"Festival crowds tip well: +25% coins."},{...Di,dashCd:.45,desc:"Gear-powered: your dash recharges twice as fast."},{...Di,sled:1.5,desc:"Slippery ice and the fastest sleds in the Hollow."},{...Di,glide:2.4,desc:"Warm updrafts: glide almost forever."},{...Di,gravity:.62,desc:"Cloud Docks: low gravity. Jump far!"},{...Di,reveal:1.9,desc:"Dark caves: Jax sniffs out secrets from much farther away."},{...Di,speed:1.12,desc:"Thin air: you run faster."}],ef=0,Vn=()=>gM[ef]??Di,Vh=0,kh=0,Nh=0,Zo=0,Eg="square",Ki=!1,Vd=0,es=new Sh(Bt),Tg={scene:Bt,pos:ne,save:()=>G,toast:pt,persist:Ht,sfx:n=>ge.sfx(n),world:an,camera:Mn,particles:es,jaxPos:()=>nn.position,npcPositions:()=>Ar.map(n=>n.mesh.position),night:()=>ki.night,reward:pf},Ra=new fe(new cn(.7,.7,160,12,1,!0),new qt({color:16765786,transparent:!0,opacity:.38,depthWrite:!1,blending:hi,side:Xn,fog:!1}));Ra.visible=!1;Ra.renderOrder=5;Bt.add(Ra);var Er=new fe(new Yt(2.6,.18,8,28),new qt({color:16765786,transparent:!0,opacity:.7,depthWrite:!1,fog:!1}));Er.rotation.x=Math.PI/2;Er.visible=!1;Bt.add(Er);function xM(){if(!G.tutorial.includes("talk")&&!G.tutorial.includes("all")&&Ar.length){let t=null,i=1e9;for(let s of Ar){let r=s.mesh.position.distanceTo(ne);r<i&&(i=r,t=s)}if(t)return t.mesh.position}let n=hn.find(t=>!G.beats.includes(t.id));if(!n)return null;let e=St[n.scene];for(let t of an.chunks.values())for(let i of t.items)if(i.kind==="story"&&i.scene.id===e.id)return i.pos;return new I(e.gx*oe+oe/2,je(e.gx*oe+oe/2,e.gz*oe+oe/2),e.gz*oe+oe/2)}var vs=new vh(Tg),mg=new Oo(Bt,90,14211296,2.4,3.6,.32),gg=new Oo(Bt,30,16777215,.55,1.1,.4),Wh=new ir(16747050,0,38,1.6);Bt.add(Wh);var Wd=0,Xd=0;function yM(n,e,t){if(yd.value=Math.floor(Cn*12)/12,Dm(ki.night),af.uniforms.time.value=Cn%100,Wd-=n,Wd<=0){Wd=.28;for(let r of an.chunks.values())r.chimney&&Math.abs(r.scene.gx-Math.floor(ne.x/oe))<=1&&Math.abs(r.scene.gz-Math.floor(ne.z/oe))<=1&&mg.emit(r.chimney.x,r.chimney.y,r.chimney.z,.5,.2)}if(Xd-=n,Xd<=0&&e&&t<6&&e.weather!=="clear"){Xd=2.4;let r=new I(Math.sin(Ni),0,Math.cos(Ni));gg.emit(ne.x+r.x*.9,ne.y+2.7,ne.z+r.z*.9,r.x*.9,r.z*.9)}mg.update(n),gg.update(n);let i=e?an.chunks.get(e.id)?.hearth:void 0,s=i?Math.hypot(i.x-ne.x,i.z-ne.z):1e9;i&&s<42?(Wh.position.set(i.x,i.y+3,i.z),Wh.intensity=(1-s/42)*(28+Math.sin(Cn*11)*5+Math.sin(Cn*23)*3),ge.crackle(n,1-s/42)):Wh.intensity=0}function bM(n){let e="rest:"+n.scene.id,t=!G.npcStage[e];G.npcStage[e]=1,ki.setTime(.52),ft.set(0,0,0),Gs=2.4,es.confetti(ne),t&&(G.merry+=1,G.coins+=2),Qi("Cozy fire",["You sit by the crackling fire. Jax curls up against your boots.","Hot cocoa, warm light, falling snow. The whole sky turns to golden hour.",t?"Rested and happy: +1 Merry, +2 coins.":"It is just as cozy the second time."]),Ht()}var Uh=0,$d=0,Ko=[{id:"move",text:n=>n?"Drag the left stick to walk around":"Walk with W A S D or the arrow keys",done:()=>ft.length()>2},{id:"look",text:n=>n?"Drag on the right side of the screen to look around":"Hold the mouse button and drag to look around",done:()=>Math.abs(xi-Ag)>.6},{id:"jump",text:n=>n?"Tap JUMP, and tap again in the air for a double jump":"Press Space to jump. Press again in the air to double jump",done:()=>!Rn},{id:"talk",text:n=>n?"Walk up to the glowing Wobbler and tap E to chat":"Follow the gold beam to a character and press E to chat",done:()=>G.talked>0},{id:"star",text:n=>n?"Grab a Glimmer Star (they float and sparkle). Walk into one":"Find a floating Glimmer Star and walk into it. Press B to have Jax sniff one out",done:()=>G.stars.length>0},{id:"game",text:n=>n?"Walk to a glowing minigame pad and tap E to play":"Walk to a glowing minigame pad and press E to play",done:()=>Object.keys(G.bestMG).length>0},{id:"map",text:n=>n?"Tap MAP to see where you are":"Press M to open the map, Tab for your journal",done:()=>Sr}],Ag=0,Zi=null;function vM(){let n=G.tutorial;if(n.includes("all")){Zi?.remove(),Zi=null;return}Zi||(Zi=document.createElement("div"),Zi.id="coach",document.body.appendChild(Zi),Ag=xi);let e=Eh(G.settings.touchControls);for(let s of Ko)!n.includes(s.id)&&s.done()&&(n.push(s.id),ge.sfx("star"),Ht());let t=Ko.find(s=>!n.includes(s.id)),i=Ko.filter(s=>n.includes(s.id)).length;if(!t){n.push("all"),pf(5),pt("Tutorial complete! You know the basics."),Zi.remove(),Zi=null;return}Zi.style.display=Pn||un||yi||bs?"none":"block",Zi.innerHTML=`<small>Getting started ${i+1}/${Ko.length}</small><b>${t.text(e)}</b><span class="skip">[Y] skip tutorial</span><div class="bar"><i style="width:${i/Ko.length*100}%"></i></div>`}function Rg(){let n=hn.find(c=>!G.beats.includes(c.id));if(!n)return;let e=St.find(c=>c.id===n.scene);if(!e)return;let t=e.gx*oe+oe/2,i=e.gz*oe+oe/2,s=t-ne.x,r=i-ne.z,a=Math.atan2(s,-r)- -xi,l=["north","north-east","east","south-east","south","south-west","west","north-west"][(Math.round(Math.atan2(s,-r)/(Math.PI/4))+8)%8];pt(`Hint: the story continues at ${e.name}, about ${Math.round(Math.hypot(s,r))}m ${l}`)}var _M=[{id:"m-3v",who:"kermit",when:()=>G.visited.length>=3,item:"scarf:blue",lines:["Hi-ho! Three scenes already? Take this blue scarf, a gift from the Hollow.","Wear it from the shop menu (Esc, then Shop)."]},{id:"m-10s",who:"rudolph",when:()=>G.stars.length>=10,item:"hat:beanie",lines:["Ten Glimmer Stars! That calls for a hat. A striped beanie, warm and a bit ridiculous."]},{id:"m-10v",who:"rugby",when:()=>G.visited.length>=10,item:"collar:red",lines:["Ten scenes! Jax deserves a collar. Red suits dogs who bark at weather."]},{id:"m-30s",who:"sam",when:()=>G.stars.length>=30,coins:20,lines:["Thirty stars. Somebody is sparkling. Here are 20 coins for the shop."]},{id:"m-5c",who:"emmet",when:()=>G.challenges.length>=5,coins:15,lines:["Five challenges won! A washtub bass and 15 coins for you."]},{id:"m-25v",who:"hermey",when:()=>G.visited.length>=25,item:"scarf:gold",lines:["A quarter of the Hollow explored. A gold scarf, because you deserve a little shine."]},{id:"m-3x",who:"bleep",when:()=>G.secrets.length>=3,item:"scarf:green",lines:["BLEEP. Three secrets found. Reward: green scarf. BLEEP."]},{id:"m-50v",who:"scrooge",when:()=>G.visited.length>=50,item:"hat:chef",lines:["Fifty scenes... humbug. Fine. Impressive. Have a chef hat. Do not tell anyone I said so."]},{id:"m-100s",who:"ralphie",when:()=>G.stars.length>=100,item:"hat:flower",lines:["A hundred stars! A flower crown is not a BB gun, but it is close."]},{id:"m-75v",who:"yukon",when:()=>G.visited.length>=75,coins:50,lines:["Seventy-five scenes! Found gold at last: 50 coins. Bumbles bounce, friend!"]}],qd=0,xg=G.playSeconds+240,Yd=G.playSeconds-999;function MM(n){if(qd+=n,qd<1||un||Pn||yi||bs||!Pr||(qd=0,G.playSeconds-Yd<20))return;let e=_M.find(t=>!G.npcStage[t.id]&&t.when());if(e){G.npcStage[e.id]=1,Yd=G.playSeconds;let t=Li.find(s=>s.id===e.who),i=[];if(e.item&&!G.owned.includes(e.item)){G.owned.push(e.item);let s=yr.find(r=>r.id===e.item);i.push(`New item unlocked: ${s?.name??e.item}.`)}e.coins&&(G.coins+=e.coins,i.push(`+${e.coins} coins.`)),es.confetti(ne),ge.sfx("achieve"),Qi(t?.name??"A friend",[...e.lines,...i]),Ht();return}if(G.playSeconds>xg){let t=Li.filter(s=>!G.npcStage["met:"+s.id]),i=t[Math.floor(Math.random()*t.length)];xg=G.playSeconds+240,Yd=G.playSeconds,i&&(G.npcStage["met:"+i.id]=1,G.coins+=2,es.confetti(ne),ge.sfx("win"),Qi(i.name,[i.line,`(${i.name} pops by from ${i.show} and leaves 2 coins. ${Li.length-t.length+1}/${Li.length} guests met.)`]),Ht())}}var Qo=[!1,!1,!1,!1];function SM(){let n={x:0,y:0,jump:!1,act:!1,dash:!1,throw:!1},e=navigator.getGamepads?.().find(s=>s);if(!e)return n;let t=s=>Math.abs(s)<.18?0:s;n.x=t(e.axes[0]??0),n.y=-t(e.axes[1]??0);let i=[0,2,1,3].map(s=>!!e.buttons[s]?.pressed);return n.jump=i[0]&&!Qo[0],n.act=i[1]&&!Qo[1],n.dash=i[2]&&!Qo[2],n.throw=i[3]&&!Qo[3],Qo=i,xi+=t(e.axes[2]??0)*.04,Ws=Math.max(.05,Math.min(1.2,Ws+t(e.axes[3]??0)*.03)),n}function wM(){un?eu():Pn||xf()}function EM(){let n=hr(ne.x,ne.z);if(!n)return;ge.sfx("click"),Hs=0;let e=_0(Tg,n.id);vs.shoot()?pt("Perfect shot!"):e.length?pt(`Photographed: ${e.join(", ")}`):pt("Click! (nothing special in frame)"),Ht()}function TM(){let n=hr(ne.x,ne.z);if(!Ki&&!(n&&["lake","peak","forest","meadow"].includes(n.biome)))return pt("Sleds need snowy slopes");Ki=!Ki,pt(Ki?"Sled on! Slide downhill.":"Sled off")}function AM(n){n.taken=!0,n.mesh.visible=!1,G.secrets.includes(n.id)||(G.secrets.push(n.id),pf(10),es.confetti(ne),ge.sfx("achieve"),pt("You found a hidden secret!"),Cr()),Vs.add(n.id)}addEventListener("keydown",n=>{let e=n.key.toLowerCase();if(sn.add(e),e==="f3"){n.preventDefault(),cf.toggle();return}if(!Pr||document.getElementById("keys")?.style.display==="block")return;if(e.length===1&&(Ih=(Ih+e).slice(-6),Ih.endsWith("jax")&&(pt("Jax does a happy spin! (secret: +2 Merry)"),G.merry+=2,Gs=2,ge.sfx("bark"),Ih="")),un&&(e==="e"||e===" "||e==="enter"||e===dM("interact"))){eu();return}if(e==="escape"){if(Pn){Ng();return}if(d0()){pi(),yi=!1;return}yi=!yi,yi?wg():pi();return}if(e==="y"&&!G.tutorial.includes("all")&&!un&&(G.tutorial.push("all"),pt("Tutorial skipped"),Ht()),Pn)return;if(bs&&e==="enter"){EM();return}let t=va.find(i=>_a(G.settings,i.id)===e)?.id;t==="interact"&&xf(),t==="photo"&&(bs=!bs,_t("hud").style.display=bs?"none":"block",["compass","minimap","fps"].forEach(i=>_t(i).style.display=bs?"none":"block")),t==="filter"&&(Lh=(Lh+1)%pg.length,bi.style.filter=pg[Lh],pt(["Filter: none","Filter: storybook sepia","Filter: noir","Filter: vivid","Filter: dreamy"][Lh])),t==="map"&&Jh(),t==="music"&&(ge.toggle(),pt("Music toggled")),t==="time"&&(ki.setTime(ki.night>.5?.3:.75),pt("Time skipped")),t==="journal"&&(n.preventDefault(),document.getElementById("questlog")?.style.display==="block"?pi():kd(G,Object.keys(di),()=>pi())),t==="stats"&&(document.getElementById("stats-panel")?.style.display==="block"?pi():R0(G)),t==="help"&&(document.getElementById("controls")?.style.display==="block"?pi():p0()),t==="dash"&&Tr<=0&&!un&&(wr=.22,Tr=1.1*Vn().dashCd,ge.sfx("dash")),t==="throw"&&il<=0&&!un&&yf(),t==="bark"&&kg(),t==="wave"&&(Gs=1.4,pt("Grumble waves. Grudgingly.")),t==="sled"&&TM(),t==="hint"&&(Rg(),Vh=6),t==="jump"&&(n.preventDefault(),zs=.15),e===" "&&t!=="jump"&&n.preventDefault()});addEventListener("keyup",n=>sn.delete(n.key.toLowerCase()));var mf=!1,$h=-1,tf=0,nf=0;bi.addEventListener("pointerdown",n=>{mf=!0,$h=n.pointerId,tf=n.clientX,nf=n.clientY;try{bi.setPointerCapture(n.pointerId)}catch{}});var Cg=n=>{n.pointerId===$h&&(mf=!1,$h=-1)};bi.addEventListener("pointerup",Cg);bi.addEventListener("pointercancel",Cg);bi.addEventListener("pointermove",n=>{if(!mf||n.pointerId!==$h)return;let e=n.clientX-tf,t=n.clientY-nf;tf=n.clientX,nf=n.clientY;let i=G.settings,s=n.pointerType==="touch"?1.5:1;xi-=e*.005*i.sensitivity*s,Ws=Math.max(-.1,Math.min(1.25,Ws+t*.004*i.sensitivity*s*(i.invertY?-1:1)))});bi.addEventListener("wheel",n=>{Xs=Math.max(5,Math.min(26,Xs+Math.sign(n.deltaY)*1.5))},{passive:!0});var Ea={x:0,y:0,mag:0},Kh=k0({touch:Ea,interact:()=>{un?eu():Pn||xf()},jump:()=>{zs=.15,sn.add(" ")},jumpRelease:()=>{sn.delete(" ")},dash:()=>{Tr<=0&&!un&&!Pn&&(wr=.22,Tr=1.1*Vn().dashCd,ge.sfx("dash"))},throwBall:()=>{il<=0&&!un&&!Pn&&yf()},bark:()=>{Pn||kg()},menu:()=>window.dispatchEvent(new KeyboardEvent("keydown",{key:"Escape"})),map:()=>{Pn||Jh()},quests:()=>{document.getElementById("questlog")?.style.display==="block"?pi():f0(G)},photo:()=>window.dispatchEvent(new KeyboardEvent("keydown",{key:"p"}))}),Pg=()=>{let n=Eh(G.settings.touchControls);Kh.setEnabled(n),n&&(Xs=Math.max(Xs,13))};Pg();{let n=document.createElement("button");n.textContent="\u26F6",n.title="Fullscreen",n.style.cssText="position:fixed;top:56px;right:152px;z-index:3;font-size:16px;padding:2px 10px;opacity:.7",n.onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen(),document.documentElement.requestFullscreen||(n.style.display="none"),document.body.appendChild(n)}function RM(){let n=G.stars.length,e=hr(ne.x,ne.z),t=St.length,i=Math.floor(G.playSeconds/60),s=Math.floor(G.playSeconds%60);_t("stats").textContent=`\u2605 ${n}/${t*3}   \u25CF ${G.coins}   Scenes ${G.visited.length}/${t}   \u23F1 ${i}:${String(s).padStart(2,"0")}`;{let o=e?G.stars.filter(l=>Math.floor(l/3)===e.id).length:0;_t("region").textContent=e?`${e.regionName} \u2014 ${e.name}  \xB7  \u2605 ${o}/3 ${No(e)&&G.challenges.includes("ch-"+e.id)?"\xB7 \u2714 challenge":""}`:"Beyond the Hollow"}let r=hn.find(o=>!G.beats.includes(o.id));_t("quest").textContent=r?`${ur[r.act-1]} \u2192 head to ${St[r.scene].name} (${St[r.scene].regionName})`:"Story complete! Collect every Glimmer Star.",_t("meter").textContent=`Merry ${G.merry} \xB7 Mischief ${G.mischief}`;let a=sl>0&&Qd?Qd:r?new I(St[r.scene].gx*oe+oe/2,0,St[r.scene].gz*oe+oe/2):null;if(a){let o=a.x-ne.x,l=a.z-ne.z,c=Math.atan2(o,-l)-xi+Math.PI,u=["\u2B06","\u2197","\u27A1","\u2198","\u2B07","\u2199","\u2B05","\u2196"],h=(Math.round((c%6.283+6.283)%6.283/(Math.PI/4))+4)%8;Bh.compass.textContent=`${u[h]} ${Math.round(Math.hypot(o,l))} m ${sl>0?"(Jax sniffs a star)":""}`;{let d=document.getElementById("navarrow");d||(d=document.createElement("div"),d.id="navarrow",d.innerHTML="<i>\u25B2</i><small></small>",document.body.appendChild(d)),d.style.display=Pn||bs||yi?"none":"block",d.firstElementChild.style.transform=`rotate(${((c-Math.PI)*180/Math.PI).toFixed(0)}deg)`,d.lastElementChild.textContent=`${Math.round(Math.hypot(o,l))} m`}}else Bh.compass.textContent="\u2714 No objective";x0(Bh.minimap,ne.x,ne.z,-Ni+Math.PI,G,a?{x:a.x,z:a.z}:null)}var Qh=[],rl=0,Xh="",Pa=0,Ia="",La=null,CM={Narrator:"\u{1F4D6}",Grumble:"\u{1F620}",Jax:"\u{1F415}",Result:"\u{1F3C5}","Mayor Wobblesworth":"\u{1F3A9}",Gull:"\u{1F426}","The Trees":"\u{1F332}","Fox Fiddler":"\u{1F98A}",Choir:"\u{1F3B6}"};_t("dialog").addEventListener("pointerdown",n=>{n.preventDefault(),un&&eu()});function Qi(n,e){Xh=n,Qh=e,rl=0,un=!0,Ig()}function Ig(){_t("dialog").style.display="block",Ia=Qh[rl],Pa=0,ge.sfx("talk"),gf()}function gf(){let n=G.settings.reducedMotion?Ia:Ia.slice(0,Math.floor(Pa));_t("dialog").innerHTML=`<b>${CM[Xh]??(Xh.startsWith("Wobbler")?"\u{1F9E2}":"\u{1F4AC}")} ${Xh}</b><br>${n.replace(/\n/g,"<br>")}<small>[E] ${rl+1<Qh.length?"continue":"close"}</small>`}function eu(){if(Pa<Ia.length&&!G.settings.reducedMotion){Pa=Ia.length,gf();return}if(rl++,ge.sfx("click"),rl>=Qh.length){un=!1,_t("dialog").style.display="none";let n=La;La=null,n?.()}else Ig()}function Cr(){let n=!1;for(let e of o0(G,G.achievements))G.achievements.push(e.id),pt(`\u{1F3C6} ${e.title}: ${e.desc}`),ge.sfx("achieve"),n=!0;for(let e of ya)!G.quests.includes(e.id)&&ba(e,G)>=e.need&&(G.quests.push(e.id),G.merry+=e.reward,pt(`Quest done: ${e.title} (+${e.reward} Merry)`),ge.sfx("win"),n=!0);n&&Ht()}function Lg(n){n.taken=!0,n.mesh.visible=!1;let[,e,t]=n.id.split("-");G.stars.push(parseInt(e)*3+parseInt(t)),Vs.add(n.id),ge.sfx("star"),es.burst(n.mesh.position,16765786,22),Zh(25);let i=G.stars.filter(s=>Math.floor(s/3)===n.scene.id).length;pt(i===3?`All 3 stars in ${n.scene.name}!`:`Glimmer Star ${i}/3 here`),Cr(),Ht()}function PM(n){let e=_h(n);G.cards.includes(e)||(G.cards.push(e),pt(`New card: ${e}`))}function xf(){if(vs.active?.type==="hotcold"&&vs.dig())return;let n=Dg(5),e=an.nearest(ne,7);if(n&&(!e||n.mesh.position.distanceTo(ne)<e.pos.distanceTo(ne))){G.talked++,Qi(n.name,n.line.split(`

`)),Cr();return}if(!e){let t=hn.find(i=>!G.beats.includes(i.id));return pt(t?`Nothing to use here. Follow the gold beam to ${St[t.scene].name}, or look for glowing pads and stars.`:"Nothing to use here. Look for glowing pads, stars and blue challenge beacons.")}if(e.kind==="star"){Lg(e);return}if(e.kind==="secret"){AM(e);return}if(e.kind==="hearth"){bM(e);return}if(e.kind==="challenge"){vs.active?vs.cancel("Challenge cancelled"):vs.start(e.scene);return}if(e.kind==="story"){e.scene.focus==="story"&&PM(e.scene.id);let t=hn.find(i=>i.scene===e.scene.id&&!G.beats.includes(i.id));if(t){let i=hn.filter(s=>s.scene<t.scene&&!G.beats.includes(s.id));if(i.length>2){Qi("Narrator",[`Not yet, Grumble. The story still has ${i.length} earlier chapters to visit.`,ur[i[0].act-1]+" awaits."]);return}La=()=>{G.beats.push(t.id),G.mischief+=t.mischief??0,G.merry+=t.merry??0,t.id==="feast"&&IM(),Cr(),Ht()},Qi(t.speaker,t.lines)}else Qi("Narrator",[e.scene.rhyme,`${e.scene.name}: ${e.scene.hook}`]);return}tu(e.scene,e)}function IM(){G.finished=!0;let n=Im(G.mischief,G.merry);G.secrets.length>=8&&G.challenges.length>=20?n={title:"The Secret Keeper",text:"Grumble has found every hidden corner of the Hollow, and the Wobblers have named a lantern after him. He pretends not to cry."}:G.mischief>=20&&(n={title:"The Mischief Maker",text:"Grumble pranked the feast so thoroughly that it became tradition. The Wobblers cheer. Jax hides."}),G.ngPlus++,pt("New Game+ unlocked: replay the story from the pause menu journal!"),setTimeout(()=>Qi(`ENDING: ${n.title}`,[n.text,`Merry ${G.merry}, Mischief ${G.mischief}. Keep exploring: stars and minigames remain!`]),400),La=()=>{m0(G),setTimeout(()=>{confirm("Start New Game+? You keep coins, cards, outfits and secrets; the story restarts with more Merry needed.")&&(G.beats=[],G.mischief=0,G.merry=0,G.finished=!1,G.tutorial=["move","jump","interact","map"],Ht(),pt("New Game+ "+G.ngPlus+" begins!"))},1500)}}function Dg(n){let e=null,t=n;for(let i of Ar){let s=i.mesh.position.distanceTo(ne);s<t&&(t=s,e=i)}return e}function kg(){ge.sfx("bark"),an.revealSecrets(ne,55*Vn().reveal)&&pt("Jax sniffs... something is hidden nearby!"),Gs=0;let n=null,e=1e9;for(let t of an.chunks.values())for(let i of t.items)if(i.kind==="star"&&!i.taken){let s=i.pos.distanceTo(ne);s<e&&(e=s,n=i.pos)}n?(Qd=n.clone(),sl=8,pt("Jax sniffs out a Glimmer Star!")):pt("Jax finds no stars nearby.")}function yf(){il=.35,ge.sfx("throw");let n=new fe(_g,new ut({color:16777215}));n.scale.setScalar(1.6),n.position.copy(ne).add(new I(0,2.2,0)),Bt.add(n);let e=new I(Math.sin(Ni),.35,Math.cos(Ni)).normalize();zh.push({m:n,v:e.multiplyScalar(26),life:2})}function Ng(){Yh(),Kh.hideMgPad(),cancelAnimationFrame(qh),_s?.stop(),_s=null,_t("mg").style.display="none",Pn=!1,sn.clear(),pt("Left the minigame")}var _s=null,qh=0,$s={};for(let n of["lanterns","snowball","whack","pop","lights","slide","chimes","match","ttt","rhyme"])$s[n]=["Mouse click","Tap the screen"];for(let n of["cookie","stacker","fishing","cocoa","reaction"])$s[n]=["Space bar","TAP / HOLD button"];for(let n of["stardash","slalom","catcher","balance","sort","rope"])$s[n]=["\u2190 \u2192 or A D","\u25C0 \u25B6 buttons"];$s.dodge=["\u2191 \u2193 or W S","\u25B2 \u25BC buttons"];$s.carol=$s.maze=["Arrow keys or WASD","Arrow buttons"];$s.wrap=["R G Y B keys","Colour buttons"];var Aa=!1,bf=()=>{let n=$o();return G.daily.date!==n&&(G.daily={date:n,done:!1}),!G.daily.done},Ug=null,sf=null,tl=null,rf=0;function Yh(){sf?.remove(),sf=null,document.getElementById("mgcount")?.remove(),clearTimeout(rf),tl&&(removeEventListener("keydown",tl),tl=null)}async function tu(n,e,t=!1){let{MINIGAMES:i}=await Promise.resolve().then(()=>(Fd(),Ud)),s=i[n.minigame];if(!s)return;Ug={sc:n,it:e},Pn=!0,Kh.showMgPad(n.minigame),_t("mg").style.display="flex",_t("mgtext").textContent=s.title,Yh();let r=_t("mgc"),a=r.getContext("2d");a.fillStyle="#16224f",a.fillRect(0,0,r.width,r.height);let o=Eh(G.settings.touchControls),l=$s[n.minigame]??["Keyboard","On-screen buttons"],c=G.bestMG[e.id]??0,u=G.medals[e.id]??0,h=s.thresholds,d=Object.keys(di),f=bf()&&xa($o(),d).game===n.minigame,p=!1;Aa=!1;let x=document.createElement("div");x.id="mgcard",sf=x,x.innerHTML=`<h2>${s.title}</h2><p class="goal">${s.intro}</p><div class="row"><span>Controls</span><b>${o?l[1]:l[0]}</b></div><div class="row"><span>Medals</span><b>\u{1F949} ${h[0]} \xB7 \u{1F948} ${h[1]} \xB7 \u{1F947} ${h[2]}</b></div>${f?'<div class="row daily"><span>\u2B50 Daily challenge</span><b>+10 coins for any medal</b></div>':""}<div class="row"><span>Mode</span><button id="mg-mode" class="tinted">Normal</button></div><div class="row"><span>Your best</span><b>${c?c+" "+["","\u{1F949}","\u{1F948}","\u{1F947}"][u]:"not played yet"}</b></div><button id="mg-go">${t?"Play again":"Start"} ${o?"":"(Enter)"}</button><button id="mg-leave" class="plain">Leave (Esc)</button>`,_t("mg").appendChild(x);let g=()=>{Yh();let y=document.createElement("div");y.id="mgcount",_t("mg").appendChild(y);let M=3,v=()=>{Pn&&(M>0?(y.textContent=String(M),ge.sfx("click"),M--,rf=window.setTimeout(v,650)):(y.textContent="GO!",ge.sfx("star"),rf=window.setTimeout(()=>y.remove(),450),m()))};v()},m=()=>{sn.clear(),_s=s.run(a,r.width,r.height,n.difficulty+(p?2:0),sn,v=>LM(s.id,s.thresholds,v,e.id));let y=performance.now(),M=v=>{if(!_s)return;let _=Math.min(.05,(v-y)/1e3);y=v,_s.update(_),_s?.draw(),qh=requestAnimationFrame(M)};qh=requestAnimationFrame(M)};tl=y=>{(y.key==="Enter"||y.key===" ")&&(y.preventDefault(),g())},addEventListener("keydown",tl),_t("mg-mode").onclick=()=>{p=!p,Aa=p,_t("mg-mode").textContent=p?"Hard \xB7 tougher, 2\xD7 coins":"Normal",_t("mg-mode").className=p?"destructive":"tinted"},_t("mg-go").onclick=g,_t("mg-leave").onclick=()=>Ng(),r.onclick=y=>{let M=r.getBoundingClientRect();_s?.click?.((y.clientX-M.left)*r.width/M.width,(y.clientY-M.top)*r.height/M.height)}}window.__mg=n=>{let e=St.find(t=>t.minigame===n);e&&tu(e,{id:"dbg-"+n})};function LM(n,e,t,i){Yh(),Kh.hideMgPad(),cancelAnimationFrame(qh),_s?.stop(),_s=null,_t("mg").style.display="none",Pn=!1,sn.clear();let s=Ym(t,e),r=Aa?G.hard:G.medals,a=r[i]??0,o=0;s>a&&(r[i]=s,G.merry+=(s-a)*2,o=Math.round((s-a)*(Aa?6:3)*Vn().coin),G.coins+=o,es.confetti(ne));let l="";{let p=parseInt(i.split("-")[1]),x=St[p];x&&s>=1&&bf()&&xa($o(),Object.keys(di)).game===x.minigame&&(G.daily.done=!0,G.coins+=10,o+=10,l=" Daily challenge complete! +10 coins.")}if(s===3&&!Aa){let p=parseInt(i.split("-")[1]);if(!Number.isNaN(p)){let x=_h(p);G.cards.includes(x)||(G.cards.push(x),pt(`New card: ${x}`))}}let c=Aa?"hard:"+i:i,u=G.bestMG[c]??0,h=t>u;h&&(G.bestMG[c]=t),ge.sfx(s?"win":"miss");let d=s>=3?"You have the top medal here!":`Need ${e[Math.min(2,s)]} for the ${["bronze","silver","gold"][s]} medal.`;Qi("Result",[`Score ${t}${h?" (new personal best!)":` (best ${u})`}. ${["No medal. Try again!","Bronze medal!","Silver medal!","GOLD medal!"][s]} ${d}`,o?`+${o} coins (total ${G.coins}).${l} Spend them in the shop (Esc \u2192 Shop).`:"Medals pay coins the first time you earn them."]);let f=Ug;La=()=>{f&&tu(f.sc,f.it,!0)},Cr(),Ht()}function Jh(){let n=document.getElementById("map");n||(n=document.createElement("canvas"),n.id="map",n.width=1024,n.height=1024,n.style.cssText="position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);border:4px solid #ffd35a;border-radius:12px;z-index:4;display:none;cursor:pointer;width:min(92vmin,880px);height:min(92vmin,880px)",document.body.appendChild(n),n.onclick=t=>{let i=n.getBoundingClientRect(),s=Math.floor((t.clientX-i.left)/i.width*10),r=Math.floor((t.clientY-i.top)/i.height*10),a=St.find(o=>o.gx===s&&o.gz===r);if(a&&(G.settings.unlockAll||G.visited.includes(a.id))){let o=s*oe+oe/2,l=r*oe+oe/2-4;ne.set(o,je(o,l)+1,l),An=0,ft.set(0,0,0),nn.position.set(o-2,ne.y,l-2),ge.sfx("win"),es.confetti(ne),bi.animate([{filter:"brightness(3)"},{filter:"brightness(1)"}],{duration:450}),pt(`Chimney-pipe to ${a.name}`),Jh()}else pt(a?"Visit this scene on foot first to unlock fast travel. Follow the gold rings for a speed boost!":"Nothing there")}),Sr=!Sr,n.style.display=Sr?"block":"none";let e=document.getElementById("mapclose");if(e||(e=document.createElement("button"),e.id="mapclose",e.textContent="Close map  \xB7  tap a visited scene to travel there",e.style.cssText="position:fixed;left:50%;bottom:calc(10px + env(safe-area-inset-bottom));transform:translateX(-50%);z-index:5;display:none",e.onclick=()=>Jh(),document.body.appendChild(e)),e.style.display=Sr?"block":"none",Sr){let t=hn.find(r=>!G.beats.includes(r.id)),i=t?{x:St[t.scene].gx*oe+oe/2,z:St[t.scene].gz*oe+oe/2}:null,s=()=>{Sr&&(y0(n,ne.x,ne.z,G,Ni,i),requestAnimationFrame(s))};s()}}var Jd=0,Sa=new I,Fh=new I,Oh=performance.now(),yg=!1,jd=0;function Fg(n){if(requestAnimationFrame(Fg),document.hidden||df){Oh=n;return}if(G.settings.batterySaver&&n-Oh<30)return;let e=(n-Oh)/1e3,t=Math.min(.05,e);if(Oh=n,cf.frame(e*1e3),Ta=Ta*.96+e*1e3*.04,!Pr){Mn.position.set(70+Math.sin(n/6e3)*60,40,40),Mn.lookAt(70,18,120),an.update(70,70,Vs),ki.update(t,Mn.position,"peak",0,!1),Lt.bloom>0?Rr.render():vi.render(Bt,Mn);return}if(Ph+=e,zd++,Ph>1){let p=zd/Ph;Bh.fps.textContent=`${p.toFixed(0)} fps`,Ph=0,zd=0,uM()}let i=G.settings,s=i.reducedMotion;if(un&&Pa<Ia.length&&!s&&(Pa+=t*55,gf()),!yi&&!Pn){Cn+=t,G.playSeconds+=t,Bd+=t,Hd+=t,Tr-=t,il-=t,zs-=t,Gs=Math.max(0,Gs-t),sl-=t;let p=hr(ne.x,ne.z),x=p?.biome??"peak";if(un)ft.x*=.85,ft.z*=.85;else{let _=SM();_.jump&&(zs=.15),_.act&&wM(),_.dash&&Tr<=0&&(wr=.22,Tr=1.1*Vn().dashCd,ge.sfx("dash")),_.throw&&il<=0&&yf();let S=_.y+(sn.has("w")||sn.has("arrowup")?1:0)-(sn.has("s")||sn.has("arrowdown")?1:0)-Ea.y,b=_.x+(sn.has("d")||sn.has("arrowright")?1:0)-(sn.has("a")||sn.has("arrowleft")?1:0)+Ea.x,P=(sn.has("shift")?17:9)*(Zo>0?1.6:1)*Vn().speed;Ea.mag>0&&(P*=Ea.mag>.9?1.45:Math.max(.4,Ea.mag));let A=(je(ne.x+1,ne.z)-je(ne.x-1,ne.z))/2+(je(ne.x,ne.z+1)-je(ne.x,ne.z-1))/2,U=x==="lake"||Ki,B=U?5:22;if(S||b){Fh.set(b,0,-S).normalize();let D=Math.atan2(Fh.x,-Fh.z)+xi,H=Math.sin(D),W=-Math.cos(D),Q=-(H*(je(ne.x+1,ne.z)-je(ne.x-1,ne.z))/2+W*(je(ne.x,ne.z+1)-je(ne.x,ne.z-1))/2);P*=Math.max(.55,Math.min(1.25,1+Q*.18)),ft.x+=(H*P-ft.x)*Math.min(1,B*t),ft.z+=(W*P-ft.z)*Math.min(1,B*t),Ni=Math.atan2(ft.x,ft.z)}else{let D=Rn?U?.6:12:1.5;ft.x-=ft.x*Math.min(1,D*t),ft.z-=ft.z*Math.min(1,D*t)}if(Math.abs(A)>1.1&&Rn){let D=(je(ne.x+1,ne.z)-je(ne.x-1,ne.z))/2,H=(je(ne.x,ne.z+1)-je(ne.x,ne.z-1))/2;ft.x-=D*6*t,ft.z-=H*6*t}if(wr>0&&(wr-=t,ft.x+=Math.sin(Ni)*60*t*10,ft.z+=Math.cos(Ni)*60*t*10,An=Math.max(An,0)),Rn?(jo=.12,Ma=Math.min(1,Ma+t*.8),Ch=2):jo-=t,zs>0&&(jo>0||Ch>0)){if(jo>0)An=13*Vn().jump,jo=0,Ch=1;else{An=12*Vn().jump,Ch--;for(let D=0;D<6;D++)Zd(ne)}zs=0,Rn=!1,Mr=1.35,ge.sfx("jump")}sn.has(" ")&&!Rn&&An<0&&Ma>0&&(An=Math.max(An,-3.2),Ma=Math.max(0,Ma-t*.35/Vn().glide))}if(Ki){let _=(je(ne.x+1,ne.z)-je(ne.x-1,ne.z))/2,S=(je(ne.x,ne.z+1)-je(ne.x,ne.z-1))/2;ft.x-=_*14*Vn().sled*t,ft.z-=S*14*Vn().sled*t}ne.x+=ft.x*t,ne.z+=ft.z*t;{let _=an.resolve(ne,.9);if(_){let S=ft.x*_.nx+ft.z*_.nz;S<0&&(ft.x-=_.nx*S,ft.z-=_.nz*S),Vd-=t,!Rn&&An<2&&zs>0&&Vd<=0&&(An=12,ft.x+=_.nx*8,ft.z+=_.nz*8,zs=0,Vd=.25,ge.sfx("jump"),pt("Wall jump!"))}}ne.x=Math.max(2,Math.min(fa-2,ne.x)),ne.z=Math.max(2,Math.min(fa-2,ne.z)),An-=32*Vn().gravity*t,ne.y+=An*t;let g=je(ne.x,ne.z);yg=Rn,ne.y<=g?(!yg&&An<-12&&(Hs=Math.min(.5,-An*.015),ge.sfx("land"),Mr=.7),ne.y=g,An=0,Rn=!0):ne.y>g+.3&&(Rn=!1);let m=Math.hypot(ft.x,ft.z);Rn&&m>3&&(Od-=t*m,Od<=0&&(Od=5,ge.footstep(m,x),m>12&&Zd(ne)),dg+=t*m*.8),Mr+=(1-Mr)*Math.min(1,t*9),wa.scale.set(1/Math.sqrt(Mr),Mr,1/Math.sqrt(Mr)),wa.position.copy(ne);{let _=ma(wa,ne.x,ne.z,Ni,t,Rn?Ki?1:.8:0);Rn&&(wa.position.y=Math.max(ne.y,_))}wa.rotation.y=Ni+(Gs>1.5?Cn*10:0);let y={speed:m,grounded:Rn,vy:An,wave:Gs,glide:sn.has(" ")&&!Rn&&An<0&&Ma>0,merry:G.merry,dash:wr>0,talking:un,t:Cn,dt:t};kh+=t,kh>=1/12&&(y.dt=kh,kh=0,nl.update(y));{let _=ne.x-nn.position.x,S=ne.z-nn.position.z,b=Math.hypot(_,S),E=nn.position.x,P=nn.position.z,A=b>4?Math.min(b-3.5,(b>14?20:12)*t):0;A>0&&(nn.position.x+=_/b*A,nn.position.z+=S/b*A),b>45&&(nn.position.x=ne.x-3,nn.position.z=ne.z-3),nn.position.y=ma(nn,nn.position.x,nn.position.z,nn.rotation.y,t,1,.6,.45);let U=Math.hypot(nn.position.x-E,nn.position.z-P)/Math.max(t,.001),D=(U>1?Math.atan2(nn.position.x-E,nn.position.z-P):Math.atan2(_,S))-nn.rotation.y;D=Math.atan2(Math.sin(D),Math.cos(D)),nn.rotation.y+=D*Math.min(1,t*8),Nh+=t,Nh>=1/12&&(hf.update({speed:U,grounded:!0,vy:0,wave:sl>0?1:0,glide:!1,merry:G.merry,dash:!1,talking:!1,t:Cn,dt:Nh}),Nh=0)}p&&p.region!==ef&&(ef=p.region,ki.setRegion(p.region),pt(`${p.regionName}: ${Vn().desc}`)),p&&p.id!==ug&&(ug=p.id,ge.setBiome(p.biome),G.visited.includes(p.id)||(G.visited.push(p.id),pt(`${p.regionName}: ${p.name}`),Cr(),Ht()),Bt.fog.density={clear:.0018,snow:.003,blizzard:.009,fog:.012}[p.weather],ge.setWind(p.weather==="blizzard"?1:p.weather==="snow"?.4:.15)),p&&fg!==p.id&&(fg=p.id,hM(Gh),Gh.clear(),Ar=s0(Gh,p,Math.max(0,Math.round((p.biome==="square"?8:4)*Lt.npcs)),Lt.sprite)),r0(Ar,t,ne,s);{let _=xM(),S=_?Math.hypot(_.x-ne.x,_.z-ne.z):0,b=!!_&&S>6&&!Pn&&!G.settings.reducedMotion;if(Ra.visible=Er.visible=b,_&&b){Ra.position.set(_.x,_.y+80,_.z),Vh=Math.max(0,Vh-t);let E=(1+Math.sin(Cn*3)*.12)*(1+Math.min(1,S/200)*1.6+(Vh>0?1.5:0));Ra.scale.set(E,1,E),Er.position.set(_.x,_.y+.6+Math.sin(Cn*2)*.3,_.z),Er.scale.setScalar(1+Cn%1.5*.25),Er.material.opacity=.7-Cn%1.5*.4}}if(Vn().wind&&!un){let _=Math.sin(Cn*.45)*Math.sin(Cn*.17+1);ft.x+=_*3.2*t*(Rn?1:1.6)}if(Zo=Math.max(0,Zo-t),p){let _=an.chunks.get(p.id);if(_)for(let S of _.boosts)Math.abs(S.y-(ne.y+1.5))<5&&Math.hypot(S.x-ne.x,S.z-ne.z)<3.4&&Zo<1.2&&(Zo=2.2,es.burst(S,16765786,18),ge.sfx("dash"),Zh(20))}yM(t,p,Math.hypot(ft.x,ft.z)),vs.update(t,p?.id??-1,Cn),Uh=ft.length()>.5||un||sn.size?0:Uh+t,Uh>45&&!yi&&(Uh=0,Rg()),MM(t),$d+=t,$d>.3&&($d=0,vM()),es.update(t),p&&(Eg=p.biome),Ki&&!(p&&["lake","peak","forest","meadow"].includes(p.biome))&&(Ki=!1),an.update(ne.x,ne.z,Vs,Lt.id==="super"||Lt.id==="ultra"?1:2),an.animate(Cn,t),Bd>15&&(Bd=0,Ht()),Hd>2&&(Hd=0,Cr());let M=an.nearest(ne,7);for(let _ of an.chunks.values())for(let S of _.items)S.kind==="star"&&!S.taken&&S.pos.distanceTo(ne)<2.6&&Lg(S);let v=Dg(5);un||(_t("help").textContent=vs.hud()??(v?`[E] Chat with ${v.name}`:M?`[E] ${M.kind==="star"?"Grab star":M.kind==="minigame"?"Play "+di[M.scene.minigame]:M.kind==="challenge"?"Start / stop challenge":M.kind==="secret"?"Open secret":M.kind==="hearth"?"Sit by the fire":"Talk / story"}`:(Ki?"Sledding! X to stop \xB7 ":"")+"WASD move \xB7 Shift run \xB7 Space jump (x2) / glide \xB7 F dash \xB7 R snowball \xB7 B bark \xB7 H controls \xB7 Esc pause"));for(let _=zh.length-1;_>=0;_--){let S=zh[_];S.life-=t,S.v.y-=20*t,S.m.position.addScaledVector(S.v,t);let b=S.m.position.y<=je(S.m.position.x,S.m.position.z)||S.life<=0,E=Ar.find(P=>P.mesh.position.distanceTo(S.m.position)<2.2);if(vs.onSnowball(S.m.position)&&ge.sfx("hit"),b||E){E&&(pt(`${E.name} laughs: "Ha! A direct hit!"`),ge.sfx("splat"));for(let P=0;P<4;P++)Zd(S.m.position);Bt.remove(S.m),S.m.material.dispose(),zh.splice(_,1)}}for(let _=el.length-1;_>=0;_--){let S=el[_];S.life-=t,S.m.material.opacity=Math.max(0,S.life),S.m.scale.setScalar(Math.max(.01,S.life)),S.life<=0&&(Bt.remove(S.m),S.m.material.dispose(),el.splice(_,1))}Hs>0&&(Hs=Math.max(0,Hs-t*1.4))}let r=Math.hypot(ft.x,ft.z);Mn.fov+=(i.fov+(r>12&&!s?10:0)+(wr>0?8:0)-Mn.fov)*Math.min(1,t*4),Mn.updateProjectionMatrix();let a=Fh.set(ne.x,ne.y+3,ne.z),o=a.x+Math.sin(xi)*Math.cos(Ws)*Xs,l=a.z+Math.cos(xi)*Math.cos(Ws)*Xs,c=Math.max(a.y+Math.sin(Ws)*Xs,je(o,l)+2);Sa.set(o,c,l);for(let p=1;p<=6&&an.blocked(Sa.x,Sa.y,Sa.z);p++)Sa.lerp(ne,.25);Mn.position.lerp(Sa,1-Math.pow(5e-4,t)),!s&&Hs>0&&(jd+=t,Mn.position.x+=Math.sin(jd*90)*Hs,Mn.position.y+=Math.cos(jd*70)*Hs),!s&&Rn&&r>3&&(Mn.position.y+=Math.sin(dg)*.05),Mn.lookAt(a),un||(sn.has("q")&&(xi+=1.8*t),sn.has("z")&&(xi-=1.8*t)),ii.position.set(ne.x-80,120,ne.z+60),ii.target.position.copy(ne);let u=hr(ne.x,ne.z),h=u?.weather==="blizzard"?14:3;ki.update(t,ne,u?.biome??"peak",h,s),ge.setNight(ki.night>.5?1:0),window.__stars.material.opacity=.35+Math.max(0,ki.night-.2)+Math.sin(Cn*3)*.1;let d=u?.weather==="blizzard"?14:7,f=lf.attributes.position;for(let p=0;p<of;p++){let x=f.getY(p)-t*d;x<-2&&(x=60),f.setY(p,x),f.setX(p,f.getX(p)+(s?0:t*h*.3)),f.getX(p)>60&&f.setX(p,-60)}f.needsUpdate=!0,vg.position.set(ne.x,ne.y,ne.z),Jd+=e,Jd>.1&&(Jd=0,RM()),Lt.bloom>0?Rr.render():vi.render(Bt,Mn)}function Zd(n){if(el.length>60)return;let e=new fe(_g,lM.clone());e.position.set(n.x+(Math.random()-.5)*.8,n.y+.2,n.z+(Math.random()-.5)*.8),Bt.add(e),el.push({m:e,life:.8})}requestAnimationFrame(Fg);async function vf(n){n||(G=xr(),jh()),ne.set(G.pos[0],je(G.pos[0],G.pos[2])+1,G.pos[2]),_t("title").style.display="none",ge.start(),ge.startWind(),ff(),uf(G.hat);let e=_t("loading");e.style.display="flex";let t=_t("loadbar"),i=0,s=1;do s=an.update(ne.x,ne.z,Vs,1),i=Math.max(i,s+1),t.style.width=`${Math.round((1-s/i)*100)}%`,await new Promise(r=>requestAnimationFrame(()=>r(0)));while(s>0);e.style.display="none",Pr=!0,Promise.resolve().then(()=>Fd()),n||(La=()=>{G.beats.push("wake"),Ht(),pt("Press H any time for controls")},Qi("Narrator",hn[0].lines)),window.__game={save:G,pos:ne,SCENES:St,renderer:vi,world:an,atmo:ki,setYaw:(r,a=.25,o=14)=>{xi=r,Ws=a,Xs=o}}}_t("start").onclick=()=>{vf(!1)};{let n=pa();n&&n.beats.length+n.visited.length>0&&(_t("cont").style.display="",_t("cont").onclick=()=>{vf(!0)})}sessionStorage.getItem("autocont")&&pa()&&(sessionStorage.removeItem("autocont"),vf(!0));"serviceWorker"in navigator&&location.protocol.startsWith("http")&&addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").catch(()=>{})});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
