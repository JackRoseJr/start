// Produced by Jack Orville Rose Jr.
// Manufacturing Point — runs after every other script (including the 3D world module).
// 1) marks the page ready and replays a start-screen click made while the code was still loading;
// 2) preloads the Lessons Learned and Tycoon modules in the background so those modes open instantly.
(function(){'use strict';
window.__mpReady=true;document.documentElement.classList.add('mp-loaded');
document.querySelectorAll('#kp-start .mp-wait').forEach(function(b){b.classList.remove('mp-wait');});
var q=window.__startQ;window.__startQ=null;
if(q){var b=document.getElementById(q);if(b)setTimeout(function(){b.click();},0);}
/* courses, lessons, the host and narration are not needed to start, so they load right after the first screen (never during a shift) */
var V='?v='+(window.MP_BUILD||'');function add(src){return new Promise(function(ok,no){var s=document.createElement('script');s.src=src+V;s.onload=ok;s.onerror=function(){s.remove();no(new Error('could not load '+src));};document.head.appendChild(s);});}
var once={};function need(k,src){return once[k]||(once[k]=add(src).catch(function(e){delete once[k];throw e;}));}
window.MPLoad={learn:function(){return window.QUC?Promise.resolve():need('learn','dist/learn.js');},cases:function(){return window.LLDATA&&window.QLDATA?Promise.resolve():need('cases','dist/ll-data.js');}};
if(!/[?&]shift=/.test(location.search)){var goL=function(){MPLoad.learn().catch(function(e){console.warn(e);});};if('requestIdleCallback' in window)requestIdleCallback(goL,{timeout:900});else setTimeout(goL,300);}
function preload(){if(window.SBOSS&&SBOSS.capture&&SBOSS.on)return;['dist/ll.js?v=13','dist/tycoon.js?v=5'].forEach(function(h){if(document.querySelector('link[rel=modulepreload][href="'+h+'"]'))return;var l=document.createElement('link');l.rel='modulepreload';l.href=h;document.head.appendChild(l);});}
if('requestIdleCallback' in window)setTimeout(function(){requestIdleCallback(preload);},4000);else setTimeout(preload,5000);
})();
