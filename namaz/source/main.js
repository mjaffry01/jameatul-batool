import { LINES, EXPLAIN, GUIDE, PRAYERS, SURAHS, WHOLE, QARIS, buildSteps } from './content.js'
import { Studio, words, light, unlight, qariFor, quranUrl, startAt as offset, setRate } from './studio.js'
import { TIMES } from './times.js'
import { DUAS, FOR, LONG, lineOf } from './duas.js'
import { Clock, COUNT, DUA, GAP, readTime } from './clock.js'
import { Stage } from './stage.js'
import { route } from './poses.js'
const $=id=>document.getElementById(id), KEY='jameatul-batool-language'
const store={get:k=>{try{return localStorage.getItem(k)}catch{return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch{}}}
const params=new URLSearchParams(location.search)
const S={ prayer:[params.get('namaz'),store.get('namaz-prayer')].find(k=>PRAYERS[k])||'fajr', woman:store.get('namaz-person')==='woman', voice:store.get('namaz-voice')||'m', lang:store.get(KEY)==='ur'?'ur':'en', mode:store.get('namaz-mode')||'learn', speed:Math.min(2,Math.max(.5,+store.get('namaz-speed')||1)), recite:Math.min(2,Math.max(.5,+store.get('namaz-recite')||+store.get('namaz-speed')||1)), rest:store.get('namaz-rest')==='hamd'?'hamd':'tasbihat', i:0, playing:false, qari:QARIS[store.get('namaz-qari')]?store.get('namaz-qari'):'parhizgar', s1:WHOLE.some(x=>x[0]===store.get('namaz-s1'))?store.get('namaz-s1'):'qadr', s2:WHOLE.some(x=>x[0]===store.get('namaz-s2'))?store.get('namaz-s2'):'ikhlas' }
const li=()=>S.lang==='ur'?1:0
const UI={
 back:['Jameatul Batool','جامعۃ البتول'], title:['Learn Namaz','نماز سیکھیے'], sub:['Shia (Jafari) namaz, step by step','شیعہ (جعفری) نماز، قدم بہ قدم'],
 prayer:['Namaz','نماز'], person:['Figure','نمازی'], man:['Man','مرد'], woman:['Woman','عورت'], voice:['Voice','آواز'], male:['Male','مردانہ'], female:['Female','زنانہ'],
 mode:['Sound','انداز'], learn:['Learn: explained','سیکھیں: وضاحت کے ساتھ'], pray:['Arabic only','صرف عربی'], silent:['Silent','خاموش'],
 play:['Play','چلائیں'], pause:['Pause','روکیں'], prev:['Previous step','پچھلا'], next:['Next step','اگلا'], again:['Repeat this step','دوبارہ'], speed:['Namaz speed','نماز کی رفتار'], recite:['Surah speed','سورہ کی رفتار'], remain:['left','باقی'], about:['about','تقریباً'], min:['min','منٹ'], more:['1 more minute','ایک منٹ اور'], after:['After the namaz (optional)','نماز کے بعد (اختیاری)'], afterQ:['Optional. Choose what you want to read after each namaz, or nothing. Your plan is saved on this device.','اختیاری ہے۔ ہر نماز کے بعد جو پڑھنا چاہیں چنیں، یا کچھ نہ چنیں۔ آپ کا انتخاب اسی آلے پر محفوظ رہے گا۔'], addOwn:['Add my own dua','اپنی دعا شامل کریں'], moreDuas:['Show duas of the other namaz','دوسری نمازوں کی دعائیں دکھائیں'], edit:['Edit','تبدیل کریں'], saved:['Save','محفوظ کریں'], nothing:['nothing chosen','کچھ منتخب نہیں'], ownH:['My own dua','میری اپنی دعا'], ownTl:['Name','نام'], ownXl:['The dua, one sentence on each line','دعا، ہر سطر پر ایک جملہ'], ownN:['It is shown line by line for you to read. It has no voice, and it stays on this device.','یہ آپ کے پڑھنے کے لیے سطر بہ سطر دکھائی جائے گی۔ اس کی آواز نہیں، اور یہ اسی آلے پر رہے گی۔'], del:['Delete','حذف کریں'], ownE:['Please write the dua first.','پہلے دعا لکھیں۔'], afterBtn:['Hadith al-Kisa, Dua Kumayl, Ya-Sin and duas after namaz','حدیثِ کساء، دعائے کمیل، یٰس اور نماز کے بعد کی دعائیں'], begin:['Begin','شروع کریں'], noDua:['No, continue','نہیں، آگے بڑھیں'], skipDua:['Skip this one','اسے چھوڑیں'], thu:['Suggested today, Thursday','آج جمعرات ہے، تجویز کردہ'], thuN:['Suggested tonight, the night before Friday','آج شبِ جمعہ ہے، تجویز کردہ'], kVoice:['Voice for Hadith al-Kisa','حدیثِ کساء کی آواز'], arabic:['Arabic','عربی'], english:['English','انگریزی'], urdu:['Urdu','اردو'], qariV:['recited by the qari you chose','آپ کے چنے ہوئے قاری کی تلاوت'],
 finish:['I have finished','میں نے دعا کر لی'], speedReset:['Back to normal speed','معمول کی رفتار'],
 rakat:['Rakat','رکعت'], rukn:['Rukn','رکن'], wajib:['Wajib','واجب'], precaution:['Wajib by precaution','احتیاطِ واجب'], mustahab:['Mustahab','مستحب'], done:['After namaz','نماز کے بعد'],
 wazu:['Wazu first','پہلے وضو'], guide:['Arkan and wajibat','ارکان اور واجبات'], steps:['All steps','تمام مراحل'], close:['Close','بند کریں'], arkan:['The five arkan','پانچ ارکان'], others:['The other wajibat','باقی واجبات'], listen:['Listen','سنیں'], show:['Show me','دکھائیں'],
 view:['View','زاویہ'], auto:['Auto','خودکار'], side:['Side','پہلو'], front:['Front','سامنے'], rear:['Behind','پیچھے'], left:['Turn left','بائیں گھمائیں'], right:['Turn right','دائیں گھمائیں'], zin:['Zoom in','قریب'], zout:['Zoom out','دور'],
 loud:['Men recite aloud, women may recite quietly','مرد بلند آواز سے پڑھیں، عورت آہستہ پڑھ سکتی ہے'], sleepy:['Your phone may still turn its screen off. Switch off battery saver, or set a longer screen time.','آپ کا فون اسکرین بند کر سکتا ہے۔ بیٹری سیور بند کریں یا اسکرین کا وقت بڑھائیں۔'],
 rest34:['Rakats 3 and 4','رکعت ۳ اور ۴'], rest3:['Rakat 3','رکعت ۳'], rTas:['Tasbihat','تسبیحات'], rHamd:['Surah al-Fatiha (al-Hamd)','سورۂ حمد'], restN:['Both are correct. Recite either one quietly.','دونوں صحیح ہیں۔ جو بھی پڑھیں، آہستہ پڑھیں۔'],
 parts:['How much will you pray?','کتنی نماز پڑھیں گے؟'], pAll:['All 11 rakats','پوری ۱۱ رکعت'], pSW:['Shaf‘ and Witr (3)','شفع اور وتر (۳)'], pW:['Witr only (1)','صرف وتر (۱)'], witrQ:['Qunut of Witr','قنوتِ وتر'], wFull:['Full: 40, 70, 7 and 300 times','مکمل: ۴۰، ۷۰، ۷ اور ۳۰۰ مرتبہ'], wShort:['Short: once each','مختصر: ایک ایک بار'],
 theName:['(their name)','(مرحوم کا نام)'], sayName:['Now say their name','اب مرحوم کا نام لیں'], nameL:['Name of the person who has died (optional)','مرحوم یا مرحومہ کا نام (اختیاری)'], nameN:['Shown in the dua after salam. It stays on this page and is not saved or sent.','سلام کے بعد کی دعا میں دکھائی دے گا۔ یہ نام محفوظ یا ارسال نہیں ہوتا۔'],
 nafl:['A recommended namaz. Say Bismillah at the start of each repetition.','یہ مستحب نماز ہے۔ ہر بار سورہ بسم اللہ سے شروع کریں۔'], quietB:['Recite quietly. Men are recommended to say Bismillah aloud.','آہستہ پڑھیں۔ مرد کے لیے بسم اللہ بلند آواز سے کہنا مستحب ہے۔'], quiet:['Recite quietly','آہستہ پڑھیں'], times:['times','مرتبہ'],
 sound:['Tap Play to start with sound','آواز کے ساتھ شروع کرنے کے لیے چلائیں دبائیں'], noaudio:['This recording could not be loaded. The text continues.','یہ آواز نہیں چل سکی۔ متن جاری ہے۔'],
 with:['Pray with me','میرے ساتھ نماز پڑھیں'], choose:['Which namaz are you praying?','آپ کون سی نماز پڑھ رہے ہیں؟'], pace:['How we recite','پڑھنے کا انداز'], together:['Together','ساتھ ساتھ'], repeat:['I repeat after each line','ہر جملے کے بعد دہراؤں'],
 dhikrs:['Dhikr in ruku and sajdah','رکوع اور سجدے کا ذکر'], once:['Once','ایک بار'], thrice:['Three times','تین بار'], explainGo:['Explain, then pray','پہلے وضاحت، پھر نماز'], prayGo:['Start the namaz','نماز شروع کریں'], skip:['Skip to the namaz','سیدھا نماز پر جائیں'], exit:['Leave','باہر آئیں'],
 phE:['First, the explanation','پہلے وضاحت'], phP:['Praying together','ساتھ نماز'], starts:['We begin in','شروع ہونے میں'], yourTurn:['Your turn','آپ پڑھیے'],
 withNote:['Pray your own namaz (furada) and recite every word yourself: a recording or a figure on a screen cannot be your imam. Place the device where you need not turn toward it, and follow the sound. The Quran recitation needs the internet.','اپنی فرادیٰ نماز پڑھیں اور ہر لفظ خود ادا کریں: ریکارڈنگ یا اسکرین کی تصویر آپ کی امام نہیں ہو سکتی۔ آلہ ایسی جگہ رکھیں کہ اس کی طرف مڑنا نہ پڑے، اور آواز کے ساتھ چلیں۔ قرآن کی تلاوت کے لیے انٹرنیٹ ضروری ہے۔'],
 studio:['Surah recitation','سوروں کی تلاوت'], qari:['Qari','قاری'], surah:['Surah','سورہ'], repeatV:['Repeat each verse','ہر آیت دہرائیں'], meaning:['Meaning','ترجمہ'], hide:['Memorise: hide words','حفظ: الفاظ چھپائیں'], rec:['Record myself','اپنی آواز ریکارڈ کریں'], recStop:['Stop recording','ریکارڈنگ روکیں'], mine:['Compare with the qari','قاری سے موازنہ کریں'], nomic:['The microphone is not available. Allow it in your browser and try again.','مائیکروفون دستیاب نہیں۔ براؤزر میں اجازت دے کر دوبارہ کوشش کریں۔'],
 hintWord:['Each word lights up as it is recited. Tap a word to hear it alone, or a verse to start from it.','ہر لفظ تلاوت کے ساتھ روشن ہوتا ہے۔ ایک لفظ سننے کے لیے اسے دبائیں، یا کسی آیت سے شروع کریں۔'], hintVerse:['Each verse lights up as it is recited. For word by word, choose al-Husary or al-Minshawi.','ہر آیت تلاوت کے ساتھ روشن ہوتی ہے۔ لفظ بہ لفظ کے لیے الحصری یا المنشاوی چنیں۔'], check:['Check my pronunciation with AI','اے آئی سے تلفظ جانچیں'], practise:['Practise this surah','اس سورے کی مشق کریں'], s1:['Surah in rakat 1','پہلی رکعت کا سورہ'], s2:['Surah in rakat 2','دوسری رکعت کا سورہ'],
 note:['Rulings follow the published Islamic Laws of Ayatollah Sistani. For any difference, follow your own marja. Quran verses are recited by real qaris, never by AI (EveryAyah, Quran.com). The other Arabic, the Urdu and the English are AI voices, so learn pronunciation with a teacher.','احکام آیت اللہ سیستانی کی توضیح المسائل کے مطابق ہیں۔ اختلاف کی صورت میں اپنے مرجع کے فتوے پر عمل کریں۔ قرآنی آیات حقیقی قاریوں کی تلاوت ہیں، مصنوعی آواز نہیں (EveryAyah، Quran.com)۔ باقی عربی، اردو اور انگریزی آوازیں مصنوعی ذہانت سے بنی ہیں، اس لیے تلفظ استاد سے سیکھیں۔'],
 nogl:['This device cannot show the 3D figure. The recitations and explanations still work.','یہ آلہ تھری ڈی تصویر نہیں دکھا سکتا۔ تلاوت اور وضاحت کام کرتی رہے گی۔'],
 sitM:['1 Top of the right foot on the sole of the left · 2 Sit on the left thigh · 3, 4 Hands flat on the thighs','۱ دائیں پیر کی پشت بائیں پیر کے تلوے پر · ۲ بائیں ران پر بیٹھیں · ۳، ۴ ہاتھ رانوں پر'],
 seven:['1 forehead · 2, 3 palms · 4, 5 knees · 6, 7 big toes','۱ پیشانی · ۲، ۳ ہتھیلیاں · ۴، ۵ گھٹنے · ۶، ۷ انگوٹھے']
}
const t=k=>UI[k][li()]
const W={on:false,part:['all','sw','w'].includes(store.get('namaz-part'))?store.get('namaz-part'):'all',witr:store.get('namaz-witr')||'full',phase:'',pace:store.get('namaz-pace')||'together',dhikr:store.get('namaz-dhikr')||'1',kisa:['en','ur'].includes(store.get('namaz-kisa'))?store.get('namaz-kisa'):'ar'}
const ready=k=>!!DUAS[k].quran||!!DUAS[k].own||TIMES['ar/m']['d-'+k+'-0']&&!!TIMES['ar/m']['d-'+k+'-'+(DUAS[k].l.length-1)]||DUAS[k].l.length<6   // recorded in full
const chosen=(p=S.prayer)=>(store.get('namaz-after-'+p)||'').split(',').filter(k=>DUAS[k]&&ready(k))
let stage=null; try{stage=new Stage($('stage'))}catch(e){console.error(e)}
let steps=[], run=0, from=['stand'], u=1, dur=1, marks=0, poseNow='stand', guideAudio=null
const clock=new Clock(S,W,store,()=>retime())
let retimeOff=false, markSit=false
const el=(tag,cls,txt)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(txt!=null)n.textContent=txt;return n}

// ---------- audio
const player=new Audio(); player.preload='auto'
const clipUrl=(kind,id)=>{const l=LINES[id]
  if(kind==='ar') return l.q ? quranUrl(S.qari,l) : `audio/ar/${S.voice}/${l.clip||id}.mp3?3`
  return `audio/${S.lang}/${S.voice}/${kind}-${id}.mp3?${kind==='x'?4:3}`}
// a soft bell: time to move to the next posture
let ctx=null; function bell(){ if(!ctx)return; const n=ctx.currentTime; [[528,.16],[1056,.05],[1587,.022]].forEach(([f,g])=>{const o=ctx.createOscillator(),a=ctx.createGain();o.frequency.value=f;o.connect(a);a.connect(ctx.destination);a.gain.setValueAtTime(0,n);a.gain.linearRampToValueAtTime(g,n+.02);a.gain.exponentialRampToValueAtTime(.0001,n+1.7);o.start(n);o.stop(n+1.8)}) }
const rateOf=k=>clock.rate(k)
// Our own clips are fetched once, ahead of time, so that they start at once and repeats need no loading
const ready_={}, fetching=new Set()
async function prefetch(urls){ for(const u of new Set(urls)){ if(ready_[u]||fetching.has(u))continue; fetching.add(u)
    try{const r=await fetch(u);if(r.ok)ready_[u]=URL.createObjectURL(await r.blob())}catch{ if(u.startsWith('http'))try{await fetch(u,{mode:'no-cors'})}catch{} }   // a qari's site may only allow the browser's own cache
    fetching.delete(u) } }
const stepClips=()=>steps.flatMap(s=>s.lines.map(l=>clipUrl('ar',l.id)))
let skipWait=false
const wait=(ms,my,kind='w')=>new Promise(r=>{
  clock.kind=kind; let left=ms, last=performance.now()
  const f=()=>{ if(my!==run||skipWait)return r(); const n=performance.now(); if(S.playing)left-=(n-last)*rateOf(kind); last=n
    if(left>0)setTimeout(f,Math.min(40,left/rateOf(kind)+1)); else r() }; f() })
let sounding=false, voiceKind='t', reuse=true, slowNet=false
for(const e of ['loadedmetadata','playing'])player.addEventListener(e,()=>{setRate(player,rateOf(voiceKind));if(voiceKind==='q')clock.learn(player.clip||player.src,player.duration)})
let finishSound=null, reading=null
function sound(url,my,fallback,from=0,kind='t'){
  if(S.mode==='silent')return wait(fallback,my,kind)
  clock.steer(); clock.kind=voiceKind=kind; sounding=true
  return new Promise(res=>{
    let done=false, spent=0, at=performance.now()
    const end=()=>{if(done)return;done=true;sounding=false; spent+=Math.min(1000,performance.now()-at); if(my===run&&player.ended&&player.duration)clock.heard(spent-(player.duration-from)*1000/player.playbackRate);player.onended=player.onerror=null;clearInterval(guard);res()}
    finishSound=end
    const fail=()=>{if(done)return;if(my===run)toast(t('noaudio'));if(kind==='q')slowNet=true;done=true;sounding=false;player.onended=player.onerror=null;player.pause();clearInterval(guard);wait(fallback,my,kind).then(res)}
    // The namaz must never stand still. If a phone pauses or stalls a recording, start it again; then load it again; then go on without it.
    let quiet=0, still=0, pos=-1, tries=0
    const load=again=>{ const src=!again&&ready_[url]||url; if(!again&&reuse&&player.src===src&&player.readyState>=2&&!from&&!player.error){player.currentTime=0;reused=true}
        else{ const to=again&&pos>0?pos:from; player.src=src; if(to)player.addEventListener('loadedmetadata',()=>{player.currentTime=to},{once:true}) }
        setRate(player,rateOf(kind)); player.preservesPitch=true }
    const start=()=>player.play().catch(e=>{ if(e.name!=='NotAllowedError'||my!==run||done)return; if(W.on)fail(); else{setPlaying(false);toast(t('sound'))} })
    let reused=false
    const guard=setInterval(()=>{ const n=performance.now(); if(S.playing)spent+=n-at; at=n; if(my!==run)return end(); if(!S.playing||document.hidden){still=quiet=0;return}
      if(player.ended||player.duration>0&&player.currentTime>=player.duration-.04)return ++still>1&&end()
      if(player.currentTime!==pos&&player.currentTime>0&&!player.paused){pos=player.currentTime;still=quiet=0;return}
      if(player.readyState<2&&!player.paused&&!tries){ if((quiet+=300)>(slowNet&&kind==='q'?3500:8000))fail(); return }
      if(++still<4)return
      still=0; tries++; if(reused)reuse=false
      if(tries<=2)start(); else if(tries===3){load(true);start()} else if(tries>5)fail() },300)
    player.onended=end; player.onerror=()=>{ if(player.src!==url&&player.src.startsWith('blob:')){load(true);start()} else fail() }; player.clip=url; load(); if(S.playing)start()
  })
}
let toastT; function toast(m){const n=$($('studio').open?'sToast':'toast');n.textContent=m;n.hidden=false;clearTimeout(toastT);toastT=setTimeout(()=>n.hidden=true,4200)}

// iPhone and iPad only allow sound that was first started inside a tap
let unlocked=false, hush=''
function unlock(){ if(unlocked)return; unlocked=true
  const b=new ArrayBuffer(1644),v=new DataView(b),w=(o,s)=>[...s].forEach((c,i)=>v.setUint8(o+i,c.charCodeAt(0)))
  w(0,'RIFF');v.setUint32(4,1636,true);w(8,'WAVEfmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,8000,true);v.setUint32(28,16000,true);v.setUint16(32,2,true);v.setUint16(34,16,true);w(36,'data');v.setUint32(40,1600,true)
  player.src=hush=URL.createObjectURL(new Blob([b],{type:'audio/wav'})); player.play().catch(()=>{}) }
// ---------- movement
function moveTo(pose,ms){ if(pose===poseNow)return 0
  const path=route(poseNow,pose,S.woman); from=[poseNow,...path]; poseNow=pose; u=0
  dur=(ms||(path.length>1?900+path.length*620:950)); return dur }

// ---------- pray with me: explain, count down, then pray the whole namaz at a human pace
// The screen stays on while a namaz is playing, and for all of Pray with me, even when paused.
// Phones drop the request when you switch apps, so it is asked for again on return.
let lock=null, asking=false, video=null, warned=false
const needAwake=()=>(S.playing||W.on)&&!document.hidden
function awakeVideo(on){ if(on&&!video){ video=document.createElement('video'); video.src='audio/awake.mp4'; video.loop=true; video.playsInline=true; video.setAttribute('playsinline',''); video.style.cssText='position:fixed;width:1px;height:1px;opacity:.01;pointer-events:none;bottom:0;left:0'; document.body.append(video) }
  if(on) video.play().catch(()=>{ if(!warned){warned=true;toast(t('sleepy'))} }); else video?.pause() }
async function keepAwake(){
  if(!needAwake()){ const l=lock; lock=null; l?.release?.().catch(()=>{}); awakeVideo(false); return }
  if(lock||asking)return
  if(!navigator.wakeLock) return awakeVideo(true)            // older iPhones
  asking=true
  try{ const l=await navigator.wakeLock.request('screen'); lock=l; awakeVideo(false); l.addEventListener('release',()=>{ if(lock===l)lock=null; setTimeout(keepAwake,400) }); if(!needAwake())setTimeout(keepAwake,0) }
  catch{ awakeVideo(true) }                                   // refused, usually by battery saver
  finally{ asking=false }
}
setInterval(()=>{ if(needAwake()&&!lock)keepAwake() },15000)
function phase(p){ W.phase=p; document.body.dataset.phase=p; $('phase').textContent=t(p==='explain'?'phE':'phP'); $('skip').hidden=p!=='explain' }
function showTalk(id){ const E=EXPLAIN[id]; sitNow=false; caption(null,E); $('where').textContent=PRAYERS[S.prayer].t[li()]; $('status').hidden=true; $('name').textContent=E.t[li()]; $('arname').textContent=E.a; $('explain').textContent=E[S.lang]; $('lines').replaceChildren(); $('seven').hidden=true; $('scroll').scrollTop=0; mark('x') }
async function withMe(startAt=0){
  const my=++run, ok=()=>my===run; clock.end=0; clock.boost=1; if(player.src!==hush)player.pause()
  if(W.phase==='explain'){
    if(!startAt){ moveTo('stand'); stage?.suggest('front')
      for(const id of ['prep','about-'+S.prayer]){ clock.enter('x'+id); showTalk(id); await sound(clipUrl('x',id),my,readTime(EXPLAIN[id][S.lang])); if(!ok())return; await wait(700,my); if(!ok())return } }
    for(let i=startAt;i<steps.length;i++){ const s=steps[i]; if(!s.first)continue
      S.i=i; clock.enter('x'+i); draw(); stage?.suggest(s.view); await wait(moveTo(s.pose)+200,my); if(!ok())return
      mark('x'); await sound(clipUrl('x',s.exp),my,readTime(EXPLAIN[s.exp][S.lang])); if(!ok())return; await wait(700,my); if(!ok())return }
    phase('pray'); startAt=0
  }
  S.i=startAt
  if(!startAt){ clock.enter('ready')
    stage?.suggest('side'); await wait(moveTo('stand'),my); if(!ok())return
    showTalk('ready'); await sound(clipUrl('x','ready'),my,readTime(EXPLAIN.ready[S.lang])); if(!ok())return
    clock.done.t=Math.max(clock.done.t,(clock.parts[clock.at]?.[1].t||0)-COUNT*1000); clock.start(); for(let n=COUNT;n>0;n--){ $('countdown').hidden=false; $('countdown').querySelector('b').textContent=n; await wait(1000,my,'t'); if(!ok()){$('countdown').hidden=true;return} }
    $('countdown').hidden=true
  } else {clock.enter(startAt);clock.start()}
  for(let i=startAt;i<steps.length;i++){
    const s=steps[i], was=poseNow; S.i=i; clock.enter(i); draw(); stage?.suggest(s.view)
    if(was!==s.pose&&!was.endsWith('akbir')&&s.pose!=='takbir'){ bell(); await wait(500,my); if(!ok())return }
    const ms=moveTo(s.pose,was===s.pose?0:route(was,s.pose,S.woman).length>1?1300+route(was,s.pose,S.woman).length*850:1250)
    if(!s.during){ await wait(ms+(s.exp==='takbir'||s.exp==='tk'?0:800),my); if(!ok())return }      // be still before reciting
    if(s.exp.startsWith('niyyah')){ mark('x'); await wait(3500,my); if(!ok())return }
    for(let round=1;round<=(s.rounds||1);round++){ showRound(s,round)
    for(let k=0;k<s.lines.length;k++){
      const l=s.lines[k], L=LINES[l.id]; if(l.pose){ await wait(moveTo(l.pose,1100)*.8,my); if(!ok())return }
      const times=s.exp==='zahra'?(L.n||1):(s.exp==='ruku'||s.exp.startsWith('sajdah'))?+W.dhikr:(l.times||1)
      for(let n=0;n<times;n++){
        mark(k,times>1?n+1:0,false,times); const t0=performance.now(); if(l.hush&&n){await wait(3600,my);if(!ok())return;continue} await sound(clipUrl('ar',l.id),my,readTime(L.tr),offset(L),L.q?'q':'a'); if(!ok())return
        if(L.named){await sayName(my);if(!ok())return}
        const heard=player.duration>0&&S.mode!=='silent'?(player.duration-offset(L))*1000:(performance.now()-t0)*rateOf(L.q?'q':'a')
        if(W.pace==='repeat'&&s.exp!=='zahra'&&times<8){ $('turn').hidden=false; await wait(heard*1.1+500,my,L.q?'q':'a'); $('turn').hidden=true; if(!ok())return }
        else { await wait(s.exp==='zahra'||times>8?60:650,my); if(!ok())return }
      }
    } }
    mark(-1)
    if(poseNow!==s.pose&&s.pose==='sit') await wait(moveTo('sit')*.8,my)
    await wait(s.exp==='takbir'||s.exp==='tk'?300:s.exp==='qiyam'?1200:1300,my); if(!ok())return
  }
  await readings(my); if(!ok())return
  await ownDua(my); if(!ok())return
  clock.enter('end'); await wait(moveTo('sit'),my); if(!ok())return
  showTalk('accepted'); await sound(clipUrl('x','accepted'),my,2500); if(ok()){ setPlaying(false); clock.enter('none'); await new Promise(r=>setTimeout(r,2500)); if(ok())leaveWith() }
}
// a quiet minute after the namaz for the person's own dua: no voice, and not changed by the speed sliders
let duaLeft=0
const mmss=ms=>{const s=Math.max(0,Math.round(ms/1000));return s>=3600?`${s/3600|0}:${String((s%3600)/60|0).padStart(2,'0')}:${String(s%60).padStart(2,'0')}`:`${s/60|0}:${String(s%60).padStart(2,'0')}`}
// ---------- what to read after the namaz: up to three, chosen beforehand or when the namaz ends
const today=k=>new Date().getDay()===4&&(k==='kisa'?'thu':k==='kumayl'?'thuN':'')
// each person's own duas are kept only on this device
let own=[]; try{own=JSON.parse(store.get('namaz-own'))||[]}catch{}
const addOwn=()=>own.forEach(o=>{DUAS[o.id]={t:[o.t,o.t],own:true,from:['Your own dua, kept on this device','آپ کی اپنی دعا، اسی آلے پر محفوظ'],l:o.x.split(/\n+/).map(v=>v.trim()).filter(Boolean).map(v=>({ar:v,en:'',ur:''}))}})
addOwn(); const saveOwn=()=>{store.set('namaz-own',JSON.stringify(own));addOwn()}
let planFor=null, more=false
const redraw=()=>{document.querySelectorAll('.afterBox').forEach(drawAfter);drawPlan();retime()}
function drawAfter(box){ box.replaceChildren(); const p=box.id==='afterList'&&planFor||S.prayer, mine=chosen(p)
  const base=['kisa','kumayl','yasin',...FOR[p],...LONG].filter((k,i,a)=>a.indexOf(k)===i&&ready(k)); if(today('kisa'))base.sort((a,b)=>(today(b)?1:0)-(today(a)?1:0))
  const rest=Object.keys(DUAS).filter(k=>!DUAS[k].own&&ready(k)&&!base.includes(k)), ids=[...own.map(o=>o.id),...base,...rest.filter(k=>more||mine.includes(k))]
  ids.forEach(id=>{ const D=DUAS[id], on=mine.includes(id), b=el('button','dua'); b.setAttribute('aria-pressed',on); b.dataset.v=id
    const m=Math.max(1,Math.round(clock.readingTime(id)/60000)), tx=el('span','dt'); tx.append(el('b',null,D.t[li()]+(D.n?` · ${D.n} ${t('times')}`:'')),el('small',null,D.from[li()]+(D.quran&&!D.husary?` · ${t('qariV')}`:'')))
    if(today(id))tx.append(el('em',null,t(today(id)))); b.append(el('i','tick',on?String(mine.indexOf(id)+1):''),tx,el('span','mins',`${D.min?'':t('about')+' '}${m} ${t('min')}`))
    b.onclick=()=>{ const c=chosen(p); store.set('namaz-after-'+p,(c.includes(id)?c.filter(x=>x!==id):[...c,id]).join(',')); redraw() }
    if(D.own){const w=el('div','ownRow'),e=el('button','edit',t('edit'));e.onclick=()=>openOwn(id);w.append(b,e);box.append(w)} else box.append(b)
    if(id==='kisa'&&on){const w=el('div','kv'),g=el('div','sg');g.id=box.id+'K';w.append(el('span',null,t('kVoice')),g);box.append(w);radios(g.id,[['ar','arabic'],['en','english'],['ur','urdu']],()=>W.kisa,v=>{W.kisa=v;store.set('namaz-kisa',v);retime()})} })
  const a=el('button','addDua','+ '+t('addOwn')); a.onclick=()=>openOwn(); box.append(a); if(rest.length&&!more){const r=el('button','addDua',t('moreDuas'));r.onclick=()=>{more=true;redraw()};box.append(r)}
  $('afterGo').textContent=t(answer?(chosen().length?'begin':'noDua'):planFor&&planFor!==S.prayer?'saved':chosen().length?'begin':'saved') }
// My plan: a tab for every namaz, with how many readings are planned for it
function drawPlan(){ const b=$('planTabs'), p=planFor||S.prayer; b.replaceChildren(...Object.entries(PRAYERS).map(([k,v])=>{const x=el('button',null,v.t[li()]),n=chosen(k).length;x.dataset.v=k;x.setAttribute('aria-pressed',String(k===p));if(n)x.append(el('i',null,String(n)));x.onclick=()=>{planFor=k;redraw()};return x})); b.hidden=!!answer
  $('planSum').hidden=!!answer; const c=chosen(p); $('planSum').textContent=`${PRAYERS[p].t[li()]}: `+(c.length?c.map(k=>DUAS[k].t[li()]).join(' · '):t('nothing')) }
function openOwn(id){ const o=own.find(x=>x.id===id); $('ownT').value=o?.t||''; $('ownX').value=o?.x||''; $('ownDel').hidden=!o; $('ownErr').hidden=true
  $('ownSave').onclick=()=>{ const n=$('ownT').value.trim().slice(0,80), x=$('ownX').value.trim().slice(0,6000); if(!x){$('ownErr').hidden=false;$('ownX').focus();return}
    const title=n||x.slice(0,32); if(o)Object.assign(o,{t:title,x}); else {const k='own-'+Date.now().toString(36);own.push({id:k,t:title,x});const p=$('afterDlg').open&&planFor||S.prayer;saveOwn();store.set('namaz-after-'+p,[...chosen(p),k].join(','))} saveOwn(); $('ownDlg').close(); redraw() }
  $('ownDel').onclick=()=>{ own=own.filter(x=>x!==o); delete DUAS[o.id]; saveOwn(); $('ownDlg').close(); redraw() }
  $('ownDlg').showModal() }
$('closeOwn').onclick=()=>$('ownDlg').close()
let answer=null
const openAfter=()=>{planFor=S.prayer;drawAfter($('afterList'));drawPlan();$('afterDlg').showModal()}
$('afterDlg').addEventListener('close',()=>{const a=answer;answer=null;a?.()}); $('closeAfter').onclick=()=>$('afterDlg').close()
$('openAfter').onclick=()=>{if(S.playing)setPlaying(false);openAfter()}
$('afterGo').onclick=()=>{ const waiting=!!answer; $('afterDlg').close(); if(waiting||planFor!==S.prayer||!chosen().length)return
  const my=++run; over=false; started=true; setPlaying(true); (async()=>{await readings(my);if(my===run){over=true;setPlaying(false);moveTo('sit');draw();clock.enter('none')}})() }
async function readings(my){
  if(!chosen().length){ await wait(moveTo('sit'),my); if(my!==run)return; await new Promise(r=>{answer=r;openAfter()
    let s=20; const n=$('afterGo'), stop=()=>clearInterval(k), k=setInterval(()=>{if(!answer||chosen().length)return stop();if(--s<=0){stop();$('afterDlg').close()}else n.textContent=`${t('noDua')} (${s})`},1000); $('afterDlg').onpointerdown=e=>{if(e.target!==n)stop()} }); if(my!==run)return }
  const list=chosen(); if(!list.length)return
  clock.set(steps,W.on,W.on&&W.explain,list)
  for(const id of list){ if(!DUAS[id].own&&S.mode!=='silent')prefetch(DUAS[id].l.map((x,i)=>clock.clip(id,i,DUAS[id].voices?W.kisa:'ar')).filter(c=>c.ms).map(c=>c.url)); await read(id,my); if(my!==run)return } }
async function read(id,my){
  const D=DUAS[id], lang=D.voices?W.kisa:'ar', show=lang==='ar'?S.lang:lang, one=clock.reading(id), box=$('lines'); clock.pace=one.pace; clock.enter('d:'+id); retimeOff=true
  caption(null,{s:'mustahab',t:D.t}); $('where').textContent=t('after'); $('status').hidden=true; $('name').textContent=D.t[li()]; $('arname').textContent=''; $('explain').textContent=D.from[li()]; $('seven').hidden=true; box.replaceChildren(); $('scroll').scrollTop=0
  D.l.forEach((x,i)=>{const L=lineOf(x),d=el('div','line rd');d.dataset.line=i; const a=el('p','ar',L.ar);if(D.own){a.dir='auto';a.className='mineText'}else{a.lang='ar';a.dir='rtl'} const m=el('p','me',L[show]);m.hidden=!L[show];m.lang=show;m.dir=show==='ur'?'rtl':'ltr'; if(lang==='ar')d.append(a,m);else{d.append(m,a);d.classList.add('tr1')} d.onclick=()=>reading?.to(i); box.append(d)})
  stage?.suggest('front'); await wait(moveTo(D.long?'sit':'sitDua'),my,'t'); if(my!==run)return
  let i=0,n=0,jump=-1,stop=false; const wake=()=>{if(!S.playing)setPlaying(true);skipWait=true;finishSound?.()}, to=k=>{jump=Math.max(0,Math.min(D.l.length-1,k));wake()}
  reading={to,move:d=>to(i+d),skip:()=>{stop=true;wake()}}; $('readBox').hidden=false
  while(i<D.l.length&&!stop){ skipWait=false; const L=lineOf(D.l[i]), q=L.q&&lang==='ar', c=clock.clip(id,i,lang); mark(i,0); if(D.n>1)$('where').textContent=`${n+1} / ${D.n}`
    if(D.own)await wait(Math.max(5000,readTime(L.ar)*2),my,'t'); else await sound(q?quranUrl(L.from?'husary':S.qari,L):c.url,my,readTime(L.ar)*1.4,q&&L.from||0,q?'q':'d'); if(my!==run)return
    if(stop)break; if(jump>=0){i=jump;jump=-1;continue}
    await wait(GAP,my,'t'); if(my!==run)return
    if(jump>=0){i=jump;jump=-1;continue}
    if(++i===D.l.length&&++n<(D.n||1))i=0 }
  reading=null; skipWait=false; $('readBox').hidden=true; retimeOff=false; mark(-1); if(!stop)await wait(700,my,'t') }
$('readSkip').onclick=()=>reading?.skip()
async function ownDua(my){
  clock.enter('dua'); showTalk('dua'); stage?.suggest('front'); await wait(moveTo('sitDua'),my); if(my!==run)return
  await sound(clipUrl('x','dua'),my,readTime(EXPLAIN.dua[S.lang])); if(my!==run)return; await wait(400,my); if(my!==run)return
  bell(); duaLeft=DUA; $('duaBox').hidden=false; let last=performance.now()
  await new Promise(done=>{const f=()=>{ if(my!==run)return done(); const n=performance.now(); clock.kind='r'; if(S.playing)duaLeft-=n-last; last=n; $('duaLeft').textContent=mmss(duaLeft); duaLeft>0?setTimeout(f,100):done()}; f()})
  if(my===run){$('duaBox').hidden=true;bell()} }
$('duaMore').onclick=()=>{duaLeft+=60000;clock.extra(60000)}; $('duaDone').onclick=()=>{duaLeft=0;if(!S.playing)setPlaying(true)}
function enterWith(explain){
  $('withDlg').close(); W.on=true; document.body.classList.add('with'); phase(explain?'explain':'pray'); W.mode=S.mode; if(S.mode==='silent')S.mode='pray'
  W.explain=explain; retime()
  try{ctx=ctx||new (window.AudioContext||window.webkitAudioContext)();ctx.resume()}catch{}
  keepAwake(); if(document.documentElement.requestFullscreen&&matchMedia('(max-width:900px)').matches)document.documentElement.requestFullscreen().catch(()=>{})
  prefetch(stepClips())
  started=false; if(S.playing)S.playing=false; setPlaying(true); scrollTo(0,0) }
function pick(k,v){S[k]=v;store.set('namaz-'+k,v);const i=S.i;rebuild();go(i,false)}
function leaveWith(){ run++; W.on=false; $('duaBox').hidden=$('readBox').hidden=true; reading=null; skipWait=false; retimeOff=false; if($('afterDlg').open)$('afterDlg').close(); W.phase=''; delete document.body.dataset.phase; document.body.classList.remove('with'); S.mode=W.mode||S.mode; 
  if(document.fullscreenElement)document.exitFullscreen().catch(()=>{}); $('countdown').hidden=$('turn').hidden=true; $('status').hidden=false; if(S.playing)setPlaying(false); player.pause(); started=false; settings(); go(0,false); keepAwake() }
// the name is kept only while this page is open
let who=''
const fits=()=>{for(const id of ['wS1','wS2'])$(id).parentNode.hidden=!!PRAYERS[S.prayer].plan;$('nameBox').hidden=!PRAYERS[S.prayer].gift;$('partBox').hidden=!PRAYERS[S.prayer].parts;drawRest()}
// in the third and fourth rakats: the tasbihat, or Surah al-Hamd alone. Changing it keeps the person on the same step.
function drawRest(){ const n=PRAYERS[S.prayer].n, off=n<3||!!PRAYERS[S.prayer].plan||S.prayer==='shab', name=t(n===3?'rest3':'rest34')
  document.querySelectorAll('.restBox').forEach(b=>{b.hidden=off;b.firstElementChild.textContent=name})
  for(const id of ['pRest','wRest']){ radios(id,[['tasbihat','rTas'],['hamd','rHamd']],()=>S.rest,v=>{ if(v===S.rest)return; S.rest=v;store.set('namaz-rest',v);const at=S.i,on=S.playing;rebuild();if(['tasbihat','hamd34'].includes(steps[at].exp)){go(at,false);if(on!==S.playing)setPlaying(on)}else draw(); drawRest() }); $(id).setAttribute('aria-label',name) } }
function drawWith(){
  fits(); drawAfter($('wAfter'))
  $('wName').value=who; $('wName').oninput=e=>{who=e.target.value.trim().slice(0,80);draw()}
  radios('wPrayer',Object.entries(PRAYERS).map(([k,v])=>[k,v.t.map((x,i)=>`${x} · ${v.n} ${UI.rakat[i]}`)]),()=>S.prayer,v=>{S.prayer=v;store.set('namaz-prayer',v);stage?.setTime(v);rebuild();go(0,false);settings();fits();drawAfter($('wAfter'))})
  hints('wPrayer')
  radios('wPerson',[['man','man'],['woman','woman']],()=>S.woman?'woman':'man',v=>{setPerson(v);radios('wVoice',VOICES,()=>S.voice,setVoice)})
  radios('wVoice',VOICES,()=>S.voice,setVoice)
  radios('wPace',[['together','together'],['repeat','repeat']],()=>W.pace,v=>{W.pace=v;store.set('namaz-pace',v);retime()})
  radios('wS1',WHOLE,()=>S.s1,v=>pick('s1',v)); radios('wS2',WHOLE,()=>S.s2,v=>pick('s2',v)); radios('wQari',Object.entries(QARIS).map(([k,v])=>[k,v.t]),()=>S.qari,v=>{S.qari=v;store.set('namaz-qari',v);retime();measure()})
  radios('wPart',[['all','pAll'],['sw','pSW'],['w','pW']],()=>W.part,v=>{W.part=v;store.set('namaz-part',v);rebuild();go(0,false)}); radios('wWitr',[['full','wFull'],['short','wShort']],()=>W.witr,v=>{W.witr=v;store.set('namaz-witr',v);rebuild();go(0,false)})
  radios('wDhikr',[['1','once'],['3','thrice']],()=>W.dhikr,v=>{W.dhikr=v;store.set('namaz-dhikr',v);retime()}) }
async function sayName(my){ $('turn').textContent=t('sayName'); $('turn').hidden=false; await wait(5000,my,'r'); $('turn').hidden=true; $('turn').textContent=t('yourTurn') }
// ---------- one step after another
async function play(){
  if(W.on)return withMe(W.at||0).catch(e=>{ console.error(e); if(W.on&&S.playing&&W.phase==='pray'){W.at=Math.min(steps.length-1,S.i+(S.i===lastFault?1:0));lastFault=S.i;play();W.at=0} })   // never stop because of a fault: go on from this step
  if(S.mode!=='silent')prefetch(stepClips())
  const my=++run; if(player.src!==hush)player.pause(); mark(-1)
  const ok=()=>my===run
  while(ok()){
    const s=steps[S.i]; clock.enter(S.i); draw(); stage?.suggest(s.view)
    const ms=moveTo(s.pose), learn=S.mode==='learn'&&(s.first||jumped)
    if(!s.during) await wait(ms+250,my)
    if(!ok())return
    if(learn){ mark('x'); await sound(clipUrl('x',s.exp),my,readTime(EXPLAIN[s.exp][S.lang])); if(!ok())return; await wait(500,my) }
    for(let k=0;k<s.lines.length;k++){
      const l=s.lines[k], L=LINES[l.id]; if(!ok())return
      if(l.pose) await wait(moveTo(l.pose)*.75,my)
      const tas=s.exp==='zahra', times=tas?(L.n||1):Math.min(l.times||1,l.learn||99)
      for(let n=0;n<times;n++){ mark(k,times>1?n+1:0); await sound(clipUrl('ar',l.id),my,readTime(L.tr),offset(L),L.q?'q':'a'); if(!ok())return; if(L.named)await sayName(my); await wait(tas?60:260,my) }
      if(S.mode==='learn'&&(l.first||jumped)){ mark(k,0,true); await sound(clipUrl('m',l.id),my,readTime(L[S.lang])); if(!ok())return; await wait(320,my) }
    }
    mark(-1)
    if(poseNow!==s.pose&&s.pose==='sit') await wait(moveTo('sit')*.8,my)
    await wait(s.lines.length?500:1500,my); if(!ok())return
    if(S.i>=steps.length-1){await readings(my);if(!ok())return;await ownDua(my);if(!ok())return;over=true;setPlaying(false);moveTo('sit');draw();clock.enter('none');return}
    S.i++; jumped=false
  }
}
let jumped=false, over=false, lastFault=-1
function go(i,byUser=true){ const was=S.i; S.i=Math.max(0,Math.min(steps.length-1,i)); jumped=byUser&&!steps[S.i].first; over=false; $('duaBox').hidden=$('readBox').hidden=true; reading=null; skipWait=false; retimeOff=false; clock.enter(S.i)
  if(W.on){ if(W.phase==='explain'){ const back=i<was; while(S.i>0&&S.i<steps.length-1&&!steps[S.i].first)S.i+=back?-1:1 } $('countdown').hidden=$('turn').hidden=true; W.at=S.i }
  if(!S.playing){ run++; player.pause(); player.removeAttribute('src'); draw(); stage?.suggest(steps[S.i].view); moveTo(steps[S.i].pose); u=stageReduced?1:u; started=false } else { play(); W.at=0 } }
let started=false; const stageReduced=matchMedia('(prefers-reduced-motion:reduce)').matches
function setPlaying(p){
  S.playing=p; $('play').dataset.on=p; $('play').setAttribute('aria-label',t(p?'pause':'play')); $('play').title=t(p?'pause':'play')
  if(p){ if(S.mode!=='silent')unlock(); if(guideAudio){guideAudio.pause();guideAudio=null}
    if(!started){started=true;play();W.at=0} else if(player.src&&!player.ended&&S.mode!=='silent')player.play().catch(()=>{}) }
  else player.pause()
  keepAwake()
}
$('play').onclick=()=>{ if(!S.playing&&over){S.i=0;over=started=false} setPlaying(!S.playing) }
$('prev').onclick=()=>reading?reading.move(-1):go(S.i-1); $('next').onclick=()=>reading?reading.move(1):go(S.i+1); $('again').onclick=()=>{if(reading)return reading.to(0);go(S.i);jumped=true;if(!S.playing)setPlaying(true)}

// ---------- drawing the panel
// sitting is shown first from close behind, with its parts numbered, and then from the front
const SITS=['sit','jalsa','tashahhud']; let sitNow=false, bead=0, sitT=0
function mark(k,n,meaning,of){ const e=steps[S.i]?.exp; if(!reading&&sitNow&&(k===(e==='sit'?2:1))&&e!=='jalsa'){sitNow=false;$('seven').hidden=true;stage?.suggest('front')}
  if(e==='zahra'&&!reading&&n>0)bead=[0,34,67][k]+n; document.querySelectorAll('[data-line]').forEach(x=>{const on=x.dataset.line===String(k);x.classList.toggle('on',on);x.classList.toggle('mean',on&&!!meaning);if(on){const c=x.querySelector('.count');if(c&&n)c.textContent=n+' / '+(of||c.dataset.n);if(!c&&of>1){const m=el('p','meta');m.append(el('span','count',n+' / '+of));x.append(m)}
    const box=$('scroll'),r=x.getBoundingClientRect(),how=stageReduced?'auto':'smooth';if(matchMedia('(max-width:900px)').matches){const top=document.querySelector('.left').getBoundingClientRect().bottom;if(r.bottom>innerHeight-8||r.top<top)scrollBy({top:r.top-top-12,behavior:how})}else{const b=box.getBoundingClientRect();if(r.bottom>b.bottom-12||r.top<b.top)box.scrollBy({top:r.top-b.top-14,behavior:how})}}}) }
const nameOf=s=>EXPLAIN[s.exp].t[li()]+(s.name?' · '+s.name[li()]:'')+(s.for?' '+s.for[li()]:'')
// az-Zilzal is recited 15 times: a row of beads keeps the count
function showRound(s,n){ const r=$('round'); if(!r)return; r.replaceChildren(el('b',null,n?`${n} / ${s.rounds}`:`${s.rounds} ${t('times')}`)); const b=el('span','beads'); for(let i=1;i<=s.rounds;i++)b.append(el('i',i<n?'d':i===n?'c':'')); r.append(b); if(n>1)$('scroll').scrollTop=0 }
// the five arkan, always in view above the figure: which are done in this rakat, and which one this is
const ARKAN=[['niyyah',['Niyyah','نیت']],['takbir',['Takbir','تکبیر']],['qiyam',['Qiyam','قیام']],['ruku',['Ruku','رکوع']],['sajdah',['2 Sajdahs','دو سجدے']]]
const rukn=s=>s.after?-1:ARKAN.findIndex(([k])=>k==='takbir'||k==='qiyam'?s.exp===k:s.exp.startsWith(k))
function caption(s,E){
  const now=s?rukn(s):-1, from=s?steps.findIndex(x=>x.unit===s.unit&&x.r===1):0, box=$('arkan'); $('stagebox').classList.toggle('on-rukn',now>=0); stage?.setRukn(now>=0)
  box.hidden=!s||!!s.after; box.replaceChildren(...ARKAN.map(([k,n],i)=>{ const done=s&&steps.some((x,j)=>j<S.i&&rukn(x)===i&&(i<2?j>=from:x.rak===s.rak)&&(i<4||x.exp==='sajdah2'))&&i!==now
    const c=el('span',i===now?'now':done?'done':'',n[li()]); c.prepend(el('i',null,done?'✓':String(i+1))); return c }))
  const b=$('cap'); b.replaceChildren(el('span','tag '+E.s,now>=0?`${t('rukn')} ${now+1} / 5`:t(E.s)),el('b',null,s&&now>=0&&s.exp!=='sajdah2'&&s.exp!=='sajdah'?E.t[li()]:s?nameOf(s):E.t[li()])); b.hidden=!s }
function draw(){
  const s=steps[S.i], E=EXPLAIN[s.exp]; caption(s,E)
  $('where').textContent=s.after?t('done'):s.unit?`${s.unit[li()]} · ${t('rakat')} ${s.r} / ${s.rn}`:`${t('rakat')} ${s.r} / ${s.rn}`
  $('status').hidden=false; $('status').textContent=t(E.s); $('status').className='tag '+E.s
  $('name').textContent=nameOf(s); $('arname').textContent=E.a
  const x=$('explain'); x.textContent=E[S.lang]; x.dataset.line='x'
  const box=$('lines'); box.replaceChildren()
  if(['hamd','surah','zilzal15','qadr10','surahLayl','surahShaf','surahWitr','tasbihat','hamd34'].includes(s.exp)) box.append(el('p','voice-note',t(s.exp==='tasbihat'||s.exp==='hamd34'?'quiet':PRAYERS[S.prayer].nafl?'nafl':PRAYERS[S.prayer].loud?'loud':'quietB')))
  s.lines.forEach((l,k)=>{ const L=LINES[l.id], d=el('div','line'); d.dataset.line=k
    const ap=words(L); if(L.named)ap.append(' ',el('span','who',who||'فُلَانِ بْنِ فُلَانٍ')); d.append(ap); if(L.q)d.dataset.q=l.id
    if(S.lang==='en')d.append(el('p','tr',L.tr))
    d.append(el('p','me',((S.woman&&S.lang==='ur'&&L.urf)||L[S.lang]).replace('…',L.named?(who||t('theName')):'…')))
    const m=el('p','meta'), tag=l.tag||L.tag; if(tag)m.append(el('span','tag '+tag,t(tag)))
    const n=l.times||L.n; if(n>1){const c=el('span','count',`${n} ${t('times')}`);c.dataset.n=n;m.append(c)}
    if(m.children.length)d.append(m); box.append(d) })
  if((s.exp==='hamd'||s.open)&&!W.on){const b=el('button','practise',t('practise'));b.onclick=()=>{if(S.playing)setPlaying(false);studio.open(s.open||'fatiha')};box.prepend(b)}
  if(s.rounds){const r=el('p','round');r.id='round';box.prepend(r);showRound(s,W.on&&W.phase==='pray'?1:0)}
  sitNow=SITS.includes(s.exp); sitT=0; $('seven').hidden=!s.exp.startsWith('sajdah')&&!sitNow; $('seven').textContent=t(sitNow?'sitM':'seven'); $('scroll').scrollTop=0
  document.querySelectorAll('#bar button').forEach((b,i)=>{b.classList.toggle('past',i<S.i);if(i===S.i)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current')})
  document.querySelectorAll('#rakats button').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.r===(s.after?0:s.rak))))
  $('count').textContent=`${S.i+1} / ${steps.length}`
}
function rebuild(){
  steps=buildSteps(S.prayer,S.s1,S.s2,{part:W.part,short:W.witr==='short',rest:S.rest}); $('bar').replaceChildren(); $('rakats').replaceChildren()
  let g=null,last=null; steps.forEach((s,i)=>{const key=s.after?0:s.rak; if(key!==last){last=key;g=el('div','seg');$('bar').append(g)
      const c=el('button',null,s.after?t('done'):`${t('rakat')} ${s.rak}`);c.dataset.r=key;c.onclick=()=>go(i);$('rakats').append(c)}
    const b=el('button',EXPLAIN[s.exp].s);b.title=nameOf(s);b.setAttribute('aria-label',`${i+1}. ${nameOf(s)}`);b.tabIndex=-1;b.onclick=()=>go(i);g.append(b)})
  $('bar').classList.toggle('many',steps.length>70)
  document.querySelectorAll('.seg').forEach(x=>x.style.flexGrow=x.children.length)
  retime(); clock.enter(S.i); measure()
}
// ---------- time
const measure=()=>clock.measure(steps.flatMap(s=>s.lines.map(l=>LINES[l.id])).filter(L=>L.q).map(L=>quranUrl(S.qari,L)))
const aboutMin=ms=>`${t('about')} ${Math.max(1,Math.round(ms/60000))} ${t('min')}`
function retime(){ if(!steps.length)return; {const m=S.mode;if(m==='learn')S.mode='pray';clock.fit(buildSteps('zuhr',S.s1,S.s2,{rest:S.rest}));S.mode=m;if(!W.on&&m==='learn')clock.w=clock.a=1}
  setRate(player,rateOf(voiceKind)); if(!retimeOff)clock.set(steps,W.on,W.on&&W.explain,chosen())
  if(!W.on){const m=S.mode; if(m!=='pray')S.mode='pray'; clock.fit(buildSteps('zuhr',S.s1,S.s2,{rest:S.rest})); $('goPray').textContent=`${t('prayGo')} · ${aboutMin(clock.total(steps,true,false))}`; $('goExplain').textContent=`${t('explainGo')} · ${aboutMin(clock.total(steps,true,true))}`; S.mode=m; if(m==='learn')clock.w=clock.a=1}
  showTime() }
let shown=''
function showTime(){ const x=mmss(clock.parts[clock.at]&&!over?clock.left():0); if(x+S.lang===shown)return; shown=x+S.lang; $('time').replaceChildren(el('b',null,x),' '+t('remain')) }
// ---------- guide
let guideRun=0
function speak(id,btn){ const my=++guideRun; if(guideAudio)guideAudio.pause(); if(S.playing)setPlaying(false); document.querySelectorAll('.listen.on').forEach(b=>b.classList.remove('on'))
  if(btn.dataset.live==='1'){btn.dataset.live='';guideAudio=null;return}
  document.querySelectorAll('.listen').forEach(b=>b.dataset.live=''); btn.dataset.live='1'; btn.classList.add('on')
  guideAudio=new Audio(`audio/${S.lang}/${S.voice}/x-${id}.mp3?3`); const end=()=>{if(my===guideRun){btn.classList.remove('on');btn.dataset.live=''}}; guideAudio.onended=end; guideAudio.onerror=()=>{end();toast(t('noaudio'))}; guideAudio.play().catch(end) }
function item(id,n){ const E=EXPLAIN[id], d=el('section','item '+E.s), h=el('h4'); h.append(el('span','num',n||''),document.createTextNode(E.t[li()]))
  const a=el('span','ar',E.a);a.lang='ar';h.append(a); const row=el('div','row'), b=el('button','listen',t('listen')); b.onclick=()=>speak(id,b); row.append(b)
  const at=steps.findIndex(s=>s.exp===id); if(at>=0){const v=el('button',null,t('show'));v.onclick=()=>{$('guide').close();go(at)};row.append(v)}
  d.append(h,el('p',null,E[S.lang]),row); return d }
function drawGuide(){ const b=$('guideBody'); b.replaceChildren(item('arkan'),el('h3',null,t('arkan')))
  GUIDE.forEach(([id,r],n)=>{ if(n===5)b.append(el('h3',null,t('others'))); b.append(item(id,n+1)) })
  b.append(el('h3',null,`${t('steps')} · ${PRAYERS[S.prayer].t[li()]}`)); const o=el('ol','all'); steps.forEach((s,i)=>{const l=el('li'),x=el('button',null,nameOf(s));x.append(el('span','tag '+EXPLAIN[s.exp].s,t(EXPLAIN[s.exp].s)));x.onclick=()=>{$('guide').close();go(i)};l.append(x);o.append(l)}); b.append(o,el('p','note',t('note'))) }
$('openGuide').onclick=()=>{drawGuide();$('guide').showModal()}; $('closeGuide').onclick=()=>$('guide').close()
$('guide').addEventListener('close',()=>{guideRun++;guideAudio?.pause();guideAudio=null}); $('guide').onclick=e=>{if(e.target===$('guide'))$('guide').close()}
// ---------- settings
function radios(id,vals,cur,fn){ const b=$(id); b.replaceChildren(); vals.forEach(([v,k])=>{const x=el('button',null,Array.isArray(k)?k[li()]:t(k));x.dataset.v=v;x.setAttribute('aria-pressed',String(v===cur()));x.onclick=()=>{fn(v);b.querySelectorAll('button').forEach(y=>y.setAttribute('aria-pressed',String(y.dataset.v===String(cur()))))};b.append(x)}) }
const hints=id=>$(id).querySelectorAll('button').forEach(b=>{const h=PRAYERS[b.dataset.v]?.hint;if(h)b.append(el('small','hint',h[li()]))})
const restart=()=>{ if(S.playing)play(); else {run++;started=false;player.pause()} }
const VOICES=[['m','male'],['f','female']], setVoice=v=>{S.voice=v;store.set('namaz-voice',v);settings();restart()}
function setPerson(v){S.woman=v==='woman';store.set('namaz-person',v);S.voice=S.woman?'f':'m';store.set('namaz-voice',S.voice);stage?.setPerson(S.woman);settings();draw();restart()}
function settings(){
  document.documentElement.lang=S.lang; document.documentElement.dir=S.lang==='ur'?'rtl':'ltr'; document.title=`${t('title')} | ${t('back')}`
  document.querySelectorAll('[data-t]').forEach(n=>n.textContent=t(n.dataset.t)); document.querySelectorAll('[data-l]').forEach(n=>{n.setAttribute('aria-label',t(n.dataset.l));n.title=t(n.dataset.l)})
  radios('pPrayer',Object.entries(PRAYERS).map(([k,v])=>[k,v.t]),()=>S.prayer,v=>{S.prayer=v;store.set('namaz-prayer',v);stage?.setTime(v);rebuild();go(0,false);drawRest()})
  hints('pPrayer'); drawRest()
  radios('pPerson',[['man','man'],['woman','woman']],()=>S.woman?'woman':'man',setPerson)
  radios('pVoice',VOICES,()=>S.voice,setVoice)
  radios('pMode',[['learn','learn'],['pray','pray'],['silent','silent']],()=>S.mode,v=>{S.mode=v;store.set('namaz-mode',v);retime();restart()})
  radios('pView',[['auto','auto'],['side','side'],['front','front'],['back','rear']],()=>stage?.auto?'auto':S.look,v=>{S.look=v;store.set('namaz-view',v);stage?.look(v);if(v==='auto')stage?.suggest(steps[S.i].view)})
  $('lang').textContent=S.lang==='ur'?'English':'اردو'; $('lang').lang=S.lang==='ur'?'en':'ur'
  setLabel(); for(const k in RATES)setSpeed(k,S[k]); retime()
}
const setLabel=()=>{$('play').setAttribute('aria-label',t(S.playing?'pause':'play'))}
$('lang').onclick=()=>{S.lang=S.lang==='ur'?'en':'ur';store.set(KEY,S.lang);settings();rebuild();draw();restart()}
// Two speeds: the whole namaz, and the surah on its own. Moving the first carries the surah with it; the second then fine-tunes it.
const RATES={speed:[.5,2],recite:[.5,2]}
function setSpeed(k,v){ S[k]=v; store.set('namaz-'+k,v); setRate(player,rateOf(voiceKind)); if(k==='recite'&&studio.on&&!studio.cur?.mine)setRate(studio.a,v)
  const [lo,hi]=RATES[k], x=v.toFixed(2).replace(/0$/,'')+'×'; document.querySelectorAll(`[data-rate=${k}]`).forEach(d=>{const r=d.querySelector('input');r.value=v;r.style.setProperty('--p',(v-lo)/(hi-lo)*100+'%');r.setAttribute('aria-valuetext',x);r.setAttribute('aria-label',t(k));d.querySelector('span').textContent=t(k);const b=d.querySelector('button');b.textContent=x;b.title=t('speedReset')}) }
const pace=(k,v)=>{setSpeed(k,v);if(k==='speed')setSpeed('recite',v);retime();if(clock.end)clock.start()}
document.querySelectorAll('[data-rate]').forEach(d=>{ const k=d.dataset.rate, r=el('input','rng'), b=el('button','out'); d.dir='ltr'; r.type='range'; r.min=RATES[k][0]; r.max=RATES[k][1]; r.step=.05
  r.oninput=()=>{const v=+r.value;pace(k,Math.abs(v-1)<.03?1:v)}; b.onclick=()=>pace(k,1); d.append(el('span'),r,b) })
if(stage){ stage.onManual=()=>{S.look='';document.querySelectorAll('#pView button').forEach(b=>b.setAttribute('aria-pressed','false'))}
  $('vl').onclick=()=>stage.nudge(-25,1);$('vr').onclick=()=>stage.nudge(25,1);$('vi').onclick=()=>stage.nudge(0,.84);$('vo').onclick=()=>stage.nudge(0,1.18) }
document.addEventListener('keydown',e=>{ if($('studio').open||$('guide').open||$('withDlg').open||$('afterDlg').open||e.ctrlKey||e.metaKey||e.altKey||e.target.matches('select,input'))return
  if(e.key===' '&&!e.target.matches('button,a')){e.preventDefault();$('play').click()} else if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();const d=(e.key==='ArrowRight')!==(S.lang==='ur')?1:-1;reading?reading.move(d):go(S.i+d)} })
let away=false
document.addEventListener('visibilitychange',()=>{
  if(document.hidden){ away=S.playing; if(S.playing)setPlaying(false) }
  else { if(away&&W.on&&!S.playing)setPlaying(true); away=false; keepAwake() } })
$('openWith').onclick=()=>{if(S.playing)setPlaying(false);drawWith();$('withDlg').showModal()}; $('closeWith').onclick=()=>$('withDlg').close(); $('withDlg').onclick=e=>{if(e.target===$('withDlg'))$('withDlg').close()}
const studio=new Studio({t,li,state:S,radios,toast,store}); studio.onQari=()=>{retime();measure();restart()}
$('openStudio').onclick=()=>{if(S.playing)setPlaying(false);studio.open()}
$('goExplain').onclick=()=>enterWith(true); $('goPray').onclick=()=>enterWith(false); $('leave').onclick=leaveWith
$('skip').onclick=()=>{phase('pray');W.at=0;S.i=0;if(S.playing)play();else{started=false;setPlaying(true)}}

rebuild(); if(stage){stage.setPerson(S.woman);stage.setTime(S.prayer)} else {$('stage').hidden=true;const n=el('p','nogl',t('nogl'));$('stagebox').prepend(n)}
const savedView=store.get('namaz-view'); if(stage&&['side','front','back'].includes(savedView)){S.look=savedView;stage.look(savedView)}
settings(); draw(); stage?.suggest('front')
let last=performance.now()
function frame(n){ const real=Math.max(0,n-last), dt=Math.min(.1,real/1000); last=n
  const moving=S.playing||!started; if(u<1&&moving)u=Math.min(1,u+dt*1000*rateOf('w')/dur)
  const qb=document.querySelector('.line.on[data-q]'); if(qb&&!qb.classList.contains('mean')&&!player.paused){const L=LINES[qb.dataset.q];light(qb,qariFor(S.qari,L),L.q,player.currentTime)} else if(!qb||qb.classList.contains('mean')) unlight($('lines'))
  if(S.playing&&!(sounding&&(player.paused||player.readyState<3)))clock.tick(real); if(S.playing)clock.spent+=real; showTime()
  if(stage){ stage.pose(from,u,dt); const sits=sitNow&&poseNow==='sit', on=u>=1&&(sits||poseNow==='sajdah'&&steps[S.i].exp.startsWith('sajdah'))?1:0; marks+=(on-marks)*Math.min(1,dt*6); if(on)markSit=sits; if(sits&&u>=1&&sitT<9){sitT+=dt;if(sitT>(S.mode==='learn'?5:2.2)){sitT=9;stage.suggest('sitback')}} stage.showMarks(marks,markSit); stage.tasbih(poseNow==='sitTasbih'&&u>.75,bead,dt); stage.render(dt) }
  requestAnimationFrame(frame) }
requestAnimationFrame(frame)
window.__namaz={W,clock,player,readTime,LINES,S,go,steps:()=>steps,setPlaying}
