// Produced by Jack Orville Rose Jr.
// Manufacturing Point — QUALITY UNIVERSITY, track "P11 3D Printing Plant — Quality & Safety".
// Written for the upgraded P11 Additive Manufacturing (3D Printing) Plant (basement B1, ground L1, mezzanine L2, roof deck L3).
// Facts were checked against regulator, research-institute and standards-body text in December 2026; each claim, source
// and confidence label is in P11_CONTENT_VERIFICATION.md. Powder size limits, oxygen set points, laser powers and test
// acceptance values are deliberately NOT taught as numbers: read the standard or procedure that applies to the job.
// This is awareness training in a simulation: it is not an OSHA, ISO or third-party certification, and a qualified
// person must review it before real-world use.
window.QUC=window.QUC||[];window.QUA=window.QUA||(c=>window.QUC.push(c));

QUA({id:'p11s1',t:'P11 3D Printing Safety 1 — Metal Powder, Fire and Dust',tr:'p11',src:'NIOSH additive manufacturing hazards; NIOSH HHE 2023-0034-3409; OSHA combustible metals material; WorkSafeBC; PA12 dust studies',mins:15,
goal:'the powder, fire and dust hazards of the P11 printers, powder store and finishing area. This is awareness training, not a certification',
s:[
['Hazards of additive manufacturing','Y2',"A NIOSH paper on additive manufacturing hazards lists powder bed fusion as a process with inhalation and skin exposure to powder and fume, explosion, and laser or radiation exposure. Machines can give a false illusion of safety, so treat every printer as a process with its own hazards.",["Powder: inhale and skin exposure","Fume","Explosion","Laser exposure"],"The metal printer farm."],
['Metal powder can burn','Y11',"OSHA material on combustible metals says metal dusts can burn or explode, and WorkSafeBC says metals such as aluminum, magnesium, titanium and iron can react with water, sometimes making a fire worse. Use Class D extinguishers made for metal fires, and know where they are.",["Fine metal powder is combustible","Some metal powders react with water","Class D extinguishers for metal fires","Know where they are"],"The powder store."],
['Cleaning up powder','Y1','WorkSafeBC says to use only vacuums designed for metal dusts, bonded and grounded to control static electricity. Do not sweep powder into a cloud and do not blow it off with air. Spills are reported and cleaned the way the procedure says.',["Use a vacuum made for metal dust","Bonded and grounded","No blowing powder with air","Report spills"],'The sieving station.'],
['Skin and breathing protection','Y1',"A NIOSH health hazard evaluation of a metal powder additive manufacturing facility looked at skin and inhalation exposures to metals during tasks such as powder handling and depowdering. Wear the gloves, eye protection and respiratory protection the procedure requires, and keep dusty clothing in the work area.",["Gloves and eye protection","Respirator where required","Keep dusty clothes in the area","Wash before eating"],'The glove box and depowdering bay.'],
['Plastic powder also burns','Y3',"A study of polyamide 12 powder for additive technologies measured its explosion characteristics and concluded that effective explosion prevention is needed when it is used. Polymer powder is not harmless dust: keep clouds down and ignition sources away.",["PA12 powder can explode as a cloud","Keep dust clouds down","No ignition sources","Housekeeping every shift"],"The PA12 printers."],
['Dust extraction','Y17','Powder and fume from the printers and finishing are drawn to the roof filter. A rising pressure drop means the filter is clogging, so report it. Collected metal dust is emptied into containers and with equipment made for it, never with a standard shop vacuum.',["Extraction must be running","Report a rising pressure drop","Empty dust safely","Isolate for filter change"],'The extraction filter.'],
['Lockout and compressed air','Y19','OSHA 1910.147 covers control of hazardous energy during servicing. The air receiver holds stored energy and is inspected and drained by procedure. Never point compressed air at a person or use it to blow powder off clothes.',["Lock out before service","Release stored air","Never blow powder with air","Isolate and verify"],'The compressor and lockout board.']
],
q:[
["Which process does the NIOSH paper list with powder, fume, explosion and laser exposure?","Powder bed fusion","Cold painting","Hand sanding only","Weighing","Powder bed fusion."],
["What can fine metal powder do?","Burn or explode","Nothing","Only rust","Only glow","Combustible."],
["What extinguisher is for metal fires?","Class D","Water","Foam","CO2 only","Class D."],
["What vacuum should be used for metal dust?","One made for metal dust, bonded and grounded","Any vacuum","A leaf blower","A fan","Metal-dust vacuum."],
["May you blow powder off clothes with compressed air?","No","Yes","Only a little","Only outdoors","No."],
["What did the NIOSH health hazard evaluation look at?","Skin and inhalation exposures to metals in a metal AM facility","Paint colour","Parking","Lighting only","HHE."],
["Is PA12 plastic powder safe from explosion?","No, it can explode as a cloud","Yes always","Only metals explode","It is water","Can explode."],
["What does a rising filter pressure drop mean?","The filter is clogging","The filter is new","Nothing","The air is clean","Clogging."],
["Which standard covers control of hazardous energy?","OSHA 1910.147","OSHA 1910.95","ISO 8501-1","ASTM G62","1910.147."],
["Who should keep dusty clothing in the work area?","Everyone who works with powder","Nobody","Only visitors","Only managers","Everyone."]
]});

QUA({id:'p11s2',t:'P11 3D Printing Safety 2 — Lasers, Argon, X-ray and Depowdering',tr:'p11',src:'OSHA laser hazards pages; NC Labor; NRC IN 85-87; OSHA interpretation 1995; 21 CFR 1020.40',mins:15,
goal:'the laser, inert gas and radiation hazards of the P11 printers and CT scanner. This is awareness training, not a certification',
s:[
['Laser classes','Y2',"OSHA lists Class 4 (IEC) lasers as an immediate skin and eye hazard from a direct or reflected beam, and a possible fire hazard. North Carolina's labor department describes Class 4 as 500 mW or greater power. Metal printers keep the laser inside an enclosure so that the machine in normal use is safer than the laser inside it.",["Class 4: skin and eye hazard","Reflected beam is also a hazard","Class 4 can start fires","Enclosure and interlocks protect you"],"The metal printer enclosure."],
['Interlocks and eye protection','Y2',"Stanford's laser safety manual says Class 4 control areas need interlocks or other controls that stop unprotected people entering while the laser is on, and eye protection must be readily available. Never defeat an interlock or open a printer while the laser is on.",["Do not defeat interlocks","Eye protection of the right type","Do not open a printer under laser","Follow the control area rules"],"The printer door interlock."],
['Argon can silently asphyxiate','Y19',"The NRC notes that inert gases such as nitrogen and argon are not toxic but can displace air and create an oxygen-deficient, immediately dangerous atmosphere, and that argon is heavier than air and collects in low spots. OSHA defines oxygen-deficient as less than 19.5 percent oxygen. Unconsciousness can occur rapidly and without warning.",["Argon displaces oxygen","Argon collects in low areas","Under 19.5 percent oxygen is deficient","No warning before collapse"],"The argon supply room."],
['Oxygen monitoring and entry','Y19','Argon rooms and printer chambers have oxygen monitors. Do not enter a space with an alarm or with a low oxygen reading. Entry into a chamber follows the confined space or entry procedure, with testing, and never alone.',["Watch the oxygen monitor","Obey the alarm","Test before entry","Never enter alone"],'The oxygen monitor.'],
['Opening the build chamber','Y5','When a build is finished the chamber is opened and the powder is removed. The chamber is opened only when the procedure says the atmosphere and temperature are safe, because hot or reactive powder and leftover argon can both be hazards. Wear the protective equipment the procedure requires.',["Wait for the chamber to be safe","Atmosphere and temperature checked","Wear required protective equipment","Hot parts burn"],'The depowdering bay.'],
['Cabinet X-ray and CT scanning','Y8',"A cabinet x-ray system is an x-ray tube inside an enclosure. 21 CFR 1020.40 requires that each door have at least two safety interlocks, and it sets an emission limit outside the cabinet. The CT scanner is used only with its doors closed and interlocks working, and a damaged interlock is reported at once.",["X-ray cabinet has interlocks","Doors need at least two interlocks","Keep doors closed during a scan","Report a damaged interlock"],"The CT scanner."],
['Wire EDM and finishing','Y6','Wire EDM uses electricity and a dielectric fluid, and finishing uses blast and polish tools that make noise and dust. Follow the procedure, wear hearing and eye protection, and lock out before changing wire or media.',["Electrical hazard","Noise and dust in finishing","Hearing and eye protection","Lock out before service"],'The EDM and finishing bays.']
],
q:[
["What does OSHA say about Class 4 lasers?","Skin and eye hazard from direct or reflected beam","Harmless","Only warm","Only visible","Immediate hazard."],
["What can a Class 4 laser also be?","A fire hazard","A flashlight","A magnet","A fan","Fire hazard."],
["Should you defeat a printer door interlock?","No","Yes","Only when in a hurry","Only at night","Never."],
["What does argon do to the air?","Displaces oxygen","Adds oxygen","Cools only","Nothing","Displaces oxygen."],
["Where does argon collect?","Low areas, as it is heavier than air","The ceiling","Nowhere","Only outdoors","Low spots."],
["What oxygen level does OSHA call deficient?","Less than 19.5 percent","More than 21","Exactly 20","Not defined","Under 19.5."],
["How much warning does low oxygen give?","Often none","A loud siren always","Days","A smell","No warning."],
["How many interlocks does 21 CFR 1020.40 require per cabinet door?","At least two","None","One optional","Ten","Two."],
["What do you do about a damaged x-ray interlock?","Report it at once","Ignore it","Tape it","Use the scanner anyway","Report."],
["Before changing EDM wire you should?","Lock out the machine","Leave it running","Open the door","Use a wet cloth","Lockout."]
]});

QUA({id:'p11q1',t:'P11 3D Printing Quality 1 — Powder, Process Control and Qualification',tr:'p11',src:'ISO/ASTM 52904; ISO/ASTM 52920; ISO 9001:2015',mins:15,
goal:'how powder, printing and records are controlled in P11. This is awareness training, not a certification',
s:[
['Why powder control matters','Y1',"The properties of a printed part depend on the powder that went in. The powder lot is checked, sieved, recorded and traced to the build, and a lot with a missing or failed result is held. Particle size and moisture limits come from the powder specification, not from this course.",["Powder affects the part","Check and record the lot","Sieve and qualify","Hold what fails"],"The sieving and conditioning station."],
['Powder lab checks','Y13','The powder lab measures particle size, flow and moisture on samples and records the result against the lot. A reading outside the specification stops the lot from being used. The lab instruments are calibrated and the calibration label is checked.',["Size, flow, moisture","Compare to the specification","Out of range: stop","Check calibration"],'The powder lab.'],
['ISO/ASTM 52904','Y2',"ISO/ASTM 52904 covers the operation and production control of metal powder bed fusion machines and processes for critical applications. A critical application is one where a failing part leads to immediate threats. It covers parts and test specimens made by laser and electron beams.",["Operation and production control of PBF","For critical applications","Laser and electron beam PBF","Failure means immediate threats"],"The printer control screen."],
['ISO/ASTM 52920','Y12',"ISO/ASTM 52920 sets qualification principles and requirements for industrial additive manufacturing processes and production sites. Its contents include a manufacturing management system and manufacturing assessment and review. The plant's records show that the process and site are controlled.",["Qualification of processes and sites","Manufacturing management system","Assessment and review","Records are the proof"],"The control room documents."],
['Build records and traceability','Y12','Each build record ties the part to its powder lot, its print parameters, its oxygen log, its stress-relief record, its test coupons and its CT result. A part with an incomplete record is held, not shipped.',["Build ID on every part","Powder lot linked","Parameters and oxygen log linked","Incomplete record: hold"],'The traceability screen.'],
['Calibration','Y15','Gauges and instruments are calibrated against references. A gauge found out of calibration is quarantined, and the results it produced since the last good check are assessed. ISO 9001:2015 expects measuring resources to be suitable for their purpose.',["Check the label","Quarantine a bad gauge","Assess earlier results","Record the check"],'The tool crib.'],
['Stress relief and support removal','Y5','Printed parts are stress-relieved on the plate and then cut off and cleaned of supports. The furnace chart is a record: temperature and time must match the procedure, and a chart that does not match holds the build for review.',["Furnace chart is a record","Temperature and time per procedure","Mismatch holds the build","Cut off supports as instructed"],'The stress-relief furnace.']
],
q:[
["What does ISO/ASTM 52904 cover?","Operation and production control of metal powder bed fusion","Cutting oil","Pipe threads","Forklifts","52904."],
["What is a critical application in ISO/ASTM 52904?","One where part failure leads to immediate threats","A colour choice","A holiday","A lunch","Immediate threats."],
["Which energy sources does 52904 cover for PBF?","Laser and electron beams","Hand tools only","Water","Wind","Both beams."],
["What does ISO/ASTM 52920 cover?","Qualification of industrial AM processes and production sites","Noise","Gas","Paint","52920."],
["Where do powder size limits come from?","The powder specification","This course","Memory","A poster","Specification."],
["What happens to a powder lot with a failed result?","It is held","It is used","It is hidden","It is shipped","Hold."],
["What does a build record tie together?","Powder lot, parameters, oxygen log, tests","Only the date","Only the colour","Nothing","Records."],
["What happens to a gauge found out of calibration?","Quarantined and earlier results assessed","Used anyway","Painted","Sold","Quarantine."],
["What happens to a build with an incomplete record?","It is held","It ships","It is hidden","It is painted","Hold."],
["What does ISO 9001:2015 expect of measuring resources?","That they are suitable for their purpose","Nothing","To be new","To be painted","Suitable."]
]});

QUA({id:'p11q2',t:'P11 3D Printing Quality 2 — Coupons, CT and Release',tr:'p11',src:'ISO/ASTM 52904; ISO 9001:2015; plant route',mins:15,
goal:'how coupon tests, CT scanning and final release are controlled in P11. This is awareness training, not a certification',
s:[
['Witness coupons','Y14','Test coupons are printed beside the parts so that their tests stand for the parts. They are pulled on a tensile machine and checked for density, and the results go on the build record. The acceptance values come from the build specification.',["Coupons stand for the parts","Tensile and density tests","Results on the build record","Acceptance values from the specification"],'The coupon lab.'],
['Reading a coupon result','Y14','A coupon that fails holds the build. The test is repeated only as the procedure allows, and the first result is never thrown away. Failure mode and measurements are recorded for the investigation.',["Failure holds the build","Repeat only if the procedure allows","Keep the first result","Record the failure mode"],'The tensile result sheet.'],
['CT scan','Y8','The CT scan looks inside the part for voids and defects that cannot be seen from outside. The scan settings, the image and the reviewer are recorded. The acceptance rule is in the part specification, not in this course.',["Looks inside the part","Record settings and reviewer","Acceptance from the specification","A defect holds the part"],'The CT scanner.'],
['Dimensional and surface checks','Y7','After machining, blasting and polishing, parts are measured with calibrated gauges and checked against the drawing. Datum faces are machined, and surfaces are checked as the drawing requires.',["Use calibrated gauges","Check datums","Check surface requirement","Record the result"],'The finishing and inspection bay.'],
['Nonconforming parts','Y12','ISO 9001:2015 clause 8.7 covers control of nonconforming outputs. A nonconforming part is identified and set aside, evaluated, then reworked and retested, accepted by concession from an authorised person, or scrapped. It is not shipped.',["Identify and set aside","Evaluate","Rework and retest, concession or scrap","Never ship it"],'The hold area.'],
['Mixed lots and cross-contamination','Y1','Powder of different alloys must never be mixed by accident. The printer and the sieve are cleaned and checked between alloys, the cleaning is recorded, and a new lot is used only when the record says the machine is clean.',["Clean between alloys","Record the cleaning","Never mix lots by accident","Check the record before loading"],'The changeover bay.'],
['Final release','Y16','Before release, the control room confirms that powder, print, stress-relief, coupon and CT records match the part, and that no hold is open. Only then does the part move to the released rack.',["Records complete","No open hold","Part moves to released rack","Release signed"],'The released rack.']
],
q:[
["Why are witness coupons printed beside parts?","Their tests stand for the parts","For colour","To waste powder","For fun","Stand for parts."],
["Where do acceptance values come from?","The build or part specification","This course","Memory","A poster","Specification."],
["What happens when a coupon fails?","The build is held","The build ships","The result is hidden","The part is painted","Hold."],
["Should the first test result be thrown away?","No, it is kept","Yes","Only on Mondays","Only if low","Keep it."],
["What does CT scanning find?","Voids and defects inside the part","Colour","Weight only","Noise","Internal defects."],
["What happens to a nonconforming part?","It is set aside and evaluated","It is shipped","It is hidden","It is sold","Set aside."],
["What does ISO 9001:2015 clause 8.7 cover?","Control of nonconforming outputs","Calibration","Noise","Gas","8.7."],
["Why clean the printer between alloys?","To avoid mixing powders","For colour","For noise","For speed","Avoid mixing."],
["What must be true before a part is released?","Records are complete and no hold is open","Nothing","Only the price","Only the colour","Complete records."],
["Where do lots on hold stay?","In a marked area apart from released stock","With released stock","In the yard","Anywhere","Marked hold area."]
]});
