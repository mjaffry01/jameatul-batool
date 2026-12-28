import * as T from 'three'
import { L, spine, ik, tilt } from './poses.js'
import { Cloth, weave, kurta, floral, topi } from './cloth.js'
import { headGeo, hoodGeo, handGeo, footGeo, bendToes } from './sculpt.js'
const V=(x,y,z)=>new T.Vector3(x,y,z), Z=V(0,0,1), {smoothstep,clamp}=T.MathUtils
const lerp=(a,b,t)=>a.clone().lerp(b,t)

export class Figure {
  constructor(woman) {
    this.woman=woman; const G=this.group=new T.Group()
    const add=(geo,mat,p=G)=>{const m=new T.Mesh(geo,mat);m.castShadow=m.receiveShadow=true;p.add(m);return m}
    const fabric=(o,rx,ry,b=1.1)=>new T.MeshStandardMaterial({roughness:.94,side:T.DoubleSide,bumpMap:weave(rx,ry),bumpScale:b,...o})
    const skin=new T.MeshStandardMaterial({color:'#d3a583',roughness:.6}), headMat=new T.MeshStandardMaterial({vertexColors:true,roughness:.62})
    const robe=woman?fabric({color:'#eef0ee'},3,3):fabric({map:kurta(),color:'#f7f4ec'},3,3), sleeve=fabric({color:woman?'#eef0ee':'#f7f4ec'},1,2), leg=fabric({color:woman?'#eef0ee':'#efebe0'},1.4,2.4)
    const cloth=(m,r,c,o)=>{const x=new Cloth(m,r,c,o);G.add(x.mesh);return x}
    this.robe=cloth(robe,84,72); this.robe.round=woman; this.limb={}
    const foot=footGeo
    for(const s of ['L','R']){const k=s==='R'?1:-1,fg=foot(k,woman),f=add(fg,woman?new T.MeshStandardMaterial({color:'#f1f0ea',roughness:.95}):skin)
      this.limb[s]={sleeve:cloth(sleeve,46,30,{flat:false}),leg:cloth(leg,44,30,{flat:false}),hand:add(handGeo(k),skin),foot:f,ankle:add(new T.CylinderGeometry(.036,.033,.10,24,1,true).translate(0,.05,0),f.material),rest:{position:fg.attributes.position.clone(),normal:fg.attributes.normal.clone()}}}
    this.neck=cloth(skin.clone(),10,28); this.neck.mesh.material.side=T.DoubleSide
    const H=this.head=new T.Group(); G.add(H); add(headGeo(woman),headMat,H)
    if(woman){ const veil=fabric({map:floral(3,3.4)},4,5); this.cape=cloth(veil,76,80); add(hoodGeo(),fabric({map:floral(1.4,1.2)},2,2),H) }
    else { const pts=[[1.0,-.030],[1.012,.004],[1.0,.030],[.965,.046],[.86,.060],[.60,.071],[.30,.076],[0,.077]].map(p=>new T.Vector2(p[0],p[1]*18)), side=add(new T.CylinderGeometry(1,1.018,1,64,1,true),new T.MeshStandardMaterial({map:topi(),roughness:.9,side:T.DoubleSide}),H)
      const dome=new T.LatheGeometry([[1,0],[.985,.18],[.93,.42],[.78,.70],[.50,.90],[.2,.985],[0,1]].map(p=>new T.Vector2(...p)),64), top=add(dome,new T.MeshStandardMaterial({color:'#fffdf7',roughness:.92,side:T.DoubleSide,bumpMap:weave(3,1),bumpScale:.8}),H)
      side.position.set(-.013,.088,0);side.scale.set(.1085,.050,.0845);side.rotation.z=.10; top.position.set(-.0155,.1125,0);top.scale.set(.1080,.024,.0842);top.rotation.z=.10 }
    this.sway=V(0,0,0); this.vel=V(0,0,0); this.old=null
  }
  // thirty-three beads and a tassel; n beads have passed over the finger
  tasbih(on,n){
    if(!on){if(this.beads)this.beads.visible=false;return}
    if(!this.beads){ const g=this.beads=new T.Group(),m=new T.MeshStandardMaterial({color:'#2f6b52',roughness:.28,metalness:.05}); this.group.add(g)
      this.bead=new T.InstancedMesh(new T.SphereGeometry(.0062,14,10),m,33); this.bead.castShadow=true; this.bead.frustumCulled=false; g.add(this.bead)
      this.imam=new T.Mesh(new T.CapsuleGeometry(.0052,.018,4,12),new T.MeshStandardMaterial({color:'#c69c52',roughness:.35,metalness:.4})); this.tassel=new T.Mesh(new T.ConeGeometry(.0085,.045,14),new T.MeshStandardMaterial({color:'#a3352b',roughness:.9})); g.add(this.imam,this.tassel); for(const x of[this.imam,this.tassel])x.castShadow=true }
    this.beads.visible=true
    const h=this.limb.R.hand,o=V(.088,.002,-.006).applyQuaternion(h.quaternion).add(h.position),side=V(.080,.030,.02).applyQuaternion(h.quaternion).add(h.position).sub(o).setY(0).normalize(),across=V(0,0,1).applyQuaternion(h.quaternion).setY(0).normalize()
    // a long loop that hangs straight down over the finger
    const at=u=>{const a=u*Math.PI*2,w=.0165+.010*Math.sin(a/2)**2;return o.clone().addScaledVector(across,Math.sin(a)*w).add(V(0,.0125-.108*(1-Math.cos(a)),0))},M=new T.Matrix4(),step=1/35.4,s0=n*step
    for(let i=0;i<33;i++){const u=((i+1.7)*step+s0)%1;M.setPosition(at(u));this.bead.setMatrixAt(i,M)} this.bead.instanceMatrix.needsUpdate=true
    const e=at(s0%1),down=V(0,-1,0); this.imam.position.copy(e); this.imam.quaternion.setFromUnitVectors(V(0,1,0),at((s0+.01)%1).sub(at((s0+.99)%1)).normalize()); this.tassel.position.copy(e).addScaledVector(across,Math.sin(s0*Math.PI*2)*.012).addScaledVector(down,.032) }
  // the hem trails a little behind the body and settles
  drift(p,dt){ if(!this.old||!dt||dt>.2){this.old=p.pel.clone();this.sway.set(0,0,0);this.vel.set(0,0,0);return false}
    const v=p.pel.clone().sub(this.old).divideScalar(dt);this.old.copy(p.pel)
    const goal=v.multiplyScalar(-.085);goal.y*=.3;goal.clampLength(0,.055); this.vel.addScaledVector(goal.sub(this.sway),70*dt).multiplyScalar(Math.exp(-9*dt)); this.sway.addScaledVector(this.vel,dt)
    return this.sway.length()>.0006||this.vel.length()>.004 }
  apply(p) {
    const S=spine(p),W=this.woman,j={}
    for(const s of ['L','R']){ const k=s==='R'?1:-1,m=this.limb[s]
      const hip=p.pel.clone().add(V(0,-.01,k*L.hip*(W?.86:1))),leg=ik(hip,p.foot[s].pos,L.thigh,L.shin,p.knee[s],.072),arm=ik(S.shoulder[s],p.hand[s].pos,L.upper,L.fore,p.elbow[s],.052)
      const bend=(a,b,c)=>1-Math.max(-1,b.clone().sub(a).normalize().dot(c.clone().sub(b).normalize()))          // 0 straight, 2 folded
      const eb=bend(S.shoulder[s],arm.joint,arm.end),kb=bend(hip,leg.joint,leg.end)
      const inner=lerp(S.shoulder[s],lerp(S.neck,S.waist,.42),.50),fd=arm.end.clone().sub(arm.joint).normalize(),cuff=arm.end.clone().addScaledVector(fd,.012)
      const loose=W?1.14:1
      m.sleeve.shape([[inner,.062,.062],[lerp(inner,S.shoulder[s],.72),.066*loose,.066*loose],[lerp(S.shoulder[s],arm.joint,.16),.063*loose,.063*loose],[lerp(S.shoulder[s],arm.joint,.55),.056*loose,.056*loose],[arm.joint,.051*loose,.051*loose],[lerp(arm.joint,arm.end,.42),.048*loose,.048*loose],[lerp(arm.joint,arm.end,.80),.041*loose,.041*loose],[cuff,.040*loose,.040*loose]],
        (t,a)=>{const e=Math.exp(-(((t-.56)/.11)**2)),h=Math.exp(-(((t-.20)/.09)**2)),w=Math.exp(-(((t-.90)/.07)**2));return (.0028*Math.min(1,eb)*e*Math.sin(t*78+2.4*Math.cos(a)+Math.sin(3*a))+.0020*h*Math.sin(t*95+3*Math.sin(a))+.0018*w*Math.sin(t*150+2*Math.cos(a+1)))+(t>.965?.0018:0)},Z)
      const sd=leg.end.clone().sub(leg.joint).normalize(),hem=leg.end.clone().addScaledVector(sd,-.028),wd=W?1.10:1
      m.leg.shape([[hip.clone(),.066,.066],[lerp(hip,leg.joint,.30),.084*wd,.084*wd],[lerp(hip,leg.joint,.72),.073*wd,.073*wd],[leg.joint,.066*wd,.066*wd],[lerp(leg.joint,hem,.35),.064*wd,.062*wd],[lerp(leg.joint,hem,.78),.054*wd,.052*wd],[hem,.052*wd,.050*wd]],
        (t,a)=>.0045*Math.min(1,kb)*Math.exp(-(((t-.5)/.12)**2))*Math.sin(t*105+2*Math.cos(a))+.0030*Math.exp(-(((t-.93)/.07)**2))*Math.sin(t*120+2*Math.sin(a)),Z)
      m.ankle.position.copy(leg.end);m.ankle.quaternion.setFromUnitVectors(V(0,1,0),sd.clone().negate());m.foot.position.copy(leg.end);m.foot.quaternion.copy(p.foot[s].q);bendToes(m.foot,m.rest,p.foot[s].toe)
      m.hand.position.copy(arm.end);m.hand.quaternion.copy(p.hand[s].q)
      j[s]={hip,knee:leg.joint,ankle:leg.end,elbow:arm.joint,wrist:arm.end}
    }
    this.joints={...j,...S}
    this.head.position.copy(S.skull); this.head.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(S.face,S.up,Z))
    const hd=(d,f)=>S.skull.clone().addScaledVector(S.up,d).addScaledVector(S.face,f)
    this.neck.shape([[hd(-.060,-.013),.040,.040],[hd(-.085,-.015),.0505,.0495],[lerp(S.neck,S.skull,.40).addScaledVector(S.face,-.010),.0515,.0505],[S.neck.clone(),.054,.056],[lerp(S.neck,S.waist,.14),.060,.070]])
    const knee=lerp(j.L.knee,j.R.knee,.5),ank=lerp(j.L.ankle,j.R.ankle,.5),along=f=>lerp(p.pel,knee,f),body=d=>d<L.spine2?lerp(S.neck,S.waist,d/L.spine2):lerp(S.waist,p.pel,(d-L.spine2)/L.spine1)
    const spread=Math.abs(j.R.knee.z-j.L.knee.z)/2,thigh=knee.clone().sub(p.pel).normalize(),spineDir=S.waist.clone().sub(S.neck).normalize(),straight=smoothstep(p.pel.distanceTo(ank),.55,.86),fold=1-clamp(spineDir.dot(thigh),-1,1),sit=smoothstep(thigh.x,.86,.96)
    const sway=(v,f)=>v.addScaledVector(this.sway,f), hang=clamp(1-fold*.6,.25,1)
    const drape=(from,amp)=>(t,a)=>{const h=smoothstep(t,from,1);return amp*h*hang*(Math.sin(a*7+.8)+.6*Math.sin(a*12+2.1)+.4*Math.sin(a*3+4))+.0030*Math.min(1.1,fold)*Math.exp(-(((t-.56)/.09)**2))*Math.max(0,Math.cos(a))*Math.sin(t*74+2.2*Math.sin(2*a+.6))+.0011*Math.exp(-(((t-.34)/.10)**2))*Math.sin(t*46+3*Math.sin(a)+2*Math.sin(3*a))}
    const rings=[[S.neck.clone().addScaledVector(tilt(p.a2),.034),.0560,.0575],[S.neck.clone().addScaledVector(tilt(p.a2),.008),.0585,.0610],[body(.012),.070,.090],[body(.038),.084,.142],[body(.080),.103,.178],[body(.16),.117,.180],[body(.30),.112,.160],[body(.42),.119,.168],[p.pel.clone().addScaledVector(thigh,.03),W?.146:.134,W?.198:.186]]
    if(W){ const low=f=>lerp(knee,ank,f*straight),pool=knee.clone().addScaledVector(thigh,.085); pool.y=Math.min(pool.y,.028)
      rings.push([along(.5),.130,Math.max(.188,spread+.10)],[along(.97),mixn(.112,.128,straight),Math.max(.186,spread+.12)],[lerp(lerp(knee,pool,.6),low(.5),straight),mixn(.062,.142,straight),mixn(spread+.105,.192,straight)],[sway(lerp(pool,low(.93),straight),1.2),mixn(.012,.168,straight),mixn(spread+.045,.206,straight)])
    } else rings.push([sway(along(.34),.3),.133,Math.max(.194,spread+.095)],[sway(along(.68),.7),.130,Math.max(.202,spread+.10)],[sway(along(.95),1.1),mixn(.134,.110,sit),Math.max(.212,spread+.108)])
    this.robe.shape(rings,drape(.52,W?.0075*(.3+.7*straight):.0062))
    if(W){ const cover=smoothstep(-thigh.y,.3,.62),D=(d,f)=>body(d).addScaledVector(S.face,f)
      this.cape.shape([[hd(-.075,-.006),.074,.074],[hd(-.112,-.010),.099,.099],[lerp(hd(-.14,-.012),S.neck,.5),.103,.110],[body(.016),.108,.150],[body(.065),.128,.215],[body(.14),.146,.240],[body(.28),.158,.232],[body(.42),.162,.226],[p.pel.clone().addScaledVector(thigh,.03+.05*cover),.152+.028*cover,.214+.020*cover],[sway(along(.10+.24*cover),.6),.152+.028*cover,.216+.026*cover],[sway(along(.14+.50*cover),1.2),.154+.030*cover,.220+.034*cover]],drape(.45,.0105)) }
  }
}
const mixn=(a,b,t)=>a+(b-a)*t
