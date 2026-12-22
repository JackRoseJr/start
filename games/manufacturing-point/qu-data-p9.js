// Produced by Jack Orville Rose Jr.
// Manufacturing Point — QUALITY UNIVERSITY, track "P9 Pipe Coating Plant — Quality & Safety".
// Written for the upgraded P9 Pipe Processing & Coating Plant (basement B1, ground L1, mezzanine L2, roof deck L3).
// Facts were checked against regulator, standards-body or industry-safety text in December 2026; each claim, source
// and confidence label is in P9_CONTENT_VERIFICATION.md. Coating thicknesses, test voltages, peel limits, salt limits
// and gauge tolerances are deliberately NOT taught as numbers: read the specification or procedure that applies to the job.
// This is awareness training in a simulation: it is not an OSHA, ISO or third-party certification, and a qualified
// person must review it before real-world use.
window.QUC=window.QUC||[];window.QUA=window.QUA||(c=>window.QUC.push(c));

QUA({id:'p9s1',t:'P9 Pipe Coating Safety 1 — Abrasive Blasting, Dust, Noise and Compressed Air',tr:'p9',src:'OSHA abrasive blasting fact sheet and shipyard guidance; NIOSH; HSE CN7; OSHA 1910.95, 1910.169',mins:15,
goal:'the hazards of the P9 blast machine, its dust and noise, and the compressed air that drives it. This is awareness training, not a certification',
s:[
['Why blasting is a health hazard','C4',"Abrasive blasting is done to prepare a surface for coating. OSHA says it can create high levels of dust and noise, and that the abrasive and the surface being blasted may contain toxic metals. NIOSH says that if the process is not isolated from the operator, blasting dust is a very great health risk to the lungs.",["Blasting makes dust and noise","Dust can carry toxic metals","Isolate the operator from the dust","Know what is being blasted"],"The blast machine."],
['Silica and substitution','C4',"When the abrasive or the surface contains silica, workers can be exposed to respirable crystalline silica. The North Carolina labor department advises using silica-free abrasives whenever possible, which is called substitution. Choosing the abrasive is a safety decision as well as a quality decision.",["Silica dust harms lungs","Use silica-free abrasive where possible","Substitution comes before a mask","Follow the plant's abrasive specification"],"The abrasive hopper and media store."],
['Protective equipment for blasting','C4',"Hearing and eye protection are required, and respiratory protection may be required, according to OSHA's shipyard guidance. The UK HSE advises an air-fed CE-marked blasting helmet for a blaster, with breathing-quality air supplied. A dust mask is not the same as air-fed protection.",["Hearing protection","Eye protection","Air-fed helmet where the plant requires it","Air supplied must be breathing quality"],"The blast cabinet and operator position."],
['Noise and hearing conservation','C4',"OSHA says blasting can produce noise that causes substantial hearing loss, and that employers must run a hearing conservation program under the occupational noise standard. Wear hearing protection every time and attend your hearing tests.",["Noise damages hearing for good","Wear hearing protection","Go to your hearing tests","OSHA 1910.95 is the noise standard"],"The noise sign at the blast booth."],
['Dust control and housekeeping','C17','Dust from the blast machine is drawn to the roof filter. OSHA says dust concentration in the breathing zone of the blasting operator must be kept below the limits in its air contaminant standard. Keep the extraction running, report a rising filter pressure drop, and do not dry-sweep settled dust into the air.',["Extraction must be running","Report a rising pressure drop","Clean without raising dust","Do not blow dust off with air"],'The extraction filter.'],
['Compressed air and the receiver','C9','The compressor, dryer and receiver supply the blast machine. OSHA 1910.169 covers air receivers. An air receiver holds stored energy, so it is inspected, drained and protected by its safety valve, and nobody works on it until the air is released and the supply is isolated.',["A receiver holds stored energy","Safety valve is never blocked or altered","Drain the receiver as the procedure says","Isolate and release air before work"],'The compressor and receiver.'],
['Air jets and hose whip','C9','Compressed air can injure. A jet can drive dust or chips into the eye or skin, and a loose hose can whip. Do not use compressed air to clean your clothes or skin, check hose couplings and restraints, and shut off and release air before changing a nozzle or hose.',["Never point air at a person","Never clean skin or clothes with air","Check couplings and restraints","Release air before changing a hose"],'The blast hose and couplings.']
],
q:[
["What does OSHA say abrasive blasting can create?","High levels of dust and noise","Only light","Only heat","No hazards","Dust and noise."],
["What can both the abrasive and the blasted surface contain?","Toxic metals or silica","Nothing harmful","Only water","Only paint","Toxic dust."],
["Which control comes before a mask when choosing abrasive?","Substitution with a silica-free abrasive","Using more dust","Removing the guards","Skipping tests","Substitute first."],
["What does an air-fed helmet need to be supplied with?","Breathing-quality air","Shop air of any quality","Nothing","Cold water","Breathing air."],
["Is a simple dust mask the same as air-fed protection?","No","Yes always","Only on Fridays","Only indoors","Not the same."],
["What does OSHA 1910.95 cover?","Occupational noise exposure","Ladders","Welding gas","Forklifts","Noise."],
["What does a rising filter pressure drop tell you?","The filter is clogging, so report it","The filter is perfect","Nothing","The air is cleaner","Report it."],
["What must happen before working on an air receiver?","Air released and supply isolated","Just wait a minute","Turn up the pressure","Remove the safety valve","Release and isolate."],
["May you clean your clothes with compressed air?","No, the jet can injure","Yes","Only at lunch","Only with a hose","No."],
["Which standard covers air receivers in this course?","OSHA 1910.169","OSHA 1910.22","ISO 8501-1","API 5B","1910.169."]
]});

QUA({id:'p9s2',t:'P9 Pipe Coating Safety 2 — Powder Fire, Induction, High-Voltage Testing and Lockout',tr:'p9',src:'IMCA safety flash SF 05/06; Miller induction EMF bulletin; ASTM G62; NACE SP0490; OSHA 1910.147',mins:15,
goal:'the fire, magnetic field, high-voltage and stored-energy hazards on the P9 coating line. This is awareness training, not a certification',
s:[
['Epoxy powder can flash-fire','C11',"IMCA reported a flash fire when fusion-bonded epoxy powder escaped from a coating machine and met a naked flame. The flame travelled through the powder cloud back to the machine and set it on fire, and one crew member was burned. Treat coating powder as combustible dust.",["Powder clouds can ignite","Keep flames and sparks away","Report powder leaks at once","Hot work needs a permit near powder"],"The powder store and coating booth."],
['Housekeeping for combustible powder','C5','IMCA advises no naked flames or smoking where flammable dust gathers, and never cleaning equipment that holds flammable dust with an air blower. Use an explosion-proof vacuum cleaner instead. An air blower puts powder into the air, where it can ignite.',["No flames or smoking near powder","Do not clean with an air blower","Use an approved vacuum","Report excessive powder release"],'The FBE booth.'],
['Induction heating and magnetic fields','C5',"A manufacturer's bulletin says induction heating creates electromagnetic fields near the heating circuit, and that people with body-worn medical devices, and pregnant workers, should consult their doctor and the device maker before going near it. Keep metal jewelry and metal items away from the heating area.",["The coil makes strong fields","Medical devices: ask your doctor first","Keep metal items away","Follow the posted exclusion zone"],"The induction coil on the coating line."],
['Hot pipe and coating burns','C6','Pipe leaves the induction heater hot, and the extruded polyethylene film is hot when it wraps the pipe. Burns happen by touching hot pipe or the equipment around it. Use gloves, keep clear of the wrap area, and wait for the quench before touching.',["Hot pipe burns","Hot film burns","Gloves and sleeves","Wait for the quench"],'The wrap station and the quench.'],
['High-voltage holiday testing','C7','A holiday detector finds pinholes and thin spots in the coating by passing a high voltage over it, as described in ASTM G62. Industry standards say users must set up their own health and safety practice. Only trained people use the detector, it is grounded to the pipe, and nobody touches the electrode or the pipe while it is energised.',["Only trained people run the detector","Ground it as the procedure says","Do not touch the electrode","Follow the posted test area"],'The holiday detector.'],
['Quench water and wet floors','C10','The quench uses large amounts of water, so the floor round it is wet. Keep walkways clear, wear non-slip boots, and keep water away from electrical equipment. Warm water in a cooling tower can grow Legionella, so the tower is dosed and checked.',["Wet floors cause falls","Keep water away from electrics","Non-slip boots","Report leaks"],'The quench tank and recirculation pumps.'],
['Lockout for coating line maintenance','C5',"OSHA 1910.147 covers the control of hazardous energy. Prepare, shut down, isolate, lock and tag, release stored energy such as air pressure and verify. On this line stored energy includes compressed air, hot oil or water, pressurised powder feed and the high-voltage detector.",["Lock and tag every source","Release stored energy","Verify zero energy","Only the person who locked it removes the lock"],'The lockout board.']
],
q:[
["What happened in the IMCA safety flash?","FBE powder met a naked flame and caught fire","A pipe rolled","A hose snapped","A guard was missing","Powder flash fire."],
["How should flammable dust equipment not be cleaned?","With an air blower","With an approved vacuum","By following the procedure","By stopping the machine first","No air blower."],
["What kind of vacuum should be used?","An explosion-proof one","Any shop vacuum","A leaf blower","A fan","Explosion-proof."],
["Who should consult a doctor before going near induction heating?","People with body-worn medical devices and pregnant workers","Nobody","Only managers","Only visitors","Per the bulletin."],
["What should you keep away from the induction coil?","Metal jewelry and metal items","Plastic cups","Paper","Nothing","Metal items."],
["What does a holiday detector find?","Pinholes and thin spots in the coating","Wall thickness","Pipe length","Steel grade","Holidays."],
["Who may use the holiday detector?","Trained people following the procedure","Anyone","Visitors","Nobody","Trained only."],
["Which standard describes holiday detection of pipeline coatings?","ASTM G62","ISO 8501-1","API 5B","OSHA 1910.95","G62."],
["What must happen to stored energy before maintenance?","It is released and verified","It is ignored","It is increased","It is hidden","Release and verify."],
["Why are cooling towers dosed and checked?","Warm water can grow Legionella","To make noise","To heat the plant","For colour","Legionella."]
]});

QUA({id:'p9q1',t:'P9 Pipe Coating Quality 1 — Surface Preparation and the Coating Record',tr:'p9',src:'ISO 8501-1, 8502-9, 8503-2, 8504-2; ISO 21809-1; NACE SP0490',mins:15,
goal:'how surface preparation and coating application are checked and recorded in P9. This is awareness training, not a certification',
s:[
['Why surface preparation decides coating life','C4',"The ISO 8504-2 introduction says the performance of a protective coating depends on rust and mill scale, on surface contaminants such as salts, dust, oils and greases, and on the surface profile. A coating applied over a poor surface fails early, however good the coating is.",["Rust and mill scale","Salts, dust, oils and grease","Surface profile","Poor prep means early failure"],"The blast machine output."],
['The ISO 8501, 8502, 8503, 8504 family','C14','ISO 8501 is visual assessment of cleanliness, ISO 8502 is tests for cleanliness, ISO 8503 is surface roughness of blast-cleaned steel and ISO 8504 is surface preparation methods. Each answers a different question about the surface.',["8501: visual cleanliness","8502: cleanliness tests","8503: roughness","8504: preparation methods"],'The surface cleanliness lab.'],
['Soluble salts and dust','C14','ISO 8502-9 is a field method for measuring water-soluble salts by conductivity. A surface can look clean and still carry invisible salts. Pipe that fails the test is re-blasted and re-tested. The limit is in the coating specification, not in this course.',["Clean-looking pipe can still carry salts","ISO 8502-9: conductivity method","Fail means re-blast and retest","The specification gives the limit"],'The salt test kit.'],
['Surface profile','C14','ISO 8503-2 describes a visual and tactile comparator method for grading the profile made by blasting. The profile gives the coating something to grip, and the required range is in the specification.',["Profile helps adhesion","Comparator method: ISO 8503-2","Record the reading","Specification gives the range"],'The profile comparator.'],
['Coating system records','C12','ISO 21809-1 covers plant-applied three-layer polyethylene and polypropylene coatings for pipelines. Its contents include an application procedure specification, a pre-production trial and an inspection and testing plan. The plant follows the procedure and the plan, and records every step.',["ISO 21809-1 covers 3LPE and 3LPP","A procedure and a test plan exist","Follow them","Record every step"],'The control room records.'],
['Holiday detection as a quality record','C13','NACE SP0490 covers holiday detection of fusion-bonded epoxy coatings, and says the detector is used under the direction of a qualified inspector. A holiday is a defect, so it is marked, repaired by an approved method, retested and recorded.',["Holidays are marked","Repair by approved method","Retest after repair","Qualified inspector directs the test"],'The holiday test record.'],
['Traceability from mill to yard','C12','Each joint is linked to its mill certificate, its heat number, its blast record, its coating batches and its test results, and the marking on the pipe lets all of that be found. A joint with a missing record is held, not shipped.',["Joint marking links to records","Missing record means hold","Mill certificate and heat number","Batch numbers of coating materials"],'The joint traceability screen.']
],
q:[
["Which ISO series covers surface roughness of blast-cleaned steel?","ISO 8503","ISO 8501","ISO 8502","ISO 8504","8503."],
["Which ISO series covers visual assessment of cleanliness?","ISO 8501","ISO 8503","ISO 21809","ISO 9001","8501."],
["What does ISO 8502-9 measure by conductivity?","Water-soluble salts","Wall thickness","Pipe length","Noise","Salts."],
["Can pipe that looks clean still be contaminated?","Yes, with invisible salts","No","Only on Mondays","Only if wet","Yes."],
["What happens to pipe that fails the salt test?","Re-blast and retest","Coat it anyway","Ship it","Paint over","Re-blast."],
["Where is the required salt limit found?","In the coating specification","In this course","In memory","On a poster","Specification."],
["What does ISO 21809-1 cover?","Plant-applied 3LPE and 3LPP coatings","Cutting oil","Pipe threads","Noise","3LPE and 3LPP."],
["What do you do with a holiday found in the coating?","Mark, repair, retest and record","Ignore it","Hide it","Ship it","Repair route."],
["Who directs holiday detector use according to NACE SP0490?","A qualified coating inspector","Anyone","A visitor","Nobody","Qualified inspector."],
["What happens to a joint with a missing record?","It is held","It ships","It is painted","It is hidden","Held."]
]});

QUA({id:'p9q2',t:'P9 Pipe Coating Quality 2 — Beveling, Threading Gauges and Release',tr:'p9',src:'API 5L bevel practice; API Spec 5B; ISO 21809-1; ISO 9001:2015; PMC Lone Star gauge technical briefs',mins:15,
goal:'how pipe ends, thread gauges, coating tests and release are controlled in P9. This is awareness training, not a certification',
s:[
['Beveled ends','C2','Plain-end line pipe is normally supplied with ends beveled to 30 degrees, with a tolerance that does not allow less. The bevel angle and the root face are checked with a bevel gauge because they decide how the field weld fits. The exact limits come from the pipe specification.',["Bevel angle is checked","Root face is checked","Use a bevel gauge","The specification gives limits"],'The bevel gauge.'],
['Thread gauges','C3','API Spec 5B covers threading, gauging and thread inspection of casing, tubing and line pipe threads. Ring and plug gauges check the thread at hand-tight make-up and report a standoff, which is the distance between the gauge and the end of the pipe or coupling. Read it against the gauge certificate.',["Ring and plug gauges","Standoff is measured","Read against the gauge record","API Spec 5B"],'The ring gauge on a threaded end.'],
['Gauge calibration','C15','Working gauges are checked against master gauges, wear is measured on a schedule, and the results are documented. A gauge that is worn out is withdrawn. A gauge with no valid calibration is quarantined and the work it checked is assessed.',["Working gauges are checked against masters","Wear is measured","Worn gauges are withdrawn","Out of calibration: quarantine and assess"],'The tool crib.'],
['Gauging after coating','C3','The standard text I read says threads are not expected to gauge within tolerance after coating or plating is applied. So thread gauging is done before coating or plating, and thread protectors guard the thread afterwards.',["Gauge before coating","Protect threads afterwards","Do not gauge coated threads as if bare","Record the result"],'The thread protector rack.'],
['Peel and adhesion','C16','ISO 21809-1 includes a peel strength test. A strip is cut from a coated sample and peeled, and the force and the way the coating lifts are recorded. The limit and the speed are from the specification.',["Peel test is a quality check","Record force and failure mode","Use the specified speed","A failure holds the batch"],'The peel rig.'],
['Nonconforming pipe','C12','ISO 9001:2015 clause 8.7 covers control of nonconforming outputs. Pipe that fails any test is identified and set aside, evaluated, then repaired and retested, accepted by concession from an authorised person, or scrapped. It is not shipped.',["Identify and set aside","Evaluate","Repair and retest or concession or scrap","Never ship it"],'The hold area.'],
['Release to the yard','C8','The last check is the record review: the heat, blast, coating and test records must match the marking on the pipe. Cutback length, protectors and marking are checked. Only then is the joint released. The control room signs off.',["Records match marking","Cutback checked","End protection fitted","Signed release"],'The release desk.']
],
q:[
["What bevel angle is normal for line pipe in this course?","30 degrees","90 degrees","10 degrees","Any","30 degrees."],
["What decides how the field weld fits?","Bevel angle and root face","Colour","Noise","Pallet","Bevel and root."],
["Which API specification covers thread gauging?","API Spec 5B","API 650","ISO 8501","ASTM G62","5B."],
["What is standoff?","The distance from the gauge to the pipe or coupling end","Wall thickness","Weight","Colour","Standoff."],
["What do working gauges get checked against?","Master gauges","Each other randomly","Nothing","Paint","Master gauges."],
["What happens to a gauge with no valid calibration?","Quarantined and the work assessed","Used anyway","Painted","Hidden","Quarantine."],
["When should threads be gauged?","Before coating or plating","Only after coating","Never","In the dark","Before."],
["What does ISO 21809-1 include as a test?","Peel strength","Noise level","Wire drawing","Gas flow","Peel."],
["What does ISO 9001:2015 clause 8.7 cover?","Control of nonconforming outputs","Calibration","Noise","Gas","8.7."],
["What must match before a joint is released?","Heat, blast, coating and test records and the marking","Only the colour","Only the price","Nothing","Records."]
]});
