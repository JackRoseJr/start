// Produced by Jack Orville Rose Jr.
// Manufacturing Point — QUALITY UNIVERSITY, track "P14 Meter Testing & Calibration Plant — Quality & Safety".
// Written for the upgraded P14 plant (basement B1, ground L1, mezzanine L2, roof deck L3).
// Facts were checked against regulator, standards-body and accreditation-body text in December 2026; each claim, source
// and confidence label is in P14_CONTENT_VERIFICATION.md. Maximum permissible errors, flow rates, pressures, uncertainty
// values, sample sizes and voltages are deliberately NOT taught as numbers: read the standard, the utility contract or the
// procedure that applies to the job.
// This is awareness training in a simulation: it is not an OSHA, ISO or accreditation-body certification, and a qualified
// person must review it before real-world use.
window.QUC=window.QUC||[];window.QUA=window.QUA||(c=>window.QUC.push(c));

QUA({id:'p14s1',t:'P14 Meter Testing Safety 1 — Compressed Gas, Pressure and Test Water',tr:'p14',src:'OSHA 1910.101; OCWR fast facts; OSHA hospitals eTool; NC Labor; plant route',mins:15,
goal:'the compressed gas, high-pressure and wet-floor hazards of the P14 test benches. This is awareness training, not a certification',
s:[
['Why compressed gas is a hazard','L11',"A US federal-workplace fast-facts sheet says the hazards of compressed gases include oxygen displacement, fires, explosions and toxic gas exposures, as well as the physical hazards of high-pressure systems. OSHA 1910.101 is the general compressed gases standard for most general-industry work.",["Oxygen displacement","Fire and explosion","Toxic gas exposure","High pressure is a physical hazard"],"The test-gas cylinder store."],
['Secure and cap every cylinder','L11',"OSHA material says cylinders, full or empty, are stored upright and secured, and are never dropped or allowed to strike each other. A state labor department adds that cylinders not in use keep their valve covers on, and that a wrench or other tool is never used to open a cylinder valve. A federal sheet says a cylinder should be treated as a potential high-energy projectile.",["Upright and secured","Valve caps on","Never force a valve with a tool","Never drag or roll a cylinder"],"The cylinder racks."],
['Inspect before use','L11',"OSHA 1910.101(a) says the employer shall determine that cylinders under his control are in a safe condition, as far as visual inspection can show. A university safety guide adds that oil and grease must not touch cylinders or their valves, especially oxidizing gases. A cylinder that looks damaged goes back to the store tagged.",["Visual inspection","Keep oil and grease away","Tag a damaged cylinder","Report it to the supervisor"],"The inspection bay."],
['Compressed air is not a toy','L9','The air receiver holds stored energy and is inspected and drained by procedure. OSHA 1910.242(b) restricts compressed air used for cleaning, so air is never used to blow dirt off skin or clothing. A jet of air can injure.',["Receiver holds stored energy","Drain by procedure","Never blow air on skin or clothing","Follow 1910.242(b) for cleaning"],'The compressor and receiver.'],
['High-pressure flow loop','L3','The high-pressure loop calibrates ultrasonic and turbine meters at line pressure, so a failed joint releases stored gas energy. Install and torque as the procedure says, leak check before pressurising, and stay clear of the line during pressurising. The loop is run only by trained people.',["Leak check before pressure","Follow the torque procedure","Stay clear while pressurising","Only trained people run the loop"],'The high-pressure flow loop.'],
['Residual gas in returned meters','L1','Gas meters returned from service can still hold gas. Meters are vented and checked in the ventilated receiving area before they go to the benches, and no ignition sources are used there.',["Vent in a ventilated area","Check before moving on","No ignition sources","Report a smell of gas"],'The returns receiving area.'],
['Wet floors and test water','L10','The water meter benches and the pump plant leave the floor wet. Wear non-slip boots, mop spills at once and keep cables out of water. Pumps and shafts are guarded and locked out before any work, as OSHA 1910.147 requires for hazardous energy.',["Non-slip boots","Mop spills at once","Guards on shafts","Lock out before work"],'The water meter benches.']
],
q:[
["Which hazards do the fast facts list for compressed gases?","Oxygen displacement, fire, explosion, toxic gas and high pressure","Only noise","Only cold","Only colour","Several hazards."],
["How should cylinders be stored?","Upright and secured","Lying loose","Stacked on pallets only","Rolled into a corner","Upright and secured."],
["Should a wrench be used to open a cylinder valve?","No","Yes","Only if it is stuck","Only at night","Never use tools."],
["What does OSHA 1910.101(a) ask about cylinders?","That they are in a safe condition as far as visual inspection can tell","That they are painted","That they are weighed","That they are moved daily","Visual inspection."],
["Why keep oil and grease away from cylinder valves?","They can react with oxidizing gases and are a hazard","They improve the seal","They add colour","They are required","Keep them away."],
["Why must a returned gas meter be vented before use?","It can still hold gas","It is cold","It is new","It is heavy","Residual gas."],
["What should happen before the high-pressure loop is pressurised?","A leak check","Nothing","Opening the vents wide","Removing guards","Leak check."],
["Which OSHA section restricts compressed air used for cleaning?","1910.242(b)","1910.95","1910.215","1910.126","1910.242(b)."],
["What should you do with a damaged cylinder?","Tag it and report it","Use it quickly","Hide it","Paint it","Tag and report."],
["Why wear non-slip boots at the water benches?","The floor is wet","For fashion","For noise","For cold","Wet floor."]
]});

QUA({id:'p14s2',t:'P14 Meter Testing Safety 2 — Live Terminals, Racks and Environmental Chambers',tr:'p14',src:'Fluke electrical safety guidance; NFPA 70E; OSHA 1910.147; plant route',mins:15,
goal:'the electrical, cold-and-hot and manual-handling hazards of the P14 racks and chambers. This is awareness training, not a certification',
s:[
['Live terminals on the racks','L5','Electricity meter racks hold meters whose terminals can be live. One test-equipment maker advises that work should be done on de-energised circuits wherever possible, with proper lockout and tagout, and that live work should happen only when it cannot be avoided.',["De-energise wherever possible","Lock out and tag out","Live work is the exception","Know which terminals are live"],"The electricity meter racks."],
['Prove it dead','L14','The same guidance says to test for the absence of voltage before work. NFPA 70E requires conductors or circuit parts to be tested phase to phase and phase to ground. A test instrument is first proven on a known live source and checked again afterwards, the live-dead-live method.',["Test before you touch","Phase to phase and phase to ground","Prove the tester on a live source first","Check it again afterwards"],"The rack isolator."],
['Use the right tester and PPE','L14',"The guidance says to wear PPE as determined by NFPA 70E and local safety staff and to make sure the test instrument is rated for the measurement environment. It also says never to work alone in hazardous areas. Non-contact testers are a first check and are followed by a direct-contact meter.",["PPE as NFPA 70E and safety staff decide","Rated test instrument","Do not work alone in a hazardous area","Non-contact tester is only a first check"],"The test bench."],
['Arc flash','L14','A meter-safety training deck says an arc flash happens when current flows through an air gap between conductors, and that a slipped tool or a probe touched to the wrong surface can start one. Rubber gloves, a face shield, flame-resistant clothing, safety shoes and insulated tools are part of the protection the training lists.',["Slipped probe can start an arc","Face shield and flame-resistant clothing","Insulated tools","Treat every rack as live until proven dead"],"The rack terminals."],
['Hazardous energy and lockout','L15','OSHA 1910.147 covers control of hazardous energy during servicing. Each person applies their own lock and tag from the tool crib, tries the start control to confirm the isolation works, and removes only their own lock.',["Own lock and tag","Try the start control","Remove only your own lock","Report a missing lock"],"The tool crib lockout board."],
['Chambers: cold, hot and moving parts','L6','The environmental chambers cycle between cold and hot. Cold and hot surfaces can burn skin, and chamber doors are opened only when the cycle allows. Wear insulated gloves for racks coming out of a chamber and allow meters to return to room conditions before they are handled or measured.',["Cold and hot surfaces","Open only when the cycle allows","Insulated gloves","Let meters settle"],"The environmental chambers."],
['Manual handling and refurbishment','L8','Meters, benches and pallets are lifted all day. Use trolleys and lift aids, keep loads close to the body and ask for help with heavy meters. Cleaning fluid and paint used in refurbishment are used with extraction on and with the gloves and eye protection that the safety data sheet requires.',["Use trolleys and lift aids","Ask for help","Extraction on","Gloves and eye protection"],"The sealing and refurbishment bay."]
],
q:[
["What is preferred wherever possible when working on rack circuits?","De-energised circuits with lockout and tagout","Live work","Working alone","Working in the dark","De-energise."],
["What does NFPA 70E say about the absence-of-voltage test?","Test phase to phase and phase to ground","Test only one phase","Skip the test","Test only the case","Both ways."],
["What is the live-dead-live method?","Prove the tester on a live source, test the circuit, prove the tester again","Switch on, switch off, switch on","Test three racks","Lock out three times","Prove before and after."],
["Is a non-contact tester enough on its own?","No, follow it with a direct-contact meter","Yes always","Only on Fridays","Only for water","A first check only."],
["What can start an arc flash according to the training deck?","A slipped tool or probe on the wrong surface","Reading a certificate","Closing a door","Drinking water","Slipped probe."],
["Which OSHA section covers control of hazardous energy?","1910.147","1910.95","1910.215","1910.101","1910.147."],
["Whose lock may you remove from an isolator?","Only your own","Anyone's","None","The nearest one","Your own."],
["Why let meters settle after a chamber?","So conditions are stable and the surface is safe to handle","To save time","For noise","To save power","Safe and stable."],
["Should you work alone in a hazardous electrical area?","No","Yes","Only at night","Only in summer","Never alone."],
["What do you do with a heavy meter you cannot lift alone?","Ask for help or use a lift aid","Drag it","Throw it","Leave it on the floor","Ask for help."]
]});

QUA({id:'p14q1',t:'P14 Meter Testing Quality 1 — Traceability, References and Test Conditions',tr:'p14',src:'ISO/IEC 17025:2017 (structure and ANSI/ANAB summary); ISO 9300:2022; ISO 4064 series; plant route',mins:15,
goal:'how traceability, reference standards and test conditions are controlled in P14. This is awareness training, not a certification',
s:[
['What ISO/IEC 17025 is','L12','ISO/IEC 17025:2017 is the general requirements standard for the competence of testing and calibration laboratories. Its clauses cover general, structural, resource, process and management requirements. P14 simulates a laboratory working to it. The simulated scope is not a real accreditation.',["Competence of testing and calibration labs","Resource and process requirements","P14 is a simulation","Simulated scope is not accreditation"],"The control room."],
['Metrological traceability','L13','Clause 6.5 of ISO/IEC 17025:2017 covers metrological traceability, and Annex A gives informative guidance on it. In plain terms, every result can be tied by an unbroken chain of calibrations back to a recognised standard, so the master meters here are calibrated by a laboratory that is itself traceable.',["Clause 6.5","Unbroken chain of calibrations","Masters are calibrated by a traceable lab","Keep the certificates"],"The reference standards lab."],
['Keep equipment calibrated','L15','A summary from the ANSI National Accreditation Board says the standard requires measuring equipment to be calibrated when its accuracy or uncertainty affects the validity of results, with a calibration programme, a defined period of validity and records kept. A tool out of calibration is quarantined and its earlier results are assessed.',["Calibrate when accuracy affects validity","Defined period of validity","Keep records","Quarantine and assess earlier results"],"The tool crib."],
['Environmental conditions','L13','The same summary says facilities and environmental conditions must be suitable, and that conditions are monitored, controlled and recorded where they affect the validity of results. The reference lab holds a steady temperature and the test water is held at a steady temperature, because both change the reading.',["Suitable facilities","Monitor and record conditions","Steady room temperature","Steady water temperature"],"The reference lab."],
['Critical flow nozzles','L2','ISO 9300:2022 specifies the geometry and method of use of critical flow nozzles to determine the mass flow rate of gas. Its third edition updated the discharge-coefficient models and gives calculation and uncertainty guidance. The older 2005 edition was titled critical flow Venturi nozzles. Nozzle use and tolerances come from the standard, not from this course.',["ISO 9300:2022","Mass flow of gas","Discharge coefficient and uncertainty guidance","Values from the standard"],"The sonic-nozzle benches."],
['Water meter test points','L4','ISO 4064-1:2024 covers the metrological and technical requirements of water meters, including the values of Q1, Q2, Q3 and Q4 and the accuracy class and maximum permissible error. ISO 4064-2:2024 covers test methods. The flow points and error limits come from the standard and the meter class, not from this course.',["ISO 4064-1: requirements","ISO 4064-2: test methods","Q1 to Q4 flow points","Limits from standard and class"],"The water meter benches."],
['Sampling returned meters','L1','Meters removed from service are sampled by lot, and the sample size and acceptance follow the sampling plan agreed with the utility, such as ANSI/ASQ Z1.9 variables plans. The numbers come from the plan, not from this course. A lot is registered by serial number before sampling.',["Register by serial","Sample by lot","Plan agreed with the utility","Numbers from the plan"],"The returns area."]
],
q:[
["What is ISO/IEC 17025:2017?","General requirements for the competence of testing and calibration laboratories","A welding code","A paint standard","A pipe standard","Lab competence."],
["Which clause covers metrological traceability?","6.5","7.10","4.1","8.1","6.5."],
["What does traceability mean in plain terms?","An unbroken chain of calibrations to a recognised standard","A paper trail of purchases","A delivery route","A colour code","Chain of calibrations."],
["When must measuring equipment be calibrated?","When its accuracy or uncertainty affects the validity of results","Never","Only when it breaks","Only yearly by habit","Affects validity."],
["What happens to a tool found out of calibration?","Quarantined and earlier results assessed","Used anyway","Painted","Sold","Quarantine."],
["Why hold steady room and water temperature?","Both change the reading","For comfort only","For noise","For colour","Reading changes."],
["What does ISO 9300:2022 cover?","Gas flow by critical flow nozzles","Water bearings","Gear teeth","Weld symbols","Critical flow nozzles."],
["Which part of ISO 4064 covers test methods in the 2024 edition?","Part 2","Part 1","Part 5","Part 9","Part 2."],
["Where do water meter limits come from?","The standard and the meter class","This course","Memory","A poster","Standard and class."],
["Where do sampling numbers come from?","The agreed sampling plan","This course","Memory","A poster","The plan."]
]});

QUA({id:'p14q2',t:'P14 Meter Testing Quality 2 — Uncertainty, Certificates, Nonconforming Work and Release',tr:'p14',src:'ISO/IEC 17025:2017 clauses 7.6, 7.8, 7.10 (contents and NIST/UKAS summaries); plant route',mins:15,
goal:'how uncertainty, certificates, nonconforming work and release are controlled in P14. This is awareness training, not a certification',
s:[
['Measurement uncertainty','L2','Clause 7.6 of ISO/IEC 17025:2017 covers the evaluation of measurement uncertainty. A calibration result is a value with an uncertainty, not a bare number, and the benches here are credited with an expanded uncertainty. Uncertainty values come from the laboratory budget, not from this course.',["Clause 7.6","Result is a value and an uncertainty","Bench has an expanded uncertainty","Values from the budget"],"The sonic-nozzle benches."],
['Reporting results','L12','Clause 7.8 covers reporting of results. Clause 7.8.1.2 asks that results be provided accurately, clearly, unambiguously and objectively. A NIST calibration certificate checklist built on clause 7.8 asks for the uncertainty in the same unit as the item measured and for the calibration conditions that influence the result.',["Clause 7.8","Accurate, clear, unambiguous, objective","Uncertainty in the right unit","Conditions that influence the result"],"The control room."],
['Statements of conformity','L12','Clause 7.8.6 covers statements of conformity. When a certificate says a meter is within its limit, the decision rule used must be stated and agreed. P14 certificates show as-found and as-left results so the utility can see what changed.',["Clause 7.8.6","State the decision rule","As-found and as-left","Customer can see what changed"],"The certificate screen."],
['As found and as left','L2','As-found results are what the meter read before adjustment, and as-left results are what it reads after. Both are recorded. A meter that is adjusted is retested, and a meter that cannot be brought within its limit is refurbished or scrapped.',["As-found is before adjustment","As-left is after","Retest after adjustment","Refurbish or scrap if it cannot comply"],"The calibration bench."],
['Nonconforming work','L12','Clause 7.10 covers nonconforming work. When any part of the work does not meet the procedure or the customer requirement, it is stopped, the significance is assessed, the results already released are evaluated, and the customer is told where it matters. The work restarts only when it is authorised.',["Clause 7.10","Stop and assess","Evaluate results already released","Tell the customer where it matters"],"The hold area."],
['Seals and serial numbers','L8','Passed meters receive tamper seals recorded against serial numbers, and the certificate is issued for that serial number. A seal with no matching record is a nonconformity. This seal-and-serial practice is simulated plant practice, not a clause of a standard.',["Seal ID recorded","Serial number on the certificate","No record means a nonconformity","Simulated plant practice"],"The sealing bay."],
['Release','L16','Before release, the control room confirms that the reference standard, the room and water conditions, the as-found and as-left results, the uncertainty and the seal records match the meter, and that no hold is open. Only then does the meter move to the released rack.',["Records complete","No open hold","Meter moves to released rack","Release signed"],"The released rack."]
],
q:[
["Which clause covers evaluation of measurement uncertainty?","7.6","7.10","6.5","4.1","7.6."],
["Which clause covers reporting of results?","7.8","7.6","6.5","8.5","7.8."],
["What does 7.8.1.2 ask for?","Results that are accurate, clear, unambiguous and objective","Results in red ink","Short reports","Verbal reports","Clear results."],
["In what unit is uncertainty given on a calibration certificate?","The same unit as the item measured, or relative to it","Any unit","Money","Minutes","Same unit."],
["What are as-found results?","What the meter read before adjustment","What it reads after","The seal number","The price","Before adjustment."],
["Which clause covers nonconforming work?","7.10","7.6","7.8","6.5","7.10."],
["What is evaluated when nonconforming work is found?","Results already released","Only the colour","Only the weather","Nothing","Released results."],
["What decision rule is needed for a statement of conformity?","One that is stated and agreed","A secret one","None","A guess","Stated and agreed."],
["What is a seal with no matching record?","A nonconformity","Fine","A bonus","A label","Nonconformity."],
["What must be true before a meter is released?","Records match and no hold is open","Nothing","Only price","Only colour","Records match."]
]});
