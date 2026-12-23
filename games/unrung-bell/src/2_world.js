// ---------- world data ----------
// Room strings: "c:x,y,w,h" paints tile c; "name@x,y=arg" places a thing; "!opt=val" sets a room option.
// Suffix * mirrors left-right, + mirrors both ways, ? hides a thing until the room is solved.
const ROOMS={}, AREAS={};
function mkRoom(area,id,str){
  const r={area,id,key:area+'/'+id,tiles:[],ents:[],doors:{},opt:{}};
  if(/^\d\d$/.test(id)){r.rx=+id[0];r.ry=+id[1]}
  for(const tk of (str||'').split(/\s+/)){ if(!tk)continue;
    if(tk[0]==='!'){const [k,v]=tk.slice(1).split('=');r.opt[k]=v===undefined?true:v;continue}
    const m=tk.match(/^(.):(\d+),(\d+)(?:,(\d+),(\d+))?([*+]?)$/);
    if(m){const [,c,x,y,w,h,mir]=m,X=+x,Y=+y,WW=+(w||1),HH=+(h||1);const put=(a,b)=>r.tiles.push([c,a,b,WW,HH]);
      put(X,Y);if(mir)put(RW-X-WW,Y);if(mir==='+'){put(X,RH-Y-HH);put(RW-X-WW,RH-Y-HH)}continue}
    const e=tk.match(/^([a-z0-9]+)@(\d+),(\d+)(?:=([^*+?]+))?([*+]?)(\??)$/i);
    if(!e){console.error('bad token',area,id,tk);continue}
    const [,t,x,y,a,mir,hid]=e,add=(p,q)=>r.ents.push({t,tx:p,ty:q,arg:a,hid:!!hid,i:r.ents.length});
    add(+x,+y);if(mir)add(RW-1-x,+y);if(mir==='+'){add(+x,RH-1-y);add(RW-1-x,RH-1-y)}
  }
  ROOMS[r.key]=r;return r}
const OPP={n:'s',s:'n',e:'w',w:'e'};
function link(area,spec){for(const s of spec.split(/\s+/)){if(!s)continue;const m=s.match(/^(\d\d)-(\d\d):?(.*)$/),a=ROOMS[area+'/'+m[1]],b=ROOMS[area+'/'+m[2]];
  if(!a||!b){console.error('bad link',area,s);continue}
  const d=b.rx>a.rx?'e':b.rx<a.rx?'w':b.ry>a.ry?'s':'n',ty=m[3]||'open';a.doors[d]={to:b.key,ty,own:1};b.doors[OPP[d]]={to:a.key,ty,own:0}}}
function dungeon(id,o,doors,rooms){AREAS[id]=Object.assign({id,dun:1},o);for(const k in rooms)mkRoom(id,k,rooms[k]);link(id,doors)}

// ---- Carrow Vale ----
AREAS.vale={id:'vale',name:'Carrow Vale',song:'vale',over:1};
AREAS.hush={id:'hush',name:'The Hush',song:'hush',over:1,hush:1};
AREAS.in={id:'in',name:'',song:'town',inside:1,theme:'house'};
const VALE={
'00':'!b=wood !name=Barrow_Wood fork@9,4 fake@4,3 fake@15,3 fake@4,7 fake@15,7 ::8,5,4,6 t:2,5,1,2*',
'10':'!b=wood !name=Barrow_Wood tree@14,4=in:hollow thump@5,4 thump@9,7 t:3,7,2,1 t:16,7 t:11,3,2,1',
'20':'!b=rock !name=Mountain_Foot door@9,2=in:tunnel H:8,3,4,1 rockfall@4,5 guard@14,6 t:3,8,2,1 o:14,3',
'30':'!b=rock !name=Glasswind_Summit door@9,3=d4:24 door@16,3=in:summit door@3,3=in:tunnel2 bone@6,7 o:12,7 o:6,5',
'40':'!b=rock !name=High_Ridge tablet@5,3=sky k:12,5 k:16,5 k:14,7 pegpad@14,5 bone@8,7',
'50':'!b=water !name=The_River_Source npc@13,3=eel ~:1,3,11,3 ~:3,6,4,2 pool@3,4=fall t:14,7,2,1',
'01':'!b=wood !name=Barrow_Wood glow@4,3 thump@13,4 guard@8,7 t:2,8,3,1 w:6,3,2,2 w:13,7,2,1 t:15,3',
'11':'!b=field !name=Old_Graveyard door@9,3=in:tomb k:8,4,4,1 door@16,3=in:cistern H:15,4,3,1 G:3,3 G:5,3 G:3,6 G:5,6 G:14,7 G:16,7 thump@4,8 moth@12,7',
'21':'!b=field !name=The_Wayhouse house@9,4=in:wayhouse ::9,5,2,6 t:3,3,1,3 t:16,7,2,1 w:14,2,2,2 sign@7,6=way',
'31':'!b=field !name=Carrow_Keep keep@9,3=d5:24 ::9,4,2,7 culvert@16,3 barrier@9,4 ring@5,7=L5 guard@13,7 t:2,3,2,1',
'41':'!b=field !name=River_Bank ~:8,1,3,3 ~:8,7,3,3 =:8,4,3,3 guard@4,3 guard@15,7 t:16,3,2,1 t:3,8,2,1',
'51':'!b=ochre !name=The_Ochre_Stair door@9,3=d2:24 waker@6,5* o:5,3* o:3,7* t:2,3 t:17,3 ::9,4,2,7',
'02':'!b=town !name=Little_Carrow house@4,4=in:inn house@15,4=in:nessa hole@10,3=in:well wvane@10,7 npc@7,7=girl t:2,8,2,1 t:17,7,1,2',
'12':'!b=town !name=Little_Carrow house@4,4=in:herb house@10,4=in:library house@16,4=in:forge ::1,5,18,2 npc@12,8=boy t:2,8,1,1 t:17,8',
'22':'!b=field !name=Runners_Field npc@2,8=race flag@17,2 f:4,3,1,7 f:8,1,1,6 f:12,4,1,6 f:15,1,1,6 thump@10,8',
'32':'!b=field !name=The_Foundry house@9,4=in:home ::9,5,2,2 t:3,3,2,1 t:15,8,2,1 w:14,2,2,2 w:3,7,2,2',
'42':'!b=field !name=Stone_Bridge ~:8,1,3,3 ~:8,7,3,3 =:8,4,3,3 npc@6,7=camper guard@15,3 t:13,8,3,1',
'52':'!b=field !name=Lake_Road door@15,3=in:five w:3,2,3,2 thump@8,7 thump@12,7 t:3,8,2,1',
'03':'!b=sand !name=Desert_Cliff tablet@9,3=fire o:5,5 o:14,5 burrow@6,7 burrow@13,7 t:3,3 t:16,3',
'13':'!b=wood !name=Fiddlers_Grove dig@12,6 w:4,3,2,2 w:14,3,2,2 thump@7,7 t:3,8,2,1 npc@7,4=keeper',
'23':'!b=marsh !name=North_Marsh ~:3,3,3,2 ~:13,7,4,2 spit@8,3 spit@14,4 t:3,7,2,1 t:10,8',
'33':'!b=marsh !name=The_Weir door@9,3=in:weir ~:2,2,5,2 ~:13,2,5,2 thump@5,7 thump@14,7 t:3,8,2,1 sign@7,5=weir',
'43':'!b=water !name=Wishing_Pool ~:5,2,10,6 _g:9,4,2,2 pool@9,4=wish t:3,8,2,1 t:16,3 moth@16,7',
'53':'!b=rock !name=Cold_Cave door@9,3=in:icecave c:9,4 thump@5,6 guard@14,6 t:3,8,2,1',
'04':'!b=sand !name=Buried_Granary door@9,3=d3:24 slab@9,4 sign@12,5=desert burrow@5,7 o:4,3* X:15,8 padunder@15,8=1',
'14':'!b=sand !name=Desert_Road door@14,3=in:checker X:14,4 burrow@6,4 burrow@10,7 burrow@15,8 t:3,3,2,1 o:5,7',
'24':'!b=marsh !name=South_Marsh ~:4,3,4,2 ~:12,6,4,2 spit@10,3 guard@6,7 t:16,3,2,1',
'34':'!b=field !name=South_Shore ~:2,7,6,3 ~:12,7,6,3 guard@5,4 guard@14,4 t:3,2,3,1',
'44':'!b=water !name=Lake_Isle ~:1,1,18,9 __:7,3,6,4 chest@9,4=shard t:7,6 t:12,6',
'54':'!b=field !name=East_Cove ~:3,6,5,3 thump@12,4 thump@14,7 chest@16,3=coins:100 t:10,8,3,1'};
const HUSHW={
'00':'!b=wood !name=Dead_Wood door@9,3=d8:22 r:9,4 wraith@4,6 wraith@15,6 t:3,8,2,1',
'10':'!b=wood !name=Dead_Wood thump2@5,4 moth@12,6 t:3,7,2,1',
'20':'!b=rock !name=Silent_Foot o:9,5',
'30':'!b=rock !name=The_Muffled_Tower door@9,3=d13:25 seal@9,4 wraith@5,7 wraith@14,7 o:4,3*',
'40':'!b=rock !name=The_Kiln door@9,3=d12:24 sign@9,6=ground kilnlid@9,4 door@16,3=in:floating ring@14,5=pegpad spit@4,5',
'50':'!b=rock !name=Silent_Source o:9,5',
'01':'!b=wood !name=Dead_Wood door@9,3=d8:24 hole@4,8=d8:14 thump2@13,5 spit@15,8 w:13,7,2,1 t:2,3,2,1',
'11':'!b=field !name=Silent_Graves _:6,1,3,9 h:4,3 h:10,7 G:12,2 G:14,2 G:12,7 wraith@15,7 chest@11,2=bolts:20',
'21':'!b=field !name=Empty_Wayhouse guard2@6,4 guard2@14,7 w:9,3,2,2 t:3,3,2,1 t:15,3,2,1',
'31':'!b=field !name=The_Upturned_Bell bell@9,4 ring@5,8=L5 t:2,3,1,2 t:17,3,1,2 sign@13,8=bell',
'41':'!b=field !name=Dry_River _:8,1,3,3 _:8,7,3,3 =:8,4,3,3 thump2@4,4 guard2@15,7 t:16,3,2,1',
'51':'!b=ochre !name=The_Lampless_Court door@9,3=d6:24 crowgate@9,4 npc@7,6=crow o:5,3* o:3,7* t:2,3 t:17,3',
'02':'!b=town !name=Thieves_Row house@4,4=in:pick house@15,4=d9:24 r:15,5 hole@10,3=in:altar guard2@8,8 guard2@12,8 statue@13,6 t:2,8,2,1 t:17,7,1,2',
'12':'!b=town !name=Thieves_Row k:4,3,6,4 chest@6,4=shard kettle@15,5 guard2@12,8 t:2,8 t:17,8',
'22':'!b=field !name=Mole_Field npc@3,3=mole s:5,3,11,6 guard2@3,8',
'32':'!b=field !name=Keg_Shop house@9,4=in:kegs thump2@4,6 thump2@15,6 t:3,3,2,1 t:15,8,2,1',
'42':'!b=field !name=Dry_Bridge _:8,1,3,3 _:8,7,3,3 =:8,4,3,3 guard2@15,3 bone@4,4 t:13,8,3,1',
'52':'!b=marsh !name=Black_Mere ~:7,2,6,5 stones@9,7 thump2@4,7 thump2@15,7 t:3,2,2,1',
'03':'!b=sand !name=Silent_Cliff o:9,5',
'13':'!b=wood !name=The_Stump npc@9,4=stump w:4,3,2,2 w:14,3,2,2 thump2@6,8 t:3,8,2,1',
'23':'!b=marsh !name=Grey_Marsh ~:3,3,3,2 ~:13,7,4,2 spit@8,3 wraith@14,4 t:3,7,2,1',
'33':'!b=marsh !name=The_Sunken_Mill door@9,3=d7:24 basin@8,4 guard2@4,7 bone@15,7 t:3,8,2,1',
'43':'!b=water !name=Grey_Lake ~:5,2,10,6 moth@3,8 moth@16,3 t:3,8,2,1',
'53':'!b=rock !name=Four_Chest_Cave door@9,3=in:four c:9,4 bone@5,6 guard2@14,6 t:3,8,2,1',
'04':'!b=marsh !name=The_Rainworks door@9,3=d11:24 sign@9,6=sky rainlid@9,4 house@3,4=in:shed ring@15,8=padunder ~:12,2,5,2 spit@15,5',
'14':'!b=marsh !name=Rain_Marsh ~:4,3,4,2 ~:12,6,4,2 spit@10,3 wraith@6,7 chest@16,3=coins:200',
'24':'!b=marsh !name=Grey_Marsh ~:4,3,4,2 ~:12,6,4,2 spit@10,3 bone@6,7 t:16,3,2,1',
'34':'!b=field !name=Grey_Shore ~:2,7,6,3 ~:12,7,6,3 guard2@5,4 wraith@14,4 t:3,2,3,1',
'44':'!b=water !name=The_Ice_Isle ~:1,1,18,9 __:7,3,6,4 door@9,3=d10:24 X:9,4 t:7,6 t:12,6',
'54':'!b=field !name=Spike_Cave door@14,3=in:spikes ~:3,6,5,3 bone@12,6 t:10,8,3,1'};
for(const k in VALE)mkRoom('vale',k,VALE[k].replace('_g:',',:').replace('__:',',:'));
for(const k in HUSHW)mkRoom('hush',k,HUSHW[k].replace('__:',',:'));
link('vale',`00-10 00-01 01-11 11-21 21-31 31-41 41-51 10-11 01-02 11-12 21-22 31-32 41-42 51-52 50-51 20-21 30-40
 02-12 12-22 22-32 32-42 42-52 12-13 22-23 32-33 42-43 52-53 13-23 23-33 33-43 43-53 23-24 33-34 43-44 53-54 24-34 34-44 44-54 14-24 04-14 03-04`);
link('hush',`00-10 00-01 01-11 11-21:k 21-31:k 31-41 41-51 11-12 21-22 31-32 41-42 51-52 30-40
 02-12 12-22 22-32:k 32-42 42-52 12-13 22-23 32-33:k 42-43 52-53 13-23 23-33 33-43 43-53 23-24 33-34 43-44 53-54 24-34 34-44 44-54 04-14`);

// ---- caves and houses ----
const INSIDE={
home:'!name=The_Foundry bed@3,3 npc@7,3=bramhome anvil@13,4 forge@16,2 t:3,8,2,1 lantern@11,6 forkwall@9,2 win@5,0 win@13,0 rug2@6,6 barrel@16,8 barrel@15,8 shelf@11,2',
wayhouse:'!name=The_Wayhouse npc@9,4=keeper0 npc@12,4=adaway o:4,3* bench@5,6 bench@5,8 bench@13,6 bench@13,8 candle@7,2 candle@12,2 win@3,0 win@16,0 rug2@9,7 forge@2,2 plant@17,2 shelf@15,2 plant@2,8',
inn:'!name=The_Dry_Clapper npc@9,3=innkeep npc@14,6=patron table@5,5 table@13,6 chest@16,2=flask t:3,8,2,1 forge@2,2 win@6,0 win@13,0 shelf@11,2 barrel@17,8 barrel@16,8 barrel@17,7 plant@2,6 rug2@9,6 bench@4,7',
nessa:'!name=Nessas_House bed@4,3 npc@5,3=nessa npc@9,4=nessamum t:15,7,2,1 table@13,4 win@6,0 win@14,0 rug2@7,6 plant@2,8 shelf@11,2 forge@17,2',
well:'!dark !cave !name=Dry_Well c:12,3,1,6 #:12,1,1,2 #:12,9 chest@4,4=pots:10 chest@15,5=shard moth@8,7 t:3,8,2,1',
herb:'!name=The_Herbalist npc@9,3=herb shop@6,5=tonic shop@12,5=bolts table@15,3 t:3,8,3,1 win@4,0 win@15,0 plant@2,2 plant@3,2 plant@17,2 plant@17,7 plant@16,8 shelf@12,2 rug2@9,6',
library:'!name=Little_Carrow_Library shelf@3,2 shelf@6,2 shelf@14,2 shelfb@11,2 npc@6,5=librarian table@13,6 win@9,0 rug2@9,6 plant@17,8 table@4,7 plant@2,8',
forge:'!name=Village_Forge npc@8,4=smith anvil@10,5 forge@14,2 t:3,8,2,1 win@5,0 win@10,0 barrel@17,8 barrel@17,7 barrel@2,3 table@4,3',
hollow:'!dark !cave !name=Hollow_Tree chest@9,4=shard moth@5,5 moth@14,5',
five:'!dark !cave !name=Lakeside_Cave !solve=kill burrow@5,4 burrow@14,4 burrow@9,6 chest@4,2=coins:300? chest@7,2=pots:10? chest@9,2=shard? chest@12,2=bolts:20? chest@15,2=coins:50?',
icecave:'!cave !name=Cold_Cave i:4,2,12,7 chest@9,3=frost peng@6,6 peng@13,6',
tunnel:'!dark !cave !name=Mountain_Tunnel npc@4,3=wendel o:8,3,1,5 o:13,4,1,5 stair@16,3=in:tunnel2:9,8 moth@10,4 rat@11,8',
tunnel2:'!dark !cave !name=Mountain_Tunnel moth@6,4 moth@14,5 o:5,6,3,1 o:12,3,3,1 stair@4,3=in:tunnel:16,5 wendelout@9,8',
summit:'!cave !name=Summit_Cave chest@9,3=shard o:5,4* thump@7,6 thump@13,6',
cistern:'!dark !cave !name=Sealed_Cistern c:8,3,4,1 #:1,3,7,1* chest@6,1=coins:300 chest@9,1=shard chest@13,1=pots:10 rat@5,7 rat@14,7',
weir:'!cave !name=The_Weir_House ~:1,1,18,2 lever@6,4=weir1 lever@13,4=weir2 chest@9,4=pots:10?',
tomb:'!dark !cave !name=Bell-Ringers_Tomb c:9,5,2,1 #:1,5,8,1* chest@9,3=cloak chest@14,3=shard wraith@5,8',
checker:'!cave !name=Checker_Cave H:5,3,10,4 chest@9,2=shard',
altar:'!dark !cave !name=The_Well_Imp altar@9,4 moth@5,6 moth@14,6',
pick:'!name=The_Picking_House npc@9,3=picker pickc@4,6=0 pickc@7,6=1 pickc@9,6=2 pickc@12,6=3 pickc@15,6=4 win@4,0 win@15,0 plant@2,2 barrel@17,2 rug2@9,8',
kegs:'!name=The_Keg_Shop npc@9,3=kegman shop@6,5=pots shop@12,5=keg t:3,8,3,1 win@5,0 win@14,0 barrel@2,2 barrel@3,2 barrel@17,2 barrel@17,3 barrel@16,2',
four:'!cave !name=Four-Chest_Cave chest@6,3=coins:50 chest@8,3=shard chest@11,3=coins:100 chest@13,3=bolts:20 moth@6,7 moth@13,7',
spikes:'!cave !name=Spike_Cave ^:1,3,18,4 chest@9,1=thorn',
bellpool:'!cave !name=Inside_the_Bell ~:6,3,8,3 pool@9,4=bell',
shed:'!name=Marsh_Shed chest@6,4=shard chest@13,4=coins:200',
floating:'!cave !name=Floating_Cave _:4,1,3,9* h:0,4 h:9,7 h:19,6 h:10,3 chest@2,2=shard chest@17,3=coins:300'};
for(const k in INSIDE)mkRoom('in',k,INSIDE[k]);

// ---- the fourteen levels ----
dungeon('d1',{n:1,name:'Carrow Keep in the Storm',theme:'keep',song:'storm'},
 '44-43:f=fork 43-42:shut 42-32 42-52 42-41:key 41-40:f=ada 71-70:shut 40-30 30-20:shut',{
 '44':'!noexit ~:1,1,6,9* npc@8,4=bram t:7,8 t:12,8',
 '43':'guard@5,3 guard@14,7 o:6,5* t:2,2,2,1* t:2,8',
 '42':'guard@4,4 guard@15,4 o:4,2+ o:7,3* t:1,9* rug@9,5',
 '32':'sleeper@4,3 sleeper@4,7 sleeper@13,3 chest@9,5=bell bed@6,3 bed@6,7 bed@14,6 t:16,2,2,1',
 '52':'!solve=kill rat@6,3 rat@13,7 rat@9,8 guard@14,3 chest@9,5=key? t:2,2,3,1 t:15,8,3,1',
 '41':'guard@6,6 guard@13,6 stair@15,3=d1:71:3,8 o:5,3 rug@9,5 chest@4,8=coins:50',
 '71':'!solve=kill boss@9,4=gorse J:1,1,8,1* stair@3,7=d1:41:15,5',
 '70':'!solve=none npc@9,4=adacell J:4,2,1,4* stair@15,7=d1:41:15,5',
 '40':'!dark rat@5,4 rat@14,6 moth@9,4 ~:1,1,5,2 ~:14,8,5,2',
 '30':'!dark !solve=ropes rope@4,3=0 rope@8,3=1 rope@12,3=2 rope@16,3=3 ~:1,8,18,2 =:9,8,2,2',
 '20':'stair@9,3=in:wayhouse:9,8 candle@6,3 candle@13,3 o:4,3* '});
dungeon('d2',{n:2,name:'The Ochre Stair',theme:'ochre',song:'dunA'},
 '24-23 23-22 22-12 12-02:shut 22-32:key 22-21 21-20:boss 20-30:shut',{
 '24':'!exit waker@5,3+ o:3,5* t:7,2* t:1,1*',
 '23':'ball@2,3=h ball@17,5=h ball@2,7=h t:1,1,2,1* t:1,9*',
 '22':'big@9,5=sling o:5,3+ thump@3,6* thump@9,8 t:1,1*',
 '12':'!dark !solve=kill thump@5,3 thump@14,7 moth@9,4 chest@4,7=key? o:9,3 o:6,6 t:1,1',
 '02':'!dark chest@9,4=shard thump@6,6 thump@13,6 t:3,3*',
 '32':'!solve=kill o:4,3+ o:7,3+ thump@6,5 thump@13,5 bone@9,3 bone@10,7 chest@9,5=great? t:17,1',
 '21':'!solve=kill ear@6,2* thump@9,6 chest@9,5=bolts:20? o:3,5*',
 '20':'boss@9,4=choir o:2,2+',
 '30':'!name=Pells_Room npc@9,4=pell stair@15,3=vale:51:9,5 candle@6,3 candle@13,3 chest@4,4=coins:100'});
dungeon('d3',{n:3,name:'The Buried Granary',theme:'sand',song:'dunB'},
 '24-14 24-34 24-23:key 23-13 13-12 12-22:boss 22-21:shut',{
 '24':'!exit burrow@5,4 burrow@14,4 burrow@9,7 o:4,3+ t:1,1*',
 '14':'torchkey@9,5 burrow@5,3 burrow@14,7 o:6,3+ t:1,9',
 '34':'!solve=kill turret@5,3* burrow@9,3 burrow@6,7 burrow@14,7 chest@9,5=great? t:17,1',
 '23':'big@9,4=gloves turret@4,3* burrow@9,7 o:7,7*',
 '13':'!sky H:8,2,4,1 #:1,2,7,1* burrow@6,6 burrow@13,6 t:3,8 t:16,8 chest@4,4=coins:100',
 '12':'turret@4,3* turret@9,7 burrow@6,6 burrow@14,6 chest@2,8=shard t:1,1',
 '22':'!solve=torch !dark torch@5,3+ burrow@9,4 burrow@12,6',
 '21':'boss@9,4=plough'});
dungeon('d4',{n:4,name:'Glasswind Tower',theme:'glass',song:'dunA'},
 '24-14 24-23:key 23-13:shut 63-62 62-61:boss',{
 '24':'!exit chime@9,5 O:1,2,18,1 B:2,1,1,9 bone@6,6 bone@13,6 t:17,8',
 '14':'!solve=kill thump@5,4 bone@9,3 bone@13,7 chest@4,5=key? O:7,4 O:12,6 t:1,1',
 '23':'!solve=tiles tilesq@9,5 stair@16,2=d4:63:16,3?',
 '13':'!solve=torch torch@5,3+ thump@9,3 thump@9,7 chest@9,5=great?',
 '63':'!fall=23:9,7 stair@16,2=d4:23:16,4 star@14,7 star@3,3 U:7,1,3,9 u:12,1,1,9 bone@4,7 t:17,9',
 '62':'!fall=43:3,4 _:7,4,6,3 bone@4,3 bone@15,3 thump@4,7 t:1,1*',
 '43':'big@9,5=wax thump@6,3 thump@13,7 stair@16,3=d4:63:4,5 chest@16,8=shard t:1,9',
 '61':'!fall=62:9,2 !sky _:1,1,18,1 _:1,9,8,1* _:1,1,2,9* boss@9,4=cock'});
dungeon('d5',{n:5,name:"The Chancellor's Belfry",theme:'belfry',song:'storm'},
 '24-23:shut 23-13 23-22:key 22-21 21-20:shut',{
 '24':'!exit !solve=kill guard2@5,4 guard2@14,4 guard@9,3 o:5,7* rug@9,5',
 '23':'guard2@5,3 guard2@14,3 guard@9,6 o:4,5* t:1,1*',
 '13':'!dark !solve=kill guard2@5,3 guard2@13,7 moth@9,4 chest@4,5=key? o:8,3 o:8,7',
 '22':'!dark guard2@4,4 guard2@15,6 moth@9,3 moth@10,7 o:7,4* o:3,7* chest@16,8=coins:100',
 '21':'!solve=kill _:1,1,7,9* charger@9,2 charger@10,8 charger@9,6',
 '20':'boss@9,3=vane candle@5,2 candle@14,2'});
dungeon('d6',{n:6,name:'The Lampless Court',theme:'lamp',song:'dunB',hush:1},
 '24-23:shut 24-14 24-34 34-33:key 14-13:crack 23-22 22-21:shut 21-20:boss',{
 '24':'!exit !solve=eye eye@5,0 thump2@6,5 thump2@13,5 o:3,3 t:17,1',
 '14':'!solve=kill bone@5,3 bone@13,3 thump2@9,7 chest@9,5=key? block@4,6 t:1,1',
 '13':'!solve=kill bone@4,4* thump2@9,3 chest@9,5=great? o:6,5*',
 '34':'!dark moth@5,4 moth@14,4 rat@9,7 t:3,2* o:9,5',
 '33':'!dark o:3,2,1,7 o:6,1,1,7 o:9,3,1,7 o:12,1,1,7 big@16,3=mallet rat@11,6 moth@15,7',
 '23':'k:8,1,4,2 #:8,1,1,2 bone@4,6 bone@15,6 k:3,4,3,1 #:1,4,2,1 #:5,1,1,4 chest@3,2=shard t:17,1',
 '22':'!solve=eye shell@4,4 shell@15,4 shell@9,6 eye@14,0 o:7,3* t:1,9',
 '21':'!dark wraith@5,4 wraith@14,4 t:2,2,2,1*',
 '20':'boss@9,4=pend'});
dungeon('d7',{n:7,name:'The Sunken Mill',theme:'mill',song:'dunA',hush:1},
 '24-14 24-23 23-13:key 23-33 23-22 22-21 21-20:boss',{
 '24':'!exit 1:1,2,18,3 rat@4,7 rat@14,7 t:17,9',
 '14':'lever@9,3=water1 rat@5,5 rat@14,5 shell@9,7 1:1,1,4,3 t:1,9',
 '23':'2:1,1,18,3 shell@5,6 shell@14,6 bone@9,5 t:1,9*',
 '13':'lever@9,3=water2 trap@3,7 trap@16,7 bone@6,5 2:1,1,5,2 chest@16,2=shard',
 '33':'!solve=kill chime@6,5 O:12,1,1,9 bone@4,3 bone@8,7 chest@3,7=key? chest@16,5=great',
 '22':'_:1,2,18,2 h:6,0 h:6,10 big@9,6=hook shell@4,7 shell@15,7 t:17,9',
 '21':'!solve=lever _:1,4,18,2 h:5,0 h:14,0 h:5,10 lever@14,2=solve bone@8,1 chest@3,2=coins:100?',
 '20':'boss@9,4=eel'});
dungeon('d8',{n:8,name:'The Root Cellars',theme:'root',song:'dunB',hush:1},
 '24-34:open 14-24:shut 34-33:key 22-21:shut 21-20:boss',{
 '24':'!exit wrap@5,3 spit@14,3 trap@3,8 o:7,5* t:17,1',
 '14':'!solve=kill wrap@5,5 wrap@13,5 trap@2,2 trap@17,8 chest@9,6=great?',
 '34':'!solve=kill big@9,4=ember spit@4,3 spit@15,3 wrap@9,7 chest@3,8=key?',
 '33':'chest@9,4=shard wrap@6,5 wrap@13,5 t:3,2*',
 '22':'!exit !solve=torch torch@5,3+ wrap@9,3 wrap@12,6 trap@2,5',
 '21':'!dark r:1,4,18,1 wrap@5,7 wrap@14,7 moth@9,6 t:2,2,3,1*',
 '20':'boss@9,4=quilt'});
dungeon('d9',{n:9,name:'The Pawnshop Below',theme:'pawn',song:'dunA',hush:1},
 '24-34 24-23 34-33 23-33 23-22:boss 22-12 22-32:key 32-31:f=mira 22-21 21-20:f=mira',{
 '24':'!exit guard2@5,4 guard2@14,4 o:4,7* o:7,3* t:1,1*',
 '34':'chest@15,7=great guard2@6,3 bone@13,4 o:9,3,1,5 t:17,1',
 '33':'guard2@5,5 bone@9,3 guard2@14,7 o:6,3,1,3 o:12,5,1,3 t:1,1',
 '23':'guard2@5,3 guard2@14,7 trap@2,2 trap@17,8 o:9,4,2,2 t:1,9',
 '22':'>:2,3,7,2 <:11,6,7,2 bone@4,7 bone@15,3 trap@9,2 t:1,1*',
 '12':'stair@4,3=d9:62:4,5 guard2@9,4 guard2@13,7 A:6,2,2,7 t:17,9',
 '62':'!solve=kill stair@4,3=d9:12:4,5 weak@12,5=d9light window@12,2 bone@8,3 bone@15,8 guard2@8,8 chest@16,2=key?',
 '32':'!solve=none J:6,2,1,4* npc@9,3=mira guard2@5,8 guard2@14,8 chest@3,2=shard',
 '31':'big@9,4=iron bone@5,4 bone@14,4 guard2@9,8',
 '21':'A:7,2,2,7 A:11,2,2,7 trap@2,3 trap@17,6 guard2@5,5 t:1,1*',
 '20':'boss@9,4=under'});
dungeon('d10',{n:10,name:'The Cold Store',theme:'ice',song:'dunB',hush:1},
 '24-23 23-22:shut 62-52 62-63 62-72:key 72-71 81-80:shut',{
 '24':'!exit r:8,1,4,2 #:7,1,1,2 #:12,1,1,2 i:4,4,12,4 peng@6,6 peng@13,6 t:1,1*',
 '23':'!solve=kill i:1,1,18,9 peng@5,3 peng@14,3 peng@9,6 o:5,5*',
 '22':'!fall=62:9,3 weak@9,5=d10hole bone2@4,4 bone2@15,4 moth@9,2 t:1,1*',
 '62':'^:5,5,3,3* bone2@4,3 bone2@15,8 bar@9,7 stair@3,2=d10:22:3,3 t:17,1',
 '52':'!solve=kill i:3,1,14,9 peng@6,3 peng@13,7 peng@8,7 chest@3,5=key? chest@15,2=shard',
 '63':'^:1,3,18,4 h:5,10 h:3,0 k:12,7,1,3 chest@15,8=great bone2@7,8 moth@14,8',
 '72':'big@9,4=coat bone2@5,5 bone2@14,5 i:3,6,14,3',
 '71':'!fall=81:9,7 _:9,2,2,1 block@9,5=d10block bone2@4,5 bone2@15,5 stair@3,8=d10:72:9,8 t:17,1',
 '81':'!solve=flag:d10block switch@9,5=d10block stair@3,3=d10:71:3,7 peng@6,7 peng@14,7 i:5,5,3,3*',
 '80':'boss@9,4=king'});
dungeon('d11',{n:11,name:'The Rainworks',theme:'rain',song:'dunA',hush:1},
 '24-23 23-13 13-12 23-33 23-22:key 22-32 32-31:shut 31-30:boss',{
 '24':'!exit _:1,4,18,2 h:5,0 h:14,0 h:5,10 spit@3,7 spit@15,7 t:17,9',
 '23':'bar@5,5 bar@14,5 ^:8,3,4,1 ^:8,7,4,1 wrap@9,5 wraith@4,8 o:3,3+ t:1,1',
 '13':'!solve=dt dtorch@5,3 dtorch@14,3 wraith@9,7 o:9,5 chest@3,8=coins:100?',
 '12':'!solve=dt dtorch@5,3 dtorch@14,3 wraith@9,7 chest@9,5=great?',
 '33':'!solve=kill spit@5,3 spit@14,3 wrap@9,7 bar@9,5 chest@15,8=key? chest@16,2=coins:50',
 '22':'big@9,4=block wrap@5,6 wrap@14,6 o:6,3*',
 '32':'!dark !solve=switch switch@9,5 wraith@5,4 wraith@14,7 o:6,5*',
 '31':'!dark wraith@5,4 moth@14,4 t:2,2,3,1*',
 '30':'boss@9,3=gutter'});
dungeon('d12',{n:12,name:'The Kiln',theme:'kiln',song:'dunB',hush:1},
 '24-14 24-34 24-23:key 23-22 22-21 21-20 20-10 10-11:boss',{
 '24':'!exit L:1,3,18,5 Q:9,7 R:9,3,1,4 R:1,5,18,1 S:9,5 bar@4,9',
 '14':'!solve=kill shell@5,4 bone2@13,3 bone2@12,7 chest@4,5=key? L:7,1,4,2 L:7,8,4,2',
 '34':'!sky _:12,1,7,9 h:19,3 h:9,3 chest@17,2=shard ,:16,2,3,3 bone2@6,4 bone2@6,7',
 '23':'L:1,4,18,3 #:6,1,1,3 #:13,1,1,3 pipe@4,8=16,2 pipe@9,8=3,2 pipe@15,8=11,2 pipe@15,2=4,7 pipe@4,2=9,7 pipe@12,2=15,7 chest@17,1=great shell@7,8 wraith@12,8',
 '22':'big@9,4=shield3 shell@5,4 shell@14,4 bone2@9,8 L:3,6,3,2*',
 '21':'beam@0,3=r beam@19,6=l beam@0,8=r bone2@5,5 t:17,1',
 '20':'!dark L:1,1,18,7 Q:9,7 R:9,3,1,4 R:4,3,5,1 R:4,3,1,3 R:1,5,4,1 moth@14,5',
 '10':'chime@15,3 O:1,7,18,1 L:4,3,7,2 bone2@9,6 wraith@3,6 chest@16,1=coins:200',
 '11':'boss@9,3=kiln'});
dungeon('d13',{n:13,name:'The Muffled Tower',theme:'muffle',song:'final',hush:1},
 '25-15 25-35 25-24:key 24-23:key 23-13:shut 23-22:shut 22-21:boss 21-20:shut 60-70:shut 70-80',{
 '25':'!exit guard2@5,4 guard2@14,4 o:5,7* o:3,3* rug@9,5',
 '15':'_:9,1,4,9 h:5,4 k:1,7,6,1 #:7,1,1,2 #:7,7,1,3 chest@3,8=key bone2@3,3 h:15,3',
 '35':'!solve=switch r:6,1,1,9 switch@12,5 shell@9,3 shell@14,7 chest@16,5=key? bar@9,7',
 '24':'!torchlight _:1,3,18,5 I:5,7,1,1 I:5,5,1,2 I:5,5,8,1 I:12,3,1,3 I:9,3,4,1 torch@3,8 torch@16,8',
 '23':'!solve=kill i:2,1,16,9 boss@9,4=choir3',
 '13':'chest@5,5=great big@13,5=redcoat trap@2,2 trap@17,8 t:1,9',
 '22':'>:2,3,7,2 <:11,6,7,2 beam@0,5=r bone2@4,7 bone2@15,3 t:1,1*',
 '21':'!solve=kill boss@9,4=plough2',
 '20':'!solve=torch !dark torch@5,3+ wraith@9,7 wraith@14,5 stair@9,2=d13:60:3,5?',
 '60':'!sky !solve=kill !fall=20:9,7 _:1,1,18,1 _:1,9,18,1 _:1,1,1,9 boss@10,4=cock2',
 '70':'!sky _:4,1,5,9 _:11,1,5,9 h:11,4 h:17,6 h:8,8 h:2,2',
 '80':'boss@9,3=vane2 candle@5,2 candle@14,2'});
dungeon('d14',{n:14,name:'Under the Unrung Bell',theme:'bell',song:'final',hush:1},'',{
 '00':'!noexit boss@9,3=quiet lamp@4,3 lamp@15,3'});

// entrance lookup: which overworld spot leads to an area or room, so leaving puts you back outside
const OUT={};
for(const k in ROOMS)for(const e of ROOMS[k].ents)if(/^(door|house|hole|keep|tree)$/.test(e.t)&&e.arg){const [a,b]=e.arg.split(':');
  const key=a+'/'+b;if(!OUT[key])OUT[key]={room:k,x:e.tx,y:e.ty+(e.t==='tree'?1:1)}}
OUT['d9/24']={room:'hush/02',x:15,y:5};OUT['in/bellpool']={room:'hush/31',x:9,y:7};OUT['in/tunnel2']={room:'vale/30',x:3,y:4};
OUT['d3/24'].y=5;OUT['in/checker'].y=5;OUT['d10/24'].y=5;OUT['d8/22'].y=5;OUT['in/four'].y=5;OUT['in/icecave'].y=5;OUT['in/tomb'].y=5;OUT['in/cistern'].y=5;OUT['d12/24'].y=5;OUT['d13/25'].y=5;OUT['d11/24'].y=5;OUT['d6/24'].y=5;OUT['d5/24'].y=5;OUT['d7/24'].y=6;OUT['in/tunnel'].y=4;
const PRETTY=s=>String(s).replace('Thieves_Row',"Thieves' Row").replace(/_/g,' ').replace('Bell-','Bell-').replace(/\b(\w+)s (Room|House|Field|Grove|Row|Tomb)\b/,"$1's $2");
