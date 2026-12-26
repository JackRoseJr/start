/* One hundred finishers for the ten crews, each a different lift and a different landing. */
'use strict';
for(const[id,n,d,l,r,o]of CREWS.fin){BUILD(id,n,d,l,r,{...o,fin:1,x:{wild:1,book:7}})}
