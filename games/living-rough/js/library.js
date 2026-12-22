/** When the game is opened from the Start library: hide its button during play, and offer a way back. */
export function library(g){
  if(window.parent===window||!/[?&]library\b/.test(location.search))return null;const send=m=>{try{window.parent.postMessage(m,'*');}catch(e){}};let shown=null;
  return {exit(){if(g.sim&&!g.sim.s.ended)try{g.save('auto');}catch(e){}send({type:'library:exit'});},show(v){if(v===shown)return;shown=v;send({type:'library:back',show:v});}};
}
