// Surah recitation: real qaris, each word lit as it is recited, repeat, memorise, record and compare
import { LINES, SURAHS, FATIHA, QARIS } from './content.js'
import { WORDS } from './words.js'
const AR='٠١٢٣٤٥٦٧٨٩', num=n=>String(n).replace(/\d/g,d=>AR[d])
export const timing=(qari,q)=>WORDS[qari]?.[q]
// The Arabic of one line as separate words, so any of them can be lit
export function words(line,n){ const p=document.createElement('p'); p.className='ar'; p.lang='ar'; p.dir='rtl'
  line.ar.split(' ').forEach((w,i)=>{if(i)p.append(' ');const s=document.createElement('span');s.className='w';s.dataset.w=i;s.textContent=w;p.append(s)})
  if(n){const e=document.createElement('span');e.className='ayah';e.textContent=num(n);p.append(' ',e)} return p }
export function light(box,qari,q,sec){ const T=timing(qari,q); if(!T||!box)return; const ms=sec*1000
  let k=-1; T.forEach(([a],i)=>{if(ms>=a-40)k=i}); if(k>=0&&ms>T[T.length-1][1]+120)k=-2
  box.querySelectorAll('.w').forEach((s,i)=>{s.classList.toggle('lit',i===k);s.classList.toggle('said',k===-2||i<k)}) }
export const unlight=box=>box?.querySelectorAll('.lit,.said').forEach(s=>s.classList.remove('lit','said'))
// Two recordings hold more than the words we need: start the qunut at "Rabbana"
export const qariFor=(qari,line)=>line.dua?'husary':qari
export const quranUrl=(qari,line)=>QARIS[qariFor(qari,line)].u+line.q+'.mp3'
export const startAt=line=>line.dua?5.45:0

export class Studio {
  constructor({t,li,state,radios,toast,store}){
    Object.assign(this,{t,li,S:state,radios,toast,store}); this.a=new Audio(); this.a.preload='auto'; this.run=0; this.on=false; this.i=0
    const g=k=>store.get('namaz-st-'+k); this.surah=SURAHS[g('surah')]?g('surah'):'fatiha'; this.rep=[1,3,7].includes(+g('rep'))?+g('rep'):1; this.rate=g('rate')==='0.7'?.7:1; this.mean=g('mean')!=='false'; this.hide=false; this.keep=(k,v)=>store.set('namaz-st-'+k,String(v)); this.mine={}
    const $=this.$=id=>document.getElementById(id)
    $('sPlay').onclick=()=>this.on?this.stop():this.play(this.i)
    $('sPrev').onclick=()=>this.jump(-1); $('sNext').onclick=()=>this.jump(1)
    $('sMean').onclick=()=>{this.mean=!this.mean;this.keep('mean',this.mean);this.flags()}; $('sHide').onclick=()=>{this.hide=!this.hide;this.flags()}
    $('sRec').onclick=()=>this.record(); $('sMine').onclick=()=>this.compare()
    $('closeStudio').onclick=()=>$('studio').close(); $('studio').addEventListener('close',()=>{this.stop();this.stopRec()})
    const tick=()=>{ if(this.on&&this.cur&&!this.cur.mine){const b=this.boxes[this.cur.i];light(b,this.S.qari,this.lines()[this.cur.i].q,this.a.currentTime);if(this.until&&this.a.currentTime*1000>=this.until){this.a.pause();this.finish?.()}} if($('studio').open)requestAnimationFrame(tick) }; this.tick=tick
  }
  data(){return this.surah==='fatiha'?FATIHA:SURAHS[this.surah]}
  lines(){const d=this.data();return (this.surah==='fatiha'||d.verses?d.l:['h1',...d.l]).map(id=>({id,...LINES[id]}))}
  open(surah){ if(surah)this.surah=surah; this.i=0; this.draw(); if(!this.$('studio').open)this.$('studio').showModal(); requestAnimationFrame(this.tick) }
  flags(){const b=this.$('mushaf');b.classList.toggle('nomean',!this.mean);b.classList.toggle('hidden-words',this.hide);this.$('sMean').setAttribute('aria-pressed',this.mean);this.$('sHide').setAttribute('aria-pressed',this.hide)}
  draw(){
    const {t,li,$}=this,d=this.data()
    this.radios('sSurah',[['fatiha',FATIHA.t],...Object.entries(SURAHS).map(([k,v])=>[k,v.t])],()=>this.surah,v=>{this.stop();this.surah=v;this.keep('surah',v);this.i=0;this.draw()})
    this.radios('sQari',Object.entries(QARIS).map(([k,v])=>[k,v.t]),()=>this.S.qari,v=>{const was=this.on;this.stop();this.S.qari=v;this.store.set('namaz-qari',v);this.onQari?.();this.hint();if(was)this.play(this.i)})
    this.radios('sRep',[['1',['1×','۱×']],['3',['3×','۳×']],['7',['7×','۷×']]],()=>String(this.rep),v=>{this.rep=+v;this.keep('rep',v)})
    this.radios('sRate',[['0.7',['Slow','آہستہ']],['1',['Normal','معمول']]],()=>String(this.rate),v=>{this.rate=+v;this.keep('rate',v);this.a.playbackRate=this.rate})
    const m=$('mushaf'); m.replaceChildren(); this.boxes=[]
    const h=document.createElement('div');h.className='cart';h.lang='ar';h.dir='rtl';h.textContent=d.a;m.append(h)
    this.lines().forEach((L,i)=>{ const b=document.createElement('div'); b.className='verse'; const basmala=this.surah!=='fatiha'&&!d.verses&&i===0
      const p=words(L,basmala?0:(d.from?d.from+i:this.surah==='fatiha'?i+1:i)); b.append(p)
      const tr=document.createElement('p');tr.className='tr';tr.textContent=L.tr;const me=document.createElement('p');me.className='me';me.textContent=L[this.S.lang]
      if(this.S.lang==='en')b.append(tr); b.append(me)
      p.querySelectorAll('.w').forEach((w,k)=>{w.onclick=e=>{e.stopPropagation();if(this.hide&&!w.classList.contains('show')){w.classList.add('show');return}this.word(i,k)}})
      b.onclick=()=>this.play(i); this.boxes.push(b); m.append(b) })
    this.flags(); this.hint(); this.select(this.i); m.scrollTop=0; $('sMine').disabled=!this.mine[this.key()]
  }
  hint(){this.$('sHint').textContent=this.t(QARIS[this.S.qari].w?'hintWord':'hintVerse')}
  key(){return this.surah+this.i}
  select(i){this.i=i;this.boxes.forEach((b,k)=>b.classList.toggle('now',k===i));this.boxes[i]?.scrollIntoView({block:'nearest',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});this.$('sMine').disabled=!this.mine[this.key()]}
  jump(d){const i=Math.max(0,Math.min(this.boxes.length-1,this.i+d));if(this.on)this.play(i);else this.select(i)}
  btn(){const p=this.$('sPlay');p.dataset.on=this.on;p.setAttribute('aria-label',this.t(this.on?'pause':'play'))}
  one(i,from,until){ return new Promise(res=>{ const L=this.lines()[i],a=this.a; this.cur={i}; this.until=until||0
      const done=()=>{a.onended=a.onerror=this.finish=null;res()}; this.finish=done; a.onended=done; a.onerror=()=>{this.toast(this.t('noaudio'));this.on=false;done()}
      a.src=quranUrl(this.S.qari,L); a.playbackRate=this.rate; a.preservesPitch=true
      if(from)a.addEventListener('loadedmetadata',()=>{a.currentTime=from/1000},{once:true})
      a.play().catch(e=>{if(e.name!=='AbortError'){this.on=false;done()}}) }) }
  async play(i){ this.stop(); const my=++this.run; this.on=true; this.btn()
    for(;i<this.boxes.length;i++){ this.select(i)
      for(let n=0;n<this.rep;n++){ await this.one(i); unlight(this.boxes[i]); if(my!==this.run)return; if(!this.on){this.stop();return} await new Promise(r=>setTimeout(r,this.rep>1?700:200)); if(my!==this.run)return } }
    this.stop(); this.i=0 }
  async word(i,k){ const T=timing(this.S.qari,this.lines()[i].q); if(!T)return this.play(i); this.stop(); const my=++this.run; this.on=true; this.btn(); this.select(i); await this.one(i,Math.max(1,T[k][0]),T[k][1]+60); if(my===this.run)this.stop() }
  stop(){ this.run++; this.on=false; this.until=0; this.a.pause(); this.finish?.(); this.cur=null; this.boxes?.forEach(unlight); this.btn() }
  async record(){ if(this.rec)return this.stopRec(); this.stop()
    let st; try{ st=await navigator.mediaDevices.getUserMedia({audio:true}) }catch{ return this.toast(this.t('nomic')) }
    const parts=[],key=this.key(); this.rec=new MediaRecorder(st); this.rec.ondataavailable=e=>parts.push(e.data)
    this.rec.onstop=()=>{st.getTracks().forEach(x=>x.stop());if(this.mine[key])URL.revokeObjectURL(this.mine[key]);this.mine[key]=URL.createObjectURL(new Blob(parts,{type:parts[0]?.type}));this.rec=null;this.recUi();this.$('sMine').disabled=!this.mine[this.key()]}
    this.rec.start(); this.recUi() }
  stopRec(){ if(this.rec?.state==='recording')this.rec.stop() }
  recUi(){const b=this.$('sRec');b.classList.toggle('live',!!this.rec);b.textContent=this.t(this.rec?'recStop':'rec')}
  async compare(){ const u=this.mine[this.key()]; if(!u)return; this.stop(); const my=++this.run; this.on=true; this.btn(); await this.one(this.i); unlight(this.boxes[this.i]); if(my!==this.run)return; await new Promise(r=>setTimeout(r,500)); if(my!==this.run)return
    await new Promise(res=>{const a=this.a;this.cur={i:this.i,mine:true};const d=()=>{a.onended=this.finish=null;res()};this.finish=d;a.onended=d;a.src=u;a.playbackRate=1;a.play().catch(d)}); if(my===this.run)this.stop() }
}
