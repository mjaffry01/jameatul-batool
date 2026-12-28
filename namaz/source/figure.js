import * as T from 'three'
import { L, spine, ik, tilt } from './poses.js'
const V = (x,y,z) => new T.Vector3(x,y,z)
const UP = V(0,1,0), Z = V(0,0,1)

function limb(len, r0, r1, mat) {
  const pts=[]
  for (let i=0;i<=8;i++){const a=-Math.PI/2+i/8*Math.PI/2;pts.push(new T.Vector2(Math.cos(a)*r0,Math.sin(a)*r0))}
  for (let i=1;i<6;i++){const t=i/6;pts.push(new T.Vector2(r0+(r1-r0)*t+Math.sin(t*Math.PI)*r0*.05,len*t))}
  for (let i=0;i<=8;i++){const a=i/8*Math.PI/2;pts.push(new T.Vector2(Math.cos(a)*r1,len+Math.sin(a)*r1))}
  pts[0].x=0; pts[pts.length-1].x=0
  const m = new T.Mesh(new T.LatheGeometry(pts,28),mat); m.castShadow=m.receiveShadow=true
  return m
}
const span = (m,a,b) => { m.position.copy(a); m.quaternion.setFromUnitVectors(UP,b.clone().sub(a).normalize()) }

// A tube of cloth re-lofted every frame along a bending centre line
class Cloth {
  constructor(mat, rows, folds) {
    this.rows=rows; this.cols=48; this.folds=folds
    const n=(rows+1)*(this.cols+1), idx=[]
    this.g=new T.BufferGeometry()
    this.g.setAttribute('position',new T.BufferAttribute(new Float32Array(n*3),3))
    for(let i=0;i<rows;i++)for(let j=0;j<this.cols;j++){
      const a=i*(this.cols+1)+j,b=a+this.cols+1
      idx.push(a,a+1,b,b,a+1,b+1)
    }
    this.g.setIndex(idx)
    this.mesh=new T.Mesh(this.g,mat); this.mesh.castShadow=this.mesh.receiveShadow=true; this.mesh.frustumCulled=false
  }
  // rings: [centre, halfDepth, halfWidth]
  shape(rings) {
    const curve=new T.CatmullRomCurve3(rings.map(r=>r[0]),false,'centripetal'), pos=this.g.attributes.position
    const n=rings.length-1
    for(let i=0;i<=this.rows;i++){
      const t=i/this.rows, f=t*n, k=Math.min(n-1,Math.floor(f)), u=f-k
      const g=q=>{const a=rings[Math.max(0,k-1)][q],b=rings[k][q],c=rings[k+1][q],d=rings[Math.min(n,k+2)][q]
        return .5*((2*b)+(c-a)*u+(2*a-5*b+4*c-d)*u*u+(3*b-a-3*c+d)*u*u*u)}
      const c=curve.getPoint(t), tan=curve.getTangent(t); tan.z=0; tan.normalize()
      const N=Z.clone().cross(tan), dep=g(1), wid=g(2)
      for(let j=0;j<=this.cols;j++){
        const a=j/this.cols*Math.PI*2, ca=Math.cos(a), sa=Math.sin(a)
        const sq=Math.pow(Math.abs(ca)**2.4+Math.abs(sa)**2.4,-1/2.4)
        const w=sq*(1+this.folds*t*t*Math.cos(a*11+1.3))
        const x=c.x+N.x*dep*ca*w, y=c.y+N.y*dep*ca*w, z=c.z+wid*sa*w
        pos.setXYZ(i*(this.cols+1)+j,x,Math.max(.012,y),z)
      }
    }
    pos.needsUpdate=true; this.g.computeVertexNormals()
    const nm=this.g.attributes.normal   // close the seam
    for(let i=0;i<=this.rows;i++){const a=i*(this.cols+1),b=a+this.cols
      const v=V(nm.getX(a)+nm.getX(b),nm.getY(a)+nm.getY(b),nm.getZ(a)+nm.getZ(b)).normalize()
      nm.setXYZ(a,v.x,v.y,v.z);nm.setXYZ(b,v.x,v.y,v.z)}
  }
}
function capsule(r,len,mat){const m=new T.Mesh(new T.CapsuleGeometry(r,len,6,14),mat);m.castShadow=true;m.rotation.z=-Math.PI/2;return m}
function handMesh(mat, s) {
  const g=new T.Group()
  const palm=new T.Mesh(new T.SphereGeometry(1,24,18),mat); palm.scale.set(.054,.0165,.041); palm.position.set(.05,0,0); palm.castShadow=true; g.add(palm)
  ;[[-1.5,.058],[-.5,.068],[.5,.064],[1.5,.050]].forEach(([k,len])=>{
    const f=capsule(.0096,len,mat); f.position.set(.083+len/2,-.001,-s*k*-.0188*-1); g.add(f)})
  const th=capsule(.0112,.045,mat); th.position.set(.062,-.004,-s*.046); th.rotation.set(0,s*.42,-Math.PI/2,'YZX'); g.add(th)
  return g
}
function footMesh(mat) {
  const g=new T.Group()
  const ell=(x,y,z,a,b,c,p=g)=>{const m=new T.Mesh(new T.SphereGeometry(1,24,18),mat);m.position.set(x,y,z);m.scale.set(a,b,c);m.castShadow=true;p.add(m);return m}
  ell(-.022,-.042,0,.040,.036,.031); ell(.045,-.038,0,.092,.034,.036).rotation.z=-.16; ell(0,-.012,0,.042,.045,.034)
  const toes=new T.Group(); toes.position.set(.115,-.058,0); g.add(toes)
  ell(0,0,0,.030,.0175,.041,toes); ell(.034,-.003,0,.036,.013,.038,toes)
  g.userData.toes=toes
  return g
}

export class Figure {
  constructor(woman) {
    this.woman=woman; this.group=new T.Group()
    const M=(c,r=.86,o={})=>new T.MeshStandardMaterial({color:c,roughness:r,...o})
    const skin=M('#c18f69',.62), cloth=M(woman?'#e9edec':'#f6f3ea',.93,{side:T.DoubleSide}), trouser=M(woman?'#e4e9e8':'#e9e5da',.93)
    const add=m=>(this.group.add(m),m)
    this.mats={cloth}
    this.robe=new Cloth(cloth,56,woman?.055:.035); add(this.robe.mesh)
    this.limbs={}
    for(const s of ['L','R']) this.limbs[s]={
      thigh:add(limb(L.thigh,woman?.084:.080,woman?.084:.070,trouser)),
      shin:add(limb(L.shin-.045,woman?.086:.069,woman?.066:.053,trouser)),
      upper:add(limb(L.upper,.064,.053,cloth)), fore:add(limb(L.fore-.012,.053,.043,cloth)),
      hand:add(handMesh(skin,s==='R'?1:-1)), foot:add(footMesh(woman?trouser:skin)) }
    this.neck=add(limb(.10,.056,.052,skin))
    this.head=add(new T.Group())
    const part=(geo,mat,x,y,z,a,b,c)=>{const m=new T.Mesh(geo,mat);m.position.set(x,y,z);m.scale.set(a,b,c);m.castShadow=true;this.head.add(m);return m}
    const ball=new T.SphereGeometry(1,40,30)
    part(ball,skin,0,.01,0,.100,.118,.080); part(ball,skin,.020,-.052,0,.068,.066,.058)
    part(ball,skin,.103,-.012,0,.015,.024,.0125)
    if(!woman){
      const hair=M('#2b211c',.95), cap=M('#fffdf6',.9)
      part(ball,hair,-.012,.014,0,.098,.112,.0825)
      part(new T.SphereGeometry(1,40,20,0,Math.PI*2,Math.PI*.56,Math.PI*.44),hair,.026,-.040,0,.080,.092,.068)
      part(new T.CylinderGeometry(.99,1.02,1,48),cap,-.008,.083,0,.099,.056,.087)
      part(new T.SphereGeometry(1,40,12,0,Math.PI*2,0,Math.PI/2),cap,-.008,.110,0,.098,.026,.086)
      for(const s of [-1,1]) part(ball,skin,-.004,-.004,s*.083,.017,.028,.010)
    } else {
      const veil=M('#eff2f1',.93,{side:T.DoubleSide})
      // hood: a shell with an opening for the face
      const hood=new T.SphereGeometry(1,56,40,0,Math.PI*2,.92,Math.PI-.92)
      const h=part(hood,veil,-.006,.002,0,.112,.120,.100); h.rotation.z=-Math.PI/2; h.scale.set(.142,.116,.103)
      const rim=new T.Mesh(new T.TorusGeometry(1,.075,12,56),veil); rim.rotation.y=Math.PI/2; rim.position.set(.066,0,0); rim.scale.set(.080,.102,.10); rim.castShadow=true; this.head.add(rim)
      this.cape=new Cloth(veil,52,.045); add(this.cape.mesh)
    }
  }
  apply(p) {
    const S=spine(p), W=this.woman, j={}
    for(const s of ['L','R']){
      const k=s==='R'?1:-1, m=this.limbs[s]
      const hip=p.pel.clone().add(V(0,-.01,k*L.hip*(W?.86:1)))
      const leg=ik(hip,p.foot[s].pos,L.thigh,L.shin,p.knee[s],.072)
      span(m.thigh,hip,leg.joint); span(m.shin,leg.joint,leg.end)
      m.foot.position.copy(leg.end); m.foot.quaternion.copy(p.foot[s].q); m.foot.userData.toes.rotation.z=p.foot[s].toe*Math.PI/180
      const arm=ik(S.shoulder[s],p.hand[s].pos,L.upper,L.fore,p.elbow[s],.052)
      span(m.upper,S.shoulder[s],arm.joint); span(m.fore,arm.joint,arm.end)
      m.hand.position.copy(arm.end); m.hand.quaternion.copy(p.hand[s].q)
      j[s]={hip,knee:leg.joint,ankle:leg.end,elbow:arm.joint,wrist:arm.end}
    }
    this.joints={...j,...S}
    span(this.neck,S.neck,S.skull)
    this.head.position.copy(S.skull)
    this.head.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(S.face,S.up,Z))
    const knee=j.L.knee.clone().add(j.R.knee).multiplyScalar(.5), ank=j.L.ankle.clone().add(j.R.ankle).multiplyScalar(.5)
    const along=(f)=>p.pel.clone().lerp(knee,f), body=(d,off=0)=>{ // d metres below the neck
      const v=d<L.spine2?S.neck.clone().lerp(S.waist,d/L.spine2):S.waist.clone().lerp(p.pel,(d-L.spine2)/L.spine1); return v}
    const spread=Math.abs(j.R.knee.z-j.L.knee.z)/2
    const thighDir=knee.clone().sub(p.pel).normalize()
    // how straight the leg is: a long dress falls to the ankle only when standing
    const straight=T.MathUtils.smoothstep(p.pel.distanceTo(ank),.55,.86)
    const rings=[[body(-.012),.050,.056],[body(.008),.066,.100],[body(.035),.088,.196],[body(.15),.118,.182],[body(.30),.112,.156],[body(.42),.118,.166],[p.pel.clone().addScaledVector(thighDir,.03),W?.150:.134,W?.204:.188]]
    if(W){
      const low=f=>knee.clone().lerp(ank,f*straight).addScaledVector(thighDir,(1-straight)*.05*f)
      rings.push([along(.5),.128,Math.max(.185,spread+.10)],[along(.97),.122,Math.max(.182,spread+.10)],[low(.5),.128+.012*straight,.186+spread*.2],[low(.9).addScaledVector(thighDir,(1-straight)*.035),.022+.141*straight,.05+.153*straight])
    } else rings.push([along(.34),.132,Math.max(.194,spread+.095)],[along(.68),.128,Math.max(.200,spread+.10)],[along(.93),.128,Math.max(.206,spread+.105)])
    this.robe.shape(rings)
    if(W){
      const cover=T.MathUtils.smoothstep(-thighDir.y,.3,.62)   // the veil falls to the knees, but gathers at the lap when sitting
      const back=S.face.clone().multiplyScalar(-1)
      this.cape.shape([[S.skull.clone().addScaledVector(S.up,-.035).addScaledVector(back,.01),.098,.090],[S.neck.clone().addScaledVector(tilt(p.a2),.045),.092,.096],[body(.03),.112,.170],[body(.12),.142,.238],[body(.27),.158,.226],[body(.42),.160,.222],[p.pel.clone().addScaledVector(thighDir,.03+.05*cover),.150+.026*cover,.212+.018*cover],[along(.10+.22*cover),.150+.026*cover,.212+.026*cover],[along(.14+.44*cover),.152+.024*cover,.214+.032*cover]])
    }
  }
}
