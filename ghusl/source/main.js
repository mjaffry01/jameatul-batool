import { GHUSL, AHKAM, stepsOf } from './content.js'
import { STEPS as WSTEPS, LINES } from '../../wazu/source/content.js'
import { MOVES, scene as wscene, blend as wblend } from '../../wazu/source/motion.js'
import { Place } from '../../wazu/source/place.js'
import { Bath } from './place.js'
import { move, scene, blend } from './motion.js'
const $=id=>document.getElementById(id), KEY='jameatul-batool-language'
const store={get:k=>{try{return localStorage.getItem(k)}catch{return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch{}}}
const el=(t,c,x)=>{const n=document.createElement(t);if(c)n.className=c;if(x!=null)n.textContent=x;return n}
const S={lang:store.get(KEY)==='ur'?'ur':'en',voice:store.get('namaz-voice')==='f'?'f':'m',mode:store.get('ghusl-mode')==='silent'?'silent':'learn',speed:Math.min(2,Math.max(.5,+store.get('wazu-speed')||1)),i:0,playing:false,withMe:false,woman:store.get('namaz-person')==='woman',g:'janabah',dip:false}
const li=()=>S.lang==='ur'?1:0
const UI={ back:['Jameatul Batool','جامعۃ البتول'],title:['Learn Ghusl','غسل سیکھیے'],sub:['Shia (Jafari) ghusl, step by step','شیعہ (جعفری) غسل، قدم بہ قدم'],with:['Do ghusl with me','میرے ساتھ غسل کریں'],ahkam:['Ahkam of ghusl','غسل کے احکام'],wazu:['Learn Wazu','وضو سیکھیے'],leave:['Leave','باہر آئیں'],together:['Doing it together','ساتھ ساتھ'],
 which:['Ghusl','غسل'],types:['Types of ghusl','غسل کی قسمیں'],typesSub:['Choose one to see and hear how it is done.','کوئی ایک چنیں، دیکھیں اور سنیں۔'],how:['Method','طریقہ'],pour:['Pouring','ترتیبی'],dip:['Under water','ارتماسی'],
 voice:['Voice','آواز'],person:['Figure','صورت'],man:['Man','مرد'],woman:['Woman','عورت'],m:['Male','مردانہ'],f:['Female','زنانہ'],mode:['Sound','انداز'],learn:['With voice','آواز کے ساتھ'],silent:['Silent','خاموش'],view:['View','زاویہ'],auto:['Auto','خودکار'],side:['Side','پہلو'],front:['Front','سامنے'],whole:['Whole','پورا منظر'],speed:['Speed','رفتار'],
 play:['Play','چلائیں'],pause:['Pause','روکیں'],prev:['Previous step','پچھلا'],next:['Next step','اگلا'],again:['Repeat this step','دوبارہ'],left:['Turn left','بائیں گھمائیں'],right:['Turn right','دائیں گھمائیں'],zin:['Zoom in','قریب'],zout:['Zoom out','دور'],close:['Close','بند کریں'],
 wajib:['Wajib','واجب'],precaution:['Wajib by precaution','احتیاطِ واجب'],mustahab:['Mustahab','مستحب'],haram:['Haram','حرام'],info:['Good to know','وضاحت'],done:['Complete','مکمل'],
 key:['Gold: still to wash. Shining: already wet.','سنہرا: جو دھونا باقی ہے۔ چمکتا ہوا: جو دھل چکا۔'],keyW:['Gold: the area to cover. Shining: already wet.','سنہرا: جو حصہ تر کرنا ہے۔ چمکتا ہوا: جو تر ہو چکا۔'],
 sidr:['Water with sidr','بیری والا پانی'],camphor:['Water with camphor','کافور والا پانی'],pure:['Pure water','خالص پانی'],w1:['First washing · wajib','پہلی بار · واجب'],w2:['Second washing · mustahab','دوسری بار · مستحب'],dry:['Masah with the wetness left on the hand, no new water','ہاتھ کی باقی تری سے مسح، نیا پانی نہیں'],veil:['Under the scarf, on the hair. The scarf is drawn see-through here.','اسکارف کے نیچے، بالوں پر۔ یہاں اسکارف شفاف دکھایا گیا ہے۔'],
 turn:['Your turn','اب آپ کریں'],wait:['Next step in','اگلا قدم'],more:['I need more time','مزید وقت چاہیے'],ready:['I am done, next','ہو گیا، آگے چلیں'],listen:['Listen','سنیں'],stop:['Stop','روکیں'],listenAll:['Listen to all','سب سنیں'],show:['Show me','دکھائیں'],ruling:['Ruling','مسئلہ'],find:['Search the ahkam','احکام میں تلاش کریں'],none:['Nothing found. Try another word.','کچھ نہیں ملا۔ کوئی اور لفظ لکھیں۔'],
 goNamaz:['Continue to namaz','نماز کی طرف جائیں'],goWazu:['All duas and ahkam of wazu','وضو کی تمام دعائیں اور احکام'],
 sound:['Tap Play to start with sound','آواز کے ساتھ شروع کرنے کے لیے چلائیں دبائیں'],noaudio:['This recording could not be loaded. The text continues.','یہ آواز نہیں چل سکی۔ متن جاری ہے۔'],nogl:['This device cannot show the 3D figure. The voice, text and ahkam still work.','یہ آلہ تھری ڈی تصویر نہیں دکھا سکتا۔ آواز، متن اور احکام کام کرتے رہیں گے۔'],
 ahkamNote:['A short summary in our own words of Ayatollah Sistani’s Islamic Laws. Open the full text or ask your marja’s office if your situation is unusual.','یہ آیت اللہ سیستانی کی توضیح المسائل کا ہمارے الفاظ میں مختصر خلاصہ ہے۔ خاص صورت میں مکمل متن دیکھیں یا اپنے مرجع کے دفتر سے پوچھیں۔'],full:['Read the full text','مکمل متن پڑھیں'],
 note:['Rulings follow the published Islamic Laws of Ayatollah Sistani. For any difference, follow your own marja. The figures are clothed out of modesty; in ghusl, water must reach the whole body. The English, Urdu and Arabic voices are AI.','احکام آیت اللہ سیستانی کی توضیح المسائل کے مطابق ہیں۔ اختلاف کی صورت میں اپنے مرجع کے فتوے پر عمل کریں۔ حیا کے پیشِ نظر صورتیں لباس میں ہیں؛ غسل میں پانی پورے بدن تک پہنچنا ضروری ہے۔ انگریزی، اردو اور عربی آوازیں مصنوعی ذہانت سے بنی ہیں۔'] }
const t=k=>UI[k][li()]
// the types of ghusl, by category
const CAT=[ [['Obligatory (wajib)','واجب غسل'],[ [['For men and women','مرد اور عورت کے لیے'],['janabah','mass']],[['For women only','صرف عورتوں کے لیے'],['hayd','nifas','istihadah']],[['For the deceased','میت کے لیے'],['mayyit']],[['By your own vow','اپنی نذر سے'],['nadhr']] ]],
 [['Recommended (mustahab)','مستحب غسل'],[ [['For a time','وقت کے لیے'],['friday','eid','ramadan','arafah']],[['For a place','جگہ کے لیے'],['haram']],[['For an act','کسی عمل کے لیے'],['ihram','ziyarah']] ]],
 [['Wazu','وضو'],[ [['Ablution for namaz','نماز کا وضو'],['wazu']] ]] ]
const LESSON=Object.fromEntries(GHUSL.map(g=>[g.id,g])); LESSON.wazu={id:'wazu',n:['Wazu, step by step','وضو کا طریقہ'],only:1}
const WZ=WSTEPS.map(s=>({...s,wz:true}))
let STEPS=[]; const lesson=()=>LESSON[S.g], build=()=>{const g=lesson();STEPS=g.only?WZ:[...stepsOf(g,S.dip),...(g.wz?WZ:[])]}
const she=()=>!!lesson().f||S.woman
let bath=null,sink=null,stage=null; const c1=$('stage'),c2=$('stage2')
try{bath=new Bath(c1)}catch(e){console.error(e)}
const manual=()=>{look='';document.querySelectorAll('#pView button').forEach(b=>b.setAttribute('aria-pressed','false'))}
const VIEW2={whole:'wide',front:'front',side:'side'}
function setStage(){ const wz=!!STEPS[S.i].wz; if(wz&&!sink&&bath){try{c2.hidden=false;sink=new Place(c2);sink.setTime('zuhr');sink.onManual=manual}catch(e){console.error(e)}} const n=bath?(wz?sink:bath):null; if(n!==stage)from=null; stage=n; c1.hidden=wz; c2.hidden=!wz; if(stage&&stage.pw!==she()){stage.setPerson(she());stage.pw=she();from=null} }
// ---------- sound and time
const player=new Audio(); player.preload='auto'; let run=0, clock=0, round=1, came=null, from=null, shown=null, over=false, started=false, look='auto'
const root=s=>s.wz?'../wazu/audio':'audio', clip=(s,k,id)=>k==='ar'?`${root(s)}/ar/${S.voice}/${id}.mp3`:`${root(s)}/${S.lang}/${S.voice}/${k}-${id}.mp3`
const reading=s=>1500+s.split(/\s+/).length*(S.lang==='ur'?360:400)
let extra=0, toastT; const toast=m=>{$('toast').textContent=m;$('toast').hidden=false;clearTimeout(toastT);toastT=setTimeout(()=>$('toast').hidden=true,4200)}
const wait=(ms,my,tick)=>new Promise(r=>{let left=ms,last=performance.now();const f=()=>{if(my!==run)return r();const n=performance.now();if(S.playing)left-=(n-last)*(tick?1:S.speed);last=n;left+=extra;extra=0;tick?.(left);left>0?setTimeout(f,60):r()};f()})
function sound(url,my,text){ if(S.mode==='silent')return wait(reading(text),my)
  return new Promise(res=>{let done=false;const end=()=>{if(done)return;done=true;clearInterval(g);player.onended=player.onerror=null;res()},fail=()=>{if(done)return;done=true;clearInterval(g);if(my===run)toast(t('noaudio'));wait(reading(text),my).then(res)};let stuck=0
    const g=setInterval(()=>{if(my!==run)return end();if(S.playing&&player.readyState<2&&(stuck+=250)>9000)fail()},250); player.onended=end;player.onerror=fail;player.src=url;player.preservesPitch=true;player.playbackRate=player.defaultPlaybackRate=S.speed
    if(S.playing)player.play().catch(e=>{if(e.name==='NotAllowedError'){setPlaying(false);toast(t('sound'))}})}) }
let ctx=null; const bell=()=>{if(!ctx||S.mode==='silent')return;const n=ctx.currentTime;[[528,.16],[1056,.05]].forEach(([f,g])=>{const o=ctx.createOscillator(),a=ctx.createGain();o.frequency.value=f;o.connect(a);a.connect(ctx.destination);a.gain.setValueAtTime(0,n);a.gain.linearRampToValueAtTime(g,n+.02);a.gain.exponentialRampToValueAtTime(.0001,n+1.7);o.start(n);o.stop(n+1.8)})}
// the sound of water, made on the spot, softer while the voice speaks
let water=null; function hiss(on){ if(!ctx)return; if(!water){const n=ctx.sampleRate*2,b=ctx.createBuffer(1,n,ctx.sampleRate),d=b.getChannelData(0);let q=0;for(let i=0;i<n;i++){q=q*.86+(Math.random()*2-1)*.14;d[i]=q*(1+.5*Math.sin(i/ctx.sampleRate*6.283*3.5)*Math.random())}const s=ctx.createBufferSource(),f=ctx.createBiquadFilter(),g=ctx.createGain();s.buffer=b;s.loop=true;f.type='bandpass';f.frequency.value=1500;f.Q.value=.45;g.gain.value=0;s.connect(f);f.connect(g);g.connect(ctx.destination);s.start();water=g}
  water.gain.setTargetAtTime(on&&S.playing&&S.mode!=='silent'?(player.paused?.20:.055):0,ctx.currentTime,.18) }
let lock=null; async function awake(){ if(!S.playing||document.hidden){lock?.release?.().catch(()=>{});lock=null;return} if(!lock)try{lock=await navigator.wakeLock?.request('screen');lock?.addEventListener('release',()=>lock=null)}catch{} }
const words=s=>(s.wz&&she()&&s.w||s)[S.lang], talk=s=>clip(s,s.wz&&she()&&s.w?'xw':'x',s.id)
// ---------- the lesson
function begin(){ from=shown; came=performance.now(); clock=0; round=1 }
const about=s=>s.id.startsWith('about-'), finished=()=>{const s=STEPS[S.i];return about(s)||(s.wz?clock>=MOVES[s.id].T&&(!s.twice||round===2):clock>=move(s.k,she()).T)}
async function play(){ const my=++run, ok=()=>my===run
  while(ok()){ const s=STEPS[S.i]; draw(); setStage(); stage?.suggest(s.view); mark('')
    await wait(500,my); if(!ok())return
    mark('x');await sound(talk(s),my,words(s));if(!ok())return;await wait(450,my);if(!ok())return
    for(const id of s.lines||[]){ const l=LINES[id]; mark('l');await sound(clip(s,'ar',id),my,l.tr);if(!ok())return;await wait(400,my);if(!ok())return
      if(!S.withMe){mark('l',true);await sound(clip(s,'m',id),my,l[S.lang]);if(!ok())return;await wait(400,my);if(!ok())return} }
    mark('')
    if(S.withMe&&!about(s)&&!['done','niyyah','still','mstill'].includes(s.k||s.id)){ bell(); $('turnBox').hidden=false; begin(); await wait(s.wz?24000:s.k==='ready'||s.k==='mready'?30000:60000,my,left=>$('turnLeft').textContent=`${t('wait')} ${Math.max(0,Math.ceil(left/1000))}`); $('turnBox').hidden=true; if(!ok())return }
    else while(ok()&&!finished())await wait(120,my)
    if(!ok())return; await wait(700,my); if(!ok())return
    if(S.i>=STEPS.length-1){over=true;if(S.withMe){S.withMe=false;document.body.classList.remove('with')}setPlaying(false);draw();return}
    S.i++; setStage(); begin() } }
function go(i){ S.i=Math.max(0,Math.min(STEPS.length-1,i)); over=false; $('turnBox').hidden=true; run++; player.pause(); player.removeAttribute('src'); setStage(); begin(); draw(); mark(''); stage?.suggest(STEPS[S.i].view); if(S.playing)play(); else started=false }
function setPlaying(p){ S.playing=p; $('play').dataset.on=p; $('play').setAttribute('aria-label',t(p?'pause':'play'))
  if(p){ if(reading_)hush(); try{ctx=ctx||new(window.AudioContext||window.webkitAudioContext)();ctx.resume()}catch{} if(!started){started=true;begin();play()}else if(player.src&&!player.ended&&S.mode!=='silent')player.play().catch(()=>{}) } else {player.pause();hiss(false)} awake() }
$('play').onclick=()=>{ if(over){over=false;started=false;S.i=0;setStage();begin()} setPlaying(!S.playing) }
$('prev').onclick=()=>go(S.i-1);$('next').onclick=()=>go(S.i+1);$('again').onclick=()=>{go(S.i);if(!S.playing)setPlaying(true)}
$('openWith').onclick=()=>{ S.withMe=true;document.body.classList.add('with');S.playing=false;go(0);started=false;setPlaying(true);scrollTo(0,0) }
$('leave').onclick=()=>{S.withMe=false;document.body.classList.remove('with');setPlaying(false);go(0)}
$('more').onclick=()=>{extra+=30000}; $('ready').onclick=()=>{extra-=9e6;if(!S.playing)setPlaying(true)}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&reading_)hush();if(document.hidden&&S.playing)setPlaying(false);else awake()})
document.addEventListener('keydown',e=>{if($('guide').open||e.ctrlKey||e.metaKey||e.altKey||e.target.matches('input,select'))return;if(e.key===' '&&!e.target.matches('button,a')){e.preventDefault();$('play').click()}else if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();go(S.i+((e.key==='ArrowRight')!==(S.lang==='ur')?1:-1))}})
function choose(id,start){ if(!LESSON[id])return; S.g=id; if(lesson().pour||lesson().dead||lesson().only)S.dip=false; if(S.withMe){S.withMe=false;document.body.classList.remove('with')} build(); if(('#'+id)!==location.hash)history.replaceState(null,'','#'+id); settings(); go(0); if(start){started=false;S.playing=false;setPlaying(true);scrollTo({top:0,behavior:'smooth'})} }
addEventListener('hashchange',()=>{const h=location.hash.slice(1);if(LESSON[h]&&h!==S.g)choose(h)})
// ---------- drawing
function mark(k,mean){ document.querySelectorAll('[data-line]').forEach(x=>{const on=x.dataset.line===k;x.classList.toggle('on',on);x.classList.toggle('mean',on&&!!mean);if(on&&matchMedia('(min-width:901px)').matches)x.scrollIntoView({block:'nearest',behavior:'smooth'})}) }
function draw(){ if(reading_)hush(); const s=STEPS[S.i]; $('where').textContent=`${S.i+1} / ${STEPS.length}`; $('status').textContent=t(s.s); $('status').className='tag '+s.s; $('name').textContent=s.t[li()]; $('arname').textContent=s.a; $('explain').textContent=words(s)
  $('cap').replaceChildren(el('span','tag '+s.s,t(s.s)),el('b',null,s.t[li()])); const b=$('lines'); b.replaceChildren()
  for(const id of s.lines||[]){const l=LINES[id],d=el('div','line');d.dataset.line='l';const a=el('p','ar',l.ar);a.lang='ar';a.dir='rtl';d.append(a);if(S.lang==='en')d.append(el('p','tr',l.tr));d.append(el('p','me',(S.lang==='ur'&&S.voice==='f'&&l.urf)||l[S.lang]));const m=el('p','meta');m.append(el('span','tag mustahab',t('mustahab')));d.append(m);b.append(d)}
  const A=s.wz?[]:RULES.filter(r=>r[4]===s.id||(r[4]==='done'&&s.k==='done'&&s.id!=='done-ist')); if(A.length){const x=el('div','rules');x.append(el('h3',null,t('ahkam')));for(const r of A)x.append(rule(r,true));b.append(x)}
  if(s.wz&&s.id==='done'){const x=el('a','cta',t('goWazu'));x.href='../wazu/';b.append(x)} if((s.k==='done'&&s.id==='done')||(s.wz&&s.id==='done')){const a=el('a','cta',t('goNamaz'));a.href='../namaz/';b.append(a)}
  document.querySelectorAll('#bar button').forEach((x,i)=>{x.classList.toggle('past',i<S.i);if(i===S.i)x.setAttribute('aria-current','step');else x.removeAttribute('aria-current')}); $('scroll').scrollTop=0 }
// ---------- the ahkam read aloud
const RULES=AHKAM.flatMap(([id,,R])=>R.map((x,i)=>{x[5]=`${id}-${i+1}`;return x}))
const reader=new Audio(); let queue=[], reading_=null, whole=null
function readNow(){ document.querySelectorAll('.rule.say').forEach(x=>x.classList.remove('say')); document.querySelectorAll('[data-a]').forEach(b=>{const on=b.dataset.a===(whole||reading_);b.textContent=t(on?'stop':b.dataset.all?'listenAll':'listen');b.setAttribute('aria-pressed',String(on))})
  if(!reading_)return; const d=[...document.querySelectorAll(`[data-r="${reading_}"]`)].find(x=>x.offsetParent&&($('guide').open?$('guide').contains(x):true)); if(d){d.classList.add('say');if(whole)d.scrollIntoView({block:'center',behavior:'smooth'})} }
function hush(){ queue=[];reading_=whole=null;reader.onended=reader.onerror=null;reader.pause();readNow() }
function readOn(){ reading_=queue.shift()||null; if(!reading_)return hush(); const id=reading_; readNow(); reader.onended=()=>setTimeout(()=>{if(reading_===id)readOn()},whole?450:0); reader.onerror=()=>{hush();toast(t('noaudio'))}; reader.src=`audio/${S.lang}/${S.voice}/a-${id}.mp3`; reader.playbackRate=reader.defaultPlaybackRate=S.speed; reader.play().catch(e=>{if(e.name!=='AbortError'&&reading_===id)hush()}) }
function readAloud(ids,all){ const same=(whole||reading_)===(all||ids[0]); hush(); if(same)return; if(S.playing)setPlaying(false); whole=all||null; queue=[...ids]; readOn() }
const listenBtn=(ids,all)=>{const b=el('button','lis',t(all?'listenAll':'listen'));b.dataset.a=all||ids[0];if(all)b.dataset.all=1;b.onclick=()=>readAloud(ids,all);return b}
const homeOf=step=>step.startsWith('m-')?'mayyit':step==='done-ist'?'istihadah':step==='dip'?'janabah':null
function rule([st,en,ur,n,step,rid],small){ const d=el('div','rule '+st),p=el('p');d.dataset.r=rid;p.append(el('span','tag '+st,t(st)),' ',S.lang==='ur'?ur:en);d.append(p);const f=el('p','ref');f.append(el('span',null,n==='QA'?'Sistani.org Q&A':`${t('ruling')} ${n}`));f.append(listenBtn([rid]));if(step&&!small){const b=el('button',null,t('show'));b.onclick=()=>{$('guide').close();const h=homeOf(step)||(lesson().dead||lesson().only?'janabah':S.g);S.dip=step==='dip';S.g=h;choose(h);let i=STEPS.findIndex(s=>s.id===step);if(i<0)i=STEPS.findIndex(s=>s.k===step);go(Math.max(0,i));setPlaying(true)};f.append(b)}d.append(f);return d }
function drawAhkam(){ hush(); const q=$('find').value.trim().toLowerCase(),b=$('guideBody'),nav=$('chips');b.replaceChildren();nav.replaceChildren();let any=0
  AHKAM.forEach(([id,name,rules])=>{const R=rules.filter(r=>!q||(r[1]+r[2]+name.join(' ')+r[3]).toLowerCase().includes(q));if(!R.length)return;any+=R.length;const s=el('section');const h=el('h3',null,name[li()]);h.append(listenBtn(R.map(r=>r[5]),'all-'+id));s.append(h,...R.map(r=>rule(r)));b.append(s);const c=el('button',null,name[li()]);c.onclick=()=>s.scrollIntoView({behavior:'smooth',block:'start'});nav.append(c)})
  if(!any)b.append(el('p','none',t('none'))); const n=el('p','src',t('ahkamNote')+' '),a=el('a',null,t('full'));a.href=S.lang==='ur'?'https://www.sistani.org/urdu/':'https://www.sistani.org/english/book/48/2166/';a.target='_blank';a.rel='noopener';n.append(a);b.append(n) }
$('openGuide').onclick=()=>{if(S.playing)setPlaying(false);$('find').value='';drawAhkam();$('guide').showModal();radios('gVoice',['m','f'],()=>S.voice,v=>{hush();S.voice=v;store.set('namaz-voice',v);settings();draw()});$('guideBody').scrollTop=0};$('closeGuide').onclick=()=>$('guide').close();$('find').oninput=drawAhkam;$('guide').addEventListener('close',hush);$('guide').onclick=e=>{if(e.target===$('guide'))$('guide').close()}
const radios=(id,vals,cur,fn,off=()=>false)=>{const b=$(id);b.replaceChildren();for(const v of vals){const x=el('button',null,t(v));x.disabled=off(v);x.setAttribute('aria-pressed',String(v===cur()));x.onclick=()=>{fn(v);b.querySelectorAll('button').forEach((y,i)=>y.setAttribute('aria-pressed',String(vals[i]===cur())))};b.append(x)}}
const again=()=>{if(S.playing)play();else{run++;started=false;player.pause()}}
function settings(){ document.documentElement.lang=S.lang;document.documentElement.dir=S.lang==='ur'?'rtl':'ltr';document.title=`${t('title')} | ${t('back')}`; const g=lesson()
  document.querySelectorAll('[data-t]').forEach(n=>n.textContent=t(n.dataset.t));document.querySelectorAll('[data-l]').forEach(n=>{n.setAttribute('aria-label',t(n.dataset.l));n.title=t(n.dataset.l)});$('find').placeholder=t('find');$('find').setAttribute('aria-label',t('find'))
  const sel=$('pick');sel.setAttribute('aria-label',t('types'));sel.replaceChildren(...CAT.flatMap(([n,G])=>G.map(([m,ids])=>{const o=document.createElement('optgroup');o.label=n[li()]+' · '+m[li()];o.append(...ids.map(id=>new Option(LESSON[id].n[li()],id,false,id===S.g)));return o})));sel.value=S.g
  $('types').replaceChildren(...CAT.map(([n,G],k)=>{const d=el('section','cat c'+k);d.append(el('h3',null,n[li()]));const w=el('div','cg');for(const [m,ids] of G){const q=el('div','sub');q.append(el('h4',null,m[li()]));const r=el('div','tl');for(const id of ids){const x=el('button',null,LESSON[id].n[li()]);x.setAttribute('aria-pressed',String(id===S.g));x.onclick=()=>choose(id,true);r.append(x)}q.append(r);w.append(q)}d.append(w);return d}))
  radios('pHow',['pour','dip'],()=>S.dip?'dip':'pour',v=>{const was=S.playing;S.dip=v==='dip';build();settings();S.playing=false;go(S.dip?STEPS.findIndex(s=>s.k==='dip'):0);if(was){started=false;setPlaying(true)}},v=>v==='dip'&&!!(g.pour||g.dead||g.only)); $('howRow').hidden=!!(g.dead||g.only)
  radios('pPerson',['man','woman'],()=>she()?'woman':'man',v=>{S.woman=v==='woman';S.voice=S.woman?'f':'m';store.set('namaz-person',v);store.set('namaz-voice',S.voice);from=null;shown=null;settings();setStage();draw();again()},v=>v==='man'&&!!g.f)
  radios('pVoice',['m','f'],()=>S.voice,v=>{S.voice=v;store.set('namaz-voice',v);draw();again()});radios('pMode',['learn','silent'],()=>S.mode,v=>{S.mode=v;store.set('ghusl-mode',v);again()});radios('pView',['auto','whole','side','front'],()=>look,v=>{look=v;for(const q of[bath,sink])q?.look(v==='auto'?v:q===sink?VIEW2[v]:lesson().dead&&v==='whole'?'table':v);if(v==='auto')stage?.suggest(STEPS[S.i].view)})
  $('lang').textContent=S.lang==='ur'?'English':'اردو';$('lang').lang=S.lang==='ur'?'en':'ur'
  $('bar').replaceChildren(...STEPS.map((s,i)=>{const x=el('button',s.s+(s.wz&&!STEPS[i-1]?.wz&&i?' gap':''));x.title=s.t[li()];x.setAttribute('aria-label',`${i+1}. ${s.t[li()]}`);x.onclick=()=>go(i);return x})) }
$('pick').onchange=e=>{const p=S.playing;choose(e.target.value,p)}
$('lang').onclick=()=>{S.lang=S.lang==='ur'?'en':'ur';store.set(KEY,S.lang);settings();draw();again()}
{const r=$('rate'),b=$('rateOut'),set=v=>{S.speed=v;store.set('wazu-speed',v);r.value=v;r.style.setProperty('--p',(v-.5)/1.5*100+'%');b.textContent=v.toFixed(2).replace(/0$/,'')+'×';player.playbackRate=v};r.oninput=()=>set(Math.abs(r.value-1)<.03?1:+r.value);b.onclick=()=>set(1);set(S.speed)}
if(bath){bath.onManual=manual;$('vl').onclick=()=>stage.nudge(-25,1);$('vr').onclick=()=>stage.nudge(25,1);$('vi').onclick=()=>stage.nudge(0,.84);$('vo').onclick=()=>stage.nudge(0,1.18)}
else{c1.hidden=true;$('stagebox').prepend(el('p','nogl',t('nogl')))}
{const h=location.hash.slice(1);if(LESSON[h])S.g=h}
build(); settings(); setStage(); draw(); stage?.suggest(STEPS[S.i].view); if(stage){stage.view={...stage.goal}} let last=performance.now(), idle=0, stamp=''
// while a ghusl is being introduced, its washing is shown in full
function preview(s,c){ const L=STEPS.map((x,i)=>[x,i]).filter(([x])=>!x.wz&&/^(m?(head|right|left)|dip)$/.test(x.k)).slice(0,3), T=L.reduce((a,[x])=>a+move(x.k,she()).T+.4,0); let q=c%T; for(const [x,i] of L){const d=move(x.k,she()).T+.4;if(q<d)return [x,q,i];q-=d} return [...L[0].slice(0,1),0,L[0][1]] }
function frame(n){ const dt=Math.min(.05,(n-last)/1000);last=n; const s=STEPS[S.i], live=S.playing||(!started&&!over&&idle<60)
  if(live){ if(!S.playing)idle+=dt; clock+=dt*S.speed; if(s.twice&&round===1&&clock>MOVES[s.id].T+.6){round=2;clock=0;from=null} }
  let sc,say='',mix=blend
  if(s.wz){ sc=wscene(s.id,clock,round,she()); mix=wblend; if(!S.playing)for(const g in sc.guide)if(clock>=MOVES[s.id].T)sc.guide[g]=0; say=s.twice&&clock<MOVES[s.id].T?t(round===1?'w1':'w2'):she()&&s.id==='head'?t('veil'):['head','footR','footL'].includes(s.id)?t('dry'):''; $('legend').hidden=!sc.key; $('legend').textContent=t('keyW') }
  else { let x=s,c=clock,i=S.i; if(about(s)){[x,c,i]=preview(s,clock);if(stage?.auto&&stage.pv!==x.id){stage.suggest(x.view);stage.pv=x.id}}else if(stage)stage.pv=null; sc=scene(x,c,she(),STEPS,i); say=x.water?t(x.water):''; $('legend').hidden=!sc.part; $('legend').textContent=t('key') }
  if(from&&came){const k=(n-came)/900;if(k<1&&!s.wz===!from.wz){const q=mix(from,sc.p,k*k*(3-2*k));sc.p={...q};if(s.wz)sc.curl=q.curl;else sc.curl=q.curl}else from=null}
  shown=sc.p; shown.wz=s.wz; if($('now').textContent!==say){$('now').textContent=say;$('now').hidden=!say}
  hiss(s.wz?sc.running&&['fill','rub','pour','wipe'].includes(sc.phase):sc.pouring||['down','up'].includes(sc.phase))
  if(stage&&!document.hidden&&!$('guide').open&&stage.canvas.getBoundingClientRect().bottom>0){ const k=S.g+S.i+':'+Math.round(clock*50)+she(); if(live||stamp!==k)stage.show(sc,dt); stamp=k; stage.render(dt) }
  requestAnimationFrame(frame) }
requestAnimationFrame(frame)
window.__ghusl={S,go,choose,setPlaying,player,steps:()=>STEPS,state:()=>({clock,round,stage:stage===sink?'wazu':'bath'})}
