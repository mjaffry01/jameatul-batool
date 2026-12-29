// The courtyard of the namaz lesson, with a stone basin, a brass tap and running water.
import * as T from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { Stage } from '../../namaz/source/stage.js'
import { tex } from '../../namaz/source/cloth.js'
import { Figure, clockU } from './figure.js'
import { TAP, POOL } from './motion.js'
const V=(x,y,z)=>new T.Vector3(x,y,z), clamp=T.MathUtils.clamp
const VIEWS={ wide:[34,12,2.55,.44,.62,0], tap:[36,24,1.45,.52,.78,0], mouth:[62,6,1.15,.40,.99,0], face:[118,7,1.12,.38,.98,-.02], armR:[36,30,1.35,.50,.70,.06], armL:[144,30,1.35,.50,.70,-.06], head:[112,24,1.10,.20,1.10,0], foot:[14,33,1.15,.47,.36,.08], footL:[166,33,1.15,.47,.36,-.08], side:[4,8,2.6,.44,.62,0], front:[72,12,2.5,.40,.64,0] }
export class Place extends Stage {
  constructor(c){ super(c); const s=this.scene
    const side=new T.DirectionalLight('#fff3e2',1.25); side.position.set(2.6,2.4,-2.4); s.add(side)
    // the prayer rug and turbah are not needed here
    for(const m of [...s.children]) if(m===this.turbah||m===this.halo||m===this.marks||m===this.blob||(m.isMesh&&['BoxGeometry','PlaneGeometry'].includes(m.geometry.type)&&(m.geometry.parameters.width===1.78||m.geometry.parameters.width===.055)))s.remove(m)
    const env=new T.PMREMGenerator(this.r); this.env=env.fromScene(new RoomEnvironment(),.03).texture
    this.cam.near=.05; this.cam.updateProjectionMatrix(); Object.assign(this.sun.shadow.camera,{left:-1.3,right:1.6,top:1.5,bottom:-1.3}); this.sun.shadow.camera.updateProjectionMatrix()
    const add=(g,m,x=0,y=0,z=0)=>{const q=new T.Mesh(g,m);q.position.set(x,y,z);q.castShadow=q.receiveShadow=true;s.add(q);return q}
    const marble=tex(512,512,(g,W)=>{g.fillStyle='#efe9dc';g.fillRect(0,0,W,W);let q=5;const r=()=>(q=q*16807%2147483647)/2147483647;for(let i=0;i<60;i++){g.strokeStyle=`rgba(140,128,108,${.04+r()*.11})`;g.lineWidth=.6+r()*2.4;g.beginPath();let x=r()*W,y=r()*W;g.moveTo(x,y);for(let k=0;k<7;k++)g.lineTo(x+=(r()-.4)*90,y+=(r()-.5)*90);g.stroke()}})
    const st=new T.MeshStandardMaterial({map:marble,roughness:.42,envMap:this.env,envMapIntensity:.25}), st2=new T.MeshStandardMaterial({color:'#e6dfcf',roughness:.5}), brass=new T.MeshStandardMaterial({color:'#c4964a',roughness:.24,metalness:.95,envMap:this.env,envMapIntensity:1.1}), green=new T.MeshStandardMaterial({color:'#24594a',roughness:.35,envMap:this.env,envMapIntensity:.3})
    // basin
    const rr=(p,x0,x1,z0,z1,r)=>{p.moveTo(x0+r,z0);p.lineTo(x1-r,z0);p.quadraticCurveTo(x1,z0,x1,z0+r);p.lineTo(x1,z1-r);p.quadraticCurveTo(x1,z1,x1-r,z1);p.lineTo(x0+r,z1);p.quadraticCurveTo(x0,z1,x0,z1-r);p.lineTo(x0,z0+r);p.quadraticCurveTo(x0,z0,x0+r,z0);return p}
    const X0=.665,X1=1.09,Zw=.46, rim=rr(new T.Shape(),X0,X1,-Zw,Zw,.05); rim.holes.push(rr(new T.Path(),X0+.05,X1-.05,-Zw+.05,Zw-.05,.04))
    const g=new T.ExtrudeGeometry(rim,{depth:.22,bevelEnabled:true,bevelSize:.010,bevelThickness:.010,bevelSegments:4,curveSegments:10}); g.rotateX(-Math.PI/2); g.scale(1,1,-1); {const I=g.index;if(I)for(let i=0;i<I.count;i+=3){const a=I.getX(i);I.setX(i,I.getX(i+2));I.setX(i+2,a)}else for(const k of['position','normal','uv']){const A=g.attributes[k],n=A.itemSize,a=A.array;for(let i=0;i<A.count;i+=3)for(let c=0;c<n;c++){const q=a[i*n+c];a[i*n+c]=a[(i+2)*n+c];a[(i+2)*n+c]=q}}} g.computeVertexNormals()
    {const u=g.attributes.uv.array;for(let i=0;i<u.length;i++)u[i]*=1.6} add(g,st,0,.205,0)
    add(new T.BoxGeometry(X1-X0-.02,.20,Zw*2-.02),st2,(X0+X1)/2,.10,0); add(new T.BoxGeometry(X1-X0+.012,.05,Zw*2+.012),green,(X0+X1)/2,.165,0); add(new T.BoxGeometry(X1-X0+.05,.035,Zw*2+.05),st2,(X0+X1)/2,.0175,0)
    // water in the basin
    this.poolG=new T.PlaneGeometry(X1-X0-.09,Zw*2-.09,34,70).rotateX(-Math.PI/2); this.waterM=new T.MeshStandardMaterial({color:'#4f7f86',roughness:.05,metalness:.1,envMap:this.env,envMapIntensity:1.15,transparent:true,opacity:.62})
    this.pool=add(this.poolG,this.waterM,(X0+X1)/2,POOL,0); this.pool.castShadow=false; add(new T.BoxGeometry(X1-X0-.08,.01,Zw*2-.08),new T.MeshStandardMaterial({color:'#8fa79a',roughness:.8}),(X0+X1)/2,.222,0)
    // tap
    const curve=new T.CatmullRomCurve3([V(.985,.42,0),V(.985,.72,0),V(.975,.90,0),V(.915,.985,0),V(.820,.985,0),V(.745,.935,0),V(TAP.x,TAP.y+.02,0)]); add(new T.TubeGeometry(curve,60,.0125,18),brass)
    add(new T.CylinderGeometry(.018,.0165,.035,24),brass,TAP.x,TAP.y+.018,0); add(new T.CylinderGeometry(.030,.040,.045,28),brass,.985,.445,0); add(new T.SphereGeometry(.021,20,14),brass,.985,.70,0)
    const h=add(new T.CylinderGeometry(.006,.006,.12,12),brass,.985,.70,0); h.rotation.x=Math.PI/2; for(const k of[-1,1])add(new T.SphereGeometry(.011,16,12),brass,.985,.70,k*.062)
    // stool and footrest
    const wood=new T.MeshStandardMaterial({color:'#8a5c38',roughness:.6}); const top=add(new T.CylinderGeometry(.205,.205,.035,48),wood,-.015,.312,0); top.scale.set(1,1,1.05); for(let i=0;i<4;i++){const a=Math.PI/4+i*Math.PI/2,l=add(new T.CylinderGeometry(.017,.013,.31,14),wood,-.015+Math.cos(a)*.150,.150,Math.sin(a)*.150);l.rotation.set(Math.sin(a)*.14,0,-Math.cos(a)*.14)}
    add(new T.BoxGeometry(.262,.045,.176),st,.508,.2205,0); add(new T.BoxGeometry(.225,.20,.140),st2,.508,.10,0)
    // a brass lota beside the basin
    const lota=new T.LatheGeometry([[0,0],[.045,0],[.050,.012],[.036,.024],[.072,.060],[.086,.100],[.074,.140],[.040,.168],[.036,.185],[.054,.205],[.050,.206],[.032,.186]].map(p=>new T.Vector2(...p)),44); const lm=brass.clone(); lm.side=T.DoubleSide; add(lota,lm,.52,0,-.46)
    const mat=add(new T.BoxGeometry(1.02,.010,.98),new T.MeshStandardMaterial({color:'#3d6b5c',roughness:1}),.14,.005,0); mat.castShadow=false; const m2=add(new T.BoxGeometry(.95,.0105,.91),new T.MeshStandardMaterial({color:'#dcd3bb',roughness:1}),.14,.0055,0);m2.castShadow=false
    // running water
    const wtex=tex(64,256,(g,W,H)=>{g.fillStyle='#808080';g.fillRect(0,0,W,H);let q=3;const r=()=>(q=q*16807%2147483647)/2147483647;for(let i=0;i<70;i++){const x=r()*W,y=r()*H,l=30+r()*90;for(const d of[-H,0,H]){g.fillStyle=`rgba(${r()<.5?'255,255,255':'0,0,0'},.20)`;g.beginPath();g.ellipse(x,y+d,1.5+r()*3,l/2,0,0,7);g.fill()}}},false,2,1); this.wtex=wtex
    const wet=new T.MeshStandardMaterial({color:'#e4f4fb',roughness:.05,metalness:.05,envMap:this.env,envMapIntensity:1.6,transparent:true,opacity:.42,bumpMap:wtex,bumpScale:3,depthWrite:false,side:T.DoubleSide})
    this.stream=add(new T.CylinderGeometry(.0088,.0066,1,20,30,true).translate(0,-.5,0),wet,TAP.x,TAP.y,0); this.stream.castShadow=false
    this.held=add(new T.SphereGeometry(1,28,16),new T.MeshStandardMaterial({color:'#cfeaf3',roughness:.03,envMap:this.env,envMapIntensity:1.6,transparent:true,opacity:.55,depthWrite:false})); this.held.castShadow=false
    this.N=260; this.drops=new T.InstancedMesh(new T.SphereGeometry(1,10,8),new T.MeshStandardMaterial({color:'#e8f6fc',roughness:.04,envMap:this.env,envMapIntensity:1.9,transparent:true,opacity:.80}),this.N); this.drops.frustumCulled=false; s.add(this.drops)
    this.D=Array.from({length:this.N},()=>({life:0,p:V(0,-9,0),v:V(0,0,0),r:.003})); this.di=0; this.rip=[]; this.acc=0; this.figs={}; this.setPerson(false); this.time=0
    this.view={...this.v('wide')}; this.goal={...this.view} }
  setPerson(w){ for(const k in this.figs)this.figs[k].group.visible=false; if(!this.figs?.[w]){this.figs=this.figs||{};this.figs[w]=new Figure(w);this.scene.add(this.figs[w].group)} this.fig0=this.figs[w]; this.fig0.group.visible=true; this.dirty=true }
  v(n){const [az,el,d,tx,ty,tz]=VIEWS[n]||VIEWS.wide;return{az,el,d,tx,ty,tz}}
  suggest(n){ if(this.auto){this.goal={...this.v(n||'wide')}; let q=(this.goal.az-this.view.az)%360; if(q>180)q-=360; if(q<-180)q+=360; this.goal.az=this.view.az+q} }
  look(n){ this.auto=n==='auto'; if(!this.auto)this.goal={...this.v(n)} }
  controls(){ const el=this.canvas,pt=new Map();let pinch=0; const zoom=k=>{this.goal.d=clamp(this.goal.d*k,.75,4.2)}, hand=()=>{if(this.auto){this.auto=false;this.onManual?.()}}
    el.addEventListener('pointerdown',e=>{pt.set(e.pointerId,[e.clientX,e.clientY]);el.setPointerCapture(e.pointerId)}); const up=e=>{pt.delete(e.pointerId);pinch=0}; el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up)
    el.addEventListener('pointermove',e=>{const o=pt.get(e.pointerId);if(!o)return;const n=[e.clientX,e.clientY];pt.set(e.pointerId,n); if(pt.size===2){const[a,b]=[...pt.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pinch)zoom(pinch/d);pinch=d}else{this.goal.az-=(n[0]-o[0])*.35;this.goal.el=clamp(this.goal.el+(n[1]-o[1])*.25,2,70)} hand()})
    el.addEventListener('wheel',e=>{if(!e.ctrlKey&&!e.metaKey)return;e.preventDefault();zoom(1+e.deltaY*.002)},{passive:false}) }
  nudge(az,z){this.goal.az+=az;this.goal.d=clamp(this.goal.d*z,.75,4.2);if(this.auto){this.auto=false;this.onManual?.()}}
  drop(p,v,r,life=1.2){const d=this.D[this.di=(this.di+1)%this.N];d.p.copy(p);d.v.copy(v);d.r=r;d.life=life}
  // sc = what motion.js says is happening now
  show(sc,dt){ this.time+=dt; clockU.value=this.time; const F=this.fig0; F.apply(sc.p,sc); const J=F.joints, H=s=>F.limb[s].hand, rnd=(a=1)=>(Math.random()-.5)*a
    const under=s=>{const h=H(s),q=V(.075,-.012,0).applyQuaternion(h.quaternion).add(h.position);return Math.hypot(q.x-TAP.x,q.z)<.075&&q.y<TAP.y&&q.y>.6?q.y:0}
    const hit=Math.max(under('L'),under('R')), end=hit||POOL; this.stream.visible=sc.running; this.stream.scale.set(1,TAP.y-end,1); this.wtex.offset.y=(this.time*2.2)%1
    // water carried in the palm
    const h=H(sc.hand||'R'), k=sc.hand?clamp(sc.hold,0,1):0; this.held.visible=k>.03&&sc.phase!=='wipe'; if(this.held.visible){this.held.position.copy(V(.068,-.0155,0).applyQuaternion(h.quaternion).add(h.position));this.held.quaternion.copy(h.quaternion);this.held.scale.set(.034*Math.sqrt(k),.008*k,.022*Math.sqrt(k))}
    let n=0; const every=r=>{n=0;const a=r*dt;n=Math.floor(a)+(Math.random()<a%1?1:0);return n}
    if(sc.running){ for(let i=every(hit?70:26);i>0;i--)this.drop(V(TAP.x+rnd(.03),end+.006,rnd(.03)),V(rnd(.55),.25+Math.random()*(hit?.45:.5),rnd(.55)),.0012+Math.random()*.0022,.8); if(Math.random()<dt*9)this.rip.push([TAP.x+rnd(.05),rnd(.05),this.time,.0030]) }
    if(sc.phase==='wipe'&&sc.running){ const w=sc.key==='R'||sc.key==='L'; for(let i=every(w?75:60);i>0;i--){ const q=V(.03+Math.random()*.09,-.010,rnd(.06)).applyQuaternion(h.quaternion).add(h.position); this.drop(q,V(rnd(.10),-.05,rnd(.10)),.0014+Math.random()*.0024) }
      if(sc.key==='face')for(let i=every(34*sc.u);i>0;i--){const c=J.skull.clone().addScaledVector(J.up,-.108).addScaledVector(J.face,.055+rnd(.05)).add(V(0,0,rnd(.05)));this.drop(c,V(.04,0,0),.0018+Math.random()*.002)}
      if(w)for(let i=every(40);i>0;i--){const m=J[sc.key],a=m.elbow.clone().lerp(m.wrist,Math.random()*Math.min(1,sc.u*1.4));a.y-=.035;this.drop(a,V(rnd(.05),0,rnd(.05)),.0016+Math.random()*.002)} }
    if(['pour','fill','rub','carry'].includes(sc.phase))for(let i=every(sc.phase==='carry'?10:34);i>0;i--)this.drop(h.position.clone().add(V(.055,-.035,rnd(.05)).applyQuaternion(h.quaternion)),V(rnd(.1),-.1,rnd(.1)),.0014+Math.random()*.002)
    if(sc.phase==='spit'&&sc.u>.6)for(let i=every(120);i>0;i--)this.drop(J.skull.clone().addScaledVector(J.face,.10).addScaledVector(J.up,-.065),J.face.clone().multiplyScalar(.75).add(V(rnd(.12)+.35,rnd(.1),rnd(.14))),.0012+Math.random()*.0018)
    // off a wet arm or face afterwards, a few last drops
    if(sc.phase==='off'&&sc.running)for(let i=every(9);i>0;i--)this.drop(h.position.clone().add(V(.10,-.01,0).applyQuaternion(h.quaternion)),V(0,-.05,0),.0022)
    const M=new T.Matrix4(),Q=new T.Quaternion(),Y=V(0,1,0),S=V(1,1,1); this.D.forEach((d,i)=>{ if(d.life>0){d.life-=dt;d.v.y-=9.8*dt;d.p.addScaledVector(d.v,dt);const inPool=d.p.x>.70&&d.p.x<1.05&&Math.abs(d.p.z)<.42; if(d.p.y<(inPool?POOL:.012)){d.life=0;if(inPool&&this.rip.length<26)this.rip.push([d.p.x,d.p.z,this.time,.0016])}}
      if(d.life<=0){M.makeScale(0,0,0)}else{const v=d.v.length();Q.setFromUnitVectors(Y,v>.01?d.v.clone().divideScalar(v):Y);S.set(d.r,d.r*(1+Math.min(2.4,v*.8)),d.r);M.compose(d.p,Q,S)} this.drops.setMatrixAt(i,M)}); this.drops.instanceMatrix.needsUpdate=true
    // ripples
    this.rip=this.rip.filter(r=>this.time-r[2]<1.7).slice(-26); const P=this.poolG.attributes.position,ox=this.pool.position.x; for(let i=0;i<P.count;i++){const x=P.getX(i)+ox,z=P.getZ(i);let y=.0006*Math.sin(x*42+this.time*2.1)+.0006*Math.sin(z*36-this.time*1.7);for(const r of this.rip){const a=this.time-r[2],e=Math.hypot(x-r[0],z-r[1])-a*.24;if(e<.06&&e>-.09)y+=r[3]*Math.exp(-a*2-e*e*1500)*Math.cos(e*150)}P.setY(i,y)} P.needsUpdate=true; this.poolG.computeVertexNormals(); this.dirty=true }
  render(dt,snap){ const el=this.canvas,w=el.clientWidth,h=el.clientHeight; if(!w||!h)return
    if(w!==this.size[0]||h!==this.size[1]){this.size=[w,h];this.r.setPixelRatio(Math.min(devicePixelRatio||1,2));this.r.setSize(w,h,false);this.cam.aspect=w/h;this.cam.updateProjectionMatrix();this.dirty=true}
    const v=this.view,g=this.goal,k=snap?1:1-Math.exp(-dt*2.4); for(const q in v){const d=(g[q]-v[q])*k;if(Math.abs(d)>1e-5)this.dirty=true;v[q]+=d} if(!this.dirty)return; this.dirty=false
    const fit=Math.max(1,1.24/this.cam.aspect)*v.d,a=v.az*Math.PI/180,e=v.el*Math.PI/180
    this.cam.position.set(v.tx+Math.sin(a)*Math.cos(e)*fit,v.ty+Math.sin(e)*fit,v.tz+Math.cos(a)*Math.cos(e)*fit); this.cam.lookAt(v.tx,v.ty,v.tz); this.r.render(this.scene,this.cam) }
}
