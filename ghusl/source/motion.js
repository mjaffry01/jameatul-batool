// Every movement of the ghusl, as a function of time. Axes: x = the way the figure faces, y = up, z = the figure's right. Metres and seconds.
import { Vector3, Quaternion, Matrix4 } from 'three'
import { buildPoses, frame } from '../../namaz/source/poses.js'
const V=(x,y,z)=>new Vector3(x,y,z), S2={L:-1,R:1}, clamp=t=>Math.max(0,Math.min(1,t))
const ease=t=>{t=clamp(t);return t*t*t*(t*(6*t-15)+10)}, mix=(a,b,t)=>a+(b-a)*t, seg=(t,a,b)=>ease((t-a)/(b-a))
export const GRIP=.172, SHELF={x:.40,y:.60+GRIP,z:.33}, PAIL={x:.50,y:.60,z:0}, LEVEL=1.20      // where the lota stands, the pail, and the pool's water level
const BASE={0:buildPoses(false).stand,1:buildPoses(true).stand}
const side=(s,x=.05,y=.90,z=.215)=>({pos:V(x,y,S2[s]*z),q:frame(V(.10,-1,-.02*S2[s]),V(.35,0,.95*S2[s]))})
function stand(w,o={}){ const b=BASE[+w]; return {...b,foot:{L:{...b.foot.L},R:{...b.foot.R}},pel:b.pel.clone(),head:12,a1:1,a2:2,hand:{L:side('L'),R:side('R')},elbow:{L:V(-.7,1.2,-.5),R:V(-.7,1.2,.5)},curl:{L:.32,R:.32},...o} }
const calm=w=>stand(w,{head:22,hand:{L:{pos:V(.17,1.10,.015),q:frame(V(.10,.12,.98),V(1,.05,-.1))},R:{pos:V(.200,1.115,-.015),q:frame(V(.10,.12,-.98),V(1,.05,.1))}},elbow:{L:V(-.15,.9,-.6),R:V(-.15,.9,.6)},curl:{L:.18,R:.18}})
// a lota held at its neck: C = the grip, h = the way it is tipped (level), a = how far, in degrees
export function hold(s,C,h,a){ const k=S2[s],t=a*Math.PI/180, H=h.clone().setY(0).normalize(), Y=V(0,1,0), U=Y.clone().multiplyScalar(Math.cos(t)).addScaledVector(H,Math.sin(t)), n=H.clone().multiplyScalar(-Math.cos(t)).addScaledVector(Y,Math.sin(t)), z=U.clone().multiplyScalar(-k), d=n.clone().cross(z)
  return {pos:C.clone().addScaledVector(d,-.078).addScaledVector(n,.054),q:new Quaternion().setFromRotationMatrix(new Matrix4().makeBasis(d,n,z)),C:C.clone(),U} }
const HOLD={L:V(.62,0,.78),R:V(.62,0,-.78)}
const at=(w,s,C,h,a,o)=>{const p=stand(w,o);p.hand[s]=hold(s,C,h,a);p.curl[s]=1.02;p.grip=s;p.elbow[s]=V(o?.ex??.35,o?.ey??.75,S2[s]*(o?.ez??.65));return p}
const reach=(w,s)=>at(w,s,V(SHELF.x,SHELF.y,SHELF.z*(s==='R'?1:-1)),HOLD[s],0,{a1:20,a2:27,head:42,ey:.9,ez:.7})
const scoop=(w,s)=>at(w,s,V(PAIL.x-.01,PAIL.y+.085,S2[s]*.03),HOLD[s],38,{a1:25,a2:34,head:52,ey:1.0,ez:.6})
const lift=(w,s)=>at(w,s,V(.36,1.18,S2[s]*.12),HOLD[s],3,{a1:4,a2:6,head:22})
const over={ // the lota above the head, and over each shoulder
 head:(w,u=0,a=106)=>at(w,'R',V(.035+.018*Math.sin(u*9),1.885,.100+.012*Math.cos(u*7)),V(-.12,0,-1),a,{head:26,a2:3,ex:.02,ey:1.35,ez:.75}),
 right:(w,u=0,a=98)=>{const p=at(w,'L',V(.285-.02*Math.sin(u*8),1.545+.01*Math.sin(u*5),.075),V(-.78,0,.62),a,{head:20,a2:3,ex:.55,ey:1.0,ez:.55});p.hand.R=side('R',.10,.95,.30);p.elbow.R=V(-.3,1.15,.95);return p},
 left:(w,u=0,a=98)=>{const p=at(w,'R',V(.285-.02*Math.sin(u*8),1.545+.01*Math.sin(u*5),-.075),V(-.78,0,-.62),a,{head:20,a2:3,ex:.55,ey:1.0,ez:.55});p.hand.L=side('L',.10,.95,.30);p.elbow.L=V(-.3,1.15,-.95);return p} }

export function blend(a,b,t){ if(t<=0)return a; if(t>=1)return b; const o={pel:a.pel.clone().lerp(b.pel,t),a1:mix(a.a1,b.a1,t),a2:mix(a.a2,b.a2,t),head:mix(a.head,b.head,Math.min(1,t*1.12)),knee:{},foot:{},hand:{},elbow:{},curl:{},grip:t<.5?a.grip:b.grip,gz:mix(a.gz||0,b.gz||0,t)}
  for(const s of ['L','R']){ o.knee[s]=a.knee[s].clone().lerp(b.knee[s],t);o.elbow[s]=a.elbow[s].clone().lerp(b.elbow[s],t);o.curl[s]=mix(a.curl[s],b.curl[s],t)
    for(const k of ['foot','hand'])o[k][s]={pos:a[k][s].pos.clone().lerp(b[k][s].pos,t),q:a[k][s].q.clone().slerp(b[k][s].q,t),toe:0} }
  return o }
const path=list=>{ let T=0; const K=list.map(([d,f,n])=>{const a=T;T+=d;return{a,b:T,f,n}}); return {T,at(t){ let i=K.findIndex(k=>t<k.b); if(i<0)i=K.length-1; const k=K[i],u=clamp((t-k.a)/(k.b-k.a)),end=q=>typeof q.f==='function'?q.f(1):q.f,prev=i?end(K[i-1]):null
    if(typeof k.f==='function')return{p:k.f(u),n:k.n,u,i}; return{p:prev?blend(prev,k.f,ease(u)):k.f,n:k.n,u,i} }} }
const still=(d,p,n)=>[d,()=>p,n]
const pour=(w,part,s)=>{ const f=over[part]; return path([[.01,stand(w)],[1.25,reach(w,s),'reach'],[1.0,scoop(w,s),'scoop'],still(.7,scoop(w,s),'fill'),[.8,lift(w,s),'carry'],[1.0,f(w,0,18),'carry'],[.55,f(w,0),'tip'],[part==='head'?5.2:6.2,u=>f(w,u),'wash'],[.6,f(w,1,14),'off'],[1.0,lift(w,s),'off'],[1.0,reach(w,s),'back'],[1.1,stand(w),'end']]) }
// squatting until the water closes over the head, and rising again
const under=w=>stand(w,{pel:V(-.13,.335,0),a1:30,a2:36,head:44,knee:{L:V(.9,.55,-.16),R:V(.9,.55,.16)},hand:{L:{pos:V(.36,.66,-.13),q:frame(V(.95,-.25,-.1),V(.25,.95,0))},R:{pos:V(.36,.66,.13),q:frame(V(.95,-.25,.1),V(.25,.95,0))}},elbow:{L:V(.1,.5,-.7),R:V(.1,.5,.7)}})
const afloat=w=>stand(w,{hand:{L:side('L',.16,1.02,.27),R:side('R',.16,1.02,.27)},head:16})
const wipe=w=>{const p=stand(w,{head:4});for(const s of['L','R']){p.hand[s]={pos:V(.165,1.555,S2[s]*.085),q:frame(V(-.10,1,-.22*S2[s]),V(1,.08,.35*S2[s]))};p.elbow[s]=V(.35,.9,S2[s]*.5);p.curl[s]=.12}return p}
// ---- washing the deceased: the washer walks along the table. gz = how far along
const step=(w,z0,z1,u,f)=>{ const n=Math.max(1,Math.round(Math.abs(z1-z0)/.22)), z=mix(z0,z1,u), p=f(u); p.gz=z; if(z0!==z1)for(const s of['L','R']){const ph=((u*n+(s==='R'?0:.5))%1), up=Math.sin(Math.PI*clamp(ph*2)), dir=Math.sign(z1-z0); p.foot[s]={...p.foot[s],pos:p.foot[s].pos.clone().add(V(0,.035*up,dir*.11*(ph<.5?ph*2-.5:1.5-ph*2)))}} return p }
const table=(w,far,u,a)=>at(w,'R',V(far?.70:.44,(far?1.24:1.20)+.012*Math.sin(u*14),far?-.02:0),V(.62,0,-.78),a,{pel:V(far?.02:0,.945,0),a1:far?20:8,a2:far?30:12,head:far?56:46,ex:.3,ey:.95,ez:.75})
const Z={head:[-.80,-.66],right:[-.52,.72],left:[-.52,.72]}
const free=(p,far)=>{p.hand.L={pos:V(.33,.97,-.20),q:frame(V(.95,-.2,-.2),V(.2,1,0))};p.elbow.L=V(0,.8,-.6);p.curl.L=.12;return p}
const mpour=(w,part)=>{ const far=part==='left',[z0,z1]=Z[part],zs=part==='head'?-.10:part==='right'?-.66:.72, T=(z,a)=>step(w,z,z,1,u=>free(table(w,far,u,a),far)), rest=z=>step(w,z,z,1,()=>free(at(w,'R',V(.30,1.12,.06),V(.62,0,-.78),2,{head:44,a1:3,a2:5}))), walk=(a,b)=>u=>step(w,a,b,ease(u),()=>free(at(w,'R',V(.30,1.12,.06),V(.62,0,-.78),2,{head:44,a1:3,a2:5})))
  return path([[.01,rest(zs)],[part==='left'?2.6:part==='head'?1.8:.6,walk(zs,z0),'walk'],[.9,T(z0,14),'carry'],[.5,T(z0,97),'tip'],[part==='head'?4.6:7.2,u=>step(w,z0,z1,u,q=>free(table(w,far,q,97),far)),'wash'],[.6,T(z1,12),'off'],[.8,rest(z1),'end']]) }
const mrest=(w,z)=>step(w,z,z,1,()=>free(at(w,'R',V(.30,1.12,.06),V(.62,0,-.78),2,{head:44,a1:3,a2:5})))
const cache={}
export function move(k,w){ return cache[k+w]??=({
 still:()=>path([[.01,calm(w)],still(4,calm(w))]), ready:()=>path([[.01,stand(w)],still(4,stand(w))]),
 head:()=>pour(w,'head','R'), right:()=>pour(w,'right','L'), left:()=>pour(w,'left','R'),
 dip:()=>path([[.01,afloat(w)],still(1.2,afloat(w)),[2.6,under(w),'down'],still(2.2,under(w),'under'),[2.0,afloat(w),'up'],[.9,wipe(w),'drip'],still(.8,wipe(w),'drip'),[1.2,afloat(w),'drip']]),
 done:()=>path([[1.2,calm(w)],still(3,calm(w))]),
 mready:()=>path([[.01,mrest(w,-.10)],still(4,mrest(w,-.10))]), mstill:()=>path([[.01,mrest(w,-.10)],still(4,mrest(w,-.10))]),
 mhead:()=>mpour(w,'head'), mright:()=>mpour(w,'right'), mleft:()=>mpour(w,'left') })[k]() }
const PART={head:'head',right:'R',left:'L',mhead:'head',mright:'R',mleft:'L'}, SEQ=['head','R','L']
// the whole picture: step = one of stepsOf(...), t seconds in, i = place in the list, wetBefore = how much was already washed
export function scene(step,t,w,steps,i){ const M=move(step.k,w),r=M.at(Math.min(t,M.T)),part=PART[step.k],wet={head:0,R:0,L:0},guide={head:0,R:0,L:0}
  const washed=r.n==='wash'?r.u:['off','back','end'].includes(r.n)||(part&&t>=M.T)?1:0
  if(part){ const n=SEQ.indexOf(part); SEQ.forEach((q,j)=>wet[q]=j<n?1:0); wet[part]=washed; guide[part]=washed>=1?0:Math.min(1,t/.8) }
  else if(step.k==='done'||step.id==='m-done')for(const q of SEQ)wet[q]=1
  else if(step.k==='dip'){ const v=['down','under'].includes(r.n)?1:['up','drip'].includes(r.n)||t>=M.T?1:0; for(const q of SEQ)wet[q]=v }
  const pool=step.k==='dip'||(step.k==='done'&&steps.some(s=>s.k==='dip'))
  return {p:r.p,curl:r.p.curl,phase:r.n,u:r.u,part,wet,guide,grip:part&&!['reach','end'].includes(r.n)?r.p.grip:null,near:part&&(r.n==='reach'||r.n==='end')?r.p.grip:null,pouring:r.n==='wash'||(r.n==='tip'&&r.u>.75),water:step.water||'pure',dead:step.k[0]==='m',pool,T:M.T,k:step.k,handL:part==='R'} }
export { seg }
