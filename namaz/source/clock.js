// How long the namaz takes, and how much is left.
// Each part has five clocks: w = movement and pauses; a = duas and dhikr; t = explanations; q = Quran recitation; r = real time
// (the countdown and the closing dua). w, a and t follow the namaz slider and q follows the surah slider. plan() must mirror play() and withMe() in main.js.
import { LINES, EXPLAIN } from './content.js'
import { quranUrl, startAt } from './studio.js'
import { WORDS } from './words.js'
import { TIMES } from './times.js'
import { route } from './poses.js'
import { DUAS, lineOf } from './duas.js'
// A four-rakat namaz, from the countdown to the end of the tasbih and sajdah of thanks, lasts 14 minutes at 1x and so 7 minutes
// at 2x, whichever qari and surahs are chosen. The minute of dua comes after that. Pauses and movements are adjusted first,
// then the voice of the duas. The qari's own pace is never changed here.
const FOUR=14*60000
export const GAP=420, COUNT=5, DUA=60000, readTime=s=>1100+s.length*62

const ZERO=()=>({w:0,a:0,t:0,q:0,r:0,n:0})   // n counts the recordings
const LAST=k=>k==='dua'||k==='end'||String(k).startsWith('d:')
export class Clock {
  constructor(S,W,store,changed){ Object.assign(this,{S,W,store,changed}); this.known={}; try{this.known=JSON.parse(store.get('namaz-len'))||{}}catch{} this.parts=[]; this.at=0; this.done=ZERO(); this.kind='w'; this.w=1; this.a=1; this.boost=1; this.gap=Math.min(1,Math.max(.03,+store.get('namaz-gap')||.12)); this.spent=0; this.end=0; this.heardN=0 }
  // real length of a qari's recording, learnt from the recording itself
  learn(url,sec){ if(!(sec>0&&sec<900))return; const ms=Math.round(sec*1000); if(this.known[url]===ms)return; this.known[url]=ms; this.store.set('namaz-len',JSON.stringify(this.known)); this.changed() }
  // one small player measures them one after another: phones allow only a few players on a page
  measure(urls){ this.queue=[...new Set(urls)].filter(u=>!this.known[u]); if(this.probing)return; const a=this.probe||=new Audio(); a.preload='metadata'; this.probing=true; let t=0
    const next=()=>{ clearTimeout(t); const u=this.queue.shift(); if(!u){this.probing=false;a.removeAttribute('src');return} a.onloadedmetadata=()=>{this.learn(u,a.duration);next()}; a.onerror=next; t=setTimeout(next,8000); a.src=u }; next() }
  line(id){ const L=LINES[id],{S}=this
    if(S.mode==='silent')return readTime(L.tr)
    if(!L.q)return (TIMES['ar/'+S.voice]?.[L.clip||id]??0)*10||readTime(L.tr)
    const w=WORDS.husary[L.q]||WORDS.minshawi?.[L.q]
    return (this.known[quranUrl(S.qari,L)]||(w?w[w.length-1][1]+500:readTime(L.tr)*1.7))-startAt(L)*1000 }
  talk(name,text){ return this.S.mode==='silent'?readTime(text):(TIMES[this.S.lang+'/'+this.S.voice]?.[name]??0)*10||readTime(text) }
  // a dua or surah read after the namaz. Hadith al-Kisa lasts 10 minutes and Dua Kumayl 15 at 1x, so their voices are paced to fit.
  clip(id,i,lang='ar'){ const n=`d-${id}-${i}`, v=TIMES[lang+'/'+this.S.voice]?.[n]?this.S.voice:'m'; return {url:`audio/${lang}/${v}/${n}.mp3?4`,ms:(TIMES[lang+'/'+v]?.[n]??0)*10} }
  reading(id){ const D=DUAS[id],lang=D.voices?this.W.kisa:'ar',n=D.n||1,o={w:900,q:0,d:0,pace:1}
    D.l.forEach((x,i)=>{const L=lineOf(x); o.w+=GAP*n; if(L.q&&lang==='ar'){const u=quranUrl(L.from?'husary':this.S.qari,L),w=WORDS.husary[L.q]; const all=this.known[u]||(w?w[w.length-1][1]+500:0); o.q+=n*(all?all-(L.from||0)*1000:1500+L.ar.length*105)} else o.d+=n*(D.own?Math.max(5000,readTime(L.ar)*2):this.clip(id,i,lang).ms||readTime(L.ar)*1.4)})
    if(D.min){ o.pace=Math.min(1.7,Math.max(.7,o.d/Math.max(1,D.min*60000-o.w-o.q))) }
    return o }
  readingTime(id){ const x=this.reading(id),{S}=this; return (x.w+x.d/x.pace)/S.speed+x.q/S.recite }
  plan(steps,withPray,explain,after=[]){
    const {S,W}=this,out=[]; let pose='stand',c
    const part=k=>out.push([k,c=ZERO()]), x=id=>this.talk('x-'+id,EXPLAIN[id][S.lang])
    const move=(to,ms)=>{if(to===pose)return 0;const n=route(pose,to,S.woman).length;pose=to;return ms||(n>1?900+n*620:950)}
    if(explain){ for(const id of ['prep','about-'+S.prayer]){part('x'+id);c.t+=x(id);c.w+=700}
      steps.forEach((s,i)=>{if(s.first){part('x'+i);c.w+=move(s.pose)+900;c.t+=x(s.exp)}}) }
    if(withPray){ part('ready'); c.w+=move('stand');c.t+=x('ready');c.t+=COUNT*1000 }
    steps.forEach((s,i)=>{ part(i)
      const n=route(pose,s.pose,S.woman).length, learn=!withPray&&S.mode==='learn'
      if(withPray){ if(pose!==s.pose&&!pose.endsWith('akbir')&&s.pose!=='takbir')c.w+=500
        const ms=move(s.pose,n>1?1300+n*850:1250); if(!s.during)c.w+=ms+(s.exp==='takbir'||s.exp==='tk'?0:800); if(s.exp.startsWith('niyyah'))c.w+=3500 }
      else { const ms=move(s.pose); if(!s.during)c.w+=ms+250; if(learn&&s.first){c.t+=x(s.exp);c.w+=500} }
      for(let round=1;round<=(withPray?s.rounds||1:1);round++) for(const l of s.lines){ const L=LINES[l.id],k=L.q?'q':'a',ms=this.line(l.id)
        if(l.pose)c.w+=withPray?move(l.pose,1100)*.8:move(l.pose)*.75
        const times=withPray?(s.exp==='zahra'?(L.n||1):(s.exp==='ruku'||s.exp.startsWith('sajdah'))?+W.dhikr:(l.times||1)):s.exp==='zahra'?(L.n||1):Math.min(l.times||1,l.learn||99)
        for(let n=0;n<times;n++){ if(withPray&&l.hush&&n){c.w+=3600;continue}
          c[k]+=ms; c.n++; if(L.named)c.r+=5000
          if(!withPray)c.w+=s.exp==='zahra'?60:260; else if(W.pace==='repeat'&&s.exp!=='zahra'&&times<8)c[k]+=ms*1.1+500; else c.w+=s.exp==='zahra'||times>8?60:650 }
        if(learn&&l.first){c.t+=this.talk('m-'+l.id,L[S.lang]);c.w+=320} }
      if(pose!==s.pose&&s.pose==='sit')c.w+=move('sit')*.8
      c.w+=withPray?(s.exp==='takbir'||s.exp==='tk'?300:s.exp==='qiyam'?1200:1300):(s.lines.length?500:1500) })
    for(const id of after){ const x=this.reading(id); part('d:'+id); c.t+=x.w; c.q+=x.q; c.t+=x.d/x.pace }
    part('dua'); c.w+=move('sitDua')+400; c.t+=x('dua'); c.r+=DUA
    if(withPray){ part('end'); c.w+=move('sit'); c.t+=this.talk('x-accepted',EXPLAIN.accepted[S.lang]); c.r+=2500 }
    return out }
  rate(k){ const {S}=this; return k==='q'?S.recite:k==='r'?1:k==='n'?Infinity:k==='d'?S.speed*(this.pace||1):k==='w'?S.speed*this.w*this.boost:k==='a'?S.speed*this.a*Math.min(1.35,this.boost):S.speed }
  // Every phone needs a moment to load each recording. The namaz measures that moment and paces itself so that it still ends on time.
  start(){ this.boost=1; this.spent=0; this.end=this.left() }
  heard(late){ this.gap+=(Math.min(1.5,Math.max(0,late/1000))-this.gap)*.12; if(++this.heardN%10===0)this.store.set('namaz-gap',this.gap.toFixed(3)) }
  steer(){ if(!this.end||this.W.pace==='repeat'){this.boost=1;return} this.boost=1
    const o=ZERO(); this.parts.slice(this.at).forEach((p,i)=>{if(!LAST(p[0]))for(const k in o)o[k]+=Math.max(0,p[1][k]-(i?0:this.done[k]))})
    const flex=o.w/this.rate('w')+o.a/this.rate('a'), fixed=o.q/this.S.recite+o.t/this.S.speed+o.r, room=this.end-this.spent-fixed-o.n*this.gap*1000
    this.boost=flex<1?1:Math.min(1.6,Math.max(.9,flex/Math.max(flex/1.6,room))) }
  cost(c,d=ZERO()){ let n=0; for(const k in c)n+=Math.max(0,c[k]-d[k])/this.rate(k); return n }
  fit(four){ this.w=this.a=1; if(this.W.pace==='repeat')return
    const c=ZERO(); for(const [k,p] of this.plan(four,true,false))if(!LAST(k))for(const x in c)c[x]+=p[x]
    const room=FOUR-c.q-c.t, voice=w=>{const left=room-c.w/w;return left>0?c.a/left:9}; let w=1.5
    while(voice(w)>1.12&&w<2.2)w+=.01
    while(voice(w)<.96&&w>.8)w-=.01
    this.w=w; this.a=Math.min(2,Math.max(.8,voice(w))) }
  total(...a){ return this.plan(...a).reduce((n,p)=>LAST(p[0])?n:n+this.cost(p[1]),0) }
  set(...a){ const k=this.parts[this.at]?.[0]; this.parts=this.plan(...a); this.at=Math.max(0,this.parts.findIndex(p=>p[0]===k)) }
  enter(k){ this.at=Math.max(0,this.parts.findIndex(p=>p[0]===k)); this.done=ZERO() }
  extra(ms){ const p=this.parts[this.at]; if(p)p[1].r+=ms }
  tick(ms){ const k=this.kind==='d'?'t':this.kind; this.done[k]+=ms*(this.kind==='d'?this.S.speed:this.rate(k)) }
  // counts down to the end of the namaz; the closing dua then has its own minute
  left(){ const here=this.parts[this.at]?.[0]; return this.parts.slice(this.at).reduce((n,p,i)=>LAST(p[0])&&!LAST(here)?n:n+this.cost(p[1],i?undefined:this.done),0) }
}
