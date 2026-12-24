let stringCount=6;
let tunings=['E2','A2','D3','G3','B3','E4'];
let stringShifts=[0,0,0,0,0,0];
let currentLength=3;
let patternIndices=[];
let timerId=null;
let deadline=0;
let pausedRemaining=null;
let intervalSwapId=null;
let showIntervalNotes=true;
const noteColorThemes={
  'lime-tide':[
    {hi:'#e4f7b5',lo:'#acd77a',border:'#c3e891',ink:'#23301d',text:'#d5efa5',glow:'#b8df7b22'},
    {hi:'#b9ead0',lo:'#79c7a2',border:'#98d8b8',ink:'#193027',text:'#9cdbba',glow:'#79c7a222'},
    {hi:'#b8dfeb',lo:'#78b8cc',border:'#91cede',ink:'#172a30',text:'#9bcedc',glow:'#78b8cc22'}
  ],
  sunset:[
    {hi:'#ffe2b4',lo:'#efae76',border:'#f4c18a',ink:'#382516',text:'#ffd1a0',glow:'#f4b87822'},
    {hi:'#ffd0bb',lo:'#e99584',border:'#f0b19e',ink:'#39221c',text:'#ffb7a7',glow:'#ed9f8822'},
    {hi:'#f6c3d7',lo:'#dc8cab',border:'#eaa6c2',ink:'#3a1e2c',text:'#f4afc9',glow:'#e895b522'}
  ],
  ocean:[
    {hi:'#c4f2ed',lo:'#7bcfc7',border:'#9ce1da',ink:'#17302e',text:'#a5e9e2',glow:'#7bcfc722'},
    {hi:'#c5e4ff',lo:'#82bde9',border:'#a0d0f4',ink:'#172a3b',text:'#a4d5fa',glow:'#82bde922'},
    {hi:'#c8d2ff',lo:'#879be7',border:'#a6b5f4',ink:'#202440',text:'#aab8ff',glow:'#879be722'}
  ],
  violet:[
    {hi:'#e4d4ff',lo:'#b9a0ec',border:'#cdb8f5',ink:'#2c2140',text:'#d4bfff',glow:'#b9a0ec22'},
    {hi:'#d5c7ff',lo:'#a695e8',border:'#bcaef2',ink:'#28223e',text:'#baadff',glow:'#a695e822'},
    {hi:'#f1c8ee',lo:'#d994cf',border:'#e4aee0',ink:'#38233a',text:'#e9a9e2',glow:'#d994cf22'}
  ],
  forest:[
    {hi:'#e2f3a8',lo:'#b4d778',border:'#cce591',ink:'#29321b',text:'#d5eba0',glow:'#b4d77822'},
    {hi:'#c9e8a1',lo:'#8fc875',border:'#a9d88d',ink:'#24321d',text:'#b1dc91',glow:'#8fc87522'},
    {hi:'#bce5c2',lo:'#77bd88',border:'#9dd5a7',ink:'#1b3023',text:'#91d0a2',glow:'#77bd8822'}
  ],
  berry:[
    {hi:'#ffd3e4',lo:'#eaa0bf',border:'#f0b8d0',ink:'#382230',text:'#ffc0d9',glow:'#eaa0bf22'},
    {hi:'#f5c9f0',lo:'#d99bd4',border:'#e5b0df',ink:'#372239',text:'#e6afe0',glow:'#d99bd422'},
    {hi:'#d9d0ff',lo:'#aaa0e8',border:'#c0b8f3',ink:'#292440',text:'#bab2ff',glow:'#aaa0e822'}
  ],
  ember:[
    {hi:'#fff0ad',lo:'#e8ca6b',border:'#efdc88',ink:'#393019',text:'#f6df8b',glow:'#e8ca6b22'},
    {hi:'#ffd39a',lo:'#e9a45e',border:'#f0bd7d',ink:'#3b291a',text:'#f6bd79',glow:'#e9a45e22'},
    {hi:'#ffc4a9',lo:'#e88772',border:'#f0a08c',ink:'#3a211d',text:'#f3a08c',glow:'#e8877222'}
  ],
  glacier:[
    {hi:'#d4f5e9',lo:'#9bdbc7',border:'#b5e9d7',ink:'#1c302a',text:'#b2ead9',glow:'#9bdbc722'},
    {hi:'#caf3f5',lo:'#86d5dc',border:'#a6e5e8',ink:'#193034',text:'#a2e5e9',glow:'#86d5dc22'},
    {hi:'#c8e4ff',lo:'#8dbbea',border:'#a8d2f4',ink:'#1c2c3b',text:'#a7d2fa',glow:'#8dbbea22'}
  ],
  earth:[
    {hi:'#f2dfad',lo:'#d4bb7e',border:'#e2ce94',ink:'#352e1e',text:'#e6d19a',glow:'#d4bb7e22'},
    {hi:'#e9c8a2',lo:'#c69770',border:'#d9ae89',ink:'#39291f',text:'#d8ae89',glow:'#c6977022'},
    {hi:'#d8d8a9',lo:'#aeb67b',border:'#c4c994',ink:'#2d301d',text:'#c4ce91',glow:'#aeb67b22'}
  ],
  mono:[
    {hi:'#eeeeee',lo:'#c7c7c7',border:'#d9d9d9',ink:'#242424',text:'#e1e1e1',glow:'#d0d0d022'},
    {hi:'#d5d9dc',lo:'#aab2b8',border:'#c3c9ce',ink:'#24292d',text:'#c7ced3',glow:'#aab2b822'},
    {hi:'#bec5cc',lo:'#858f99',border:'#a7b0b8',ink:'#20252a',text:'#aeb8c2',glow:'#858f9922'}
  ]
};
const PRACTICE_STORAGE_KEY='string-shapes-practice-records-v1';
let practiceRecords={};
try{const saved=JSON.parse(localStorage.getItem(PRACTICE_STORAGE_KEY)||'{}');if(saved&&typeof saved==='object'&&!Array.isArray(saved))practiceRecords=saved;}catch{}
const practicedInput=document.querySelector('#pattern-practiced');
const practiceNotes=document.querySelector('#pattern-notes');
const practiceTally=document.querySelector('#practice-tally');
const chordTypes=[
  {name:'MAJOR',tones:[0,4,7],degrees:['R','3','5']},{name:'MINOR',tones:[0,3,7],degrees:['R','♭3','5']},
  {name:'DIMINISHED',tones:[0,3,6],degrees:['R','♭3','♭5']},{name:'AUGMENTED',tones:[0,4,8],degrees:['R','3','♯5']},
  {name:'SUS 2',tones:[0,2,7],degrees:['R','2','5']},{name:'SUS 4',tones:[0,5,7],degrees:['R','4','5']},
  {name:'DOMINANT 7',tones:[0,4,7,10],degrees:['R','3','5','♭7']},{name:'MAJOR 7',tones:[0,4,7,11],degrees:['R','3','5','7']},
  {name:'MINOR 7',tones:[0,3,7,10],degrees:['R','♭3','5','♭7']}
];
const intervals=[
  {name:'UNISON',short:'P1',semitones:0},{name:'MINOR 2ND',short:'m2',semitones:1},{name:'MAJOR 2ND',short:'M2',semitones:2},
  {name:'MINOR 3RD',short:'m3',semitones:3},{name:'MAJOR 3RD',short:'M3',semitones:4},{name:'PERFECT 4TH',short:'P4',semitones:5},
  {name:'TRITONE',short:'TT',semitones:6},{name:'PERFECT 5TH',short:'P5',semitones:7},{name:'MINOR 6TH',short:'m6',semitones:8},
  {name:'MAJOR 6TH',short:'M6',semitones:9},{name:'MINOR 7TH',short:'m7',semitones:10},{name:'MAJOR 7TH',short:'M7',semitones:11},
  {name:'OCTAVE',short:'P8',semitones:12}
];
const sequenceEl=document.querySelector('#sequence');
const boardEl=document.querySelector('#fretboard');
const fretLabels=document.querySelector('#fret-labels');
const neckContent=document.querySelector('#neck-content');
const startFretInput=document.querySelector('#start-fret');
const endFretInput=document.querySelector('#end-fret');
const startFretLabel=document.querySelector('#start-fret-label');
const startFretControl=document.querySelector('#start-fret-control');
const endFretControl=document.querySelector('#end-fret-control');
const countEl=document.querySelector('#string-count');
const tuningControls=document.querySelector('#tuning-controls');
const pitchNames=['C','C#','D','D#','E','F','F#','G','G#','A','A#','B'];
const pitchOptions=[];
for(let octave=1;octave<=6;octave++)for(const pitch of pitchNames)pitchOptions.push(pitch+octave);
const less=document.querySelector('#less');
const more=document.querySelector('#more');
const caption=document.querySelector('#string-caption');
const noteCaption=document.querySelector('#note-caption');
const patternProgress=document.querySelector('#pattern-progress');
const settingsPreview=document.querySelector('#settings-preview');
const patternLength=document.querySelector('#pattern-length');
const patternMode=document.querySelector('#pattern-mode');
const practiceMode=document.querySelector('#practice-mode');
const colorThemeSelect=document.querySelector('#color-theme');
const intervalKey=document.querySelector('#interval-key');
const intervalKeyControl=document.querySelector('#interval-key-control');
const intervalSwapControl=document.querySelector('#interval-swap-control');
const intervalSwap=document.querySelector('#interval-swap');
const noteCountControl=document.querySelector('#note-count-control');
const patternModeControl=document.querySelector('#pattern-mode-control');
const shapeMode=document.querySelector('#shape-mode');
const shapeModeWrap=document.querySelector('#shape-mode-wrap');
const durationInput=document.querySelector('#duration');
const modeSelect=document.querySelector('#advance-mode');
const timerToggle=document.querySelector('#timer-toggle');
const timerReadout=document.querySelector('#timer-readout');
const timerProgress=document.querySelector('#timer-progress');
function isIntervals(){return practiceMode.value==='intervals'}
function currentPracticeKey(){
  const mode=practiceMode.value;
  const key={mode,strings:stringCount,tunings:tunings.slice(0,stringCount),shifts:stringShifts.slice(0,stringCount),patterns:patternIndices.slice(0,stringCount)};
  if(mode==='intervals'||mode==='chords')key.key=keyPitchClass();
  if(mode==='fret'){key.length=currentLength;key.selectedLength=patternLength.value;key.rangeMode=patternMode.value;key.start=startFret();key.end=endFret();key.shapeMode=shapeMode.value;}
  if(mode==='3nps'){key.length=currentLength;key.selectedLength=patternLength.value;key.shapeMode=shapeMode.value;}
  return JSON.stringify(key);
}
function updatePracticeTally(){const count=Object.values(practiceRecords).filter(record=>record&&record.practiced).length;practiceTally.textContent=count+' pattern'+(count===1?'':'s')+' practiced';}
function syncPracticeRecord(){const key=currentPracticeKey();const record=practiceRecords[key]||{};practicedInput.checked=Boolean(record.practiced);practiceNotes.value=record.note||'';practiceNotes.dataset.patternKey=key;updatePracticeTally();}
function savePracticeRecord(){const key=practiceNotes.dataset.patternKey||currentPracticeKey();const note=practiceNotes.value;const record={practiced:practicedInput.checked,note};if(record.practiced||note.trim())practiceRecords[key]=record;else delete practiceRecords[key];try{localStorage.setItem(PRACTICE_STORAGE_KEY,JSON.stringify(practiceRecords));}catch{}updatePracticeTally();}
function applyColorTheme(name,persist=false){
  const palette=noteColorThemes[name]||noteColorThemes['lime-tide'];
  palette.forEach((color,index)=>{const order=index+2;const prefix='--order-'+order+'-';document.documentElement.style.setProperty(prefix+'hi',color.hi);document.documentElement.style.setProperty(prefix+'lo',color.lo);document.documentElement.style.setProperty(prefix+'border',color.border);document.documentElement.style.setProperty(prefix+'ink',color.ink);document.documentElement.style.setProperty(prefix+'text',color.text);document.documentElement.style.setProperty(prefix+'glow',color.glow);});
  if(persist){try{localStorage.setItem('string-shapes-color-theme',name);}catch{}}
}

function isChords(){return practiceMode.value==='chords'}
function isStringGroups(){return practiceMode.value==='3nps'}
const groupStarts=[3,3,5,5,8,8];
function startFret(){return Number(startFretInput.value)}
function endFret(){return Number(endFretInput.value)}
function fretSpan(){return endFret()-startFret()+1}
function patternUniverseSize(){return patternMode.value==='simple'||isStringGroups()?4:fretSpan()}
function permutationCount(length,total=patternUniverseSize()){let count=1;for(let i=0;i<length;i++)count*=total-i;return count;}
function activePatternCount(){return isIntervals()?intervals.length:isChords()?chordTypes.length:permutationCount(currentLength)}
function patternAt(rank,length){
  const simple=patternMode.value==='simple'||isStringGroups();
  const remaining=Array.from({length:patternUniverseSize()},(_,i)=>(simple?1:startFret())+i);const result=[];
  for(let pos=0;pos<length;pos++){
    const block=permutationCount(length-pos-1,remaining.length-1);
    const choice=Math.floor(rank/block);rank%=block;
    const note=remaining.splice(choice,1)[0];result.push(isStringGroups()?note:simple?startFret()+note-1:note);
  }
  return result;
}
function minimumSpan(){return patternMode.value==='simple'||isStringGroups()||patternLength.value==='mixed'?4:Number(patternLength.value)}
function normalizeRange(changed){
  let start=startFret(),end=endFret();
  if(isIntervals()||isChords()||isStringGroups())return;
  const needed=minimumSpan();
  if(end-start+1<needed){
    if(changed==='start'){end=Math.min(24,start+needed-1);if(end-start+1<needed)start=end-needed+1;}
    else{start=Math.max(0,end-needed+1);if(end-start+1<needed)end=Math.min(24,start+needed-1);}
  }
  startFretInput.value=start;endFretInput.value=end;
}
function keyPitchClass(){return Number(intervalKey.value)}
function fretForPitchClass(s,pitchClass){return ((pitchClass-pitchMidi(tunings[s])%12)+12)%12}
function rootFretForString(s){return fretForPitchClass(s,keyPitchClass())}
function shiftBounds(s){
  if(isIntervals()){const root=rootFretForString(s);return {min:0,max:Math.min(12,12-root)};}
  if(isChords())return {min:0,max:0};
  if(isStringGroups()){const root=groupStarts[s]??8;return {min:Math.max(-12,-root),max:Math.min(12,24-root-3)};}
  const baseMax=patternMode.value==='simple'?startFret()+3:endFret();
  return {min:Math.max(-12,-startFret()),max:Math.min(12,24-baseMax)};
}
function renderTuningControls(){
  tuningControls.replaceChildren();
  for(let s=0;s<stringCount;s++){
    const bounds=shiftBounds(s);
    const label=document.createElement('label');label.className='tuning-control';
    const stringName=document.createElement('span');stringName.textContent='S'+(s+1);label.append(stringName);
    const tuningSelect=document.createElement('select');tuningSelect.setAttribute('aria-label','Tuning note for string '+(s+1));
    for(const pitch of pitchOptions){const option=document.createElement('option');option.value=pitch;option.textContent=pitch;tuningSelect.append(option)}
    tuningSelect.value=tunings[s]||'E4';tuningSelect.addEventListener('change',()=>{tunings[s]=tuningSelect.value;renderTuningControls();render()});label.append(tuningSelect);
    const shiftLabel=document.createElement('span');shiftLabel.className='shift-label';shiftLabel.textContent='SHIFT';label.append(shiftLabel);
    const shiftSelect=document.createElement('select');shiftSelect.className='shift-select';shiftSelect.setAttribute('aria-label','Shift string '+(s+1)+' pattern by frets');
    for(let amount=-12;amount<=12;amount++){const option=document.createElement('option');option.value=amount;option.disabled=amount<bounds.min||amount>bounds.max;option.textContent=amount>0?'+'+amount:String(amount);shiftSelect.append(option)}
    const shift=Math.max(bounds.min,Math.min(bounds.max,stringShifts[s]||0));stringShifts[s]=shift;shiftSelect.value=String(shift);
    shiftSelect.addEventListener('change',()=>{stringShifts[s]=Number(shiftSelect.value);render()});label.append(shiftSelect);tuningControls.append(label);
  }
}
function chooseLength(){currentLength=patternLength.value==='mixed'?[2,3,4][Math.floor(Math.random()*3)]:Number(patternLength.value)}
function durationMs(){const value=Number.parseInt(durationInput.value,10);return Math.max(1,Math.min(600,Number.isFinite(value)?value:10))*1000;}
function makeRandomIndices(){
  const total=activePatternCount();
  if(shapeMode.value==='same'||stringCount===1||isChords()){let pick=Math.floor(Math.random()*total);if(total>1&&patternIndices.length&&pick===patternIndices[0])pick=(pick+1+Math.floor(Math.random()*(total-1)))%total;return Array(stringCount).fill(pick);}
  if(isStringGroups()){const pairs=Math.ceil(stringCount/2);const chosen=new Set();while(chosen.size<pairs)chosen.add(Math.floor(Math.random()*total));const pairPatterns=[...chosen];return Array.from({length:stringCount},(_,s)=>pairPatterns[Math.floor(s/2)]);}
  const chosen=new Set();while(chosen.size<stringCount)chosen.add(Math.floor(Math.random()*total));return [...chosen];
}
function pitchMidi(name){const octave=Number(name.slice(-1));const step=pitchNames.indexOf(name.slice(0,-1));return (octave+1)*12+step;}
function midiPitch(midi){const note=((midi%12)+12)%12;const octave=Math.floor(midi/12)-1;return pitchNames[note]+octave;}
function render(){
  const intervalMode=isIntervals();
  const notesByString=Array.from({length:stringCount},(_,s)=>{
    if(intervalMode){const interval=intervals[patternIndices[s]];const root=rootFretForString(s)+stringShifts[s];const targetBase=interval.semitones===12?rootFretForString(s)+12:fretForPitchClass(s,(keyPitchClass()+interval.semitones)%12);const target=targetBase+stringShifts[s];return {frets:[root,target],pitches:[midiPitch(pitchMidi(tunings[s])+root),midiPitch(pitchMidi(tunings[s])+target)],interval};}
    if(isChords()){const chord=chordTypes[patternIndices[s]];const open=pitchMidi(tunings[s]);const chordPcs=chord.tones.map(tone=>(keyPitchClass()+tone)%12);const frets=[],pitches=[],degrees=[];for(let fret=0;fret<=24;fret++){const degreeIndex=chordPcs.indexOf((open+fret)%12);if(degreeIndex>=0){frets.push(fret);pitches.push(midiPitch(open+fret));degrees.push(chord.degrees[degreeIndex]);}}return {frets,pitches,degrees,chord};}
    if(isStringGroups()){const root=groupStarts[s]??8;return {frets:patternAt(patternIndices[s],currentLength).map(n=>root+n-1+stringShifts[s])};}
    return {frets:patternAt(patternIndices[s],currentLength).map(n=>n+stringShifts[s])};
  });
  const groupMode=isStringGroups();
  const allNotes=notesByString.flatMap(item=>item.frets);const chordMode=isChords();const displayStart=intervalMode||groupMode||chordMode?Math.min(...allNotes):Math.min(startFret(),...allNotes);const displayEnd=intervalMode||groupMode||chordMode?Math.max(...allNotes):Math.max(endFret(),...allNotes);const span=displayEnd-displayStart+1;
  const shiftVaries=new Set(stringShifts.slice(0,stringCount)).size>1;
  const showPerString=chordMode?true:intervalMode||groupMode?stringCount>1:stringCount>1&&(shapeMode.value==='different'||shiftVaries);
  const fretWeights=Array.from({length:span},(_,i)=>{const fret=displayStart+i;return fret===0?1:Math.pow(2,-(fret-1)/12)});
  const trackSpec=fretWeights.map(weight=>weight.toFixed(5)+'fr').join(' ');
  const minCell=14;const requiredWidth=84+minCell*fretWeights.reduce((a,b)=>a+b,0)/Math.min(...fretWeights);
  const neckWidth=Math.max(neckContent.parentElement.clientWidth||610,requiredWidth);
  neckContent.style.setProperty('--fret-count',span);neckContent.style.setProperty('--fret-columns','64px '+trackSpec);neckContent.style.setProperty('--fret-track-columns',trackSpec);neckContent.style.setProperty('--neck-min-width',Math.ceil(requiredWidth)+'px');
  const fretCell=(neckWidth-84)*Math.min(...fretWeights)/fretWeights.reduce((a,b)=>a+b,0);
  const dotSize=Math.max(10,Math.min(31,Math.floor(fretCell*.78)));
  boardEl.style.setProperty('--dot-size',dotSize+'px');boardEl.style.setProperty('--dot-font',Math.max(5,Math.min(12,dotSize*.38))+'px');boardEl.style.setProperty('--dot-halo',dotSize<=13?'0px':dotSize<=20?'1px':dotSize<=25?'2px':'5px');boardEl.style.setProperty('--dot-glow',dotSize<=14?'8px':'22px');
  fretLabels.replaceChildren();const labelSpacer=document.createElement('span');labelSpacer.className='fret-label-spacer';fretLabels.append(labelSpacer);for(let n=displayStart;n<=displayEnd;n++){const label=document.createElement('span');label.textContent=n;fretLabels.append(label)}
  sequenceEl.replaceChildren();sequenceEl.classList.toggle('multi',showPerString);sequenceEl.classList.toggle('interval-sequence',intervalMode||chordMode);sequenceEl.classList.toggle('chord-layout',chordMode);
  if(showPerString){
    for(let s=stringCount-1;s>=0;s--){const item=notesByString[s];const entry=document.createElement('div');entry.className='sequence-entry'+(chordMode?' chord-entry':'');const label=document.createElement('span');label.className='sequence-string';label.textContent='S'+(s+1);entry.append(label);
      if(intervalMode){const tag=document.createElement('span');tag.className='interval-tag';tag.textContent=item.interval.short;entry.append(tag);}
      const values=intervalMode?(showIntervalNotes?item.pitches:item.frets):chordMode?item.pitches:item.frets;values.forEach((value,i)=>{const digit=document.createElement('span');const order=i===0?1:((i-1)%3)+2;digit.className='mini-digit'+(chordMode?' chord-mini-digit':'')+(i===0?'':' order-'+order);digit.textContent=value;entry.append(digit);if(i<values.length-1){const arrow=document.createElement('span');arrow.className='mini-arrow';arrow.textContent=chordMode?'·':'→';entry.append(arrow)}});sequenceEl.append(entry);}
  }else{
    const first=notesByString[0];const values=intervalMode?(showIntervalNotes?first.pitches:first.frets):chordMode?first.pitches:first.frets;
    values.forEach((value,i)=>{const digit=document.createElement('span');const order=i===0?1:((i-1)%3)+2;digit.className='digit'+(i===0?'':' order-'+order);digit.textContent=value;sequenceEl.append(digit);if(i<values.length-1){const arrow=document.createElement('span');arrow.className='arrow';arrow.textContent='→';sequenceEl.append(arrow)}});
  }
  boardEl.replaceChildren();const guides=document.createElement('div');guides.className='fret-guides';guides.setAttribute('aria-hidden','true');for(let i=0;i<span;i++){const fretLine=document.createElement('span');if(i===0&&displayStart===0)fretLine.className='open-slot';else if(i===0&&displayStart===1)fretLine.className='nut-start';guides.append(fretLine)}boardEl.append(guides);
  for(let rowIndex=0;rowIndex<stringCount;rowIndex++){const s=stringCount-1-rowIndex;
    const row=document.createElement('div');row.className='string-row';row.style.setProperty('--string-thickness',Math.max(.7,1.9-s*.23)+'px');const name=document.createElement('span');name.className='string-name';name.style.gridColumn='1';name.style.gridRow='1';const indexLabel=document.createElement('span');indexLabel.className='string-index';indexLabel.textContent='S'+(s+1);const tuneLabel=document.createElement('span');tuneLabel.className='tuning-note';tuneLabel.textContent=tunings[s];name.append(indexLabel,tuneLabel);row.append(name);
    notesByString[s].frets.forEach((n,i)=>{if(notesByString[s].frets.indexOf(n)!==i)return;const mark=document.createElement('span');const order=i===0?1:((i-1)%3)+2;mark.className='position'+(i===0?' active':' order-'+order)+(n===0?' open-note':'');mark.style.gridColumn=String(n-displayStart+2);mark.style.gridRow='1';mark.textContent=intervalMode&&showIntervalNotes?notesByString[s].pitches[i]:n;row.append(mark)});boardEl.append(row);
  }
  if(intervalMode){
    const selected=intervals[patternIndices[0]];
    const keyName=intervalKey.selectedOptions[0].textContent;
    noteCaption.textContent=showPerString&&shapeMode.value==='different'?'KEY '+keyName+' · INTERVALS':'KEY '+keyName+' · '+selected.name+' · '+selected.semitones+' ST';
    startFretControl.hidden=true;endFretControl.hidden=true;noteCountControl.hidden=true;patternModeControl.hidden=true;intervalKeyControl.hidden=false;intervalSwapControl.hidden=false;
  }else if(chordMode){
    const chord=chordTypes[patternIndices[0]];const keyName=intervalKey.selectedOptions[0].textContent;
    noteCaption.textContent='KEY '+keyName+' · '+chord.name+' CHORD';
    startFretControl.hidden=true;endFretControl.hidden=true;noteCountControl.hidden=true;patternModeControl.hidden=true;intervalKeyControl.hidden=false;intervalSwapControl.hidden=true;
  }else if(groupMode){
    noteCaption.textContent=currentLength+' NOTES PER STRING';
    startFretControl.hidden=true;endFretControl.hidden=true;noteCountControl.hidden=false;patternModeControl.hidden=true;intervalKeyControl.hidden=true;intervalSwapControl.hidden=true;
  }else{
    noteCaption.textContent={2:'TWO NOTES',3:'THREE NOTES',4:'FOUR NOTES'}[currentLength];
    startFretLabel.textContent='START';startFretControl.hidden=false;endFretControl.hidden=false;noteCountControl.hidden=false;patternModeControl.hidden=false;intervalKeyControl.hidden=true;intervalSwapControl.hidden=true;
  }
  patternProgress.textContent='PATTERN '+(patternIndices[0]+1)+' / '+activePatternCount();
  shapeMode.options[0].textContent=groupMode?'Same shape on all strings':'Same on every string';
  shapeMode.options[1].textContent=groupMode?'Different shape per string pair':'Different per string';
  settingsPreview.textContent=intervalMode?'Intervals · Key '+intervalKey.selectedOptions[0].textContent:chordMode?'Chords · Key '+intervalKey.selectedOptions[0].textContent:groupMode?(patternLength.value==='mixed'?'Mix 2–4':currentLength)+' notes · E/A 3 · D/G 5 · B/E 8':'Fret patterns · '+(patternLength.value==='mixed'?'Mix 2–4':currentLength)+' notes · frets '+startFret()+'–'+endFret();
  countEl.value=stringCount;countEl.textContent=stringCount;caption.textContent=stringCount===1?'1 STRING':stringCount+' STRINGS';less.disabled=stringCount===1;more.disabled=stringCount===6;shapeModeWrap.hidden=stringCount===1||chordMode;
  syncPracticeRecord();
}
function randomPattern(){if(!isIntervals()&&!isChords())chooseLength();patternIndices=makeRandomIndices();render();}
function stepPatterns(direction){
  const total=activePatternCount();
  if(shapeMode.value==='same'||stringCount===1||isChords()){const next=((patternIndices[0]+direction)%total+total)%total;patternIndices=Array(stringCount).fill(next);return;}
  if(isStringGroups()){const pairIndices=patternIndices.filter((_,s)=>s%2===0);const used=new Set();const advanced=pairIndices.map((i)=>{let next=((i+direction)%total+total)%total;while(used.has(next))next=((next+direction)%total+total)%total;used.add(next);return next;});patternIndices=Array.from({length:stringCount},(_,s)=>advanced[Math.floor(s/2)]);return;}
  const used=new Set();patternIndices=patternIndices.map((i)=>{let next=((i+direction)%total+total)%total;while(used.has(next))next=((next+direction)%total+total)%total;used.add(next);return next;});
}
function advancePattern(){if(!isIntervals()&&!isChords()&&patternLength.value==='mixed')chooseLength();stepPatterns(1);render();}
function movePattern(direction){stepPatterns(direction);render();resetCountdown();}
function normalizeAndRandomize(changed){normalizeRange(changed);renderTuningControls();patternIndices=[];randomPattern();resetCountdown();}
function resetCountdown(){if(timerId!==null){deadline=Date.now()+durationMs();updateTimer();}else if(pausedRemaining!==null){pausedRemaining=durationMs();updateTimer();}}
function updateTimer(){
  if(timerId===null){timerReadout.textContent=pausedRemaining===null?'READY':'PAUSED';timerProgress.style.width='0%';return;}
  const total=durationMs();const left=Math.max(0,deadline-Date.now());timerReadout.textContent=(left/1000).toFixed(1)+'s';timerProgress.style.width=((1-left/total)*100)+'%';
  if(left<=0){advancePattern();deadline=Date.now()+total;updateTimer();}
}
function setIntervalSwap(enabled){
  if(intervalSwapId!==null){clearInterval(intervalSwapId);intervalSwapId=null;}
  if(enabled){showIntervalNotes=false;render();intervalSwapId=window.setInterval(()=>{showIntervalNotes=!showIntervalNotes;render();},4000);}
  else{showIntervalNotes=true;render();}
}
function toggleTimer(){
  if(timerId!==null){pausedRemaining=Math.max(0,deadline-Date.now());clearInterval(timerId);timerId=null;timerToggle.textContent='Resume timer';updateTimer();return;}
  if(pausedRemaining===null)pausedRemaining=durationMs();deadline=Date.now()+pausedRemaining;pausedRemaining=null;timerToggle.textContent='Pause timer';timerId=window.setInterval(updateTimer,100);updateTimer();
}
document.querySelector('#next').addEventListener('click',()=>{randomPattern();resetCountdown()});
document.querySelector('#previous-pattern').addEventListener('click',()=>movePattern(-1));
document.querySelector('#next-pattern').addEventListener('click',()=>movePattern(1));
less.addEventListener('click',()=>{if(stringCount>1){stringCount--;renderTuningControls();randomPattern()}});
more.addEventListener('click',()=>{if(stringCount<6){stringCount++;renderTuningControls();randomPattern()}});
shapeMode.addEventListener('change',randomPattern);
modeSelect.addEventListener('change',()=>{
  if(modeSelect.value==='next'){if(shapeMode.value==='same'||stringCount===1||isChords())patternIndices=Array(stringCount).fill(0);else if(isStringGroups()){const pairs=Array.from({length:Math.ceil(stringCount/2)},(_,i)=>i);patternIndices=Array.from({length:stringCount},(_,s)=>pairs[Math.floor(s/2)]);}else patternIndices=Array.from({length:stringCount},(_,i)=>i);}
  render();resetCountdown();
});
patternLength.addEventListener('change',()=>{normalizeRange('end');renderTuningControls();patternIndices=[];randomPattern();resetCountdown()});
patternMode.addEventListener('change',()=>{normalizeRange('end');renderTuningControls();patternIndices=[];randomPattern();resetCountdown()});
practiceMode.addEventListener('change',()=>{
  if(!isIntervals()&&intervalSwap.checked){intervalSwap.checked=false;setIntervalSwap(false);}
  normalizeRange('end');renderTuningControls();patternIndices=[];randomPattern();resetCountdown();
});
intervalKey.addEventListener('change',()=>{renderTuningControls();patternIndices=[];randomPattern();resetCountdown()});
intervalSwap.addEventListener('change',()=>setIntervalSwap(intervalSwap.checked));
startFretInput.addEventListener('change',()=>normalizeAndRandomize('start'));
endFretInput.addEventListener('change',()=>normalizeAndRandomize('end'));
timerToggle.addEventListener('click',toggleTimer);
practicedInput.addEventListener('change',savePracticeRecord);
practiceNotes.addEventListener('input',savePracticeRecord);
durationInput.addEventListener('change',()=>{const value=Math.max(1,Math.min(600,Number.parseInt(durationInput.value,10)||10));durationInput.value=value;resetCountdown();});
let savedColorTheme='lime-tide';try{const saved=localStorage.getItem('string-shapes-color-theme');if(noteColorThemes[saved])savedColorTheme=saved;}catch{}colorThemeSelect.value=savedColorTheme;applyColorTheme(savedColorTheme);
colorThemeSelect.addEventListener('change',()=>applyColorTheme(colorThemeSelect.value,true));
renderTuningControls();randomPattern();
