// Tajweed adapter for the shared on-device checker in ../quran/source/.
const $=id=>document.getElementById(id), panel=$('panel'), modal=$('voiceDialog');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const bi=(h,e)=>'<span class="bi"><span lang="hi">'+h+'</span><span lang="en">'+e+'</span></span>';
const ar=(s,c='')=>'<span dir="rtl" lang="ar" class="ar '+c+'">'+s+'</span>';
const block=(h,e)=>'<p>'+bi(h,e)+'</p>';
const bind=(id,fn)=>{if($(id))$(id).onclick=fn};
const label=(id,h,e,cls='')=>'<button type="button" class="'+cls+'" id="'+id+'">'+bi(h,e)+'</button>';
const state={speechEnabled:false},pref='jb-tajweed-ai';
try{state.speechEnabled=localStorage.getItem(pref)==='on'}catch{}
function save(){try{localStorage.setItem(pref,state.speechEnabled?'on':'off')}catch{}}
const stop=()=>TajPractice.silence();
const TajPractice=(()=>{
 const title=bi('एआई से उच्चारण की जाँच','AI pronunciation check');
 const clean=s=>s.replace(/[\[\]]/g,'').trim();
 const verseKey=(s,a)=>[s,a].map(n=>String(n).padStart(3,'0')).join('');
 const clipKey=v=>v.slice(0,4).join(',');
 const verse=(s,a)=>{const key=verseKey(s,a);return {key,word:library.verses[key].words.join(' '),clip:[s,a,0,0,0,''],verse:true}};
 const excerpt=v=>{
  const key=clipKey(v);
  return {key:library.verses[key]?.words.join(' ')===v[5]?key:null,word:v[5],clip:v}
 };
 let items=[],index=0,playClip,hush,session,shortAudio;
 function silence(){shortAudio?.pause();hush?.()}
 function fromText(text){
  const word=clean(text),clip=AUD[word];
  if(clip&&!shortSounds[word])return excerpt(clip);
  return {word,short:shortSounds[word]}
 }
 function group(name,list){
  if(!list.length)return;
  const g=document.createElement('optgroup');g.label=name;
  for(const item of list){
   const id=items.length;
   const ref=item.verse?item.clip.slice(0,2).join(':')+' · ':'';
   const o=new Option(ref+item.word,String(id));
   o.dir='rtl';o.lang='ar';g.append(o);items.push(item)
  }
  $('voiceTarget').append(g)
 }
 function show(i){
  index=i;
  const ex=items[index],on=state.speechEnabled;
  $('voiceTarget').value=String(i);
  $('voiceRef').textContent=ex.verse?'आयत / Verse '+ex.clip.slice(0,2).join(':'):(ex.short?'आवाज़ / Sound':'मिसाल / Example')+' '+(i+1);
  $('voicePreview').textContent=ex.word;
  $('voiceNote').hidden=!!(ex.short||ex.clip);$('voiceListen').hidden=!(ex.short||ex.clip);
  $('voicePreview').toggleAttribute('data-long',ex.word.length>28);
  $('checkNow').innerHTML=on?bi('जाँच शुरू करें','Start check'):bi('एआई चालू करें','Enable AI');
  $('sizeNote').hidden=on;
  $('recordOnly').innerHTML=on?bi('बिना जाँच रिकॉर्ड करें','Record without AI'):bi('ख़ुद रिकॉर्ड करें','Record yourself');
  $('voiceBack').disabled=i===0;$('voiceNext').disabled=i===items.length-1;
  $('atPractice').innerHTML=bi('इसकी जाँच करें','Check this example')+ar(esc(ex.word));
  document.querySelectorAll('[data-check]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.check===i))
 }
 function follow(v){
  if(!items.length||!v||session)return;
  if(v[6]==='short'){const i=items.findIndex(ex=>ex.short&&ex.word===v[5]);if(i>=0)show(i);return}
  const full=!v[5]&&v[2]===0&&v[3]===0;
  let i=items.findIndex(ex=>full?ex.verse&&ex.key===verseKey(v[0],v[1]):ex.clip&&clipKey(ex.clip)===clipKey(v)&&ex.word===v[5]);
  if(i<0&&!full&&v[5]&&v[2]>=0){i=items.length;group('सुना हुआ / Heard in lesson',[excerpt(v)])}
  if(i>=0)show(i)
 }
 function attach(l,play,quiet){
  playClip=play;hush=quiet;
  $('lessonAI').innerHTML='<div class="voiceIntro"><h2>'+title+'</h2><div><button id="checkNow" class="primary" aria-haspopup="dialog"></button><small id="sizeNote">पहली बार / First use<br>~144 MB</small></div></div>'+
    '<div class="voiceChooser"><label for="voiceTarget">मिसाल चुनें / Choose an example</label><select id="voiceTarget"></select></div>'+
    '<div class="voiceStrip"><button id="voiceBack" aria-label="पिछली मिसाल / Previous example">‹</button><div><small id="voiceRef"></small><div id="voicePreview" dir="rtl" lang="ar" aria-live="polite"></div></div><button id="voiceNext" aria-label="अगली मिसाल / Next example">›</button></div>'+
    label('voiceListen','🔊 सुनें','Listen')+
    '<small id="voiceNote" hidden>'+bi('सिर्फ़ पाठ · आवाज़ की मिसाल नहीं है।','Text practice · No model audio for this item.')+'</small>'+
    block('जाँच खोलें। रिकॉर्ड दबाएँ, ऊपर का अरबी पाठ पढ़ें और रोकें दबाएँ।','Open the check. Tap Record, read the Arabic above, then tap Stop.')+
    '<div class="voiceFoot"><small>'+bi('आवाज़ इसी डिवाइस पर रहती है।','Your voice stays on this device.')+'</small><button id="recordOnly" aria-haspopup="dialog"></button></div>';
  const main=l.read.map(fromText);
  group('अभ्यास / Say it aloud',main);
  group('आयतें / Verses',l.listen.map(([r])=>verse(...r.split(':').map(Number))));
  group('किताब / Practice passages',(PRACTICE[l.n]||[]).map(excerpt));
  group('और शब्द / More words',[...(MORE[l.n]||[]).map(v=>v[2]<0?{word:v[5]}:excerpt(v)),...(TYPED[l.n]||[]).map(fromText)]);
  $('rec').innerHTML='<button id="atPractice" class="primary"></button>'+label('recManual','ख़ुद रिकॉर्ड करें','Record yourself');
  bind('atPractice',()=>open(true,true));bind('recManual',()=>open(false));
  bind('voiceListen',()=>{const ex=items[index];playClip(ex.short?[0,0,0,0,0,ex.word,'short']:ex.clip)});
  bind('voiceBack',()=>show(index-1));bind('voiceNext',()=>show(index+1));
  $('voiceTarget').onchange=e=>show(+e.target.value);
  bind('checkNow',()=>open(true));bind('recordOnly',()=>open(false));
  document.querySelectorAll('[data-check]').forEach(b=>b.onclick=()=>{show(+b.dataset.check);open(true,true)});
  show(0)
 }
 function detach(){
  if(session)session.dispose();
  if(modal.open)modal.close();
  silence();items=[];index=0;playClip=hush=null
 }
 function open(ai,confirmDownload=false){
  if(session||!items.length)return;
  silence();
  const ex=items[index],hasModel=!!(ex.clip||ex.short);
  const previous=state.speechEnabled;
  state.speechEnabled=ai&&(!confirmDownload||previous);if(state.speechEnabled)save();
  const current=session={dispose};
  const active=()=>session===current;
  let url,timer,stream,rec,failed=false;
  $('voiceTitle').innerHTML=ai?title:bi('अपनी आवाज़ सुनें','Listen to yourself');
  panel.innerHTML='<div class="question">'+ar(esc(ex.word))+'</div>'+
   (hasModel?label('listenModel','मिसाल सुनें','Hear model'):'<p class="noModel">'+bi('इस मिसाल की रिकॉर्डिंग उपलब्ध नहीं है। पाठ देखकर पढ़ें।','No model audio for this example. Read from the text.')+'</p>')+
   block('रिकॉर्ड दबाएँ और माइक की अनुमति दें। पूरा पाठ पढ़कर रोकें दबाएँ।','Tap Record and allow microphone access. Read the full example, then tap Stop.')+
   '<div class="row">'+label('startRec','रिकॉर्ड करें','Record','primary')+label('endRec','रोकें','Stop')+'</div>'+
   '<p id="recStatus" role="status"></p><audio id="recording" controls hidden></audio>'+
   '<div id="analysisStatus" role="status"></div>'+
   '<div class="voiceSettings"><p id="speechInfo"></p><button type="button" id="enableSpeech"></button></div>'+
   '<small>'+bi('यह हर्फ़ों और हरकतों का अभ्यास है। तजवीद की जाँच शिक्षक से कराएँ। बंद करते ही रिकॉर्डिंग हट जाएगी।','Feedback on letters and vowels can be wrong. Ask a teacher about Tajweed. Closing deletes the recording.')+'</small>';
  const settings=panel.querySelector('.voiceSettings');
  if(ai&&!state.speechEnabled)panel.querySelector('.question').after(settings);
  modal.showModal();modal.scrollTop=0;
  const start=$('startRec'),end=$('endRec'),listen=$('recording'),status=$('recStatus');
  const message=(h,e)=>{status.innerHTML=bi(h,e)};
  const replay=async word=>{
   if(!active()||!hasModel||rec?.state==='recording')return;
   listen.pause();silence();
   try{
    if(ex.short){shortAudio=new Audio(ex.short);await shortAudio.play();return}
    const v=ex.clip.slice();
    if(word!=null&&ex.key){
     const t=library.verses[ex.key].times[word];
     if(t)v[2]=Math.max(v[2],v[2]+t[2]-180)
    }
    await playClip(v,true)
   }catch{if(active())message('आवाज़ नहीं चली। इंटरनेट जाँचें।','Could not play this example. Check your connection.')}
  };
  const checker=speechControls(ex,listen,replay,ai);
  if(ai&&!state.speechEnabled){
   $('speechInfo').innerHTML=bi('जाँच चालू करें दबाएँ, फिर रिकॉर्ड करें। पहली बार लगभग १४४ एमबी डाउनलोड होंगे।','Tap Enable checks, then Record. About 144 MB on first use.')
  }
  const observer=new MutationObserver(()=>{
   if(!hasModel){
    $('modelAgain')?.remove();
    if(['unclear','different'].includes($('analysisStatus').dataset.kind)){
     const msg=$('analysisStatus').querySelector('strong');
     if(msg)msg.innerHTML=bi('पक्का मिलान नहीं हुआ। अपनी आवाज़ सुनकर फिर पढ़ें।','No reliable match. Listen to yourself and try again.')
    }
   }
  });
  if(!hasModel)observer.observe($('analysisStatus'),{childList:true});
  function drop(){clearTimeout(timer);stream?.getTracks().forEach(t=>t.stop());stream=null}
  function dispose(){
   if(!active())return;
   session=null;observer.disconnect();checker.close();silence();listen.pause();
   if(rec?.state==='recording')rec.stop();
   drop();if(url)URL.revokeObjectURL(url);
   if(!ai&&!state.speechEnabled&&previous){try{state.speechEnabled=localStorage.getItem(pref)==='on'}catch{state.speechEnabled=previous}}
   panel.replaceChildren();if(items.length)show(index)
  }
  bind('listenModel',()=>replay());listen.onplay=silence;
  end.disabled=true;
  if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder){
   start.disabled=true;message('यहाँ माइक उपलब्ध नहीं है। आधुनिक ब्राउज़र में साइट खोलें।','Recording unavailable. Open the site in a modern browser.');return
  }
  const busy=b=>{
   start.disabled=b;
   if($('listenModel'))$('listenModel').disabled=b;
   $('enableSpeech').disabled=b
  };
  start.onclick=async()=>{
   silence();listen.pause();listen.hidden=true;checker.clear();busy(true);
   message('माइक की अनुमति दें।','Allow microphone access.');
   try{
    try{if(navigator.audioSession)navigator.audioSession.type='auto'}catch{}
    stream=await navigator.mediaDevices.getUserMedia({audio:true});
    if(!active()){drop();return}
    const chunks=[];rec=new MediaRecorder(stream);failed=false;
    rec.onerror=()=>{
     failed=true;drop();
     if(active()){busy(false);end.disabled=true;message('रिकॉर्डिंग रुक गई। फिर कोशिश करें।','Recording interrupted. Please try again.')}
    };
    rec.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};
    rec.onstop=()=>{
     drop();if(!active()||failed)return;
     end.disabled=true;busy(false);
     if(!chunks.length){message('आवाज़ नहीं मिली। फिर रिकॉर्ड करें।','No audio captured. Try again.');return}
     const blob=new Blob(chunks,{type:rec.mimeType});
     if(url)URL.revokeObjectURL(url);
     listen.src=url=URL.createObjectURL(blob);listen.hidden=false;
     status.replaceChildren();checker.run(blob)
    };
    rec.start();end.disabled=false;
    message('अब पढ़ें। ४५ सेकंड में रिकॉर्डिंग रुक जाएगी।','Read now. Recording stops after 45 seconds.');
    timer=setTimeout(()=>end.click(),45000)
   }catch{
    drop();if(!active())return;
    busy(false);end.disabled=true;message('माइक नहीं खुला। अनुमति जाँचें और फिर कोशिश करें।','Microphone unavailable. Check permission and try again.')
   }
  };
  end.onclick=()=>{if(rec?.state==='recording')rec.stop();end.disabled=true;drop()}
 }
 bind('closeVoice',()=>modal.close());
 modal.addEventListener('close',()=>{if(!modal.open)session?.dispose()});
 window.addEventListener('pagehide',()=>{session?.dispose();if(modal.open)modal.close()});
 return {attach,detach,follow,silence}
})();
if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js').catch(()=>{});
