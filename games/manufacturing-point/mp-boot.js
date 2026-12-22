// Produced by Jack Orville Rose Jr.
SIM.boot();
setTimeout(function(){if(!window.__W||!SIM.view){var m=document.getElementById('lmsg');m.innerHTML='Still loading the 3D engine… <button class="btn sm" id="skip3d">Continue without 3D</button>';var b=document.getElementById('skip3d');if(b)b.onclick=function(){document.getElementById('loader').classList.add('done');document.getElementById('nogl').hidden=false;};}},9000);
setTimeout(function(){if(!window.__W){document.getElementById('loader').classList.add('done');document.getElementById('nogl').hidden=false;}},30000);
