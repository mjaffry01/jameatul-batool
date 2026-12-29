// Every movement of the wazu, as a function of time. Axes: x = toward the tap, y = up, z = his right. Metres and seconds.
import { Vector3 } from 'three'
import { L, spine, ik, frame } from '../../namaz/source/poses.js'
const V=(x,y,z)=>new Vector3(x,y,z), S2={L:-1,R:1}, other={L:'R',R:'L'}
const ease=t=>{t=Math.max(0,Math.min(1,t));return t*t*t*(t*(6*t-15)+10)}, seg=(t,a,b)=>ease((t-a)/(b-a)), mix=(a,b,t)=>a+(b-a)*t
export const TAP=V(.715,.835,0), POOL=.375
const footFlat=s=>({pos:V(.345,.078,s*.150),q:frame(V(1,0,s*.16),V(0,1,0)),toe:0})
const lap=s=>({pos:V(.330,.622,s*.150),q:frame(V(.86,-.42,-.22*s),V(.42,.9,0))})
function seat(a1,a2,head){ const f=fn=>({L:fn(-1),R:fn(1)}); return {pel:V(0,.450,0),a1,a2,head,knee:f(s=>V(.9,.75,s*.17)),foot:f(footFlat),hand:f(lap),elbow:f(s=>V(-.12,.62,s*.55)),curl:{L:.25,R:.25}} }
const REST=()=>seat(6,8,24)
// hands under the tap; one = only this hand, else both side by side
function cup(p,s,one){ const k=S2[s]; p.hand[s]={pos:V(.640,.712,one?k*.012:k*.050),q:frame(V(.97,.03,one?-.05*k:-.26*k),V(0,-1,-.10*k))}; p.elbow[s]=V(.15,.45,k*.5); p.curl[s]=.55 }
const TAKE=(s)=>{const p=seat(17,24,46); s?cup(p,s,true):(cup(p,'L'),cup(p,'R')); if(s)p.hand[other[s]]=lap(S2[other[s]]); return p}
// a palm laid on a surface: point P, outward normal n, fingers along d, touching at `at` metres from the wrist
function lay(P,n,d,at=.066,gap=.0135){ n=n.clone().normalize(); d=d.clone().addScaledVector(n,-d.dot(n)).normalize(); return {pos:P.clone().addScaledVector(n,gap).addScaledVector(d,-at),q:frame(d,n)} }
const onHead=(p,up,f,z=0)=>{const s=spine(p);return s.skull.clone().addScaledVector(s.up,up).addScaledVector(s.face,f).add(V(0,0,z))}

function facePose(t){ // t 0 = hairline, 1 = chin
  const p=seat(21,31,50), s=spine(p), y=mix(.070,-.100,t), prof=.098+.012*Math.exp(-(((y+.022)/.030)**2))-.030*Math.max(0,(y-.045)/.03)-.010*Math.max(0,(-.07-y)/.03)
  const n=s.face.clone().addScaledVector(s.up,.45*Math.max(0,(y-.03)/.05)-.35*Math.max(0,(-.06-y)/.04))
  p.hand.R=lay(onHead(p,y,prof,.004),n,s.up.clone().multiplyScalar(.62).add(V(0,0,-.80)),.070); p.elbow.R=V(.36,.62,.42); p.curl.R=.20; p.curl.L=.25; return p }
function mouthPose(nose){ const p=seat(20,30,44), s=spine(p); p.hand.R=lay(onHead(p,nose?-.052:-.088,.128),s.face.clone().multiplyScalar(.75).addScaledVector(s.up,-.70),s.up.clone().multiplyScalar(.35).addScaledVector(s.face,-.15).add(V(0,0,-.85)),.085); p.elbow.R=V(.30,.45,.42); p.curl.R=.6; return p }
function armPose(w,t,over=0,inner=false){ // w = arm being washed, t from just above the elbow to past the fingertips
  const o=other[w],k=S2[w],p=seat(16,22,42), turn=.5*Math.sin(t*Math.PI)
  p.hand[w]={pos:V(.590,.660,k*.075),q:frame(V(.93,-.20,-.14*k),inner?V(-.18,-.92,-k*(.10+turn)):V(.18,.92,k*(.25+turn)))}; p.elbow[w]=V(.24,.55,k*.42); p.curl[w]=.06
  const S=spine(p), A=ik(S.shoulder[w],p.hand[w].pos,L.upper,L.fore,p.elbow[w],.052), d=A.end.clone().sub(A.joint).normalize(), tip=V(.93,-.20,-.14*k).normalize()
  const m=mix(-.055,.385,t), P=m<0?A.joint.clone().addScaledVector(A.joint.clone().sub(S.shoulder[w]).normalize(),m):m<.26?A.joint.clone().addScaledVector(d,m):A.end.clone().addScaledVector(tip,m-.26)
  const r=m<.05?.043:m<.26?mix(.043,.023,(m-.05)/.21):.0125, n=V(-.10,1,-.30*k)
  P.addScaledVector(n.clone().normalize(),r+over); p.hand[o]=lay(P,n,V(.30,-.1,k*.95),.070); p.elbow[o]=V(.30,.52,-k*.36); p.curl[o]=mix(.62,.30,Math.max(0,(m-.2)/.18)); return p }
function headPose(t,off=0){ const p=seat(8,12,26), s=spine(p), a=mix(.06,.84,t), n=s.up.clone().multiplyScalar(Math.cos(a)).addScaledVector(s.face,Math.sin(a)), back=s.up.clone().multiplyScalar(Math.sin(a)).addScaledVector(s.face,-Math.cos(a))
  const P=s.skull.clone().addScaledVector(s.up,.036+.100*Math.cos(a)).addScaledVector(s.face,-.014+.1105*Math.sin(a)).addScaledVector(n,off)
  p.hand.R=lay(P,n,back.multiplyScalar(.36).add(V(0,0,-.93)),.100,.0095); p.elbow.R=V(.28,1.05,.62); p.curl.R=.16; return p }
// under the scarf: the fingers go in from the front and are drawn forward to the hairline
function veilPose(t,off=0){ const p=seat(8,12,24), s=spine(p), a=mix(.10,.72,t), n=s.up.clone().multiplyScalar(Math.cos(a)).addScaledVector(s.face,Math.sin(a)), back=s.up.clone().multiplyScalar(Math.sin(a)).addScaledVector(s.face,-Math.cos(a))
  const P=s.skull.clone().addScaledVector(s.up,.036+.0935*Math.cos(a)).addScaledVector(s.face,-.014+.104*Math.sin(a)).addScaledVector(n,off)
  p.hand.R=lay(P,n,back.addScaledVector(s.face,.10).add(V(0,0,-.30)),.112,.0095); p.elbow.R=V(.62,.72,.34); p.curl.R=.34; return p }
function footPose(w,t,off=0){ const k=S2[w], p=seat(38,50,72)
  p.foot[w]={pos:V(.455,.318,k*.035),q:frame(V(1,0,k*.10),V(0,1,0)),toe:0}; p.knee[w]=V(.28,1.0,k*.05)
  const u=mix(.150,.012,t), top=u>.09?mix(-.0425,-.052,(u-.09)/.06):mix(.012,-.0425,Math.max(0,(u-.012)/.078)), F=p.foot[w]
  const P=V(u,top,0).applyQuaternion(F.q).add(F.pos), n=V(mix(.62,.35,Math.min(1,u/.15)),1,k*.05); P.addScaledVector(n.clone().normalize(),off)
  p.hand[w]=lay(P,n,V(.86,-.42,-.50*k),.080,.0125); p.elbow[w]=V(.28,.62,k*.75); p.curl[w]=.22; return p }

function blend(a,b,t){ if(t<=0)return a; if(t>=1)return b; const o={pel:a.pel.clone().lerp(b.pel,t),a1:mix(a.a1,b.a1,t),a2:mix(a.a2,b.a2,t),head:mix(a.head,b.head,Math.min(1,t*1.15)),knee:{},foot:{},hand:{},elbow:{},curl:{}}
  for(const s of ['L','R']){ o.knee[s]=a.knee[s].clone().lerp(b.knee[s],t);o.elbow[s]=a.elbow[s].clone().lerp(b.elbow[s],t);o.curl[s]=mix(a.curl[s],b.curl[s],t)
    for(const k of ['foot','hand']){const q=a[k][s].pos.clone().lerp(b[k][s].pos,t); if(k==='foot')q.y+=.07*Math.sin(Math.PI*t)*Math.min(1,a.foot[s].pos.distanceTo(b.foot[s].pos)/.1); o[k][s]={pos:q,q:a[k][s].q.clone().slerp(b[k][s].q,t),toe:0}} }
  return o }
// path: [seconds to get here, pose or (0..1)=>pose, name]; a function is performed over its whole time
const path=(list)=>{ let T=0; const K=list.map(([d,f,n])=>{const a=T;T+=d;return {a,b:T,f,n}}); return {T,at(t){ let i=K.findIndex(k=>t<k.b); if(i<0)i=K.length-1; const k=K[i],u=Math.max(0,Math.min(1,(t-k.a)/(k.b-k.a))), end=q=>typeof q.f==='function'?q.f(1):q.f, prev=i?end(K[i-1]):null
    if(typeof k.f==='function')return {p:k.f(k.n==='wipe'?ease(u)*.5+u*.5:u),n:k.n,u}; return {p:prev?blend(prev,k.f,ease(u)):k.f,n:k.n,u} }} }
const rest=REST(), still=(d,p,n)=>[d,()=>p,n]
const rub=u=>{const p=TAKE(),w=u*Math.PI*8;for(const s of['L','R']){const k=S2[s];p.hand[s]={pos:V(.645+.016*k*Math.sin(w),.700+.016*k,.018*k),q:frame(V(.97,-.05,-.30*k),V(0,s==='R'?1:-1,0))};p.curl[s]=.2}return p}
const rinse=n=>[[1.1,TAKE('R')],still(.8,TAKE('R'),'fill'),[1.0,mouthPose(n),'carry'],still(1.1,mouthPose(n),n?'nose':'mouth'),[.9,seat(24,34,58),'spit']]
const wash=(w,o,inn)=>[[1.2,TAKE(o)],still(.9,TAKE(o),'fill'),[1.1,armPose(w,0,.05,inn),'carry'],[.4,armPose(w,0,0,inn),'pour'],[3.4,t=>armPose(w,t,0,inn),'wipe'],[.5,armPose(w,1,.05,inn),'off']]
export const MOVES={
 prep:path([[.01,rest],still(3,rest)]), niyyah:path([[.01,rest],still(3,rest)]), done:path([[1.2,rest],still(3,rest)]),
 water:path([[1.4,seat(15,20,44)],still(3,seat(15,20,44))]),
 hands:path([[1.1,TAKE()],still(1.1,TAKE(),'fill'),[.6,rub(0)],[4.2,rub,'rub'],[.9,rest]]),
 mouth:path([[.01,rest],...rinse(0),...rinse(0),...rinse(0),[1,rest]]), nose:path([[.01,rest],...rinse(1),...rinse(1),...rinse(1),[1,rest]]),
 face:path([[1.2,TAKE('R')],still(.9,TAKE('R'),'fill'),[1.1,facePose(0),'carry'],still(.35,facePose(0),'pour'),[3.0,facePose,'wipe'],[.9,rest,'off']]),
 right:path([...wash('R','L'),[.8,rest,'off']]), left:path([...wash('L','R'),[.8,rest,'off']]),
 head:path([[1.4,headPose(0,.05)],[.4,headPose(0)],[2.4,headPose,'wipe'],[.35,headPose(1,.05),'off'],[1.0,rest,'off']]),
 footR:path([[1.6,footPose('R',0,.05)],[.4,footPose('R',0)],[2.6,t=>footPose('R',t),'wipe'],[.4,footPose('R',1,.05),'off'],[1.3,rest,'off']]),
 footL:path([[1.6,footPose('L',0,.05)],[.4,footPose('L',0)],[2.6,t=>footPose('L',t),'wipe'],[.4,footPose('L',1,.05),'off'],[1.3,rest,'off']]) }
// a woman starts on the inner side of the arms, and does masah under her scarf; every movement takes as long as his
const front=()=>{const p=veilPose(1,.03);p.hand.R.pos.add(V(.13,.02,.03));return p}
export const WOMAN={...MOVES,right:path([...wash('R','L',true),[.8,rest,'off']]),left:path([...wash('L','R',true),[.8,rest,'off']]),
 head:path([[.9,front()],[.7,veilPose(0,.012)],[.2,veilPose(0)],[2.4,veilPose,'wipe'],[.55,front(),'off'],[.8,rest,'off']])}
const ORDER=['face','R','L','head','footR','footL'], KEY={face:'face',right:'R',left:'L',head:'head',footR:'footR',footL:'footL'}
const STEP=['prep','niyyah','water','hands','mouth','nose','face','right','left','head','footR','footL','done'], AT={face:6,R:7,L:8,head:9,footR:10,footL:11}
// the whole picture at step `id`, t seconds in, on the first or second washing
export function scene(id,t,round=1,woman=false){ const M=(woman?WOMAN:MOVES)[id],i=STEP.indexOf(id),{p,n,u}=M.at(Math.min(t,M.T)),wet={},guide={},key=KEY[id]
  for(const k of ORDER)wet[k]=AT[k]<i?1:0
  if(key){ const w=n==='wipe'?ease(u)*.5+u*.5:n==='off'||t>=M.T?1:0; wet[key]=round>1?1:w; guide[key]=w>=1||round>1?0:Math.min(1,t/.8) }
  let hands=i>3?1:id==='hands'?(n==='rub'?u:t>6?1:0):0
  const with_={face:'R',right:'L',left:'R',mouth:'R',nose:'R'}[id]
  const veil=woman&&id==='head'?Math.min(seg(t,0,.7),1-seg(t,M.T-.75,M.T-.05)):0
  return {p,wet,guide,hands,veil,curl:p.curl,phase:n,u,hand:with_,key,running:!['head','footR','footL','done','prep','niyyah'].includes(id),hold:(n==='fill'?u:['carry','pour'].includes(n)?1:n==='mouth'||n==='nose'?1-u:0)} }
export { blend }
