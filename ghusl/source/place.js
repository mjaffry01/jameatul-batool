// The bath house: tiled walls, pail and lota, the pool for ghusl under water, and the table for washing the deceased.
import * as T from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { Stage } from '../../namaz/source/stage.js'
import { tex } from '../../namaz/source/cloth.js'
import { GhuslFigure, clockU } from './figure.js'
import { GRIP, SHELF, PAIL, LEVEL } from './motion.js'
const V=(x,y,z)=>new T.Vector3(x,y,z), clamp=T.MathUtils.clamp, ss=T.MathUtils.smoothstep
//        azimuth, height, distance, centre x y z
const VIEWS={ whole:[52,7,3.75,.12,.93,0], face:[58,5,2.35,.06,1.32,0], head:[44,6,2.75,.10,1.32,.02], right:[20,6,3.45,.12,.95,.04], left:[158,6,3.45,.12,.95,-.04], pool:[20,9,4.0,0,.84,0], table:[60,27,3.9,.36,.92,.02], tableHead:[88,20,2.75,.36,1.12,-.40], front:[84,6,3.6,.10,.93,0], side:[4,6,3.6,.12,.93,0] }
const TINT={pure:'#ffffff',sidr:'#cfe3a6',camphor:'#eef6ff'}, LIQUID={pure:'#8fd0e6',sidr:'#7f9a45',camphor:'#eef3f7'}
const rnd0=q=>()=>(q=q*16807%2147483647)/2147483647
const star=(g,x,y,r,k=.62)=>{g.beginPath();for(let i=0;i<16;i++){const a=i*Math.PI/8,q=i%2?r*k:r;g[i?'lineTo':'moveTo'](x+Math.cos(a)*q,y+Math.sin(a)*q)}g.closePath()}
const zellige=()=>tex(1024,1024,(g,W)=>{const r=rnd0(17),C=['#1f7f7a','#2b8f88','#17685f','#2f9b93','#1b7470'];g.fillStyle='#f3eee0';g.fillRect(0,0,W,W);const n=4,c=W/n
  for(let i=0;i<n;i++)for(let j=0;j<n;j++){const x=(i+.5)*c,y=(j+.5)*c;star(g,x,y,c*.47,.72);g.fillStyle=C[r()*5|0];g.fill();star(g,x,y,c*.30,.70);g.fillStyle='#f6f1e4';g.fill();star(g,x,y,c*.22,.66);g.fillStyle=(i+j)%2?'#c99a3f':'#1c4f73';g.fill();star(g,x,y,c*.09,.7);g.fillStyle='#f6f1e4';g.fill()}
  for(let i=0;i<=n;i++)for(let j=0;j<=n;j++){g.save();g.translate(i*c,j*c);g.rotate(Math.PI/4);g.fillStyle='#1c4f73';g.fillRect(-c*.13,-c*.13,c*.26,c*.26);g.fillStyle='#c99a3f';g.fillRect(-c*.06,-c*.06,c*.12,c*.12);g.restore()}
  for(let i=0;i<240;i++){g.fillStyle=`rgba(255,255,255,${r()*.07})`;g.fillRect(r()*W,r()*W,20+r()*70,20+r()*70)} g.fillStyle='rgba(240,236,224,.36)';g.fillRect(0,0,W,W) })
const plaster=()=>tex(512,512,(g,W)=>{const r=rnd0(5);g.fillStyle='#efe6d3';g.fillRect(0,0,W,W);for(let i=0;i<500;i++){g.fillStyle=`rgba(${r()<.5?'255,250,238':'172,150,116'},${r()*.06})`;g.beginPath();g.ellipse(r()*W,r()*W,10+r()*50,8+r()*30,r()*3,0,7);g.fill()}})
const frieze=()=>tex(1024,128,(g,W,H)=>{g.fillStyle='#17685f';g.fillRect(0,0,W,H);g.fillStyle='#c99a3f';g.fillRect(0,7,W,5);g.fillRect(0,H-12,W,5);for(let i=0;i<8;i++){const x=64+i*128;star(g,x,64,42,.7);g.fillStyle='#f3eee0';g.fill();star(g,x,64,26,.7);g.fillStyle='#1c4f73';g.fill();star(g,x,64,11,.7);g.fillStyle='#c99a3f';g.fill();g.save();g.translate(x+64,64);g.rotate(Math.PI/4);g.fillStyle='#c99a3f';g.fillRect(-10,-10,20,20);g.restore()}})
const marbleT=()=>tex(1024,1024,(g,W)=>{const r=rnd0(5);g.fillStyle='#f2ede2';g.fillRect(0,0,W,W);for(let i=0;i<80;i++){g.strokeStyle=`rgba(138,126,108,${.03+r()*.10})`;g.lineWidth=.6+r()*3;g.beginPath();let x=r()*W,y=r()*W;g.moveTo(x,y);for(let k=0;k<8;k++)g.lineTo(x+=(r()-.4)*150,y+=(r()-.5)*150);g.stroke()}})
const floorT=()=>tex(1024,1024,(g,W)=>{const r=rnd0(23);g.fillStyle='#e9e2d2';g.fillRect(0,0,W,W);const n=4,c=W/n;for(let i=0;i<n;i++)for(let j=0;j<n;j++){g.fillStyle=`rgba(${150+r()*50},${135+r()*40},${110+r()*30},${.05+r()*.10})`;g.fillRect(i*c,j*c,c,c)}g.strokeStyle='rgba(120,106,84,.40)';g.lineWidth=4;for(let i=0;i<=n;i++){g.strokeRect(-9,i*c,W+20,0);g.strokeRect(i*c,-9,0,W+20)}for(let i=0;i<=n;i++)for(let j=0;j<=n;j++){g.save();g.translate(i*c,j*c);g.rotate(Math.PI/4);g.fillStyle='#1f7f7a';g.fillRect(-26,-26,52,52);g.strokeRect(-26,-26,52,52);g.restore()}})

export class Bath extends Stage {
  constructor(c){ super(c); const s=this.scene
    // keep the lights, the sky and nothing else of the prayer hall
    for(const m of [...s.children])if(!m.isLight&&m!==this.sky&&m!==this.sun.target)s.remove(m)
    const env=new T.PMREMGenerator(this.r); this.env=env.fromScene(new RoomEnvironment(),.03).texture; this.cam.near=.05; this.cam.updateProjectionMatrix()
    this.setTime('zuhr'); this.sun.position.set(2.4,4.6,1.7); this.sun.target.position.set(.1,.7,0); this.sun.intensity=2.35; Object.assign(this.sun.shadow.camera,{left:-1.7,right:1.7,top:1.9,bottom:-1.7}); this.sun.shadow.camera.updateProjectionMatrix(); this.sun.shadow.radius=5; this.hemi.intensity=1.62; this.hemi.groundColor.set('#a9987c'); this.rim.intensity=1.15; this.fill.position.set(1.8,1.8,-3); this.fill.intensity=.7; s.fog=null
    const std=(o)=>new T.MeshStandardMaterial(o), add=(g,m,x=0,y=0,z=0,p=s)=>{const q=new T.Mesh(g,m);q.position.set(x,y,z);q.castShadow=q.receiveShadow=true;p.add(q);return q}
    const mt=marbleT(), marble=std({map:mt,roughness:.32,envMap:this.env,envMapIntensity:.35}), trim=std({color:'#1f6d63',roughness:.3,envMap:this.env,envMapIntensity:.35}), copper=std({color:'#c07a45',roughness:.26,metalness:.95,envMap:this.env,envMapIntensity:1.15,side:T.DoubleSide}), brass=std({color:'#cda052',roughness:.24,metalness:.95,envMap:this.env,envMapIntensity:1.15,side:T.DoubleSide}), wood=std({color:'#8a5c38',roughness:.6})
    const lattice=tex(256,256,(g,W)=>{const G=g.createLinearGradient(0,0,0,W);g.fillStyle='#eef7f2';g.fillRect(0,0,W,W);g.strokeStyle='#8a6a40';g.lineWidth=20;for(const d of[-1,1])for(let k=-2;k<4;k++){g.beginPath();g.moveTo(k*W/1,d>0?0:W);g.lineTo((k+1)*W/1,d>0?W:0);g.stroke()}star(g,W/2,W/2,40,.7);g.fillStyle='#8a6a40';g.fill();star(g,W/2,W/2,24,.7);g.fillStyle='#ffe3a0';g.fill()},true,5.6,5.6)
    // walls are seen only from inside, so the camera can step back through them
    const zt=zellige(), pt=plaster(), fr=frieze(), ft=floorT(); ft.repeat.set(5,5); const floor=add(new T.PlaneGeometry(9,9),std({map:ft,roughness:.55}),0,0,0); this.ground=floor; floor.rotation.x=-Math.PI/2; floor.castShadow=false
    for(let i=0;i<4;i++){ const g=new T.Group(),W=6.4,D=3.2; g.rotation.y=i*Math.PI/2; s.add(g); const wall=(h,y,m,rx,ry,z=0)=>{const t=m.map.clone();t.repeat.set(rx,ry);t.needsUpdate=true;const M=m.clone();M.map=t;const q=add(new T.PlaneGeometry(W,h),M,0,y,-D+z,g);q.castShadow=false;return q}
      wall(1.5,.95,std({map:zt,roughness:.22,envMap:this.env,envMapIntensity:.35}),7,1.64); wall(.24,1.82,std({map:fr,roughness:.35}),4,1,.01); wall(2.4,3.13,std({map:pt,roughness:.95}),4,1.5)
      const b=add(new T.BoxGeometry(W,.28,.05),trim,0,.06,-D+.02,g); b.castShadow=false; b.material=trim.clone(); b.material.side=T.FrontSide
      // an arched niche with a window of coloured light, high on each wall
      for(const x of[-1.6,0,1.6]){ const a=.26,p=new T.Shape(); p.moveTo(x-a,2.15);p.lineTo(x-a,2.75);p.bezierCurveTo(x-a,3.0,x-a*.4,3.10,x,3.24);p.bezierCurveTo(x+a*.4,3.10,x+a,3.0,x+a,2.75);p.lineTo(x+a,2.15);p.closePath(); const q=add(new T.ShapeGeometry(p,20),new T.MeshBasicMaterial({map:lattice}),0,0,-D+.012,g); q.castShadow=false
        const o=new T.Shape(); o.moveTo(x-.52,2.0);o.lineTo(x+.52,2.0);o.lineTo(x+.52,3.5);o.lineTo(x-.52,3.5);o.closePath();o.holes.push(new T.Path(p.getPoints(20))); const f=add(new T.ExtrudeGeometry(o,{depth:.045,bevelEnabled:true,bevelSize:.012,bevelThickness:.012,bevelSegments:2}),std({map:pt,color:'#fbf5e6',roughness:.9,side:T.FrontSide}),0,0,-D+.015,g); f.castShadow=false } }
    // the place to stand: a low marble step with a drain
    const A=this.stand=new T.Group(); s.add(A); this.foot=.05
    const rr=(w,d,r)=>{const p=new T.Shape(),x=w/2,z=d/2;p.moveTo(-x+r,-z);p.lineTo(x-r,-z);p.quadraticCurveTo(x,-z,x,-z+r);p.lineTo(x,z-r);p.quadraticCurveTo(x,z,x-r,z);p.lineTo(-x+r,z);p.quadraticCurveTo(-x,z,-x,z-r);p.lineTo(-x,-z+r);p.quadraticCurveTo(-x,-z,-x+r,-z);return p}
    const slab=(w,d,h,r,m,x,y,z,p,b=.008)=>{const g=new T.ExtrudeGeometry(rr(w,d,r),{depth:h-2*b,bevelEnabled:true,bevelSize:b,bevelThickness:b,bevelSegments:4,curveSegments:12});g.rotateX(-Math.PI/2);const u=g.attributes.uv.array;for(let i=0;i<u.length;i++)u[i]*=.8;return add(g,m,x,y+b,z,p)}
    slab(1.62,1.62,.03,.10,trim,.12,-.05+.05-.05,0,A); slab(1.56,1.56,.05,.09,marble,.12,-.05,0,A)
    this.puddleM=std({color:'#a9ccd3',roughness:.03,metalness:.1,envMap:this.env,envMapIntensity:.55,transparent:true,opacity:0,depthWrite:false}); this.puddleG=new T.CircleGeometry(.62,72).rotateX(-Math.PI/2); {const P=this.puddleG.attributes.position;for(let i=1;i<P.count;i++){const a=Math.atan2(P.getZ(i),P.getX(i)),k=1+.07*Math.sin(a*3+1)+.05*Math.sin(a*5);P.setX(i,P.getX(i)*k);P.setZ(i,P.getZ(i)*k)}} this.puddle=add(this.puddleG,this.puddleM,.05,.0035,0,A); this.puddle.castShadow=false
    // pail on a stone block, and the stool where the lota stands
    slab(.40,.40,.28,.04,marble,PAIL.x+.06,0,PAIL.z,A); const pail=new T.LatheGeometry([[0,0],[.115,0],[.125,.012],[.150,.27],[.160,.305],[.167,.315],[.160,.322],[.150,.312],[.140,.27],[.116,.02],[0,.02]].map(p=>new T.Vector2(...p)),56); add(pail,copper,PAIL.x+.06,.28,PAIL.z,A); add(new T.TorusGeometry(.1475,.004,10,56),brass,PAIL.x+.06,.50,0,A).rotation.x=Math.PI/2
    this.pailW=add(new T.CircleGeometry(.147,40).rotateX(-Math.PI/2),std({color:'#86bfcb',roughness:.03,envMap:this.env,envMapIntensity:1.3,transparent:true,opacity:.88}),PAIL.x+.06,.552,0,A); this.pailW.castShadow=false
    this.stool=new T.Group(); A.add(this.stool); add(new T.CylinderGeometry(.115,.115,.028,40),wood,0,.586,0,this.stool); for(let i=0;i<3;i++){const a=i*2.094,l=add(new T.CylinderGeometry(.012,.010,.58,12),wood,Math.cos(a)*.078,.29,Math.sin(a)*.078,this.stool);l.rotation.set(Math.sin(a)*.10,0,-Math.cos(a)*.10)}
    // the lota: origin at its base
    const lg=new T.LatheGeometry([[0,0],[.045,0],[.050,.010],[.037,.022],[.070,.055],[.085,.092],[.074,.130],[.043,.156],[.038,.172],[.046,.190],[.060,.205],[.057,.208],[.043,.192],[.034,.172],[.040,.154],[.068,.128],[.078,.092],[.062,.055],[.0,.030]].map(p=>new T.Vector2(...p)),52)
    this.lota=new T.Group(); s.add(this.lota); add(lg,brass,0,0,0,this.lota); add(new T.TorusGeometry(.0845,.0025,8,52),copper,0,.092,0,this.lota).rotation.x=Math.PI/2
    this.lotaP=V(0,0,0); this.lotaQ=new T.Quaternion()
    // pool, cut away at the front behind glass
    const P=this.poolG0=new T.Group(); s.add(P); const PW=1.9,PD=1.6,PH=1.36,TH=.11; const tileM=std({map:(()=>{const t=zt.clone();t.repeat.set(3,2.1);t.needsUpdate=true;return t})(),roughness:.2,envMap:this.env,envMapIntensity:.3})
    for(const [w,d,x,z] of [[PW+2*TH,TH,0,-PD/2-TH/2],[TH,PD,-PW/2-TH/2,0],[TH,PD,PW/2+TH/2,0]])add(new T.BoxGeometry(w,PH,d),tileM,x,PH/2,z,P)
    for(const [w,d,x,z] of [[PW+2*TH+.06,TH+.06,0,-PD/2-TH/2],[TH+.06,PD+.0,-PW/2-TH/2,0],[TH+.06,PD+.0,PW/2+TH/2,0]])slab(w,d,.05,.02,marble,x,PH-.01,z,P)
    slab(PW+2*TH+.06,.12,.13,.02,marble,0,-.01,PD/2+.05,P); for(const k of[-1,1])slab(.13,.13,PH+.04,.02,marble,k*(PW/2+TH/2),0,PD/2+.04,P)
    const glass=add(new T.PlaneGeometry(PW,PH-.12),std({color:'#dff2f2',roughness:.02,envMap:this.env,envMapIntensity:.7,transparent:true,opacity:.10,depthWrite:false}),0,PH/2+.06,PD/2+.02,P); glass.castShadow=glass.receiveShadow=false; glass.renderOrder=6
    this.surfG=new T.PlaneGeometry(PW,PD,64,54).rotateX(-Math.PI/2); this.surfM=std({color:'#6fb9c4',roughness:.04,metalness:.05,envMap:this.env,envMapIntensity:1.35,transparent:true,opacity:.55,side:T.DoubleSide,depthWrite:false}); this.surf=add(this.surfG,this.surfM,0,LEVEL,0,P); this.surf.castShadow=false; this.surf.renderOrder=4
    // light lost in the water: a few thin sheets between the glass and the figure
    const vol=new T.MeshBasicMaterial({color:'#3f9fb0',transparent:true,opacity:.105,depthWrite:false}); for(let i=0;i<4;i++){const q=new T.Mesh(new T.PlaneGeometry(PW,LEVEL-.02),vol);q.position.set(0,LEVEL/2,PD/2-.02-i*.13);q.renderOrder=3;P.add(q)}
    // caustic light on the pool floor
    this.caus=tex(512,512,(g,W)=>{g.fillStyle='#000';g.fillRect(0,0,W,W);const r=rnd0(31);g.lineCap='round';for(let i=0;i<70;i++){const x=r()*W,y=r()*W,a=14+r()*40;for(const dx of[-W,0,W])for(const dy of[-W,0,W]){g.strokeStyle=`rgba(255,255,255,${.10+r()*.22})`;g.lineWidth=2+r()*4;g.beginPath();g.ellipse(x+dx,y+dy,a,a*(.5+r()*.0+.2),i,0,7);g.stroke()}}},true,2,2); const cm=new T.MeshBasicMaterial({map:this.caus,transparent:true,opacity:.42,blending:T.AdditiveBlending,depthWrite:false}); const cf=new T.Mesh(new T.PlaneGeometry(PW,PD).rotateX(-Math.PI/2),cm); cf.position.y=.006; P.add(cf); const cb=new T.Mesh(new T.PlaneGeometry(PW,LEVEL),cm); cb.position.set(0,LEVEL/2,-PD/2+.004); P.add(cb)
    // table for the deceased, and the three waters
    const B=this.table=new T.Group(); s.add(B); slab(.86,2.16,.09,.05,marble,.62,.70,0,B); slab(.92,2.22,.035,.05,trim,.62,.668,0,B); for(const z of[-.78,.78]){slab(.50,.24,.665,.04,marble,.62,0,z,B)} slab(.74,2.0,.006,.10,std({color:'#e3ddcf',roughness:.25,envMap:this.env,envMapIntensity:.4}),.62,.7885,0,B,.002)
    add(new T.BoxGeometry(.24,.06,.30),std({color:'#f6f3ea',roughness:.95}),.62,.822,-.80,B)
    slab(.34,1.30,.045,.04,wood,1.46,.42,.0,B); for(const z of[-.52,.52])add(new T.BoxGeometry(.28,.42,.05),wood,1.46,.21,z,B)
    this.urns={}; ['sidr','camphor','pure'].forEach((w,i)=>{ const g=new T.Group(); g.position.set(1.46,.465,.42-i*.42); B.add(g); const u=new T.LatheGeometry([[0,0],[.075,0],[.085,.012],[.125,.075],[.142,.145],[.150,.158],[.143,.164],[.132,.145],[.114,.078],[0,.03]].map(p=>new T.Vector2(...p)),48); add(u,copper,0,0,0,g); const q=add(new T.CircleGeometry(.131,40).rotateX(-Math.PI/2),std({color:LIQUID[w],roughness:.08,envMap:this.env,envMapIntensity:.8}),0,.135,0,g); q.castShadow=false
      const ring=new T.Mesh(new T.TorusGeometry(.168,.008,10,60),new T.MeshBasicMaterial({color:'#f0b63c',transparent:true,opacity:0})); ring.rotation.x=Math.PI/2; ring.position.y=.012; g.add(ring); this.urns[w]={g,ring}
      if(w==='sidr')for(let k=0;k<7;k++){const l=add(new T.CircleGeometry(.019,10),std({color:'#5c7a2c',roughness:.8,side:T.DoubleSide}),Math.cos(k*2.4)*.03*(1+k*.45),.138,Math.sin(k*2.4)*.03*(1+k*.45),g);l.rotation.set(-Math.PI/2,0,k);l.scale.set(1,.55,1)}
      if(w==='camphor')for(let k=0;k<6;k++)add(new T.BoxGeometry(.016,.010,.014),std({color:'#ffffff',roughness:.4}),Math.cos(k*2.1)*.022*(1+k*.5),.139,Math.sin(k*2.1)*.022*(1+k*.5),g).rotation.y=k })
    // running water
    const wt=this.wtex=tex(64,256,(g,W,H)=>{g.fillStyle='#808080';g.fillRect(0,0,W,H);const r=rnd0(3);for(let i=0;i<70;i++){const x=r()*W,y=r()*H,l=30+r()*90;for(const d of[-H,0,H]){g.fillStyle=`rgba(${r()<.5?'255,255,255':'0,0,0'},.22)`;g.beginPath();g.ellipse(x,y+d,1.5+r()*3,l/2,0,0,7);g.fill()}}},false,2,1)
    this.streamM=std({color:'#e4f4fb',roughness:.04,metalness:.05,envMap:this.env,envMapIntensity:1.8,transparent:true,opacity:.58,bumpMap:wt,bumpScale:3,depthWrite:false,side:T.DoubleSide}); this.streamG=new T.BufferGeometry(); this.SR=22; this.SC=18; {const n=(this.SR+1)*(this.SC+1),uv=new Float32Array(n*2),I=[];for(let i=0;i<=this.SR;i++)for(let j=0;j<=this.SC;j++){const k=(i*(this.SC+1)+j)*2;uv[k]=j/this.SC;uv[k+1]=1-i/this.SR}for(let i=0;i<this.SR;i++)for(let j=0;j<this.SC;j++){const a=i*(this.SC+1)+j,b=a+this.SC+1;I.push(a,a+1,b,b,a+1,b+1)}this.streamG.setAttribute('position',new T.BufferAttribute(new Float32Array(n*3),3));this.streamG.setAttribute('normal',new T.BufferAttribute(new Float32Array(n*3),3));this.streamG.setAttribute('uv',new T.BufferAttribute(uv,2));this.streamG.setIndex(I)} this.stream=add(this.streamG,this.streamM); this.stream.castShadow=false; this.stream.frustumCulled=false; this.stream.renderOrder=5
    this.N=520; this.dropM=std({color:'#e8f6fc',roughness:.04,envMap:this.env,envMapIntensity:2,transparent:true,opacity:.82}); this.drops=new T.InstancedMesh(new T.SphereGeometry(1,9,7),this.dropM,this.N); this.drops.frustumCulled=false; this.drops.renderOrder=5; s.add(this.drops)
    this.D=Array.from({length:this.N},()=>({life:0,p:V(0,-9,0),v:V(0,0,0),r:.003})); this.di=0; this.rip=[]; this.figs={}; this.bodies={}; this.time=0; this.wetF=0; this.flow=0; this.auto=true; this.setPerson(false); this.view={...this.v('whole')}; this.goal={...this.view} }
  setPerson(w){ w=!!w; if(!this.figs)return; for(const k in this.figs)this.figs[k].group.visible=false; for(const k in this.bodies)this.bodies[k].group.visible=false
    if(!this.figs[w]){this.figs[w]=new GhuslFigure(w);this.scene.add(this.figs[w].group)} this.fig0=this.figs[w]; this.fig0.group.visible=true; this.w=w; this.dirty=true }
  body(){ const w=this.w; if(!this.bodies[w]){ const b=this.bodies[w]=new GhuslFigure(w,{body:true}); b.group.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(V(0,1,0),V(0,0,-1),V(-1,0,0))); b.group.position.set(.62,.918,.86); this.scene.add(b.group)
      const g=.055,p={pel:V(0,.952,0),a1:0,a2:0,head:3,knee:{L:V(.6,.5,-g),R:V(.6,.5,g)},foot:{},hand:{},elbow:{L:V(-.1,1.1,-.6),R:V(-.1,1.1,.6)},curl:{L:.2,R:.2}}; for(const s of['L','R']){const k=s==='R'?1:-1;p.hand[s]={pos:V(.02,.88,k*.15),q:this.fig0.limb.R.hand.quaternion.clone()};p.foot[s]={pos:V(-.02,.075,k*g),q:new T.Quaternion().setFromAxisAngle(V(0,0,1),-.42).multiply(new T.Quaternion().setFromAxisAngle(V(0,1,0),-k*.22)),toe:0}} b.rest0=p }
    return this.bodies[w] }
  v(n){const [az,el,d,tx,ty,tz]=VIEWS[n]||VIEWS.whole;return{az,el,d,tx,ty,tz}}
  suggest(n){ if(this.auto){this.goal={...this.v(n)};let q=(this.goal.az-this.view.az)%360;if(q>180)q-=360;if(q<-180)q+=360;this.goal.az=this.view.az+q} }
  look(n){ this.auto=n==='auto'; if(!this.auto)this.goal={...this.v(n)} }
  controls(){ const el=this.canvas,pt=new Map();let pinch=0; const zoom=k=>{this.goal.d=clamp(this.goal.d*k,1.1,5)}, hand=()=>{if(this.auto){this.auto=false;this.onManual?.()}}
    el.addEventListener('pointerdown',e=>{pt.set(e.pointerId,[e.clientX,e.clientY]);el.setPointerCapture(e.pointerId)}); const up=e=>{pt.delete(e.pointerId);pinch=0}; el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up)
    el.addEventListener('pointermove',e=>{const o=pt.get(e.pointerId);if(!o)return;const n=[e.clientX,e.clientY];pt.set(e.pointerId,n); if(pt.size===2){const[a,b]=[...pt.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pinch)zoom(pinch/d);pinch=d}else{this.goal.az-=(n[0]-o[0])*.35;this.goal.el=clamp(this.goal.el+(n[1]-o[1])*.25,2,60)} hand()})
    el.addEventListener('wheel',e=>{if(!e.ctrlKey&&!e.metaKey)return;e.preventDefault();zoom(1+e.deltaY*.002)},{passive:false}) }
  nudge(az,z){this.goal.az+=az;this.goal.d=clamp(this.goal.d*z,1.1,5);if(this.auto){this.auto=false;this.onManual?.()}}
  drop(p,v,r,life=1.3){const d=this.D[this.di=(this.di+1)%this.N];d.p.copy(p);d.v.copy(v);d.r=r;d.life=life}
  pourPath(from,vel,to){ // a falling arc from the lip to where it lands, drawn as a thinning, wavering tube
    const {SR,SC}=this,A=this.streamG.attributes.position.array,h=Math.max(.02,from.y-to.y),T1=(-Math.abs(vel.y)+Math.sqrt(vel.y*vel.y+2*9.8*h))/9.8, dx=(to.x-from.x)/T1,dz=(to.z-from.z)/T1, side=V(dz,0,-dx); if(side.lengthSq()<1e-6)side.set(1,0,0); side.normalize()
    for(let i=0;i<=SR;i++){const u=i/SR,t=u*T1,c=V(from.x+dx*t,from.y-Math.abs(vel.y)*t-4.9*t*t,from.z+dz*t), r=.0215*(1-.38*u)*(1+.10*Math.sin(u*23-this.time*17)), wd=r*(1.5-.4*u); c.addScaledVector(side,.0025*u*Math.sin(u*11-this.time*13)); const f=side.clone().cross(V(0,1,0)); for(let j=0;j<=SC;j++){const a=j/SC*Math.PI*2,o=(i*(SC+1)+j)*3,ca=Math.cos(a)*wd,sa=Math.sin(a)*r;A[o]=c.x+side.x*ca+f.x*sa;A[o+1]=c.y;A[o+2]=c.z+side.z*ca+f.z*sa}}
    this.streamG.attributes.position.needsUpdate=true; this.streamG.computeVertexNormals() }
  // sc = what motion.js says is happening now
  show(sc,dt){ this.time+=dt; clockU.value=this.time; const F=this.fig0, rnd=(a=1)=>(Math.random()-.5)*a, dead=sc.dead, every=r=>{const a=r*dt;return Math.floor(a)+(Math.random()<a%1?1:0)}
    this.stand.visible=!sc.pool&&!dead; this.poolG0.visible=sc.pool; this.ground.position.y=sc.pool||dead?0:-.05; this.table.visible=dead; F.group.position.set(0,0,dead?(sc.p.gz||0):0)
    const lk=['tip','wash'].includes(sc.phase)?1:0; this.flow+=((sc.pouring?1:0)-this.flow)*Math.min(1,dt*6||1)
    const tint=TINT[sc.water]; F.pose(sc,dt); const zero={head:0,R:0,L:0}; if(dead){F.water(zero,zero,'#fff',0)}else F.water(sc.wet,sc.guide,tint,this.flow)
    const B=dead?this.body():null; for(const k in this.bodies)this.bodies[k].group.visible=dead&&this.bodies[k]===B
    if(B){B.pose({p:B.rest0},0);B.water(sc.wet,sc.guide,tint,this.flow); for(const w in this.urns)this.urns[w].ring.material.opacity=sc.part&&sc.water===w?.9:0}
    this.streamM.color.set(sc.water==='sidr'?'#c3d58e':sc.water==='camphor'?'#ffffff':'#e4f4fb'); this.dropM.color.set(sc.water==='sidr'?'#cfe0a0':'#e8f6fc')
    // the lota in the hand, or standing on its stool
    const sh=V(SHELF.x,SHELF.y-GRIP,sc.handL?-SHELF.z:SHELF.z); if(!sc.part&&!dead)sh.z=this.lastZ??SHELF.z; this.lastZ=sh.z; this.stool.position.set(sh.x,0,sh.z)
    let lip=null; const g=dead?'R':sc.grip; this.lota.visible=!sc.pool
    if(g){ const h=F.limb[g].hand,k=g==='R'?1:-1,q=h.quaternion, up=V(0,0,-k).applyQuaternion(q), c=V(.078,-.054,0).applyQuaternion(q).add(h.position).add(F.group.position); this.lotaQ.setFromUnitVectors(V(0,1,0),up); this.lota.quaternion.copy(this.lotaQ); this.lota.position.copy(c).addScaledVector(up,-GRIP)
      const low=V(0,-1,0).addScaledVector(up,up.y); if(low.lengthSq()>1e-4){low.normalize();lip=c.clone().addScaledVector(up,.037).addScaledVector(low,.056);this.tipDir=up.clone().setY(0).normalize()} }
    else { this.lota.quaternion.identity(); this.lota.position.copy(sh) }
    // where the water lands
    const J=F.joints; let land=null; const pouring=sc.pouring&&lip
    if(pouring){ if(dead){const zz=lip.z+.05; land=V(sc.part==='head'?.62:sc.part==='R'?.50:.76,sc.part==='head'?1.02:.99,clamp(zz,-.92,.80))} else if(sc.part==='head')land=J.skull.clone().add(V(0,.133,.0)); else land=V(.045,1.435,(sc.part==='R'?1:-1)*.150); this.pourPath(lip,V(0,-.25,0),land) }
    this.stream.visible=!!pouring; this.wtex.offset.y=(this.time*2.6)%1; this.streamM.opacity=.80*Math.min(1,this.flow*1.5)
    if(pouring){ for(let i=every(90);i>0;i--)this.drop(land.clone().add(V(rnd(.05),.004,rnd(.05))),V(rnd(1.1),.35+Math.random()*.75,rnd(1.1)),.0014+Math.random()*.0028,.9) }
    // water running down the body and off it
    const w=sc.part?sc.wet[sc.part]:0
    if(!dead&&sc.part&&w>.03){ const k=sc.part==='R'?1:sc.part==='L'?-1:0, front=1.46*(1-w)
      if(k){ for(let i=every(120*this.flow+14*(1-this.flow)*(sc.phase==='off'?1:.2));i>0;i--){const a=Math.random()*Math.PI,y=Math.max(front,.12)+Math.random()*Math.min(.25,w),r=.155+.06*Math.random();this.drop(V(Math.cos(a)*r*.85,y,k*Math.sin(a)*(r+.05)),V(Math.cos(a)*.10,-.5,k*Math.sin(a)*.12),.0016+Math.random()*.0028,1)}
        const h=F.limb[k>0?'R':'L'].hand; if(w>.5)for(let i=every(46*this.flow+5);i>0;i--)this.drop(V(.13+rnd(.04),0,rnd(.03)).applyQuaternion(h.quaternion).add(h.position),V(rnd(.05),-.2,rnd(.05)),.0022+Math.random()*.0018) }
      else for(let i=every(110*this.flow+10);i>0;i--){const a=Math.random()*6.28,q=J.skull.clone().addScaledVector(J.up,-.115).add(V(Math.cos(a)*.10,0,Math.sin(a)*.10));if(w>.5)this.drop(q,V(Math.cos(a)*.12,-.1,Math.sin(a)*.12),.0016+Math.random()*.0028)} }
    if(dead&&this.flow>.1)for(let i=every(120*this.flow);i>0;i--){const e=Math.random()<.5?.21:1.03;this.drop(V(e,.775,land?land.z+rnd(.5):rnd(1.6)),V(e<.6?-.05:.05,-.1,0),.0018+Math.random()*.0026)}
    if(!sc.pool&&!dead&&(sc.phase==='scoop'||sc.phase==='fill'))this.pailW.position.y=.552+.004*Math.sin(this.time*22); if(sc.phase==='carry'&&lip&&sc.u<.6)for(let i=every(30);i>0;i--)this.drop(this.lota.position.clone().add(V(rnd(.08),.02,rnd(.08))),V(0,-.1,0),.002)
    // pool: ripples where the body breaks the surface, and water streaming off as the figure rises
    if(sc.pool){ const top=J.skull.y+.14, near=Math.abs(top-LEVEL)<.16||Math.abs(J.neck.y-LEVEL)<.10; if((sc.phase==='down'||sc.phase==='up')&&Math.random()<dt*(near?26:8))this.rip.push([rnd(.34),rnd(.34),this.time,near?.014:.006]); else if(Math.random()<dt*1.6)this.rip.push([rnd(1.4),rnd(1.2),this.time,.003])
      if(sc.phase==='under')for(let i=every(26);i>0;i--)this.drop(V(J.skull.x+.10+rnd(.05),J.skull.y+Math.random()*(LEVEL-J.skull.y),rnd(.10)),V(rnd(.05),.0,0),.004+Math.random()*.004,.25)
      if((sc.phase==='up'&&sc.u>.35)||sc.phase==='drip')for(let i=every(sc.phase==='up'?260:34);i>0;i--){const a=Math.random()*6.28,y=LEVEL+Math.random()*Math.max(.02,top-LEVEL-.05),r=y>1.5?.10:.17;this.drop(V(Math.cos(a)*r,y,Math.sin(a)*r*1.25),V(Math.cos(a)*.2,-.4,Math.sin(a)*.2),.0018+Math.random()*.003,1)}
      this.caus.offset.set(.03*Math.sin(this.time*.7),this.time*.035) }
    const goal=sc.pool||dead?0:clamp((sc.wet.head*.25+sc.wet.R*.4+sc.wet.L*.4),0,1); this.wetF+=(goal-this.wetF)*Math.min(1,dt*1.2||1); this.puddleM.opacity=.50*ss(this.wetF,0,.35); this.puddle.scale.setScalar(.45+.68*this.wetF)
    const floorY=sc.pool?LEVEL:.004, M=new T.Matrix4(),Q=new T.Quaternion(),Y=V(0,1,0),S=V(1,1,1)
    this.D.forEach((d,i)=>{ if(d.life>0){d.life-=dt;const bub=sc.pool&&d.p.y<LEVEL-.02&&sc.phase==='under';if(bub){d.v.y=.5}else d.v.y-=9.8*dt;d.p.addScaledVector(d.v,dt); if(!bub&&d.p.y<floorY){d.life=0;if(sc.pool&&this.rip.length<30)this.rip.push([d.p.x,d.p.z,this.time,.0018]);else if(!sc.pool&&d.r>.0026&&Math.random()<.3)for(let q=0;q<2;q++)this.drop(V(d.p.x,.006,d.p.z),V(rnd(.7),.5+Math.random()*.4,rnd(.7)),.0011,.3)} }
      if(d.life<=0)M.makeScale(0,0,0);else{const v=d.v.length();Q.setFromUnitVectors(Y,v>.01?d.v.clone().divideScalar(v):Y);S.set(d.r,d.r*(1+Math.min(2.6,v*.7)),d.r);M.compose(d.p,Q,S)} this.drops.setMatrixAt(i,M) }); this.drops.instanceMatrix.needsUpdate=true
    if(sc.pool){ this.rip=this.rip.filter(r=>this.time-r[2]<2.4).slice(-30); const A=this.surfG.attributes.position; for(let i=0;i<A.count;i++){const x=A.getX(i),z=A.getZ(i);let y=.0035*Math.sin(x*9+this.time*1.9)+.003*Math.sin(z*11-this.time*1.5+x*3);for(const r of this.rip){const a=this.time-r[2],e=Math.hypot(x-r[0],z-r[1])-a*.42;if(e<.09&&e>-.16)y+=r[3]*Math.exp(-a*1.5-e*e*420)*Math.cos(e*62)}A.setY(i,y)} A.needsUpdate=true; this.surfG.computeVertexNormals() }
    this.dirty=true }
  render(dt,snap){ const el=this.canvas,w=el.clientWidth,h=el.clientHeight; if(!w||!h)return
    if(w!==this.size[0]||h!==this.size[1]){this.size=[w,h];this.r.setPixelRatio(Math.min(devicePixelRatio||1,2));this.r.setSize(w,h,false);this.cam.aspect=w/h;this.cam.updateProjectionMatrix();this.dirty=true}
    const v=this.view,g=this.goal,k=snap?1:1-Math.exp(-dt*2.2); for(const q in v){const d=(g[q]-v[q])*k;if(Math.abs(d)>1e-5)this.dirty=true;v[q]+=d} if(!this.dirty)return; this.dirty=false
    const fit=Math.max(1,.86/this.cam.aspect)*v.d,a=v.az*Math.PI/180,e=v.el*Math.PI/180
    this.cam.position.set(v.tx+Math.sin(a)*Math.cos(e)*fit,v.ty+Math.sin(e)*fit,v.tz+Math.cos(a)*Math.cos(e)*fit); this.cam.lookAt(v.tx,v.ty,v.tz); this.r.render(this.scene,this.cam) }
}
