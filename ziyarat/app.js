const $=id=>document.getElementById(id), KEY='jameatul-batool-language'
const store={get:k=>{try{return localStorage.getItem(k)}catch{return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch{}}}
let lang=store.get(KEY)==='ur'?1:0, at=-1, tab=0
const UI={wait:['Loading…','لوڈ ہو رہا ہے…'],fail:['This could not be loaded. Check the internet and open the place again.','یہ لوڈ نہ ہو سکا۔ انٹرنیٹ دیکھیں اور مقام دوبارہ کھولیں۔'],back:['Jameatul Batool','جامعۃ البتول'],title:['Ziyarat Album','البمِ زیارات'],sub:['The places Shia Muslims love to visit. Find one on the map or in the list, read its history and recite its ziyarat or dua.','وہ مقامات جن کی زیارت کی شیعہ مسلمان آرزو کرتے ہیں۔ نقشے یا فہرست میں مقام چنیں، اس کی تاریخ پڑھیں اور زیارت یا دعا پڑھیں۔'],
 more:['More places here','یہاں کے مزید مقامات'],find:['Search a place or a name','مقام یا نام تلاش کریں'],all:['All','سب'],mas:['The 14 Masumeen','چودہ معصومینؑ'],none:['Nothing found. Try another spelling, or choose All.','کچھ نہیں ملا۔ دوسرے ہجے لکھیں یا سب چنیں۔'],show:['Show on map','نقشے پر دیکھیں'],dir:['Directions','راستہ'],tour:['360° virtual tour','۳۶۰° ورچوئل زیارت'],read:['Read and recite','پڑھیں'],ap:['Approximate position','اندازاً مقام'],whole:['Whole map','پورا نقشہ'],full:['Larger map','بڑا نقشہ'],small:['Close map','نقشہ بند کریں'],
 about3:['A pin marked approximate shows the area and not the exact spot. Map streets by OpenStreetMap, coastline by Natural Earth. The large map is drawn without political borders. The 360° tours open on other websites.','جس نشان پر اندازاً لکھا ہے وہ علاقہ بتاتا ہے، عین جگہ نہیں۔ گلیوں کا نقشہ OpenStreetMap اور ساحلی خط Natural Earth سے ہے۔ بڑے نقشے میں سیاسی سرحدیں نہیں بنائی گئیں۔ ۳۶۰° زیارت دوسری ویب سائٹوں پر کھلتی ہے۔'],
 namesH:['The martyrs by name','شہداء کے نام'],fam:['From the family of the Prophet','اہلِ بیتؑ اور بنی ہاشم'],comp:['The companions','اصحابِ امام حسینؑ'],
 namesN:['These names are in Ziyarat al-Shuhada, recorded in Bihar al-Anwar, vol. 101, and printed in Ansar al-Husayn by Shaykh Muhammad Mahdi Shams al-Din. Other sources differ in some names and in the number. Not all lie in this grave: Hazrat Abbas, Habib and Hurr have their own shrines, and Qays ibn Musahhar was martyred earlier, in Kufa.','یہ نام زیارتِ شہداء میں ہیں، جو بحار الانوار جلد ۱۰۱ میں درج ہے اور شیخ محمد مہدی شمس الدین کی کتاب انصار الحسین میں چھپی ہے۔ دوسرے ماخذوں میں بعض ناموں اور تعداد کا فرق ہے۔ سب اس قبر میں نہیں ہیں: حضرت عباسؑ، حضرت حبیبؑ اور حضرت حرؑ کے الگ روضے ہیں، اور قیس بن مسہر اس سے پہلے کوفہ میں شہید ہوئے۔'],
 sn:['From Ziyarat al-Shuhada, Bihar al-Anwar, vol. 101. The printed source has no vowel marks.','زیارتِ شہداء سے، بحار الانوار جلد ۱۰۱۔ اصل ماخذ میں اعراب نہیں ہیں۔'],aboutH:['About this album','اس البم کے بارے میں'],
 about1:['The Arabic texts are excerpts from Mafatih al-Jinan of Shaykh Abbas Qummi and from the Quran, unless the page names another source. The English and Urdu give the meaning. The histories are told as the Shia of the Ahl al-Bayt tell them, from well-known narrations. Please check rulings and details with a scholar.','عربی متن شیخ عباس قمی کی مفاتیح الجنان اور قرآنِ کریم سے منتخب حصے ہیں، سوائے اس کے جہاں کوئی اور ماخذ لکھا ہو۔ اردو اور انگریزی میں ان کا مفہوم ہے۔ تاریخ اسی طرح بیان کی گئی ہے جیسے شیعانِ اہلِ بیتؑ مشہور روایات کی روشنی میں بیان کرتے ہیں۔ احکام اور تفصیلات کسی عالم سے پوچھیں۔'],
 about2:['Before you travel, check visas, safety and which places are open.','سفر سے پہلے ویزا، حفاظت اور مقامات کے کھلے ہونے کی معلومات ضرور لیں۔'],
 prev:['Previous','پچھلا'],next:['Next','اگلا'],close:['Close','بند کریں'],big:['Larger text','بڑا متن'],photo:['Photo','تصویر'],
 sm:['Excerpt from Mafatih al-Jinan, Shaykh Abbas Qummi','مفاتیح الجنان، شیخ عباس قمی سے منتخب حصہ'],sq:['The Holy Quran','قرآنِ کریم'],sz:['Excerpt. Text as shared on the Al-Kafeel forum of the shrine of Hazrat Abbas (AS)','منتخب حصہ۔ متن: روضۂ حضرت عباسؑ کا الکفیل فورم'],
 nm:['Mafatih gives no separate ziyarat for this place. These lines are from the ziyarat of Hazrat Masuma (SA), and their wording also fits a daughter of the Imams.','مفاتیح میں اس مقام کی الگ زیارت نہیں ہے۔ یہ جملے حضرت معصومہؑ کی زیارت سے ہیں، اور ان کے الفاظ اہلِ بیتؑ کی دوسری بیٹیوں کے لیے بھی موزوں ہیں۔'],nu:['These lines are taken from a longer ziyarat in the same book.','یہ جملہ اسی کتاب کی ایک طویل زیارت سے لیا گیا ہے۔'],
 rec:['Recitation and text','تلاوت اور متن']}
const LANDS=[['sa','Saudi Arabia','سعودی عرب'],['kb','Karbala','کربلا'],['iq','Najaf, Kufa, Baghdad, Samarra','نجف، کوفہ، بغداد، سامرہ'],['ir','Iran','ایران'],['sy','Syria','شام'],['ot','Palestine, Egypt, Jordan, Lebanon','فلسطین، مصر، اردن، لبنان'],['in','India, Pakistan, Afghanistan','ہندوستان، پاکستان، افغانستان']]
const t=k=>UI[k][lang], el=(n,c,x)=>{const e=document.createElement(n);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
// photographs from Wikimedia Commons, by their direct address, with a second server to fall back on
const photo=(g,w,host='thumb')=>{const f=encodeURIComponent(g.f),b=`https://${host}.wikimedia.org/wikipedia/commons/`;return g.s||(g.w&&g.w<=w?`https://upload.wikimedia.org/wikipedia/commons/${g.d}/${f}`:`${b}thumb/${g.d}/${f}/${w}px-${f}`)}
// Wikimedia refuses pictures when too many are asked for at once, so a refused picture is asked for again, a little later each time
const WAITS=[900,2600,6000,12000,24000]
function show(img,g,w,alt){ let n=0; clearTimeout(img._t); img.className=''; img.alt=alt||''; if(!g){img.className='off';img.removeAttribute('src');img.onerror=null;return}
  const key=img._k=g.f+w; img.onload=()=>img.className=''; img.onerror=()=>{ img.className='off'; if(g.s||n>=WAITS.length)return; const at=WAITS[n]*(1+Math.random()*.5); n++; img._t=setTimeout(()=>{ if(img._k===key){ if(n<WAITS.length)img.className=''; img.src=photo(g,w,n%2?'upload':'thumb')+(n>1?'?r='+n:'') } },at) }; img.src=photo(g,w) }
const picture=(img,p,w)=>show(img,p.g,w,p.n[lang])
// phones get smaller photographs
const PHONE=innerWidth<800, CARD=PHONE?330:500
// The map and the recitations are fetched after the album is on the screen
const got={}, need=src=>got[src]??=new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=()=>{delete got[src];s.remove();no()};document.body.append(s)})
let shown=null, asked=null, MAP={draw(){},size(){},hot(){},only(s){shown=s},show(id){asked=id;loadMap()}}
const loadMap=()=>got.map??=(async()=>{ const c=document.createElement('link');c.rel='stylesheet';c.href='leaflet/leaflet.css'; const css=new Promise(r=>{c.onload=c.onerror=r}); document.querySelector('link[href^="style.css"]').before(c)
  await Promise.all([css,need('leaflet/leaflet.js'),need('land.js?v=2')]); await need('map.js?v=4'); MAP=ALBUM_MAP; MAP.only(shown); MAP.draw(); if(asked)MAP.show(asked) })().catch(()=>{delete got.map;setTimeout(loadMap,5000)})
function credit(g){ const s=el('span','cr'),a=el('a','',g.by),b=el('a','',g.l); a.href='https://commons.wikimedia.org/wiki/File:'+encodeURIComponent(g.f); b.href=g.u; for(const x of [a,b]){x.target='_blank';x.rel='noopener'} s.append(t('photo')+': ',a,', ',b); return s }
function home(){
  document.documentElement.lang=lang?'ur':'en'; document.documentElement.dir=lang?'rtl':'ltr'; document.title=t('title')+' | '+t('back')
  document.querySelectorAll('[data-t]').forEach(e=>e.textContent=t(e.dataset.t)); $('lang').textContent=lang?'English':'اردو'; $('lang').lang=lang?'en':'ur'
  $('q').placeholder=t('find'); $('q').setAttribute('aria-label',t('find')); $('none').textContent=t('none'); $('whole').textContent=t('whole'); $('full').textContent=t($('mapBox').classList.contains('big')?'small':'full')
  $('count').textContent=lang?`${PLACES.length} مقامات تاریخ اور دعاؤں کے ساتھ، اور ${MORE.length} مزید مقامات`:`${PLACES.length} places with history and prayers, and ${MORE.length} more`
  $('lands').replaceChildren(...[['all',...UI.all],['mas',...UI.mas],...LANDS].map(l=>{const b=el('button','',l[1+lang]);b.type='button';b.dataset.c=l[0];b.onclick=()=>{land=l[0];filter(true);const y=$('tools').offsetTop;if(scrollY>y)scrollTo({top:y,behavior:'instant'})};return b}))
  $('album').replaceChildren(...LANDS.map(l=>{ const s=el('section','land'),g=el('div','prints'); s.dataset.c=l[0]; s.append(el('h2','',l[1+lang]),g)
    PLACES.forEach((p,i)=>{ if(p.c!==l[0])return; const box=el('div','print'),b=el('button','open'),d=el('div','pic'),m=el('img'),k=pinBtn(p.id); b.type='button'; m.loading='lazy'; m.decoding='async'; motif(d,p); picture(m,p,CARD); m.alt=''; d.append(m); b.append(d,el('b','',p.n[lang]),el('small','',p.w[lang])); b.onclick=()=>{location.hash=p.id}
      box.dataset.id=p.id; box.onmouseenter=()=>MAP.hot(p.id); box.onmouseleave=()=>MAP.hot(); box.append(b,k); g.append(box) })
    const h=el('h3','mh',t('more')), u=el('div','prints mores'); MORE.forEach((m,i)=>{ if(m[0]!==l[0])return; const box=el('div','print more'),b=el('button','open'),d=el('div','pic'),x=el('img'),id='m'+i; b.type='button'; x.loading='lazy'; x.decoding='async'; motif(d,{ic:m[8]?'':MIC[i]||'gate'}); show(x,m[8],CARD); d.append(x); b.append(d,el('b','',m[1+lang]),el('span','say',m[3+lang])); b.onclick=()=>toMap(id); box.dataset.id=id; box.onmouseenter=()=>MAP.hot(id); box.onmouseleave=()=>MAP.hot(); box.append(b,pinBtn(id)); if(m[8])box.append(credit(m[8])); u.append(box) }); s.append(h,u); return s }))
  MAP.draw(); filter() }
const MIC={}
const PIN='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21.5C7.6 16.6 5 13 5 9.6a7 7 0 0 1 14 0c0 3.4-2.6 7-7 11.9z"/><circle cx="12" cy="9.6" r="2.4"/></svg>'
function pinBtn(id){ const b=el('button','pin'); b.type='button'; b.innerHTML=PIN; b.setAttribute('aria-label',t('show')); b.title=t('show'); b.onclick=()=>toMap(id); return b }
function toMap(id){ if($('page').open)$('page').close(); if(innerWidth<900)$('mapBox').scrollIntoView({block:'center',behavior:'instant'}); MAP.show(id) }
// line drawings for places that have no free photograph
const DRAW={pool:'M10 60q8-7 16 0t16 0 16 0 16 0 16 0M10 72q8-7 16 0t16 0 16 0 16 0 16 0M30 48c4-16 36-16 40 0M50 36V18m0 0c-7-5-14-3-17 3m17-3c7-5 14-3 17 3m-17-3c-3-6-9-8-14-6m14 6c3-6 9-8 14-6',doors:'M12 82V44a9 9 0 0 1 18 0v38M32 82V34a9 9 0 0 1 18 0v48M52 82V34a9 9 0 0 1 18 0v48M72 82V44a9 9 0 0 1 18 0v38M6 82h90',tulip:'M50 84V52M50 52c-16-2-19-18-15-32 6 3 10 8 15 14 5-6 9-11 15-14 4 14 1 30-15 32zM50 76c-10 0-17-6-19-15 10 0 17 5 19 15zm0 0c10 0 17-6 19-15-10 0-17 5-19 15z',gate:'M18 84V32h64v52M32 84V58c0-12 9-18 18-24 9 6 18 12 18 24v26M12 84h76M24 32V20h52v12M44 20c0-6 3-8 6-12 3 4 6 6 6 12',hill:'M6 80c20-2 26-22 44-22s24 20 44 22M38 58V38c0-8 6-11 12-16 6 5 12 8 12 16v20M50 22v-9M44 58V46a6 6 0 0 1 12 0v12',tents:'M50 26 20 80h60zM50 26v-14l10 4-10 4M50 48 41 80M50 48l9 32M20 80H6l16-26 7 10M80 80h14L78 54l-7 10',star:'M50 12l11 27 27 11-27 11-11 27-11-27-27-11 27-11zM23 23h54v54H23z'}
function motif(d,p){ d.querySelector('svg')?.remove(); if(p.ic)d.insertAdjacentHTML('afterbegin',`<svg viewBox="0 0 100 100" aria-hidden="true"><path d="${DRAW[p.ic]}"/></svg>`); d.classList.toggle('drawn',!!p.ic) }
const MAS=['nabawi','baqi','najaf','karbala','kazmain','samarra','sardab','mashhad'], norm=s=>s.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f\u0610-\u061a\u064b-\u065f\u0670]/g,'').replace(/[أإآ]/g,'ا').replace(/ة|ۃ/g,'ہ').replace(/ي|ى/g,'ی').replace(/ك/g,'ک').replace(/['’`-]/g,'').replace(/ou|oo/g,'u').replace(/ee/g,'i')
let land='all'; const HAY={}
PLACES.forEach(p=>HAY[p.id]=norm([p.id,...p.n,...p.w,...(p.names?MARTYRS.flat(2):[])].join(' '))); MORE.forEach((m,i)=>HAY['m'+i]=norm(m.slice(1,5).join(' ')))
function filter(move){ const q=norm($('q').value).split(/\s+/).filter(Boolean), ok=new Set()
  const hit=(id,c)=>(land==='all'||land===c||(land==='mas'&&MAS.includes(id)))&&q.every(w=>HAY[id].includes(w))&&ok.add(id)
  PLACES.forEach(p=>hit(p.id,p.c)); MORE.forEach((m,i)=>hit('m'+i,m[0]))
  document.querySelectorAll('.print').forEach(e=>e.hidden=!ok.has(e.dataset.id))
  document.querySelectorAll('.land').forEach(s=>{ const m=!!s.querySelector('.print.more:not([hidden])'); s.querySelector('.mh').hidden=!m; s.hidden=!m&&!s.querySelector('.print:not(.more):not([hidden])') })
  $('none').hidden=ok.size>0; document.querySelectorAll('#lands button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.c===land)); MAP.only(ok,move) }
$('q').oninput=()=>{ if($('q').value)land='all'; filter(true) }
$('whole').onclick=()=>{ land='all'; $('q').value=''; filter(true) }
$('full').onclick=()=>{ const on=$('mapBox').classList.toggle('big'); $('full').setAttribute('aria-pressed',on); $('full').textContent=t(on?'small':'full'); document.body.classList.toggle('still',on); MAP.size() }
const wayTo=(la,lo,ap,name)=>'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(ap?name:la+','+lo)
function open_(i,k=0){ at=i; tab=k; const p=PLACES[i], D=$('page'); $('pos').textContent=`${i+1} / ${PLACES.length}`
  for(const [id,s] of [['prev','‹'],['next','›']]){$(id).textContent=lang?(s==='‹'?'›':'‹'):s;$(id).setAttribute('aria-label',t(id));$(id).title=t(id)} $('close').setAttribute('aria-label',t('close')); $('big').setAttribute('aria-label',t('big')); $('big').title=t('big')
  const shots=[p.g,...(p.gs||[])].filter(Boolean), im=D.querySelector('figure img'), c=D.querySelector('figcaption'), strip=$('strip'); let sh=0
  const pick=n=>{ sh=(n+shots.length)%shots.length; const g=shots[sh]; im.parentNode.style.backgroundImage=g===p.g?`url("${photo(g,CARD)}")`:''; im.parentNode.style.backgroundSize=g===p.g?'cover':''; show(im,g,960,g.cap?.[lang]||p.n[lang]); c.replaceChildren(); if(g.cap)c.append(el('b','',g.cap[lang])); c.append(credit(g)); [...strip.children].forEach((x,i)=>x.setAttribute('aria-pressed',i===sh)) }
  strip.hidden=shots.length<2; $('more1').hidden=$('more0').hidden=shots.length<2; strip.replaceChildren(...(shots.length<2?[]:shots.map((g,i)=>{const b=el('button'),x=el('img');b.type='button';b.setAttribute('aria-label',g.cap?.[lang]||`${t('photo')} ${i+1}`);show(x,g,250);b.append(x);b.onclick=()=>pick(i);return b})))
  $('more0').onclick=()=>pick(sh-1); $('more1').onclick=()=>pick(sh+1); $('more0').setAttribute('aria-label',t('photo')+' ‹'); $('more1').setAttribute('aria-label',t('photo')+' ›')
  if(shots.length)pick(0); else{im.parentNode.style.backgroundImage='';show(im);c.replaceChildren()}
  $('tour').hidden=!p.vt; if(p.vt){$('tour').href=p.vt;$('tour').textContent=t('tour')}
  $('pName').textContent=p.n[lang]; $('pWhere').textContent=p.w[lang]; $('pHist').textContent=p.h[lang]; motif(D.querySelector('figure .pic'),p)
  $('onMap').innerHTML=PIN; $('onMap').append(t('show')); $('onMap').onclick=()=>toMap(p.id); $('route').textContent=t('dir'); $('route').href=wayTo(...p.at,p.ap,p.n[0]+', '+p.w[0])
  $('names').replaceChildren(); if(p.names){ $('names').append(el('h3','',t('namesH'))); MARTYRS.forEach((L,i)=>{const o=el('ol');L.forEach(n=>o.append(el('li','',n[lang])));$('names').append(el('h4','',`${t(i?'comp':'fam')} (${L.length})`),o)}); $('names').append(el('p','src',t('namesN'))) }
  $('tabs').hidden=p.pr.length<2; $('tabs').replaceChildren(...p.pr.map((x,j)=>{const b=el('button','',x.t[lang]);b.type='button';b.setAttribute('aria-pressed',j===k);b.onclick=()=>{tab=j;[...$('tabs').children].forEach((y,n)=>y.setAttribute('aria-pressed',n===j));prayer(p.pr[j])};return b}))
  prayer(p.pr[k]); if(!D.open)D.showModal(); D.querySelector('.text').scrollTop=0; D.querySelector('article').scrollTop=0 }
function prayer(x){ const box=$('prayer'); box.querySelector('audio')?.pause(); box.replaceChildren(el('h3','',x.t[lang])); if(x.i!=null&&typeof imamZiyarat==='undefined'){ const m=box.firstChild; box.append(el('p','',t('wait'))); need('../studies/ziyarat.js').then(()=>{if(m.isConnected)prayer(x)},()=>{if(m.isConnected)m.nextSibling.textContent=t('fail')}); return }
  const z=x.i!=null?imamZiyarat[x.i]:null, rows=z?z.rows:x.r, lines=[]
  if(z?.audio){ const a=el('audio'); a.controls=true; a.preload='none'; a.src=z.audio; a.onerror=()=>a.remove(); a.ontimeupdate=()=>{ if(z.until&&a.currentTime>=z.until){a.pause();a.currentTime=0} let n=-1; rows.forEach((r,i)=>{if(r[3]!=null&&r[3]<=a.currentTime)n=i}); lines.forEach((l,i)=>l.classList.toggle('on',i===n&&!a.paused)) }; box.append(a) }
  rows.forEach(r=>{ const d=el('div','ln'),a=el('p','ar',r[0]); a.lang='ar'; a.dir='rtl'; d.append(a,el('p','',r[1+lang])); lines.push(d); box.append(d) })
  const s=el('p','src'); if(z){ const a=el('a','',z.label); a.href=z.href; a.target='_blank'; a.rel='noopener'; s.append(t('rec')+': ',a) } else s.textContent=(x.n?t('n'+x.n)+' ':'')+t('s'+x.s)+(x.s==='q'?' · '+x.r.map(r=>r[3]).join(', '):''); box.append(s) }
const route=()=>{ const i=PLACES.findIndex(p=>'#'+p.id===location.hash); if(i>=0)open_(i); else if($('page').open)$('page').close() }
const go=d=>{ location.replace('#'+PLACES[(at+d+PLACES.length)%PLACES.length].id) }
$('prev').onclick=()=>go(-1); $('next').onclick=()=>go(1); $('close').onclick=()=>$('page').close()
$('page').onclose=()=>{ $('prayer').querySelector('audio')?.pause(); if(location.hash)history.replaceState(null,'',location.pathname+location.search) }
$('page').onclick=e=>{ if(e.target===$('page'))$('page').close() }
$('page').onkeydown=e=>{ if(e.target.matches('audio'))return; const f=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0; if(f)go(lang?-f:f) }
$('big').onclick=()=>{ const on=$('page').classList.toggle('large'); $('big').setAttribute('aria-pressed',on); store.set('ziyarat-large',on?'1':'') }
if(store.get('ziyarat-large')){$('page').classList.add('large');$('big').setAttribute('aria-pressed','true')}
$('lang').onclick=()=>{ lang=lang?0:1; store.set(KEY,lang?'ur':'en'); home() }
addEventListener('hashchange',route); home(); route()
requestAnimationFrame(()=>setTimeout(loadMap,PHONE?700:60))
