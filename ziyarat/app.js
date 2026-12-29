const $=id=>document.getElementById(id), KEY='jameatul-batool-language'
const store={get:k=>{try{return localStorage.getItem(k)}catch{return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch{}}}
let lang=store.get(KEY)==='ur'?1:0, at=-1, tab=0
const UI={back:['Jameatul Batool','جامعۃ البتول'],title:['Ziyarat Album','البمِ زیارات'],sub:['The places Shia Muslims love to visit. Open a picture to read its history and recite its ziyarat or dua.','وہ مقامات جن کی زیارت کی شیعہ مسلمان آرزو کرتے ہیں۔ تصویر کھول کر تاریخ پڑھیں اور وہاں کی زیارت یا دعا پڑھیں۔'],
 more:['More places of ziyarat','مزید زیارت گاہیں'],aboutH:['About this album','اس البم کے بارے میں'],
 about1:['The Arabic texts are excerpts from Mafatih al-Jinan of Shaykh Abbas Qummi and from the Quran, unless the page names another source. The English and Urdu give the meaning. The histories follow well-known Shia accounts, and say where scholars differ. Please check rulings and details with a scholar.','عربی متن شیخ عباس قمی کی مفاتیح الجنان اور قرآنِ کریم سے منتخب حصے ہیں، سوائے اس کے جہاں کوئی اور ماخذ لکھا ہو۔ اردو اور انگریزی میں ان کا مفہوم ہے۔ تاریخ مشہور شیعہ روایات کے مطابق ہے، اور جہاں علماء میں اختلاف ہے وہ لکھ دیا گیا ہے۔ احکام اور تفصیلات کسی عالم سے پوچھیں۔'],
 about2:['Before you travel, check visas, safety and which places are open.','سفر سے پہلے ویزا، حفاظت اور مقامات کے کھلے ہونے کی معلومات ضرور لیں۔'],
 prev:['Previous','پچھلا'],next:['Next','اگلا'],close:['Close','بند کریں'],big:['Larger text','بڑا متن'],photo:['Photo','تصویر'],
 sm:['Excerpt from Mafatih al-Jinan, Shaykh Abbas Qummi','مفاتیح الجنان، شیخ عباس قمی سے منتخب حصہ'],sq:['The Holy Quran','قرآنِ کریم'],sz:['Excerpt. Text as shared on the Al-Kafeel forum of the shrine of Hazrat Abbas (AS)','منتخب حصہ۔ متن: روضۂ حضرت عباسؑ کا الکفیل فورم'],
 nm:['Mafatih gives no separate ziyarat for this place. These lines are from the ziyarat of Hazrat Masuma (SA), and their wording also fits a daughter of the Imams.','مفاتیح میں اس مقام کی الگ زیارت نہیں ہے۔ یہ جملے حضرت معصومہؑ کی زیارت سے ہیں، اور ان کے الفاظ اہلِ بیتؑ کی دوسری بیٹیوں کے لیے بھی موزوں ہیں۔'],nu:['These lines are taken from a longer ziyarat in the same book.','یہ جملہ اسی کتاب کی ایک طویل زیارت سے لیا گیا ہے۔'],
 rec:['Recitation and text','تلاوت اور متن']}
const LANDS=[['sa','Saudi Arabia','سعودی عرب'],['iq','Iraq','عراق'],['ir','Iran','ایران'],['sy','Syria','شام'],['ot','Palestine and Egypt','فلسطین اور مصر'],['in','India and Pakistan','ہندوستان اور پاکستان']]
const t=k=>UI[k][lang], el=(n,c,x)=>{const e=document.createElement(n);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
// photographs from Wikimedia Commons, by their direct address, with a second server to fall back on
const photo=(p,w,host='thumb')=>{const f=encodeURIComponent(p.g.f);return p.g.s||`https://${host}.wikimedia.org/wikipedia/commons/thumb/${p.g.d}/${f}/${w}px-${f}`}
function picture(img,p,w){ img.className=''; img.onerror=()=>{ if(p.g&&!p.g.s&&!img.dataset.again){img.dataset.again=1;setTimeout(()=>img.src=photo(p,w,'upload'),600)} else img.className='off' }; delete img.dataset.again
  if(p.g){img.alt=p.n[lang];img.src=photo(p,w)}else{img.className='off';img.removeAttribute('src');img.alt=''} }
function home(){
  document.documentElement.lang=lang?'ur':'en'; document.documentElement.dir=lang?'rtl':'ltr'; document.title=t('title')+' | '+t('back')
  document.querySelectorAll('[data-t]').forEach(e=>e.textContent=t(e.dataset.t)); $('lang').textContent=lang?'English':'اردو'; $('lang').lang=lang?'en':'ur'
  $('lands').replaceChildren(...LANDS.map(l=>{const a=el('a','',l[1+lang]);a.href='#land-'+l[0];a.onclick=e=>{e.preventDefault();$('land-'+l[0]).scrollIntoView()};return a}))
  $('album').replaceChildren(...LANDS.map(l=>{ const s=el('section','land'),g=el('div','prints'); s.id='land-'+l[0]; s.append(el('h2','',l[1+lang]),g)
    PLACES.forEach((p,i)=>{ if(p.c!==l[0])return; const b=el('button','print'),d=el('div','pic'),m=el('img'); b.type='button'; m.loading='lazy'; m.decoding='async'; picture(m,p,500); m.alt=''; d.append(m); b.append(d,el('b','',p.n[lang]),el('small','',p.w[lang])); b.onclick=()=>{location.hash=p.id}; g.append(b) }); return s }))
  $('more').querySelector('ul').replaceChildren(...MORE.map(m=>{const li=el('li');li.append(el('b','',m[lang]),document.createTextNode(m[2+lang]));return li}))
}
function open_(i,k=0){ at=i; tab=k; const p=PLACES[i], D=$('page'); $('pos').textContent=`${i+1} / ${PLACES.length}`
  for(const [id,s] of [['prev','‹'],['next','›']]){$(id).textContent=lang?(s==='‹'?'›':'‹'):s;$(id).setAttribute('aria-label',t(id));$(id).title=t(id)} $('close').setAttribute('aria-label',t('close')); $('big').setAttribute('aria-label',t('big')); $('big').title=t('big')
  picture(D.querySelector('figure img'),p,960); const c=D.querySelector('figcaption'); c.replaceChildren(); if(p.g){ const a=el('a','',p.g.by),b=el('a','',p.g.l); a.href='https://commons.wikimedia.org/wiki/File:'+encodeURIComponent(p.g.f); b.href=p.g.u; for(const x of [a,b]){x.target='_blank';x.rel='noopener';x.style.color='inherit'} c.append(t('photo')+': ',a,', Wikimedia Commons, ',b) }
  $('pName').textContent=p.n[lang]; $('pWhere').textContent=p.w[lang]; $('pHist').textContent=p.h[lang]
  $('tabs').hidden=p.pr.length<2; $('tabs').replaceChildren(...p.pr.map((x,j)=>{const b=el('button','',x.t[lang]);b.type='button';b.setAttribute('aria-pressed',j===k);b.onclick=()=>{tab=j;[...$('tabs').children].forEach((y,n)=>y.setAttribute('aria-pressed',n===j));prayer(p.pr[j])};return b}))
  prayer(p.pr[k]); if(!D.open)D.showModal(); D.querySelector('.text').scrollTop=0; D.querySelector('article').scrollTop=0 }
function prayer(x){ const box=$('prayer'); box.querySelector('audio')?.pause(); box.replaceChildren(el('h3','',x.t[lang])); const z=x.i!=null?imamZiyarat[x.i]:null, rows=z?z.rows:x.r, lines=[]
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
