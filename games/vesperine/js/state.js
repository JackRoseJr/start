// Vesperine — shared game state
export const game={W:null,fig:null,decoy:null,keepers:[],sig:{},t:0,shakeA:0,speedrun:false,deaths:0,opt:{},sfx(){},set(id,v=true){if(id&&this.sig[id]!==v){this.sig[id]=v;}},on(c){return !c||(Array.isArray(c)?c.every(k=>this.on(k)):c[0]==='!'?!this.sig[c.slice(1)]:!!this.sig[c]);},shake(a){this.shakeA=Math.max(this.shakeA,a);}};
