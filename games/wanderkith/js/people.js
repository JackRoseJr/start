// The cast. Each look is a baked body in people/ plus its clothes, hair and colouring.
import {Human,base} from './human.js';
import {loadMotion} from './gait.js';
export let LOOKS={};
export async function loadCast(){const [c]=await Promise.all([fetch(base.url+'cast.json').then(r=>r.json()),loadMotion(base.url+'motion.json')]);LOOKS=c;}
export function makePerson(look){return new Human(LOOKS[look]||LOOKS.woman||{id:'woman'});}
