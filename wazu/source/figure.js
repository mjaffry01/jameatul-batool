// The namaz figure, seated for wazu: sleeves rolled, head and feet bare, and skin that shows where water has reached.
import * as T from 'three'
import { L, spine, ik, tilt } from '../../namaz/source/poses.js'
import { Cloth, weave, kurta, floral } from '../../namaz/source/cloth.js'
import { headGeo, hoodGeo, handGeo, footGeo, skinOf, smin, smax, ell } from '../../namaz/source/sculpt.js'
const V=(x,y,z)=>new T.Vector3(x,y,z), Z=V(0,0,1), lerp=(a,b,t)=>a.clone().lerp(b,t), {smoothstep,clamp}=T.MathUtils

// Each place that is washed or wiped: r = how surely this point belongs to it, p = 0 where the hand starts, 1 where it ends
const ZONES={
 head:`r=smoothstep(.006,.020,vP.x)*smoothstep(-.112,-.104,vP.y)*(1.-smoothstep(.074,.080,vP.y))*(1.-smoothstep(.060,.067,abs(vP.z)));p=(.078-vP.y)/.186;`,
 arm:`float s=1.-vU.y;r=smoothstep(.285,.325,s);p=.64*clamp((s-.30)/.70,0.,1.);`,
 hand:`r=1.;p=.60+.40*clamp((vP.x+.045)/.185,0.,1.);`,
 hair:`float q=atan(vP.x+.012,vP.y-.030);r=smoothstep(.02,.07,q)*(1.-smoothstep(.072,.080,abs(vP.z)));p=q/1.02;strip=1.-smoothstep(.024,.031,abs(vP.z));`,
 foot:`r=smoothstep(.10,.35,vN0.y+.35*vN0.x)*smoothstep(-.022,-.008,vP.x);p=(.152-vP.x)/.155;strip=1.-smoothstep(.026,.033,abs(vP.z));`}
export const clockU={value:0}
function wettable(mat,zone){ const u=mat.userData.u={wet:{value:0},guide:{value:0},clk:clockU}
  mat.onBeforeCompile=s=>{ Object.assign(s.uniforms,u)
    s.vertexShader='varying vec3 vP;varying vec3 vN0;varying vec2 vU;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvP=position;vN0=normal;'+(zone==='arm'?'vU=uv;':'vU=vec2(0.);'))
    s.fragmentShader='varying vec3 vP;varying vec3 vN0;varying vec2 vU;uniform float wet,guide,clk;float wetK=0.;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
      {float r=0.,p=0.,strip=1.;${ZONES[zone]}
      float w=wet*1.06-.03,reach=smoothstep(p-.02,p+.02,w)*step(.001,wet);wetK=r*strip*reach;
      diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.76,.83,.90),wetK*.85);
      float edge=exp(-pow((w-p)/.030,2.))*step(.001,wet)*step(wet,.995)*r*strip;
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.55,.83,1.),edge*.65);
      float ch=smoothstep(.42,.5,abs(fract(p*5.-clk*.55)-.5));
      float g=guide*r*(1.-wetK)*(.36+.40*ch);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.,.77,.28),g);}`)
     .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=mix(roughnessFactor,.16,wetK);')}
  mat.customProgramCacheKey=()=>'wazu-'+zone; return mat }

export const hairGeo=k=>skinOf((x,y,z)=>{ const a=Math.abs(z)
    let d=ell(x,y,z,[-.014,.036,0],[.1105-k,.1000-k,.0865-k]); d=smin(d,ell(x,y,z,[-.045,-.010,0],[.066,.074,.070]),.03)
    d-=.0011*Math.sin(z*230+18*x)*Math.sin(x*60+2)+.0007*Math.sin(x*310+z*90)
    const line=.0765-.35*Math.max(0,a-.030)-9*Math.max(0,a-.052)**1.6*1.0                     // the hairline over the forehead
    d=smax(d,-(y-line)*Number(x>.02)-9*Number(x<=.02)*0-(x<=.02?(y+.075+.9*Math.max(0,x+.045)):0),.006)
    d=smax(d,-ell(x,y,a,[-.004,-.012,.085],[.024,.036,.020]),.005)                            // clear of the ears
    return d },[-.14,-.10,-.10],[.11,.15,.10],.0034)

// curl the fingers toward the palm, and hollow the palm to hold water
const step=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)}
export function curl(mesh,rest,k){ k=Math.round(k*60)/60; if(mesh.userData.k===k)return; mesh.userData.k=k
  const p=mesh.geometry.attributes.position,n=mesh.geometry.attributes.normal,R=rest.p,Q=rest.n
  for(let i=0;i<p.count;i++){ let x=R[i*3],y=R[i*3+1],z=R[i*3+2],nx=Q[i*3],ny=Q[i*3+1],nz=Q[i*3+2]
    for(const [at,ang] of [[.108,k*.75],[.072,k*.80]]){ const t=-ang*step(at-.016,at+.016,x); if(t){const c=Math.cos(t),s=Math.sin(t),dx=x-at,dy=y;x=at+dx*c-dy*s;y=dx*s+dy*c;const m=nx*c-ny*s;ny=nx*s+ny*c;nx=m} }
    const cup=k*step(.0,.05,R[i*3])*7.5*z*z; y-=cup; ny+=k*15*z*.0
    p.array[i*3]=x;p.array[i*3+1]=y;p.array[i*3+2]=z;n.array[i*3]=nx;n.array[i*3+1]=ny;n.array[i*3+2]=nz }
  p.needsUpdate=n.needsUpdate=true }

export class Figure {
  constructor(woman=false){ this.woman=woman; const G=this.group=new T.Group(), add=(g,m,p=G)=>{const q=new T.Mesh(g,m);q.castShadow=q.receiveShadow=true;p.add(q);return q}
    const fabric=(o,rx,ry)=>new T.MeshStandardMaterial({roughness:.94,side:T.DoubleSide,bumpMap:weave(rx,ry),bumpScale:1.1,...o}), skin=()=>new T.MeshStandardMaterial({color:'#d3a583',roughness:.6})
    const cloth=(m,r,c,o)=>{const x=new Cloth(m,r,c,o);G.add(x.mesh);return x}
    this.robe=cloth(woman?fabric({color:'#cfe0da'},3,3):fabric({map:kurta(),color:'#f7f4ec'},3,3),84,72); this.robe.round=woman; this.limb={}
    const sleeve=fabric({color:woman?'#cfe0da':'#f7f4ec'},1,1.4), leg=fabric({color:'#efebe0'},1.4,2.4)
    for(const s of ['L','R']){ const k=s==='R'?1:-1, hm=wettable(skin(),'hand'), am=wettable(skin(),'arm'), fm=wettable(skin(),'foot'), sm=skin(); am.side=sm.side=T.DoubleSide
      const hand=add(handGeo(k),hm), a=hand.geometry.attributes; for(let i=0;i<a.position.count;i++)if(a.position.getX(i)<0)a.position.setX(i,a.position.getX(i)*.35)
      this.limb[s]={sleeve:cloth(sleeve,34,30,{flat:false}),arm:cloth(am,46,30,{flat:false}),leg:cloth(leg,44,30,{flat:false}),shin:cloth(sm,16,28,{flat:false}),hand,foot:add(footGeo(k,false),fm),rest:{p:a.position.array.slice(),n:a.normal.array.slice()},hm,am,fm} }
    this.neck=cloth(skin(),10,28); this.neck.mesh.material.side=T.DoubleSide
    const H=this.head=new T.Group(); G.add(H)
    this.faceM=wettable(new T.MeshStandardMaterial({vertexColors:true,roughness:.62}),'head'); add(headGeo(woman),this.faceM,H)
    this.hairM=wettable(new T.MeshStandardMaterial({color:'#2a1d17',roughness:.78}),'hair'); add(hairGeo(woman?.0025:0),this.hairM,H)
    if(woman){ const o={roughness:.94,side:T.DoubleSide,transparent:true}; this.hoodM=[new T.MeshStandardMaterial({...o,map:floral(1.4,1.2)}),new T.MeshStandardMaterial({...o,map:floral(3,1.2)})]; const hg=hoodGeo(),P=hg.attributes.position,U=new Float32Array(P.count*2); for(let i=0;i<P.count;i++){const x=P.getX(i),y=P.getY(i),z=P.getZ(i);U[i*2]=(z+.8*x)*2.7;U[i*2+1]=(y-.75*x)*2.7} hg.setAttribute('uv',new T.BufferAttribute(U,2)); this.hood=add(hg,this.hoodM[0],H); this.cape=cloth(this.hoodM[1],40,72) }
  }
  // p = posture, st = {wet:{face,R,L,head,footR,footL}, guide:'face', curl:{L,R}}
  apply(p,st){ const S=spine(p), j={}, bend=(a,b,c)=>1-Math.max(-1,b.clone().sub(a).normalize().dot(c.clone().sub(b).normalize()))
    for(const s of ['L','R']){ const k=s==='R'?1:-1,m=this.limb[s], hip=p.pel.clone().add(V(0,-.01,k*L.hip)), leg=ik(hip,p.foot[s].pos,L.thigh,L.shin,p.knee[s],.072), arm=ik(S.shoulder[s],p.hand[s].pos,L.upper,L.fore,p.elbow[s],.052)
      const eb=bend(S.shoulder[s],arm.joint,arm.end),kb=bend(hip,leg.joint,leg.end), inner=lerp(S.shoulder[s],lerp(S.neck,S.waist,.42),.50), sh=S.shoulder[s], at=f=>lerp(sh,arm.joint,f), fa=f=>lerp(arm.joint,arm.end,f)
      // rolled sleeve: a thicker band above the elbow
      m.sleeve.shape([[inner,.062,.062],[lerp(inner,sh,.72),.066,.066],[at(.16),.063,.063],[at(.42),.058,.058],[at(.58),.058,.058],[at(.63),.064,.064],[at(.72),.065,.065],[at(.745),.056,.056],[at(.73),.045,.045]],
        (t,a)=>.0022*Math.sin(t*88+2.4*Math.cos(a)+Math.sin(3*a))*(t>.55?.55:1),Z)
      m.arm.shape([[at(.56),.044,.044],[at(.80),.043,.042],[arm.joint,.0425,.0420],[fa(.22),.0430,.0410],[fa(.55),.0360,.0335],[fa(.84),.0270,.0240],[fa(1.0),.0245,.0212],[arm.end.clone().add(V(.013,0,0).applyQuaternion(p.hand[s].q)),.0215,.0190]],(t,a)=>.0016*Math.min(1,eb)*Math.exp(-(((t-.29)/.05)**2))*Math.sin(t*140),Z)
      const sd=leg.end.clone().sub(leg.joint).normalize(), sn=f=>lerp(leg.joint,leg.end,f)
      m.leg.shape([[hip.clone(),.070,.070],[lerp(hip,leg.joint,.30),.086,.086],[lerp(hip,leg.joint,.72),.076,.076],[leg.joint,.066,.066],[sn(.30),.064,.062],[sn(.55),.059,.057],[sn(.62),.063,.061],[sn(.66),.061,.059]],
        (t,a)=>.0045*Math.min(1,kb)*Math.exp(-(((t-.43)/.10)**2))*Math.sin(t*105+2*Math.cos(a))+.0024*Math.sin(t*60+2*Math.sin(a)),Z)
      m.shin.shape([[sn(.50),.050,.050],[sn(.70),.044,.042],[sn(.88),.034,.033],[sn(1.0),.0345,.0335],[leg.end.clone().addScaledVector(sd,.018),.030,.030]],null,Z)
      m.foot.position.copy(leg.end);m.foot.quaternion.copy(p.foot[s].q); m.hand.position.copy(arm.end);m.hand.quaternion.copy(p.hand[s].q); curl(m.hand,m.rest,st.curl[s])
      const w=st.wet[s]; m.hm.userData.u.wet.value=m.am.userData.u.wet.value=w; m.am.userData.u.guide.value=m.hm.userData.u.guide.value=st.guide[s]||0
      if(st.hands>w&&!st.guide[s])m.hm.userData.u.wet.value=st.hands
      m.fm.userData.u.wet.value=st.wet['foot'+s]; m.fm.userData.u.guide.value=st.guide['foot'+s]||0
      j[s]={hip,knee:leg.joint,ankle:leg.end,elbow:arm.joint,wrist:arm.end,shoulder:sh} }
    this.joints={...j,...S}; this.head.position.copy(S.skull); this.head.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(S.face,S.up,Z))
    this.faceM.userData.u.wet.value=st.wet.face; this.faceM.userData.u.guide.value=st.guide.face||0; this.hairM.userData.u.wet.value=st.wet.head; this.hairM.userData.u.guide.value=st.guide.head||0
    const hd=(d,f)=>S.skull.clone().addScaledVector(S.up,d).addScaledVector(S.face,f)
    this.neck.shape([[hd(-.060,-.013),.040,.040],[hd(-.085,-.015),.0505,.0495],[lerp(S.neck,S.skull,.40).addScaledVector(S.face,-.010),.0515,.0505],[S.neck.clone(),.054,.056],[lerp(S.neck,S.waist,.14),.060,.070]])
    if(this.woman){ // the scarf: loosened and drawn see-through for masah, so that the hand under it can be seen
      const v=st.veil||0, b=d=>lerp(S.neck,S.waist,d/L.spine2); this.hood.scale.set(1+.15*v,1+.17*v,1+.10*v); this.hood.position.set(.004*v,.012*v,0); this.hoodM[0].opacity=1-.70*v; this.hoodM[0].depthWrite=v<.02; this.hood.castShadow=v<.5
      this.cape.shape([[hd(-.075,-.006),.074,.074],[hd(-.112,-.010),.099,.099],[lerp(hd(-.14,-.012),S.neck,.5),.103,.112],[b(.012),.112,.150],[b(.050),.130,.206],[b(.095),.140,.222],[b(.150),.146,.214]],(t,a)=>.007*smoothstep(t,.35,1)*(Math.sin(a*7+.8)+.6*Math.sin(a*12+2.1))) }
    // the kurta lies over the lap and hangs a little past the stool
    const low=j.L.knee.y<j.R.knee.y?j.L:j.R, knee=V((j.L.knee.x+j.R.knee.x)/2,Math.min(j.L.knee.y,j.R.knee.y),0), along=f=>lerp(p.pel,knee,f), body=d=>d<L.spine2?lerp(S.neck,S.waist,d/L.spine2):lerp(S.waist,p.pel,(d-L.spine2)/L.spine1), th=knee.clone().sub(p.pel).normalize()
    this.robe.shape([[S.neck.clone().addScaledVector(tilt(p.a2),.034),.0560,.0575],[S.neck.clone().addScaledVector(tilt(p.a2),.008),.0585,.0610],[body(.012),.070,.090],[body(.038),.084,.142],[body(.080),.103,.178],[body(.16),.117,.180],[body(.30),.114,.162],[body(.42),.124,.172],[p.pel.clone().addScaledVector(th,.03),.132,.190],[along(.34),.112,.200],[along(.60),.100,.212],[along(.80),.097,.220]],
      (t,a)=>.0055*smoothstep(t,.55,1)*(Math.sin(a*7+.8)+.6*Math.sin(a*12+2.1))+.0032*Math.exp(-(((t-.58)/.09)**2))*Math.max(0,Math.cos(a))*Math.sin(t*74+2.2*Math.sin(2*a+.6))+.0014*Math.exp(-(((t-.34)/.12)**2))*Math.sin(t*46+3*Math.sin(a)+2*Math.sin(3*a)))
  }
}
