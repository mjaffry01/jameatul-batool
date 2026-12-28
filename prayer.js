(() => {
'use strict'
const root = document.getElementById('prayer')
const el = id => document.getElementById('pr-' + id)
const text = (id, value) => { el(id).textContent = value }
const ur = () => document.documentElement.lang === 'ur'
const t = (en,urdu) => ur() ? urdu : en
const api = 'https://api.aladhan.com/v1/'
const day = 86400000
const defaultPlace = { name:'Hyderabad, India', lat:17.39, lon:78.49, zone:'Asia/Kolkata' }
const places = [defaultPlace,
 {name:'Lucknow, India',lat:26.84,lon:80.92,zone:'Asia/Kolkata'},
 {name:'Mumbai, India',lat:19.08,lon:72.88,zone:'Asia/Kolkata'},
 {name:'Karachi, Pakistan',lat:24.86,lon:67.01,zone:'Asia/Karachi'}]
let place=defaultPlace, offset=0, selected, today, heading=null, bearing=null
let active=false, loading=false, revision=0, manual=false, lookup=0, clock, compassTimer, sensor=false
const records=new Map(), months=new Map()
const umm=new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn',{year:'numeric',month:'numeric',day:'numeric',timeZone:'UTC'})
const monthNames=[
 'Muharram|محرم','Safar|صفر','Rabi al-Awwal|ربیع الاول','Rabi al-Thani|ربیع الثانی',
 'Jumada al-Ula|جمادی الاولیٰ','Jumada al-Thani|جمادی الثانی','Rajab|رجب','Sha’ban|شعبان',
 'Ramadan|رمضان','Shawwal|شوال','Dhu al-Qa’dah|ذی القعدہ','Dhu al-Hijjah|ذی الحجہ']
const times=[
 ['Fajr','فجر'],['Sunrise','طلوع آفتاب',true],['Dhuhr','ظہر'],['Asr','عصر'],
 ['Sunset','غروب آفتاب',true],['Maghrib','مغرب'],['Isha','عشاء'],['Midnight','نصف شب',true]]
const cityName=()=>place.device ? t('Current location','موجودہ مقام') : place===defaultPlace ? t('Hyderabad, India','حیدرآباد، بھارت') : place.name
const parts=(fmt,date)=>Object.fromEntries(fmt.formatToParts(date).map(p=>[p.type,p.value]))
function current(){
 const p=parts(new Intl.DateTimeFormat('en-GB',{timeZone:place.zone,year:'numeric',month:'numeric',day:'numeric',hour:'numeric',minute:'numeric',hourCycle:'h23'}),new Date())
 return {stamp:Date.UTC(+p.year,+p.month-1,+p.day),minutes:+p.hour*60 + +p.minute}
}
function greg(stamp,options) {
 return new Intl.DateTimeFormat(t('en-GB','ur-PK'),{timeZone:'UTC',...options}).format(stamp)
}
// Hijri labels may move with a local sighting. The solar timetable never moves.
function hijri(stamp) {
 const base=stamp+offset*day
 const h=records.get(base)?.hijri || parts(umm,base)
 const m=Number(h.month), d=Number(h.day), y=Number(h.year)
 return {m,d,y,label:t(...monthNames[m-1].split('|'))+' '+y+t(' AH',' ھ')}
}
function grid(){
 const h=hijri(selected)
 const first=selected-(h.d-1)*day
 text('month',h.label)
 const box=el('days')
 box.replaceChildren()
 for(const pair of ['Su|اتوار','Mo|پیر','Tu|منگل','We|بدھ','Th|جمعرات','Fr|جمعہ','Sa|ہفتہ']){
  const item=document.createElement('span')
  item.textContent=t(...pair.split('|'));box.append(item)
 }
 for(let i=0;i<new Date(first).getUTCDay();i++)box.append(document.createElement('i'))
 for(let i=0;i<30;i++){
  const stamp=first+i*day
  if(i===29 && hijri(stamp).m!==h.m)break
  const b=document.createElement('button'), sub=document.createElement('small')
  b.dataset.stamp=stamp
  b.textContent=i+1
  const date=new Date(stamp).getUTCDate()
  sub.textContent=date===1||!i ? greg(stamp,{day:'numeric',month:'short'}) : date
  b.append(sub)
  b.setAttribute('aria-label',(i+1)+' '+h.label+' · '+greg(stamp,{day:'numeric',month:'long',year:'numeric'}))
  b.setAttribute('aria-pressed',stamp===selected)
  if(stamp===today)b.setAttribute('aria-current','date')
  box.append(b)
 }
}
function updateTimes(){
 const h=hijri(selected)
 text('date',h.d+' '+h.label)
 text('gdate',greg(selected,{weekday:'short',day:'numeric',month:'short',year:'numeric'})+' · '+place.zone.replaceAll('_',' '))
 const record=records.get(selected)
 const values=record?.times || {}
 el('rows').replaceChildren()
 const now=current()
 let next=false,missing=false
 for(const [key,name,soft] of times){
  const row=document.createElement('div'), label=document.createElement('span'), value=document.createElement('bdi')
  row.className='pr-line'+(soft?' pr-soft':'')
  label.textContent=t(key,name)
  const time=/^([01]\d|2[0-3]):([0-5]\d)/.exec(values[key]||'')
  if(time){
   const hh=+time[1],mm=time[2]
   value.textContent=(hh%12||12)+':'+mm+(hh>=12?' PM':' AM')
   if(!soft && selected===now.stamp && !next && hh*60+Number(mm)>now.minutes){
    next=true
    const tag=document.createElement('small')
    tag.textContent=t('Next','اگلی نماز')
    label.append(tag);row.classList.add('pr-up')
   }
  }else{value.textContent='—';missing=true}
  row.append(label,value);el('rows').append(row)
 }
 const failed=!record&&!loading
 text('message',failed?t('Timetable unavailable. Check your connection or choose another city.','اوقات دستیاب نہیں۔ انٹرنیٹ جانچیں یا دوسرا شہر منتخب کریں۔'):
  !record?t('Loading times…','اوقات حاصل کیے جا رہے ہیں…'):
  missing?t('Some times are unavailable. Please consult your local centre.','کچھ اوقات دستیاب نہیں۔ مقامی مرکز سے رجوع کریں۔'):
  Math.abs(place.lat)>=48?t('At high latitudes, confirm twilight times locally.','بلند عرض البلد پر صبح اور شام کے اوقات کی مقامی تصدیق کریں۔'):'')
 el('retry').hidden=!failed
}
async function json(url){
 const controller=new AbortController()
 const timeout=setTimeout(()=>controller.abort(),12000)
 try{
  const response=await fetch(url,{signal:controller.signal,credentials:'omit',referrerPolicy:'no-referrer'})
  if(!response.ok)throw Error('No response')
  return await response.json()
 }finally{clearTimeout(timeout)}
}
function month(stamp){
 const date=new Date(stamp)
 const path='calendar/'+date.getUTCFullYear()+'/'+(date.getUTCMonth()+1)
 if(months.has(path))return months.get(path)
 const here=place
 const params=new URLSearchParams({latitude:here.lat,longitude:here.lon,method:0,midnightMode:1,calendarMethod:'UAQ'})
 const task=json(api+path+'?'+params).then(({data})=>{
  if(place!==here)return
  if(!Array.isArray(data)||data.length<28)throw Error('Incomplete timetable')
  const entries=data.map(({date,meta,timings})=>{
   if(meta.method.id!==0 || meta.midnightMode!=='JAFARI')throw Error('Wrong calculation method')
   const g=date.gregorian,h=date.hijri
   const key=Date.UTC(+g.year,g.month.number-1,+g.day)
   if(!Number.isFinite(key)||!timings||!h.month.number||!h.day)throw Error('Invalid date')
   return [key,{times:timings,hijri:{day:h.day,month:h.month.number,year:h.year}}]
  })
  const zone=data[0].meta.timezone
  new Intl.DateTimeFormat('en',{timeZone:zone})
  here.zone=zone
  for(const [k,v] of entries) records.set(k,v)
 }).catch(error=>{if(place===here)months.delete(path);throw error})
 months.set(path,task)
 return task
}
async function showDate(stamp,follow=false){
 const rev=++revision
 selected=stamp;manual=!follow;loading=true
 updateTimes();grid()
 try{
  await month(stamp)
  if(rev!==revision)return
  today=current().stamp
  if(follow && today!==selected)return showDate(today,true)
 }catch{}
 if(rev!==revision)return
 loading=false
 updateTimes()
 // A Hijri month normally spans two Gregorian months, occasionally three.
 const first=selected-(hijri(selected).d-1)*day
 const needed=[first,first+14*day,first+29*day].filter(d=>!records.has(d)&&new Date(d).getUTCMonth()!==new Date(selected).getUTCMonth())
 if(needed.length)await Promise.allSettled(needed.map(month))
 if(rev===revision){
  const focused=el('days').contains(document.activeElement)
  grid()
  if(focused)el('days').querySelector('[aria-pressed=true]')?.focus({preventScroll:true})
 }
}
function selectPlace(location){
 place={...location}
 if(location===defaultPlace)place=defaultPlace
 records.clear();months.clear();stopSensor()
 today=current().stamp
 el('place').querySelector('bdi').textContent=cityName()
 showDate(today,true)
 const here=place
 bearing=geometricBearing(here);drawCompass()
 if(bearing===null)return
 json(api+'qibla/'+place.lat+'/'+place.lon).then(({data})=>{
  if(place===here && Number.isFinite(data.direction) && Math.abs(delta(data.direction-bearing))<1){
   bearing=data.direction;drawCompass()
  }
 }).catch(()=>{}) // The local great-circle bearing also works without a network.
}
const radians=Math.PI/180
const norm=n=>((n%360)+360)%360
const delta=n=>norm(n+180)-180
function geometricBearing({lat,lon}){
 const a=lat*radians,b=21.4225*radians,d=(39.8262-lon)*radians
 const x=Math.cos(a)*Math.tan(b)-Math.sin(a)*Math.cos(d),y=Math.sin(d)
 return Math.hypot(x,y)<1e-5?null:norm(Math.atan2(y,x)/radians)
}
function dial(){
 const ticks=Array.from({length:72},(_,i)=>'<path transform="rotate('+i*5+')" d="M0 -109v'+(i%9===0?12:i%3===0?8:4)+'"/>').join('')
 const rose=Array.from({length:8},(_,i)=>'<path transform="rotate('+i*45+')" d="M0 -'+(i%2?58:69)+' 10 -10 0 0 -10 -10Z"/>').join('')
 el('face').innerHTML='<svg viewBox="-124 -124 248 248"><circle r="117" stroke="#b89451" fill="#fffdf6"/><circle r="113" fill="none" stroke="#d9c49b"/>'+
  '<g id="pr-card"><g stroke="#648372" stroke-width="1.2">'+ticks+'</g><g fill="#eaf0e8" stroke="#cedbcf">'+rose+'</g>'+
  '<g font-family="Georgia,serif" font-size="15" fill="#194636" text-anchor="middle"><text y="-79" fill="#91601e">N</text><text y="90">S</text><text x="-84" y="5">W</text><text x="84" y="5">E</text></g>'+
  '<g id="pr-arrow"><path fill="#ab8546" d="M0 61 -7 0H7Z"/><path d="M0 -76 12 4 0 -4 -12 4Z" fill="#0f4c3a"/><path d="M0 -76 0 -4 12 4Z" fill="#28805f"/>'+
  '<circle r="13" cy="-97" fill="#fffdf6"/><g transform="translate(0 -97)"><path fill="#103d33" d="M-9 -7 2 -10 10 -6V7L-1 10 -9 6Z"/><path stroke="#e4ba6b" stroke-width="2.5" fill="none" d="M-9 -3 0 0 10 -3"/></g></g></g>'+
  '<circle r="7" fill="#bd9248" stroke="#fffdf6" stroke-width="2"/><circle r="3" fill="#134333"/></svg>'
}
function drawCompass(){
 const valid=bearing!==null
 el('arrow').style.display=valid?'':'none'
 el('arrow').setAttribute('transform','rotate('+(bearing||0)+')')
 el('card').setAttribute('transform','rotate('+(-(heading||0))+')')
 const point=['N','NNE','NE','ENE','E','ESE','SE','SSE','S','SSW','SW','WSW','W','WNW','NW','NNW']
 text('deg',valid?bearing.toFixed(1)+'° '+point[Math.round(bearing/22.5)%16]:'—')
 text('north',valid?t('Clockwise from true north','حقیقی شمال سے گھڑی کی سمت'):t('Direction undefined here','یہاں سمت متعین نہیں ہے'))
 el('sensor').disabled=!valid
 el('sensor').setAttribute('aria-pressed',sensor)
 text('sensor',sensor?t('Stop compass','قطب نما بند کریں'):t('Use phone compass','فون کا قطب نما چلائیں'))
 if(!sensor)text('help',t('Point the N mark north. The green arrow points to the Kaaba.','شمال کا نشان N شمال کی طرف رکھیں۔ سبز تیر کعبے کی سمت دکھاتا ہے۔'))
 else if(heading===null)text('help',t('Hold your phone flat and away from metal.','فون کو ہموار اور دھات سے دور رکھیں۔'))
 else{
  const diff=delta(bearing-heading),degrees=Math.round(Math.abs(diff))+'°'
  text('help',Math.abs(diff)<5?t('Facing Qibla · approximate','قبلہ سامنے ہے · اندازاً'):
   diff>0?t('Turn right about '+degrees,'تقریباً '+degrees+' دائیں مڑیں'):t('Turn left about '+degrees,'تقریباً '+degrees+' بائیں مڑیں'))
 }
}
function orientation(event){
 if(!sensor)return
 let h
 if(Number.isFinite(event.webkitCompassHeading) && event.webkitCompassHeading>=0){
  if(event.webkitCompassAccuracy<0)return
  h=event.webkitCompassHeading
 }else if(event.absolute===true && Number.isFinite(event.alpha))h=360-event.alpha
 else return
 clearTimeout(compassTimer)
 const raw=norm(h+(screen.orientation?.angle??window.orientation??0))
 heading=heading===null?raw:norm(heading+delta(raw-heading)*.35)
 drawCompass()
}
function stopSensor(reason){
 clearTimeout(compassTimer)
 sensor=false;heading=null
 window.removeEventListener('deviceorientationabsolute',orientation)
 window.removeEventListener('deviceorientation',orientation)
 drawCompass()
 if(reason)text('help',reason)
}
el('sensor').onclick=async()=>{
 if(sensor)return stopSensor()
 sensor=true;drawCompass()
 try{
  const permission=window.DeviceOrientationEvent?.requestPermission
  if(permission && await permission.call(window.DeviceOrientationEvent,true)!=='granted')throw Error()
  if(!sensor||!active)return
  window.addEventListener('deviceorientationabsolute',orientation)
  window.addEventListener('deviceorientation',orientation)
  compassTimer=setTimeout(()=>stopSensor(t('No compass signal. Align N with true north manually.','سگنل نہیں ملا۔ N کو حقیقی شمال کی طرف رکھیں۔')),5500)
 }catch{stopSensor(t('Compass access denied. Align N with true north manually.','اجازت نہیں ملی۔ N کو حقیقی شمال کی طرف رکھیں۔'))}
}
function choices(list){
 el('results').replaceChildren()
 for(const item of list){
  const b=document.createElement('button')
  b.dir='auto';b.textContent=item===defaultPlace?t('Hyderabad, India','حیدرآباد، بھارت'):item.name
  b.onclick=()=>{el('dialog').close();selectPlace(item)}
  el('results').append(b)
 }
}
el('place').onclick=()=>{
 text('status','');el('query').value='';choices(places)
 el('dialog').showModal()
}
el('dialog').onclose=()=>{lookup++}
el('close').onclick=()=>el('dialog').close()
el('search').onsubmit=async e=>{
 e.preventDefault()
 const phrase=el('query').value.trim()
 if(phrase.length<2)return
 const id=++lookup
 text('status',t('Searching…','تلاش جاری ہے…'))
 try{
  const params=new URLSearchParams({name:phrase,language:t('en','ur'),count:8})
  const {results=[]}=await json('https://geocoding-api.open-meteo.com/v1/search?'+params)
  if(id!==lookup)return
  const list=results.filter(x=>Number.isFinite(x.latitude)&&Number.isFinite(x.longitude)&&x.timezone).map(x=>({
   name:[...new Set([x.name,x.admin1,x.country].filter(Boolean))].join(', '),lat:+x.latitude.toFixed(2),lon:+x.longitude.toFixed(2),zone:x.timezone
  }))
  text('status',list.length?t('Choose your city','اپنا شہر منتخب کریں'):t('No matches. Try another spelling.','شہر نہیں ملا۔ نام دوبارہ لکھیں۔'))
  choices(list.length?list:places)
 }catch{if(id===lookup)text('status',t('City search unavailable. Try the list below.','تلاش دستیاب نہیں۔ نیچے فہرست سے منتخب کریں۔'))}
}
el('locate').onclick=()=>{
 const id=++lookup
 text('status',t('Finding your location…','مقام تلاش کیا جا رہا ہے…'))
 const fail=()=>{if(id===lookup)text('status',t('Location unavailable. Search for a city below.','مقام معلوم نہیں ہوا۔ نیچے شہر تلاش کریں۔'))}
 if(!navigator.geolocation)return fail()
 navigator.geolocation.getCurrentPosition(({coords})=>{
  if(id!==lookup||!active)return
  el('dialog').close()
  selectPlace({device:true,lat:+coords.latitude.toFixed(2),lon:+coords.longitude.toFixed(2),
   zone:Intl.DateTimeFormat().resolvedOptions().timeZone})
 },fail,{timeout:12000,maximumAge:300000})
}
// Wide screens keep all three tools visible. Smaller screens share one panel.
const compact=matchMedia('(max-width:1000px)')
const tabs=[...root.querySelectorAll('.pr-tabs button')]
let currentTab=0
function selectTab(index,focus=false){
 currentTab=index
 if(compact.matches && index!==1 && sensor)stopSensor()
 tabs.forEach((tab,i)=>{
  const panel=document.getElementById(tab.getAttribute('aria-controls'))
  const chosen=i===index
  panel.hidden=compact.matches&&!chosen
  tab.tabIndex=chosen?0:-1
  tab.setAttribute('aria-selected',chosen)
  if(compact.matches){
   panel.setAttribute('role','tabpanel')
   panel.setAttribute('aria-labelledby',tab.id)
   panel.tabIndex=0
  }else{
   panel.removeAttribute('role')
   panel.removeAttribute('aria-labelledby')
   panel.removeAttribute('tabindex')
  }
 })
 if(compact.matches && focus)tabs[index].focus({preventScroll:true})
}
tabs.forEach((tab,index)=>{
 tab.onclick=()=>selectTab(index)
 tab.onkeydown=e=>{
  const next={ArrowLeft:index+(ur()?1:-1),ArrowRight:index+(ur()?-1:1),Home:0,End:2}[e.key]
  if(typeof next!=='number')return
  e.preventDefault()
  selectTab((next+3)%3,true)
 }
})
compact.addEventListener('change',()=>selectTab(sensor?1:currentTab))
el('days').onclick=e=>{
 const b=e.target.closest('button')
 if(!b)return
 showDate(+b.dataset.stamp)
 if(compact.matches)selectTab(0,true)
}
for(const step of [-1,1])el(step===1?'next':'prev').onclick=()=>{
 const first=selected-(hijri(selected).d-1)*day
 const target=step===1 ? first+30*day : first-day
 showDate(target-(hijri(target).d-1)*day)
}
el('today').onclick=()=>{
 today=current().stamp
 showDate(today,true)
 if(compact.matches)selectTab(0,true)
}
el('retry').onclick=()=>showDate(selected,!manual)
el('offset').onchange=()=>{
 offset=+el('offset').value
 try{localStorage.setItem('jb-hijri-offset',String(offset))}catch{}
 showDate(selected,!manual)
}
function labels(){
 text('title',t('Prayer times & Qibla','اوقات نماز اور قبلہ'))
 text('toT',t('Prayer times','اوقات نماز'))
 text('toQ',t('Qibla','قبلہ'))
 text('toC',t('Calendar','تقویم'))
 text('method',t('Shia Ithna Ashari · Qum','فقہ جعفریہ · قم'))
 text('retry',t('Try again','پھر کوشش کریں'))
 text('qtitle',t('Qibla compass','قبلہ نما'))
 text('ctitle',t('Islamic calendar','ہجری تقویم'))
 text('today',t('Today','آج'))
 el('prev').setAttribute('aria-label',t('Previous Hijri month','پچھلا ہجری مہینہ'))
 el('next').setAttribute('aria-label',t('Next Hijri month','اگلا ہجری مہینہ'))
 root.querySelector('.pr-adjust label').textContent=t('Adjust Hijri date (days)','ہجری تاریخ کی تبدیلی (دن)')
 text('note',t('Small numbers show Gregorian dates. Adjust for your local moon sighting.','چھوٹے اعداد عیسوی تاریخیں ہیں۔ مقامی رویت ہلال کے مطابق تاریخ بدلیں۔'))
 text('where',t('Choose location','مقام منتخب کریں'))
 el('close').setAttribute('aria-label',t('Close','بند کریں'))
 text('locate',t('Use my location','میرا مقام استعمال کریں'))
 text('privacy',t('This sends rounded coordinates to AlAdhan for prayer times and Qibla. City searches go to Open-Meteo.','اوقات اور قبلے کے لیے آپ کے مقام کے تخمینی نقاط الاذان کو بھیجے جاتے ہیں۔ شہر کی تلاش اوپن میٹیو پر ہوتی ہے۔'))
 el('search').querySelector('label').textContent=t('Or search by city','یا شہر تلاش کریں')
 el('search').querySelector('button').textContent=t('Search','تلاش')
 el('place').querySelector('bdi').textContent=cityName()
 el('place').setAttribute('title',t('Change location','مقام بدلیں'))
 const info=el('info'),notes=info.querySelectorAll('p')
 info.querySelector('summary').textContent=t('Calculation method & sources','طریقۂ حساب اور ماخذ')
 notes[0].textContent=t('Estimated local times using the Leva Institute, Qum method. Fajr 16°, Maghrib 4°, Isha 14°, Asr shadow factor 1 and Jaʿfari midnight. Asr and Isha are separate timetable references. For combined prayers, fasting and local differences, follow your marja and local Shia centre.','مقامی اوقات ادارہ لیوا قم کے حساب سے تخمینی ہیں۔ فجر ۱۶°، مغرب ۴°، عشاء ۱۴°، عصر کا سایہ ایک مثل اور نصف شب جعفری ہے۔ عصر اور عشاء الگ اوقات ہیں۔ جمع بین الصلاتین، روزے اور مقامی فرق کے لیے اپنے مرجع اور مقامی شیعہ مرکز کی رہنمائی لیں۔')
 notes[1].textContent=t('Umm al-Qura dates label the daylight portion of each day. The Islamic night begins at sunset. Phone compasses may use magnetic north and can be affected by metal. Check the true bearing independently.','ام القریٰ کی تاریخ دن کے حصے کے لیے ہے۔ اسلامی رات غروب آفتاب سے شروع ہوتی ہے۔ فون مقناطیسی شمال استعمال کر سکتا ہے اور دھات سے متاثر ہوتا ہے۔ حقیقی سمت کی تصدیق کریں۔')
 notes[2].innerHTML='<a href="https://aladhan.com/calculation-methods">AlAdhan</a> · <a href="https://open-meteo.com/en/docs/geocoding-api">Open-Meteo</a> / <a href="https://www.geonames.org/">GeoNames</a> · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>'
}
function tick(){
 if(!active)return
 const now=current()
 if(today!==now.stamp){
  today=now.stamp
  if(!manual)return showDate(today,true)
  grid()
 }
 updateTimes()
}
function route(){
 if(location.hash==='#prayer'){
  if(active)return
  active=true;labels();selectTab(0);selectPlace(place);clock=setInterval(tick,30000)
 }else if(active){
  active=false;revision++;clearInterval(clock);stopSensor()
  if(el('dialog').open)el('dialog').close()
 }
}
try{
 const n=Number(localStorage.getItem('jb-hijri-offset'))
 if(Number.isInteger(n)&&Math.abs(n)<=2)offset=n
}catch{}
el('offset').value=String(offset)
document.getElementById('language').addEventListener('change',()=>{
 if(active){labels();drawCompass();updateTimes();grid()}
})
document.addEventListener('visibilitychange',()=>{
 if(active && document.hidden && sensor)stopSensor()
 if(!document.hidden)tick()
})
window.addEventListener('hashchange',route)
window.addEventListener('online',()=>{if(active&&!records.has(selected))showDate(selected,!manual)})
window.addEventListener('pagehide',()=>{if(sensor)stopSensor()})
dial();route()
})()
