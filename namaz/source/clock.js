// How long the namaz takes, and how much is left.
// Each part has five clocks: w = movement and pauses; a = duas and dhikr; t = explanations; q = Quran recitation; r = real time
// (the countdown and the closing dua). w, a and t follow the namaz slider and q follows the surah slider. plan() must mirror play() and withMe() in main.js.
import { LINES, EXPLAIN } from './content.js'
import { quranUrl, startAt } from './studio.js'
import { WORDS } from './words.js'
import { TIMES } from './times.js'
import { route } from './poses.js'
// A four-rakat namaz, from the countdown to the end of the tasbih and sajdah of thanks, lasts 14 minutes at 1x and so 7 minutes
// at 2x, whichever qari and surahs are chosen. The minute of dua comes after that. Pauses and movements are adjusted first,
// then the voice of the duas. The qari's own pace is never changed here.
const FOUR=14*60000
export const COUNT=5, DUA=60000, readTime=s=>1100+s.length*62

const ZERO=()=>({w:0,a:0,t:0,q:0,r:0})
const LAST=k=>k==='dua'||k==='end'
export class Clock {
  constructor(S,W,store,changed){ Object.assign(this,{S,W,store,changed}); this.known={}; try{this.known=JSON.parse(store.get('namaz-len'))||{}}catch{} this.parts=[]; this.at=0; this.done=ZERO(); this.kind='w'; this.w=1; this.a=1 }
  // real length of a qari's recording, learnt from the recording itself
  learn(url,sec){ if(!(sec>0&&sec<900))return; const ms=Math.round(sec*1000); if(this.known[url]===ms)return; this.known[url]=ms; this.store.set('namaz-len',JSON.stringify(this.known)); this.changed() }
  measure(urls){ this.queue=[...new Set(urls)].filter(u=>!this.known[u]); const next=()=>{const u=this.queue.shift(); if(!u)return; const a=new Audio(); let over=false; const end=()=>{if(over)return;over=true;clearTimeout(t);a.removeAttribute('src');next()}, t=setTimeout(end,8000)
      a.preload='metadata'; a.onloadedmetadata=()=>{this.learn(u,a.duration);end()}; a.onerror=end; a.src=u}; next(); next() }
  line(id){ const L=LINES[id],{S}=this
    if(S.mode==='silent')return readTime(L.tr)
    if(!L.q)return (TIMES['ar/'+S.voice]?.[L.clip||id]??0)*10||readTime(L.tr)
    const w=WORDS.husary[L.q]||WORDS.minshawi?.[L.q]
    return (this.known[quranUrl(S.qari,L)]||(w?w[w.length-1][1]+500:readTime(L.tr)*1.7))-startAt(L)*1000 }
  talk(name,text){ return this.S.mode==='silent'?readTime(text):(TIMES[this.S.lang+'/'+this.S.voice]?.[name]??0)*10||readTime(text) }
  plan(steps,withPray,explain){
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
        const times=withPray?(s.exp==='zahra'?(L.n||1):(s.exp==='ruku'||s.exp.startsWith('sajdah'))?+W.dhikr:(l.times||1)):Math.min(l.times||1,l.learn||99)
        for(let n=0;n<times;n++){ if(withPray&&l.hush&&n){c.w+=3600;continue}
          c[k]+=ms; if(L.named)c.r+=5000
          if(!withPray)c.w+=260; else if(W.pace==='repeat'&&s.exp!=='zahra'&&times<8)c[k]+=ms*1.1+500; else c.w+=s.exp==='zahra'||times>8?60:650 }
        if(learn&&l.first){c.t+=this.talk('m-'+l.id,L[S.lang]);c.w+=320} }
      if(pose!==s.pose&&s.pose==='sit')c.w+=move('sit')*.8
      c.w+=withPray?(s.exp==='takbir'||s.exp==='tk'?300:s.exp==='qiyam'?1200:1300):(s.lines.length?500:1500) })
    part('dua'); c.w+=move('sitDua')+400; c.t+=x('dua'); c.r+=DUA
    if(withPray){ part('end'); c.w+=move('sit'); c.t+=this.talk('x-accepted',EXPLAIN.accepted[S.lang]); c.r+=2500 }
    return out }
  rate(k){ const {S}=this; return k==='q'?S.recite:k==='r'?1:k==='w'?S.speed*this.w:k==='a'?S.speed*this.a:S.speed }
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
  tick(ms){ this.done[this.kind]+=ms*this.rate(this.kind) }
  // counts down to the end of the namaz; the closing dua then has its own minute
  left(){ const here=this.parts[this.at]?.[0]; return this.parts.slice(this.at).reduce((n,p,i)=>LAST(p[0])&&!LAST(here)?n:n+this.cost(p[1],i?undefined:this.done),0) }
}
