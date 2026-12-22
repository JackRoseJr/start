// Produced by Jack Orville Rose Jr.
// Manufacturing Point — QUALITY UNIVERSITY, track "P12 Pipe Modification Plant — Quality & Safety".
// Written for the upgraded P12 Pipe & Tube Modification Plant (basement B1, ground L1, mezzanine L2, roof deck L3).
// Facts were checked against regulator, standards-body and industry text in December 2026; each claim, source
// and confidence label is in P12_CONTENT_VERIFICATION.md. Bend limits, acid strengths, thread gauge tolerances and
// passivation acceptance values are deliberately NOT taught as numbers: read the standard or procedure that applies to the job.
// This is awareness training in a simulation: it is not an OSHA, ISO or third-party certification, and a qualified
// person must review it before real-world use.
window.QUC=window.QUC||[];window.QUA=window.QUA||(c=>window.QUC.push(c));

QUA({id:'p12s1',t:'P12 Pipe Modification Safety 1 — Bending, Threading and Roll Grooving Machines',tr:'p12',src:'OSHA 1910.212; OSHA machine safeguarding; OSHA HIB on pipe threading machines; threading machine manuals',mins:15,
goal:'the hazards of the P12 bending, threading and grooving machines and the controls that protect you. This is awareness training, not a certification',
s:[
['Machine guarding: OSHA 1910.212','N2',"OSHA 1910.212(a)(1) says one or more methods of machine guarding shall protect the operator and other employees from hazards such as point of operation, ingoing nip points, rotating parts and flying chips and sparks. OSHA's machine safeguarding material lists tubing benders among machines with a bending action, where the hazard is at the point of operation where stock is inserted, held and withdrawn.",["1910.212 is the general machine guarding standard","Tube benders have a bending hazard at the point of operation","Keep guards in place","Report a missing guard"],"The mandrel bender."],
['Pinch and swing zones on benders','N2','A bender swings a long length of pipe through an arc, so the area round the bend arm and the swing of the pipe is kept clear. Stay outside the marked zone while the machine cycles, and never reach between the clamp, the die and the pipe.',["Keep out of the swing zone","Never reach between clamp and die","Stop the machine before adjusting","Long pipe swings"],'The bend arm and swing barrier.'],
['Threading machines','N4',"A 1992 OSHA bulletin reports a fatality on a pipe threading machine that was not fitted with a deadman foot switch, which could have prevented it. Manufacturer manuals say not to wear gloves or loose clothing, to keep hands away from rotating pipe and to stop the machine fully before wiping threads.",["Foot switch must control the machine","No loose clothing or gloves near rotation","Stop the machine before wiping threads","Keep covers in place"],"The threading machine."],
['Roll grooving','N5',"Roll groover manuals warn that fingers can be crushed between the groove rolls or between the groove roll and the pipe, and that burrs and sharp edges can cut. Do not reach inside the pipe, keep hands away from the rolls and only groove pipe of the length the manual allows.",["Crush hazard at the rolls","Do not reach inside the pipe","Burrs and sharp edges cut","Respect the minimum length"],"The roll groover."],
['Cutting oil and sharp swarf','N4',"Threading uses cutting oil and makes sharp burrs and hot swarf. Wear eye protection, keep your hands away from the die and do not clean the die or pipe end with your hands. Oil on the floor is a slip hazard, so clean it up.",["Eye protection","Do not clean the die with hands","Hot sharp swarf","Wipe up oil"],"The oil reservoir and swarf tray."],
['Lockout for modification machines','N6',"OSHA 1910.147 covers the control of hazardous energy during servicing. OSHA's amputation fact sheet lists setting up, threading, adjusting, cleaning, lubricating and clearing jams as activities that expose workers to amputation hazards. Lock out before any of these.",["Lock and tag every source","Applies to set-up, cleaning and clearing jams","Release stored energy","Verify before work"],"The lockout board."],
['Compressed air and noise','N10','Compressed air runs the clamps and the laser assist gas. The air receiver holds stored energy and is inspected and drained by procedure. Cutting and grooving are noisy, so hearing protection is worn where signs say, under OSHA 1910.95.',["Receiver holds stored energy","Never point air at a person","Hearing protection where posted","Release air before changing a hose"],'The compressor and noise sign.']
],
q:[
["Which standard is the general machine guarding standard?","OSHA 1910.212","OSHA 1910.95","ISO 8501-1","ASTM G62","1910.212."],
["Where is the hazard on a tube bender?","At the point of operation where stock is inserted, held and withdrawn","Only on the roof","Nowhere","In the office","Point of operation."],
["What should you do before adjusting a bender?","Stop the machine and lock it out","Reach in quickly","Hold the pipe by hand","Wear gloves only","Lockout."],
["What did the OSHA threading machine bulletin say could have prevented a fatality?","A deadman foot switch","A louder radio","Thicker oil","A longer pipe","Foot switch."],
["Should you wear loose gloves near a rotating threader?","No","Yes","Only in winter","Only if oily","No."],
["What can happen at the groove rolls?","Fingers can be crushed","Nothing","Only noise","Only heat","Crush."],
["Why wear eye protection while threading?","Sharp swarf and oil spray","For colour","For noise","For heat only","Swarf."],
["Which standard covers control of hazardous energy?","OSHA 1910.147","OSHA 1910.95","ISO 9001","ASME B31.3","1910.147."],
["Which standard covers occupational noise?","OSHA 1910.95","OSHA 1910.147","ISO 8501","NFPA 484","1910.95."],
["What should you do with oil on the floor?","Wipe it up","Ignore it","Walk faster","Cover with paper","Wipe up."]
]});

QUA({id:'p12s2',t:'P12 Pipe Modification Safety 2 — Pickling Acids, Induction Bending and Laser Cutting',tr:'p12',src:'HSE pickling pastes; Oregon OSHA HF directive; Miller induction EMF bulletin; OSHA laser hazards',mins:15,
goal:'the acid, magnetic field and laser hazards in P12. This is awareness training, not a certification',
s:[
['Pickling paste is dangerous','N7',"The UK HSE says pickling pastes contain a combination of hydrofluoric acid and nitric acid which can cause serious burn injuries, and are used to clean stainless steel after welding. HSE describes hydrofluoric acid as a highly toxic, reactive chemical. Always read the data sheet before using a product.",["Pickling paste can contain hydrofluoric and nitric acid","Serious burns","Read the data sheet","Use only the product the procedure names"],"The pickling bay."],
['Why hydrofluoric acid is different','N11',"A university hazard overview says HF penetrates the skin and can cause deep tissue damage, including destruction of bone, unlike other mineral acids. HSE says very small quantities of diluted hydrofluoric acid can cause irreparable damage to the eye. Work with HF requires calcium gluconate gel to be readily available.",["HF penetrates skin","Eye damage from very small amounts","Antidote gel must be at hand","Check the gel's expiry date"],"The store's antidote gel box."],
['First aid for acid contact','N11',"A pickling paste safety data sheet advises rinsing eyes immediately with plenty of fresh water for at least 15 minutes and then consulting an eye doctor, and treating skin contact with a calcium-containing agent after rinsing. Know where the eyewash is before you start, and tell a supervisor at once.",["Eyewash at least 15 minutes","Remove contaminated clothing","Antidote gel after rinsing skin","Tell a supervisor and get medical help"],"The eyewash station."],
['Safer alternatives','N7',"HSE lists alternatives to pickling paste, such as blasting with clean glass beads or electrochemical cleaning, where the surface is made the anode. HSE also says a risk assessment is still needed. Use the method the procedure names, not one you choose yourself.",["Alternatives exist","A risk assessment is still needed","Use the named method","Never mix chemicals"],'The electrochemical cleaner.'],
['Induction bending and magnetic fields','N3',"A manufacturer's bulletin says induction heating creates electromagnetic fields near the heating circuit, and that people with body-worn medical devices, and pregnant workers, should consult their doctor and the device maker before going near it. Keep metal jewelry and metal items away from the heating area.",["Coil makes strong fields","Medical devices: ask your doctor first","Keep metal items away","Follow the posted exclusion zone"],"The induction coil."],
['Hot bends and water','N12','A freshly bent pipe is hot and is quenched with cooling water. Burns come from touching the bend, and steam and wet floors add slip and scald hazards. Wait for the pipe to cool as the procedure says and keep water away from electrical equipment.',["Hot pipe burns","Steam and scalds","Wet floors","Keep water away from electrics"],'The bend quench.'],
['Laser tube cutting','N1',"OSHA lists Class 4 (IEC) lasers as an immediate skin and eye hazard from a direct or reflected beam that may also be a fire hazard. The tube laser keeps the beam inside an interlocked enclosure. Do not defeat an interlock or open the enclosure while the laser is on.",["Class 4: skin and eye hazard","Reflected beam is a hazard","Interlock stays working","Fume extraction on"],"The tube laser enclosure."]
],
q:[
["What acids can pickling pastes contain?","Hydrofluoric and nitric acid","Only water","Only vinegar","Only salt","HF and nitric."],
["What is pickling paste mainly used for?","Cleaning stainless steel after welding","Painting","Greasing","Cooling","Post-weld cleaning."],
["What is different about hydrofluoric acid?","It penetrates skin and damages deep tissue","It is harmless","It is only a smell","It is colder","Deep tissue."],
["What antidote must be readily available for HF?","Calcium gluconate gel","Sugar","Salt","Soap only","Gel."],
["How long should eyes be rinsed after acid contact?","At least 15 minutes","1 second","Never","Only once","15 minutes."],
["Who should consult a doctor before going near induction heating?","People with body-worn medical devices and pregnant workers","Nobody","Only managers","Only visitors","Per the bulletin."],
["What should you keep away from the induction coil?","Metal jewelry and metal items","Plastic cups","Paper","Nothing","Metal."],
["What does OSHA say about a Class 4 laser beam?","Skin and eye hazard direct or reflected","Harmless","Only warm","Only visible","Immediate hazard."],
["Should you defeat a laser enclosure interlock?","No","Yes","Only when late","Only at night","Never."],
["What does HSE say is still needed with alternatives to paste?","A risk assessment","Nothing","More paste","A bigger brush","Risk assessment."]
]});

QUA({id:'p12q1',t:'P12 Pipe Modification Quality 1 — Bends, Threads and Grooves',tr:'p12',src:'ASME B31.3 (as cited); Tube & Pipe journal articles; API Spec 5B; ISO 9001:2015',mins:15,
goal:'how bends, threads and grooves are inspected and recorded in P12. This is awareness training, not a certification',
s:[
['What goes wrong in a bend','N2',"Industry articles name four main groups of bend defects: surface defects, wall thinning, ovality and buckling. Metal in the tube wall is displaced during bending. Excess flattening is a defect and can grow as the mandrel wears.",["Surface defects","Wall thinning on the outside","Ovality or flattening","Buckling on the inside"],"The mandrel bender."],
['Inspection of bends','N14',"Codes such as ASME B31.3 and the EN boiler code require inspection of tube bends for properties such as minimum wall thickness, ovality and flat spots. The acceptance values come from the design code and the purchase specification, not from this course.",["Minimum wall thickness","Ovality and flat spots","Cut sample sections where required","Values from the code and order"],'The bend metrology lab.'],
['Hot and cold bending standards','N3',"The Tube & Pipe Association publishes recommended standards for cold bending and for induction bending of pipe and tube. The plant follows the procedure for each method and keeps records of the settings used for each bend.",["Cold and induction bending differ","Follow the procedure for the method","Record settings","Check the first piece"],"The induction bender."],
['Thread inspection','N4',"API Spec 5B covers threading, gauging and thread inspection of casing, tubing and line pipe threads. Ring and plug gauges check threads at hand-tight make-up and report a standoff. Gauge tolerances come from the gauge record and the specification.",["API Spec 5B","Ring and plug gauges","Standoff is measured","Read against the gauge record"],"The thread gauge bench."],
['Gauging coated threads','N4',"The text of a gauging practice says threads are not expected to gauge within tolerance after coating or plating is applied. So thread gauging is done before pickling, coating or plating, and thread protectors guard the thread afterwards.",["Gauge before coating or plating","Protect threads afterwards","Record the result","Do not judge coated threads as bare"],"The thread protectors."],
['Gauge calibration','N16','Gauges are checked against masters, wear is measured on a schedule and results are documented. A gauge found out of calibration is quarantined, and the work it checked since the last good check is assessed. ISO 9001:2015 expects measuring resources to be suitable for their purpose.',["Check the label","Quarantine a bad gauge","Assess earlier results","Record the check"],'The tool crib.'],
['Heat number traceability','N13','Every cut piece keeps its heat number through bending, threading and grooving, so that it can be tied to the mill certificate. Cut ends are re-marked before the original mark is cut off. A piece with a lost mark is held.',["Heat number stays with the piece","Re-mark before cutting off a mark","Lost mark means hold","Certificate matches the order"],'The marking bench.']
],
q:[
["Which are the four main bend defect groups named in the article?","Surface defects, wall thinning, ovality, buckling","Colour, size, shape, noise","Rust only","None","Four groups."],
["What can a worn mandrel cause?","Excess flattening","Nothing","Better bends","Colour change","Flattening."],
["What do ASME B31.3 and EN boiler codes require checking on bends?","Wall thickness, ovality and flat spots","Colour","Weight only","Smell","Wall, ovality."],
["Where do bend acceptance values come from?","The design code and the order specification","This course","Memory","A poster","Code and order."],
["What does API Spec 5B cover?","Threading, gauging and thread inspection","Painting","Welding gas","Forklifts","5B."],
["What does a ring gauge report?","Standoff at hand-tight make-up","Weight","Noise","Colour","Standoff."],
["When should threads be gauged?","Before pickling, coating or plating","Only after coating","Never","In the dark","Before."],
["What happens to a gauge out of calibration?","Quarantined and earlier results assessed","Used anyway","Painted","Sold","Quarantine."],
["What stays with a cut piece through bending and threading?","Its heat number","Nothing","Only colour","Its price","Heat number."],
["What happens to a piece with a lost mark?","It is held","It ships","It is hidden","It is painted","Hold."]
]});

QUA({id:'p12q2',t:'P12 Pipe Modification Quality 2 — Pickling, Passivation and Release',tr:'p12',src:'ASTM A967; ASTM A380; HSE; ISO 9001:2015',mins:15,
goal:'how pickling, passivation, testing and release are controlled in P12. This is awareness training, not a certification',
s:[
['Why passivate','N7',"HSE explains that stainless steel's corrosion resistance comes from a thin, transparent chromium oxide layer, and that when this film is present the metal is in a passive state. Pickling and passivation remove free iron and other surface contamination so that the film can form.",["Chromium oxide film protects","Free iron must be removed","Pickling and passivating clean the surface","Keep stainless apart from carbon steel"],"The pickling and passivation line."],
['ASTM A967','N15',"ASTM A967 covers several chemical passivation treatments for stainless steel parts. Its treatments include nitric acid immersion, citric acid immersion and electrochemical treatment. The parts must be thoroughly rinsed after removal from the passivating solution.",["Nitric, citric or electrochemical","Rinse thoroughly after the bath","Follow the specified treatment","Practices in A380 give background"],'The passivation bath and rinse.'],
['Passivation tests','N15',"ASTM A967 lists test practices to confirm that passivation was effective, particularly regarding removal of free iron. They include a water immersion test, a high humidity test, a salt spray test, a copper sulfate test and a potassium ferricyanide-nitric acid test. The acceptance criteria are in the standard and the order.",["Tests confirm free iron removal","Several practices exist","Use the one the order names","Acceptance criteria from the standard"],'The passivation test lab.'],
['Avoid iron contamination','N17',"HSE advises locating stainless steel fabrication away from carbon steel fabrication where possible to avoid iron contamination. Use dedicated tools and racks for stainless, and keep carbon steel dust away from it.",["Separate stainless and carbon steel","Dedicated tools and racks","Keep carbon steel dust away","Mark stainless clearly"],"The bundling store."],
['Final inspection','N8','Bundles are checked against the isometric and the cutting list for length, bend angle, thread and marking. The inspector records the result and the tag on the bundle links to the record.',["Check against the isometric","Length, angle, thread, marking","Record the result","Tag links to the record"],'The final inspection bench.'],
['Nonconforming product','N13','ISO 9001:2015 clause 8.7 covers control of nonconforming outputs. A nonconforming piece is identified and set aside, evaluated, then reworked and retested, accepted by concession from an authorised person, or scrapped. It is not shipped.',["Identify and set aside","Evaluate","Rework and retest, concession or scrap","Never ship it"],'The hold area.'],
['Release','N17','Before release, the control room confirms that heat, bend, thread, passivation and inspection records match the bundle and that no hold is open. Only then does the bundle move to the released rack.',["Records complete","No open hold","Bundle moves to released rack","Release signed"],'The released rack.']
],
q:[
["What protects stainless steel from corrosion?","A thin chromium oxide film","Paint only","Grease","Nothing","Chromium oxide."],
["What does passivation remove?","Free iron and surface contamination","Chromium","Wall thickness","Threads","Free iron."],
["Which standard covers chemical passivation of stainless parts?","ASTM A967","API 5B","ISO 8501","OSHA 1910.95","A967."],
["Which treatments does A967 include?","Nitric, citric and electrochemical","Paint only","Welding","Cutting","Three treatments."],
["What must happen after the passivating bath?","Thorough rinsing","Nothing","More heat","Painting","Rinse."],
["Where do passivation acceptance criteria come from?","The standard and the order","This course","Memory","A poster","Standard and order."],
["Why separate stainless from carbon steel?","To avoid iron contamination","For colour","For noise","For speed","Iron contamination."],
["What is bundles checked against at final inspection?","The isometric and cutting list","Nothing","Colour","Price","Isometric."],
["What does ISO 9001:2015 clause 8.7 cover?","Control of nonconforming outputs","Calibration","Noise","Gas","8.7."],
["What must be true before a bundle is released?","Records complete and no open hold","Nothing","Only price","Only colour","Records."]
]});
