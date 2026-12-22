// Produced by Jack Orville Rose Jr.
// Manufacturing Point — raw-material classification: supply group > group > group class > item class > item id.
// The taxonomy is a working scheme built from the 92 items in the game (SIMDATA.RAWMAT); it is not an industry standard
// (such as UNSPSC or eCl@ss). Every item id appears exactly once. Player changes are saved in localStorage 'mp.matclass'
// and override this table.
(function(){'use strict';
var T=[
// Metals & alloys
['RM01','Metals & alloys','Ferrous','Scrap & returns','Steel scrap'],
['RM72','Metals & alloys','Ferrous','Scrap & returns','Steel scrap'],
['RM74','Metals & alloys','Ferrous','Scrap & returns','Steel scrap'],
['RM89','Metals & alloys','Ferrous','Scrap & returns','Pig iron & foundry returns'],
['RM02','Metals & alloys','Ferrous','Alloying additives','Ferroalloys'],
['RM04','Metals & alloys','Ferrous','Bar, rod & tube','Carbon steel bar'],
['RM14','Metals & alloys','Ferrous','Bar, rod & tube','Wire rod'],
['RM49','Metals & alloys','Ferrous','Bar, rod & tube','Wire rod'],
['RM34','Metals & alloys','Ferrous','Bar, rod & tube','Bearing steel'],
['RM63','Metals & alloys','Ferrous','Bar, rod & tube','Tool steel bar'],
['RM05','Metals & alloys','Ferrous','Pipe & tube','Seamless pipe'],
['RM06','Metals & alloys','Ferrous','Pipe & tube','Line pipe'],
['RM13','Metals & alloys','Ferrous','Flat products','Stainless sheet'],
['RM62','Metals & alloys','Ferrous','Flat products','Steel coil'],
['RM07','Metals & alloys','Non-ferrous','Aluminium','Ingot'],
['RM84','Metals & alloys','Non-ferrous','Aluminium','Extrusions & castings'],
['RM82','Metals & alloys','Non-ferrous','Aluminium & copper','Foil'],
['RM23','Metals & alloys','Non-ferrous','Magnesium','Ingot'],
['RM22','Metals & alloys','Non-ferrous','Copper & brass','Wire'],
['RM24','Metals & alloys','Non-ferrous','Copper & brass','Rod'],
['RM35','Metals & alloys','Specialty','Powders','Metal AM powder'],
['RM64','Metals & alloys','Specialty','Hard materials','Carbide & PDC cutters'],
['RM11','Metals & alloys','Joining','Welding consumables','Wire & flux'],
// Polymers & coatings
['RM09','Polymers & coatings','Thermoplastics','Polyethylene','Pipe compound'],
['RM21','Polymers & coatings','Thermoplastics','Polyethylene','Moulding resin'],
['RM10','Polymers & coatings','Thermoplastics','Polyethylene','Colour masterbatch'],
['RM46','Polymers & coatings','Thermoplastics','PVC','Resin'],
['RM47','Polymers & coatings','Thermoplastics','PVC','Stabilizer & lubricant'],
['RM48','Polymers & coatings','Thermoplastics','PVC','Filler'],
['RM36','Polymers & coatings','Thermoplastics','Engineering polymers','Polyamide powder'],
['RM17','Polymers & coatings','Pipe coating','Polyethylene coating','Topcoat & adhesive'],
['RM16','Polymers & coatings','Coatings & finishes','Powder coatings','Fusion-bonded epoxy'],
['RM20','Polymers & coatings','Coatings & finishes','Powder coatings','Polyester powder'],
['RM19','Polymers & coatings','Coatings & finishes','Liquid paints','Industrial paint'],
['RM86','Polymers & coatings','Coatings & finishes','Liquid paints','E-coat & paint'],
['RM67','Polymers & coatings','Coatings & finishes','Liquid paints','Finishes & adhesives'],
// Chemicals & process materials
['RM58','Chemicals & process materials','Water treatment','Coagulants & disinfectants','Alum'],
['RM59','Chemicals & process materials','Water treatment','Coagulants & disinfectants','Hypochlorite'],
['RM60','Chemicals & process materials','Water treatment','Polymers','Dewatering polymer'],
['RM52','Chemicals & process materials','Oil & gas treatment','Production chemicals','Inhibitor & demulsifier'],
['RM53','Chemicals & process materials','Oil & gas treatment','Gas treating','Amine'],
['RM54','Chemicals & process materials','Oil & gas treatment','Gas treating','Glycol'],
['RM57','Chemicals & process materials','Oil & gas treatment','Gas distribution','Odorant'],
['RM56','Chemicals & process materials','Refining','Catalysts','Refinery catalyst'],
['RM15','Chemicals & process materials','Surface treatment','Plating','Zinc plating chemicals'],
['RM50','Chemicals & process materials','Surface treatment','Plating','Zinc anodes & chemicals'],
['RM88','Chemicals & process materials','Hydrometallurgy & mineral processing','Reagents','Acid & reagents'],
['RM75','Chemicals & process materials','Hydrometallurgy & mineral processing','Reagents','Bentonite & flotation reagents'],
['RM45','Chemicals & process materials','Construction chemicals','Admixtures','Concrete admixtures'],
['RM78','Chemicals & process materials','Battery materials','Cell materials','Cathode'],
['RM79','Chemicals & process materials','Battery materials','Cell materials','Anode'],
['RM80','Chemicals & process materials','Battery materials','Cell materials','Electrolyte'],
['RM81','Chemicals & process materials','Battery materials','Cell materials','Separator'],
['RM03','Chemicals & process materials','Foundry & melt','Moulding & lining','Sand & binder'],
['RM30','Chemicals & process materials','Foundry & melt','Moulding & lining','Refractory'],
['RM73','Chemicals & process materials','Foundry & melt','Melting','Graphite electrodes'],
// Industrial gases & energy
['RM12','Industrial gases & energy','Industrial gases','Inert & shielding','Argon / CO₂ mix'],
['RM31','Industrial gases & energy','Industrial gases','Inert & shielding','Liquid argon'],
['RM32','Industrial gases & energy','Industrial gases','Inert & shielding','Liquid nitrogen'],
['RM33','Industrial gases & energy','Industrial gases','Oxidising','Liquid oxygen'],
['RM61','Industrial gases & energy','Fuels & feedstock','Fuels','Natural gas'],
['RM55','Industrial gases & energy','Fuels & feedstock','Feedstock','Crude oil'],
// Minerals, aggregates & natural materials
['RM38','Minerals, aggregates & natural materials','Cement raw materials','Kiln feed','Limestone'],
['RM39','Minerals, aggregates & natural materials','Cement raw materials','Kiln feed','Shale & clay'],
['RM40','Minerals, aggregates & natural materials','Cement raw materials','Additives','Gypsum'],
['RM41','Minerals, aggregates & natural materials','Cement raw materials','Additives','Iron additive'],
['RM42','Minerals, aggregates & natural materials','Concrete materials','Binder','Portland cement'],
['RM43','Minerals, aggregates & natural materials','Concrete materials','Aggregates','Sand'],
['RM44','Minerals, aggregates & natural materials','Concrete materials','Aggregates','Coarse aggregate'],
['RM68','Minerals, aggregates & natural materials','Glass raw materials','Batch materials','Silica sand'],
['RM69','Minerals, aggregates & natural materials','Glass raw materials','Batch materials','Soda ash'],
['RM70','Minerals, aggregates & natural materials','Glass raw materials','Recycled glass','Cullet'],
['RM71','Minerals, aggregates & natural materials','Glass raw materials','Glass stock','Borosilicate tubing & rod'],
['RM37','Minerals, aggregates & natural materials','Forest products','Logs & lumber','Saw logs'],
['RM65','Minerals, aggregates & natural materials','Forest products','Logs & lumber','Lumber'],
['RM66','Minerals, aggregates & natural materials','Forest products','Panels','Plywood & MDF'],
['RM77','Minerals, aggregates & natural materials','Forest products','Nursery stock','Seedlings'],
['RM76','Minerals, aggregates & natural materials','Mining supplies','Explosives','Emulsion explosive'],
// Components & assemblies
['RM27','Components & assemblies','Valve & flow components','Actuation','Actuators'],
['RM28','Components & assemblies','Valve & flow components','Valve internals','Trim kits'],
['RM29','Components & assemblies','Valve & flow components','Sealing','Gasket & packing sets'],
['RM08','Components & assemblies','Electronics','Meter electronics','Electronics kits'],
['RM83','Components & assemblies','Vehicle & engine components','Energy storage','Battery packs'],
['RM85','Components & assemblies','Vehicle & engine components','Vehicle sets','Purchased component sets'],
['RM90','Components & assemblies','Vehicle & engine components','Engine parts','Purchased engine components'],
['RM91','Components & assemblies','Vehicle & engine components','Engines','Diesel engines'],
['RM87','Components & assemblies','End-of-life & service','Recycling feedstock','End-of-life packs & vehicles'],
['RM92','Components & assemblies','End-of-life & service','Service parts','Service parts, filters & fluids'],
// Consumables & packaging
['RM25','Consumables & packaging','Packaging','Pallets & crates','ISPM 15 timber'],
['RM26','Consumables & packaging','Packaging','Cartons & film','Cartons, film & strapping'],
['RM51','Consumables & packaging','Packaging','Cartons & film','Corrugated cartons & labels'],
['RM18','Consumables & packaging','Abrasives','Blasting media','Steel grit & shot']
];
var KEY='mp.matclass',ov={};try{ov=JSON.parse(localStorage.getItem(KEY)||'{}')||{};}catch(e){ov={};}
var base={};T.forEach(function(r){base[r[0]]=r.slice(1);});
function get(id){return ov[id]||base[id]||['Unclassified','Unclassified','Unclassified','Unclassified'];}
function save(){try{localStorage.setItem(KEY,JSON.stringify(ov));return true;}catch(e){return false;}}
window.MATCLASS={table:T,get:get,
 set:function(id,path){ov[id]=path.slice(0,4);return save();},
 reset:function(id){delete ov[id];return save();},
 isChanged:function(id){return !!ov[id];},
 levels:['Supply group','Group','Group class','Item class'],
 // distinct values at depth d (0..3) for items whose path matches the earlier selections in sel[]
 options:function(ids,sel,d){var seen={},out=[];ids.forEach(function(id){var p=get(id);for(var i=0;i<d;i++)if(sel[i]&&p[i]!==sel[i])return;if(!seen[p[d]]){seen[p[d]]=1;out.push(p[d]);}});return out.sort();},
 // all values used anywhere at depth d under the chosen parent (for the editor), so a player can pick a sensible category
 allUnder:function(sel,d){var seen={},out=[];Object.keys(base).concat(Object.keys(ov)).forEach(function(id){var p=get(id);for(var i=0;i<d;i++)if(sel[i]&&p[i]!==sel[i])return;if(!seen[p[d]]){seen[p[d]]=1;out.push(p[d]);}});return out.sort();}};
})();
