(async()=>{const T=__T,w=ms=>new Promise(r=>setTimeout(r,ms));document.querySelector('#spl')&&document.querySelector('#spl').click();T.visitLib(-1);await w(2500);
const r={};document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',code:'Escape',bubbles:true}));await w(200);r.pk=T.panelKind();r.ios=document.querySelector('#panel').classList.contains('ios');r.rows=document.querySelectorAll('.ir').length;
document.querySelector('#pmopt').click();await w(100);r.after=T.panelKind()+':'+document.querySelector('#panel').classList.contains('ios');
document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',code:'Escape',bubbles:true}));await w(100);r.closed=T.panelKind();
document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',code:'Escape',bubbles:true}));await w(100);document.querySelector('#pmres').click();await w(100);r.res=T.panelKind();
window.navigator.getGamepads=()=>[{buttons:Array(17).fill({pressed:false}).map((b,i)=>i===9?{pressed:true}:b)}];await w(400);r.pad=T.panelKind();
return r})()
