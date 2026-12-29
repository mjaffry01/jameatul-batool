import { LINES, STEPS } from './content.js'
import { AHKAM } from './ahkam.js'
import { Place } from './place.js'
import { MOVES, scene, blend } from './motion.js'
const $=id=>document.getElementById(id), KEY='jameatul-batool-language'
const store={get:k=>{try{return localStorage.getItem(k)}catch{return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch{}}}
const el=(t,c,x)=>{const n=document.createElement(t);if(c)n.className=c;if(x!=null)n.textContent=x;return n}
const S={lang:store.get(KEY)==='ur'?'ur':'en',voice:store.get('namaz-voice')==='f'?'f':'m',mode:['learn','arabic','silent'].includes(store.get('wazu-mode'))?store.get('wazu-mode'):'learn',speed:Math.min(2,Math.max(.5,+store.get('wazu-speed')||1)),i:0,playing:false,withMe:false,woman:store.get('namaz-person')==='woman'}
const li=()=>S.lang==='ur'?1:0
const UI={ back:['Jameatul Batool','جامعۃ البتول'],title:['Learn Wazu','وضو سیکھیے'],sub:['Shia (Jafari) wazu, step by step','شیعہ (جعفری) وضو، قدم بہ قدم'],with:['Do wazu with me','میرے ساتھ وضو کریں'],ahkam:['All ahkam of wazu','وضو کے تمام احکام'],namaz:['Learn Namaz','نماز سیکھیے'],leave:['Leave','باہر آئیں'],together:['Doing wazu together','ساتھ وضو'],
 voice:['Voice','آواز'],person:['Figure','صورت'],man:['Man','مرد'],woman:['Woman','عورت'],outer:['Outer side first','پہلے باہر والا حصہ'],inner:['Inner side first','پہلے اندر والا حصہ'],veil:['Under the scarf, on the hair. The scarf is drawn see-through here.','اسکارف کے نیچے، بالوں پر۔ یہاں اسکارف شفاف دکھایا گیا ہے۔'],m:['Male','مردانہ'],f:['Female','زنانہ'],mode:['Sound','انداز'],learn:['Explained','وضاحت کے ساتھ'],arabic:['Duas only','صرف دعائیں'],silent:['Silent','خاموش'],view:['View','زاویہ'],auto:['Auto','خودکار'],side:['Side','پہلو'],front:['Front','سامنے'],wide:['Whole','پورا منظر'],speed:['Speed','رفتار'],
 play:['Play','چلائیں'],pause:['Pause','روکیں'],prev:['Previous step','پچھلا'],next:['Next step','اگلا'],again:['Repeat this step','دوبارہ'],left:['Turn left','بائیں گھمائیں'],right:['Turn right','دائیں گھمائیں'],zin:['Zoom in','قریب'],zout:['Zoom out','دور'],close:['Close','بند کریں'],
 wajib:['Wajib','واجب'],precaution:['Wajib by precaution','احتیاطِ واجب'],mustahab:['Mustahab','مستحب'],haram:['Haram','حرام'],batil:['Invalidates','باطل'],info:['Good to know','وضاحت'],done:['Complete','مکمل'],
 w1:['First washing · wajib','پہلی بار · واجب'],w2:['Second washing · mustahab','دوسری بار · مستحب'],dry:['Masah with the wetness left on the hand, no new water','ہاتھ کی باقی تری سے مسح، نیا پانی نہیں'],key:['Gold: the area to cover. Shining: already wet.','سنہرا: جو حصہ تر کرنا ہے۔ چمکتا ہوا: جو تر ہو چکا۔'],
 turn:['Your turn','اب آپ کریں'],wait:['Next step in','اگلا قدم'],more:['I need more time','مزید وقت چاہیے'],ready:['I am done, next','ہو گیا، آگے چلیں'],listen:['Listen','سنیں'],stop:['Stop','روکیں'],listenAll:['Listen to all','سب سنیں'],show:['Show me','دکھائیں'],ruling:['Ruling','مسئلہ'],find:['Search the ahkam','احکام میں تلاش کریں'],none:['Nothing found. Try another word.','کچھ نہیں ملا۔ کوئی اور لفظ لکھیں۔'],goNamaz:['Continue to namaz','نماز کی طرف جائیں'],
 sound:['Tap Play to start with sound','آواز کے ساتھ شروع کرنے کے لیے چلائیں دبائیں'],noaudio:['This recording could not be loaded. The text continues.','یہ آواز نہیں چل سکی۔ متن جاری ہے۔'],nogl:['This device cannot show the 3D figure. The duas, explanations and ahkam still work.','یہ آلہ تھری ڈی تصویر نہیں دکھا سکتا۔ دعائیں، وضاحت اور احکام کام کرتے رہیں گے۔'],
 ahkamNote:['A summary in our own words of Ayatollah Sistani’s Islamic Laws, rulings 235 to 343. Rare cases are shortened, so open the full text or ask your marja’s office if your situation is unusual.','یہ آیت اللہ سیستانی کی توضیح المسائل، مسئلہ ۲۳۵ تا ۳۴۳، کا ہمارے الفاظ میں خلاصہ ہے۔ نادر صورتیں مختصر کی گئی ہیں۔ خاص صورت میں مکمل متن دیکھیں یا اپنے مرجع کے دفتر سے پوچھیں۔'],full:['Read the full text','مکمل متن پڑھیں'],
 note:['Rulings follow the published Islamic Laws of Ayatollah Sistani. For any difference, follow your own marja. Choose a man or a woman above the steps; the wajib acts are the same for both. Women should uncover for wazu only where no non-mahram man can see. The Arabic, Urdu and English voices are AI, so learn pronunciation with a teacher.','احکام آیت اللہ سیستانی کی توضیح المسائل کے مطابق ہیں۔ اختلاف کی صورت میں اپنے مرجع کے فتوے پر عمل کریں۔ مرد یا عورت کا انتخاب کر سکتے ہیں؛ واجب اعمال دونوں کے لیے ایک ہی ہیں۔ عورتیں ایسی جگہ وضو کریں جہاں نامحرم نہ دیکھے۔ عربی، اردو اور انگریزی آوازیں مصنوعی ذہانت سے بنی ہیں، اس لیے تلفظ کسی استاد سے سیکھیں۔']}
const t=k=>UI[k][li()]
let stage=null; try{stage=new Place($('stage'));stage.setTime('zuhr')}catch(e){console.error(e)}
// ---------- sound and time
const player=new Audio(); player.preload='auto'; let run=0, clock=0, round=1, came=null, from=null, over=false, started=false
const clip=(k,id)=>k==='ar'?`audio/ar/${S.voice}/${id}.mp3`:`audio/${S.lang}/${S.voice}/${k}-${id}.mp3`
const reading=s=>1500+s.split(/\s+/).length*(S.lang==='ur'?360:400)
const wait=(ms,my,tick)=>new Promise(r=>{let left=ms,last=performance.now();const f=()=>{if(my!==run)return r();const n=performance.now();if(S.playing)left-=(n-last)*(tick?1:S.speed);last=n;left+=extra;extra=0;tick?.(left);left>0?setTimeout(f,60):r()};f()})
let extra=0, toastT; const toast=m=>{$('toast').textContent=m;$('toast').hidden=false;clearTimeout(toastT);toastT=setTimeout(()=>$('toast').hidden=true,4200)}
function sound(url,my,text){ if(S.mode==='silent')return wait(reading(text),my)
  return new Promise(res=>{let done=false;const end=()=>{if(done)return;done=true;clearInterval(g);player.onended=player.onerror=null;res()},fail=()=>{if(done)return;done=true;clearInterval(g);if(my===run)toast(t('noaudio'));wait(reading(text),my).then(res)};let stuck=0
    const g=setInterval(()=>{if(my!==run)return end();if(S.playing&&player.readyState<2&&(stuck+=250)>9000)fail()},250); player.onended=end;player.onerror=fail;player.src=url;player.preservesPitch=true;player.playbackRate=player.defaultPlaybackRate=S.speed
    if(S.playing)player.play().catch(e=>{if(e.name==='NotAllowedError'){setPlaying(false);toast(t('sound'))}})}) }
let ctx=null; const bell=()=>{if(!ctx||S.mode==='silent')return;const n=ctx.currentTime;[[528,.16],[1056,.05]].forEach(([f,g])=>{const o=ctx.createOscillator(),a=ctx.createGain();o.frequency.value=f;o.connect(a);a.connect(ctx.destination);a.gain.setValueAtTime(0,n);a.gain.linearRampToValueAtTime(g,n+.02);a.gain.exponentialRampToValueAtTime(.0001,n+1.7);o.start(n);o.stop(n+1.8)})}
let lock=null; async function awake(){ if(!S.playing||document.hidden){lock?.release?.().catch(()=>{});lock=null;return} if(!lock)try{lock=await navigator.wakeLock?.request('screen');lock?.addEventListener('release',()=>lock=null)}catch{} }
const words=s=>(S.woman&&s.w||s)[S.lang], talk=s=>clip(S.woman&&s.w?'xw':'x',s.id)
// ---------- the lesson
function begin(){ from=shown; came=performance.now(); clock=0; round=1 }
const finished=()=>{const s=STEPS[S.i];return clock>=MOVES[s.id].T&&(!s.twice||round===2)}
async function play(){ const my=++run, ok=()=>my===run
  while(ok()){ const s=STEPS[S.i]; draw(); stage?.suggest(s.view); mark('')
    await wait(500,my); if(!ok())return
    if(S.mode!=='arabic'||S.withMe){mark('x');await sound(talk(s),my,words(s));if(!ok())return;await wait(450,my);if(!ok())return}
    for(const id of s.lines||[]){ const l=LINES[id]; mark('l');await sound(clip('ar',id),my,l.tr);if(!ok())return;await wait(400,my);if(!ok())return
      if(S.mode!=='arabic'&&!S.withMe){mark('l',true);await sound(clip('m',id),my,l[S.lang]);if(!ok())return;await wait(400,my);if(!ok())return} }
    mark('')
    if(S.withMe&&s.id!=='done'&&s.id!=='niyyah'){ bell(); $('turnBox').hidden=false; if(stage)begin(); await wait(s.id==='prep'?20000:s.s==='mustahab'?18000:26000,my,left=>$('turnLeft').textContent=`${t('wait')} ${Math.max(0,Math.ceil(left/1000))}`); $('turnBox').hidden=true; if(!ok())return }
    else while(ok()&&!finished())await wait(120,my)
    if(!ok())return; await wait(700,my); if(!ok())return
    if(S.i>=STEPS.length-1){over=true;if(S.withMe){S.withMe=false;document.body.classList.remove('with')}setPlaying(false);draw();return}
    S.i++; begin() } }
function go(i){ S.i=Math.max(0,Math.min(STEPS.length-1,i)); over=false; $('turnBox').hidden=true; run++; player.pause(); player.removeAttribute('src'); begin(); draw(); mark(''); stage?.suggest(STEPS[S.i].view); if(S.playing)play(); else started=false }
function setPlaying(p){ S.playing=p; $('play').dataset.on=p; $('play').setAttribute('aria-label',t(p?'pause':'play'))
  if(p){ if(reading_)hush(); try{ctx=ctx||new(window.AudioContext||window.webkitAudioContext)();ctx.resume()}catch{} if(!started){started=true;play()}else if(player.src&&!player.ended&&S.mode!=='silent')player.play().catch(()=>{}) } else player.pause(); awake() }
$('play').onclick=()=>{ if(over){over=false;started=false;S.i=0;begin()} setPlaying(!S.playing) }
$('prev').onclick=()=>go(S.i-1);$('next').onclick=()=>go(S.i+1);$('again').onclick=()=>{go(S.i);if(!S.playing)setPlaying(true)}
$('openWith').onclick=()=>{ S.withMe=true;document.body.classList.add('with');S.playing=false;go(0);started=false;setPlaying(true);scrollTo(0,0) }
$('leave').onclick=()=>{S.withMe=false;document.body.classList.remove('with');setPlaying(false);go(0)}
$('more').onclick=()=>{extra+=20000}; $('ready').onclick=()=>{extra-=9e6;if(!S.playing)setPlaying(true)}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&reading_)hush();if(document.hidden&&S.playing){setPlaying(false)}else awake()})
document.addEventListener('keydown',e=>{if($('guide').open||e.ctrlKey||e.metaKey||e.altKey||e.target.matches('input'))return;if(e.key===' '&&!e.target.matches('button,a')){e.preventDefault();$('play').click()}else if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();go(S.i+((e.key==='ArrowRight')!==(S.lang==='ur')?1:-1))}})
// ---------- drawing
function mark(k,mean){ document.querySelectorAll('[data-line]').forEach(x=>{const on=x.dataset.line===k;x.classList.toggle('on',on);x.classList.toggle('mean',on&&!!mean);if(on&&matchMedia('(min-width:901px)').matches)x.scrollIntoView({block:'nearest',behavior:'smooth'})}) }
function draw(){ if(reading_)hush(); const s=STEPS[S.i]; $('where').textContent=`${S.i+1} / ${STEPS.length}`; $('status').textContent=t(s.s); $('status').className='tag '+s.s; $('name').textContent=s.t[li()]; $('arname').textContent=s.a; $('explain').textContent=words(s)
  const c=$('cap'); c.replaceChildren(el('span','tag '+s.s,t(s.s)),el('b',null,s.t[li()])); const b=$('lines'); b.replaceChildren()
  for(const id of s.lines||[]){const l=LINES[id],d=el('div','line');d.dataset.line='l';const a=el('p','ar',l.ar);a.lang='ar';a.dir='rtl';d.append(a);if(S.lang==='en')d.append(el('p','tr',l.tr));d.append(el('p','me',(S.lang==='ur'&&S.voice==='f'&&l.urf)||l[S.lang]));const m=el('p','meta');m.append(el('span','tag mustahab',t('mustahab')));d.append(m);b.append(d)}
  const A=RULES.filter(r=>r[4]===s.id); if(A.length){const x=el('div','rules');x.append(el('h3',null,t('ahkam')));for(const r of A)x.append(rule(r,true));b.append(x)}
  if(s.id==='done'){const a=el('a','cta',t('goNamaz'));a.href='../namaz/';b.append(a)}
  document.querySelectorAll('#bar button').forEach((x,i)=>{x.classList.toggle('past',i<S.i);if(i===S.i)x.setAttribute('aria-current','step');else x.removeAttribute('aria-current')}); $('scroll').scrollTop=0; $('count').textContent='' }
// ---------- the ahkam read aloud: one ruling, or a whole section in a row
const REF={'Condition 1':['Condition 1','پہلی شرط'],'Condition 7':['Condition 7','ساتویں شرط'],Minhaj:['Minhaj al-Salihin, mustahabbat of wudu','منہاج الصالحین، مستحباتِ وضو'],QA:['Sistani.org Q&A on nail polish','سیستانی ڈاٹ آرگ، نیل پالش کے سوالات'],Hijab:['General rule of hijab','حجاب کا عام حکم']}
const RULES=AHKAM.flatMap(([id,,R])=>R.map((x,i)=>{x[5]=`${id}-${i+1}`;return x}))
const reader=new Audio(); let queue=[], reading_=null, whole=null
function readNow(){ document.querySelectorAll('.rule.say').forEach(x=>x.classList.remove('say')); document.querySelectorAll('[data-a]').forEach(b=>{const on=b.dataset.a===(whole||reading_);b.textContent=t(on?'stop':b.dataset.all?'listenAll':'listen');b.setAttribute('aria-pressed',String(on))})
  if(!reading_)return; const d=[...document.querySelectorAll(`[data-r="${reading_}"]`)].find(x=>x.offsetParent&&($('guide').open?$('guide').contains(x):true)); if(d){d.classList.add('say');if(whole)d.scrollIntoView({block:'center',behavior:'smooth'})} }
function hush(){ queue=[];reading_=whole=null;reader.onended=reader.onerror=null;reader.pause();readNow() }
function readOn(){ reading_=queue.shift()||null; if(!reading_)return hush(); const id=reading_; readNow(); reader.onended=()=>setTimeout(()=>{if(reading_===id)readOn()},whole?450:0); reader.onerror=()=>{hush();toast(t('noaudio'))}; reader.src=`audio/${S.lang}/${S.voice}/a-${id}.mp3`; reader.playbackRate=reader.defaultPlaybackRate=S.speed; reader.play().catch(e=>{if(e.name!=='AbortError'&&reading_===id)hush()}) }
function readAloud(ids,all){ const same=(whole||reading_)===(all||ids[0]); hush(); if(same)return; if(S.playing)setPlaying(false); whole=all||null; queue=[...ids]; readOn() }
const listenBtn=(ids,all)=>{const b=el('button','lis',t(all?'listenAll':'listen'));b.dataset.a=all||ids[0];if(all)b.dataset.all=1;b.onclick=()=>readAloud(ids,all);return b}
function rule([st,en,ur,n,step,rid],small){ const d=el('div','rule '+st),p=el('p');d.dataset.r=rid;p.append(el('span','tag '+st,t(st)),' ',S.lang==='ur'?ur:en);d.append(p);const f=el('p','ref');f.append(el('span',null,REF[n]?REF[n][li()]:`${t('ruling')} ${n}`));f.append(listenBtn([rid]));if(step&&!small){const b=el('button',null,t('show'));b.onclick=()=>{$('guide').close();if(S.withMe){S.withMe=false;document.body.classList.remove('with')}go(STEPS.findIndex(s=>s.id===step));setPlaying(true)};f.append(b)}d.append(f);return d }
function drawAhkam(){ hush(); const q=$('find').value.trim().toLowerCase(),b=$('guideBody'),nav=$('chips');b.replaceChildren();nav.replaceChildren();let any=0
  AHKAM.forEach(([id,name,rules],k)=>{const R=rules.filter(r=>!q||(r[1]+r[2]+name.join(' ')+r[3]).toLowerCase().includes(q));if(!R.length)return;any+=R.length;const s=el('section');s.id='h-'+id;const h=el('h3',null,name[li()]);h.append(listenBtn(R.map(r=>r[5]),'all-'+id));s.append(h,...R.map(r=>rule(r)));b.append(s);const c=el('button',null,name[li()]);c.onclick=()=>s.scrollIntoView({behavior:'smooth',block:'start'});nav.append(c)})
  if(!any)b.append(el('p','none',t('none'))); const n=el('p','src',t('ahkamNote')+' '),a=el('a',null,t('full'));a.href=S.lang==='ur'?'https://www.sistani.org/urdu/':'https://www.sistani.org/english/book/48/2154/';a.target='_blank';a.rel='noopener';n.append(a);b.append(n) }
$('openGuide').onclick=()=>{if(S.playing)setPlaying(false);$('find').value='';drawAhkam();$('guide').showModal();radios('gVoice',['m','f'],()=>S.voice,v=>{hush();S.voice=v;store.set('namaz-voice',v);settings();draw()});$('guideBody').scrollTop=0};$('closeGuide').onclick=()=>$('guide').close();$('find').oninput=drawAhkam;$('guide').addEventListener('close',hush);$('guide').onclick=e=>{if(e.target===$('guide'))$('guide').close()}
const radios=(id,vals,cur,fn)=>{const b=$(id);b.replaceChildren();for(const v of vals){const x=el('button',null,t(v));x.setAttribute('aria-pressed',String(v===cur()));x.onclick=()=>{fn(v);b.querySelectorAll('button').forEach((y,i)=>y.setAttribute('aria-pressed',String(vals[i]===cur())))};b.append(x)}}
const again=()=>{if(S.playing)play();else{run++;started=false;player.pause()}}
let look='auto'
function settings(){ document.documentElement.lang=S.lang;document.documentElement.dir=S.lang==='ur'?'rtl':'ltr';document.title=`${t('title')} | ${t('back')}`
  document.querySelectorAll('[data-t]').forEach(n=>n.textContent=t(n.dataset.t));document.querySelectorAll('[data-l]').forEach(n=>{n.setAttribute('aria-label',t(n.dataset.l));n.title=t(n.dataset.l)});$('find').placeholder=t('find');$('find').setAttribute('aria-label',t('find'))
  radios('pPerson',['man','woman'],()=>S.woman?'woman':'man',v=>{S.woman=v==='woman';S.voice=S.woman?'f':'m';store.set('namaz-person',v);store.set('namaz-voice',S.voice);stage?.setPerson(S.woman);from=null;settings();draw();again()})
  radios('pVoice',['m','f'],()=>S.voice,v=>{S.voice=v;store.set('namaz-voice',v);draw();again()});radios('pMode',['learn','arabic','silent'],()=>S.mode,v=>{S.mode=v;store.set('wazu-mode',v);again()});radios('pView',['auto','wide','side','front'],()=>look,v=>{look=v;stage?.look(v);if(v==='auto')stage?.suggest(STEPS[S.i].view)})
  $('lang').textContent=S.lang==='ur'?'English':'اردو';$('lang').lang=S.lang==='ur'?'en':'ur'
  const b=$('bar');b.replaceChildren(...STEPS.map((s,i)=>{const x=el('button',s.s);x.title=s.t[li()];x.setAttribute('aria-label',`${i+1}. ${s.t[li()]}`);x.onclick=()=>go(i);return x})) }
$('lang').onclick=()=>{S.lang=S.lang==='ur'?'en':'ur';store.set(KEY,S.lang);settings();draw();again()}
{const r=$('rate'),b=$('rateOut'),set=v=>{S.speed=v;store.set('wazu-speed',v);r.value=v;r.style.setProperty('--p',(v-.5)/1.5*100+'%');b.textContent=v.toFixed(2).replace(/0$/,'')+'×';player.playbackRate=v};r.oninput=()=>set(Math.abs(r.value-1)<.03?1:+r.value);b.onclick=()=>set(1);set(S.speed)}
if(stage){stage.onManual=()=>{look='';document.querySelectorAll('#pView button').forEach(b=>b.setAttribute('aria-pressed','false'))};$('vl').onclick=()=>stage.nudge(-25,1);$('vr').onclick=()=>stage.nudge(25,1);$('vi').onclick=()=>stage.nudge(0,.84);$('vo').onclick=()=>stage.nudge(0,1.18)}
else{$('stage').hidden=true;$('stagebox').prepend(el('p','nogl',t('nogl')))}
const ask=new URLSearchParams(location.search).get('step'), first=STEPS.findIndex(s=>s.id===ask); if(first>0)S.i=first
stage?.setPerson(S.woman); settings(); draw(); stage?.suggest(STEPS[S.i].view); let shown=null, last=performance.now(), idle=0
function frame(n){ const dt=Math.min(.05,(n-last)/1000);last=n; const s=STEPS[S.i]
  // before the first Play the figure washes on its own, so that the page is alive
  if(S.playing||(!started&&!over&&idle<40)){ if(!S.playing)idle+=dt; clock+=dt*S.speed; if(s.twice&&round===1&&clock>MOVES[s.id].T+.6){round=2;clock=0;from=null} }
  const sc=scene(s.id,clock,round,S.woman); if(from&&came){const k=(n-came)/900;if(k<1)sc.p={...blend(from,sc.p,k*k*(3-2*k))};else from=null; sc.curl=sc.p.curl}
  shown=sc.p; if(!S.playing)for(const g in sc.guide)if(clock>=MOVES[s.id].T)sc.guide[g]=0
  const arm=s.id==='right'||s.id==='left', say=s.twice&&clock<MOVES[s.id].T?t(round===1?'w1':'w2')+(arm?' · '+t(S.woman?'inner':'outer'):''):S.woman&&s.id==='head'?t('veil'):['head','footR','footL'].includes(s.id)?t('dry'):''; if($('now').textContent!==say){$('now').textContent=say;$('now').hidden=!say}
  $('legend').hidden=!sc.key
  if(stage&&!document.hidden&&!$('guide').open){ if(S.playing||(!started&&idle<40)||stage.busy>0)stage.show(sc,dt); else if(stage.lastStep!==S.i+':'+Math.round(clock*50))stage.show(sc,dt); stage.lastStep=S.i+':'+Math.round(clock*50); stage.render(dt) }
  requestAnimationFrame(frame) }
requestAnimationFrame(frame)
window.__wazu={S,go,setPlaying,STEPS,player,state:()=>({clock,round})}
