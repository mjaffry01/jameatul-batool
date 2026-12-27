
// Ignore variable repetitions and non-letter articulatory markers. No Tajweed grade.
const pronunciation=(()=>{
 const symbols=speechConfig.vocab;
 const vowels=['َ','ُ','ِ'];
 const vowelName=[['ज़बर','Zabar'],['पेश','Pesh'],['ज़ेर','Zer']];
 const names='أَلِف بَاء تَاء ثَاء جِيم حَاء خَاء دَال ذَال رَاء زَاي سِين شِين صَاد ضَاد طَاء ظَاء عَين غَين فَاء قَاف كَاف لَام مِيم نُون وَاو هَاء يَاء'.split(' ');
 function reduce(tokens){
  const seq=[];
  for(const t of tokens){
   let c=symbols[t.id];
   if(t.id>=35)continue;
   if(t.id>=29&&t.id<=31)c=['َ','ِ','ُ'][t.id-29];
   if(c===seq.at(-1)?.c){seq.at(-1).p=Math.max(seq.at(-1).p,t.p);continue}
   seq.push({...t,c})
  }
  return seq
 }
 function sounds(text){
  let result=[];
  for(const c of text.normalize('NFC').replace(/[أإؤئآ]/gu,'ء').replace(/ة/g,'ت')){
   if(!/[ءبتثجحخدذرزسشصضطظعغفقكلمنهويَُِ]/u.test(c))continue;
   if(c==='ي'&&result.at(-1)?.c==='ِ'||c==='و'&&result.at(-1)?.c==='ُ')continue;
   if(c!==result.at(-1)?.c)result.push({c,p:1})
  }
  return result
 }
 function align(a,b){
  const cost=Array.from({length:a.length+1},(_,i)=>Array.from({length:b.length+1},(_,j)=>i+j));
  for(let i=1;i<=a.length;i++)for(let j=1;j<=b.length;j++){
   const x=a[i-1].c,y=b[j-1].c;
   cost[i][j]=Math.min(cost[i-1][j]+1,cost[i][j-1]+1,cost[i-1][j-1]+(x===y?0:vowels.includes(x)===vowels.includes(y)?1:1.8))
  }
  const path=[];let i=a.length,j=b.length;
  while(i||j){
   if(i&&cost[i][j]===cost[i-1][j]+1)path.push([--i,-1]);
   else if(j&&cost[i][j]===cost[i][j-1]+1)path.push([-1,--j]);
   else path.push([--i,--j])
  }
  return {path:path.reverse(),distance:cost[a.length][b.length]}
 }
 function compare(ex,response){
  if(response.error)return {kind:response.error};
  const observed=reduce(response.tokens);
  const key=ex.key,verse=key&&library.verses[key];
  let target=sounds(ex.nameIndex!=null?names[ex.nameIndex]:ex.word);
  if(verse){
   const refs=speechConfig.reference[key];
   if(!refs)return {kind:'unclear'};
   target=reduce(refs.map(([id,t,p])=>({id,t,p})));
   for(const unit of target){
    let best=Infinity;
    for(const [s,end,from,to] of verse.times){
     const gap=Math.max(0,from-unit.t*1000,unit.t*1000-to);
     if(gap<best){best=gap;unit.word=s}
    }
   }
  }
  const consonants=s=>s.filter(t=>!vowels.includes(t.c));
  if(!consonants(observed).length||!target.length)return {kind:'unclear'};
  if(!verse&&target.length>2){
   // The model often treats a short final vowel as a pause or a faint h.
   if(vowels.includes(target.at(-1).c)){
    target.pop();
    if(observed.at(-1)?.c==='ه'&&vowels.includes(observed.at(-2)?.c))observed.pop();
    if(vowels.includes(observed.at(-1)?.c))observed.pop()
   }
   if(ex.nameIndex!=null&&target.at(-1)?.c==='ء'&&observed.at(-1)?.c!=='ء')target.pop()
  }
  const {path,distance}=align(target,observed);
  const match=(i,j)=>i>=0&&j>=0&&target[i].c===observed[j].c;
  const common=path.filter(([i,j])=>match(i,j)&&!vowels.includes(target[i].c)).length;
  if(verse&&observed.length<target.length*.68&&common>=2&&path.slice(0,4).filter(p=>match(...p)).length>=3){
   const last=path.filter(p=>match(...p)).at(-1)[0],pos=target[last].word;
   return {kind:'incomplete',word:Math.min(pos+1,verse.words.length-1)}
  }
  if(distance>Math.max(1,target.length*.43)||observed.length>target.length*1.7)return {kind:'different'};
  const issues=[];
  for(const [i,j] of path){
   if(i<0||j<0||match(i,j))continue;
   const from=target[i],to=observed[j],vowel=vowels.includes(from.c);
   if(vowel!==vowels.includes(to.c)||from.p<.76||to.p<.83)continue;
   if(verse){
    const written=sounds(verse.words[from.word]);
    if(!written.some(t=>t.c===from.c))continue;
    if(vowel&&(!written.some((t,n)=>t.c===from.c&&written[n-1]?.c===target[i-1]?.c)||i===target.length-1))continue;
   }
   if(vowel&&(!i||!j||target[i-1].c!==observed[j-1].c))continue;
   if(!vowel&&target.length>2&&!common)continue;
   issues.push({kind:vowel?'vowel':'letter',want:from.c,got:to.c,word:from.word,time:to.t,base:target[i-1]?.c})
  }
  if(issues.length)return issues[0];
  if(distance===0&&observed.every(t=>t.p>.5))return {kind:'similar'};
  return {kind:'unclear'}
 }
 const messages={
  quiet:['आवाज़ बहुत धीमी है। माइक के पास बोलें।','Too quiet. Move closer to the microphone.'],
  short:['पूरी आवाज़ नहीं मिली। रिकॉर्ड दबाकर थोड़ा रुकें, फिर बोलें।','Too little speech. Pause briefly after tapping Record, then say it again.'],
  noise:['आवाज़ साफ़ नहीं है। शांत जगह में फिर बोलें।','Try again in a quieter place.'],
  loud:['आवाज़ बहुत तेज़ है। माइक से थोड़ा दूर हो जाएँ।','The sound is distorted. Move a little farther from the mic.'],
  incomplete:['शायद कुछ शब्द छूट गए। यहाँ से फिर सुनें।','Part of the verse may be missing. Listen again near this word.'],
  unclear:['आवाज़ का भरोसेमंद मिलान नहीं हुआ। मिसाल सुनकर फिर बोलें।','I couldn’t check that reliably. Listen to the model and try again.'],
  different:['कई आवाज़ें अलग लगीं। पहले मिसाल धीरे सुनें, फिर पूरी पढ़ें।','Several sounds differed. Listen slowly, then read the full example again.'],
  similar:['मुख्य आवाज़ें मिलती हैं। अब अपनी रिकॉर्डिंग से तुलना करें।','The main sounds seem similar. Compare your recording by ear.'],
  vowel:['हरकत फिर जाँचें।','Check the vowel.'],
  letter:['इस हर्फ़ की आवाज़ फिर जाँचें।','Check this letter sound.']
 };
 function render(result,ex,listen,replay){
  const box=$('analysisStatus'),v=ex.key&&library.verses[ex.key];
  const {kind,want,got,base}=result;
  box.dataset.kind=kind;
  const mark=c=>ar(vowels.includes(c)?base+c:c);
  let content='<strong>'+bi(...messages[kind])+'</strong>';
  if(v&&result.word!=null)content+='<div class="soundFocus">'+bi('शब्द '+(result.word+1),'Word '+(result.word+1))+ar(v.words[result.word],'qtext')+'</div>';
  if(want){
   content+='<div class="comparison"><div>'+mark(want)+bi('लक्ष्य','Target')+'</div><div>'+mark(got)+bi('शायद सुना','Possibly heard')+'</div></div>';
   if(kind==='letter'){
    const d=makhraj.entries.find(e=>e.letter===want);
    if(d)content+=block(d.instruction,d.en.instruction)
   }else{
    const [hi,en]=vowelName[vowels.indexOf(want)];
    content+=block('यहाँ '+hi+' पढ़ें। हर्फ़ को छोटी आवाज़ के साथ फिर बोलें।','Use '+en+' here. Repeat the letter with that short vowel.')
   }
  }
  content+='<div class="row">'+label('modelAgain','मिसाल सुनें','Hear model','outline','sound')+label('selfAgain','अपना सुनें','Hear my voice','outline','mic')+'</div>';
  box.innerHTML=content;
  bind('selfAgain',()=>{stop();listen.currentTime=Math.max(0,(result.time||0)-.65);listen.play().catch(()=>{})});
  bind('modelAgain',()=>{listen.pause();replay(result.word)});
  box.scrollIntoView({block:'nearest'})
 }
 return {compare,render}
})();
// Only the public model files are cached. Learner audio never leaves this dialog.
function speechControls(ex,listen,replay,prepare){
 const enabled=()=>state.speechEnabled===true;
 const toggle=$('enableSpeech'),output=$('analysisStatus');
 let version=0,recording=null,closed=false,running=false;
 const message=(hi,en)=>{output.innerHTML=bi(hi,en)};
 function draw(){
  toggle.innerHTML=enabled()?bi('जाँच बंद करें','Turn off checks'):bi('जाँच चालू करें','Enable checks');
  toggle.setAttribute('aria-pressed',enabled());
  $('speechInfo').innerHTML=enabled()?bi('रोकें दबाने के बाद सुझाव यहीं दिखेंगे। आपकी आवाज़ इसी डिवाइस पर रहती है।','After you tap Stop, feedback appears here. Your voice stays on this device.'):location.protocol==='file:'?bi('इसी फ़ोल्डर की आवाज़ पहचानने वाली फ़ाइलें इस्तेमाल होंगी।','Uses the speech files in this course folder.'):bi('पहली बार लगभग १४४ एमबी। आपकी आवाज़ इस डिवाइस पर रहती है।','About 144 MB on first use. Your voice stays on this device.')
 }
 async function analyze(){
  if(!enabled()||closed)return;
  const own=++version,valid=()=>!closed&&own===version&&enabled();
  running=true;
  try{
   message('जाँच की तैयारी हो रही है…','Preparing to check…');
   await speechAI.load();
   if(!valid())return;
   if(!recording){message('जाँच तैयार है। अब रिकॉर्ड करें।','Ready. Tap Record to begin.');return}
   message('आवाज़ की जाँच हो रही है…','Checking the sounds…');
   const samples=await speechAI.decode(recording);
   if(!valid())return;
   const result=await speechAI.check(samples);
   if(!valid())return;
   pronunciation.render(pronunciation.compare(ex,result),ex,listen,replay)
  }catch(e){
   if(valid()){
    message('जाँच नहीं चल सकी। आवाज़ सुनकर तुलना करें या फिर कोशिश करें।','Speech check unavailable. Compare by ear or try loading again.');
    output.insertAdjacentHTML('beforeend',label('againAI','फिर कोशिश करें','Retry','minor'));
    bind('againAI',analyze)
   }
  }finally{if(own===version)running=false}
 }
 toggle.onclick=()=>{
  state.speechEnabled=!enabled();save();draw();version++;
  if(enabled())analyze();
  else{output.replaceChildren();running=false}
 };
 draw();
 if(prepare&&navigator.mediaDevices?.getUserMedia&&window.MediaRecorder)analyze();
 return {
  clear(){version++;output.replaceChildren();delete output.dataset.kind;recording=null},
  run(b){recording=b;analyze()},
  close(){closed=true;version++;recording=null;if(running&&speechAI.active())speechAI.reset()}
 }
}
