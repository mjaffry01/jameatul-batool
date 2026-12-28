import * as T from 'three'
import { Figure } from './figure.js'
import { buildPoses, blend } from './poses.js'
import { tex } from './cloth.js'

const TIMES = { // sky top, sky horizon, sun colour, sun power, ambient, wall
 fajr:['#24406b','#e9b9a0','#ffe0c8',2.2,1.5,'#a9b8bd'], zuhr:['#5fa3c9','#d9eef0','#fff4dc',3.0,1.7,'#a3b9ac'],
 asr:['#6fa0bb','#f3e2bd','#ffe3b4',2.8,1.55,'#a3b3ae'], maghrib:['#4a3a66','#ee8f5d','#ffc49c',2.4,1.4,'#b39f98'], isha:['#0b1738','#2f4672','#a9c0f0',1.7,1.15,'#5f7088'] }
const VIEWS = { side:[8,9,3.05,.86], front:[62,8,2.95,.86], low:[26,13,2.6,.42], back:[-38,15,2.9,.55], sitback:[16,31,1.42,.30], sitfeet:[-20,30,.86,.12], beads:[62,12,1.30,.42]}

TIMES.shab=TIMES.fishar=TIMES.wahshat=TIMES.isha
const GOLD='#cfa861',IVORY='#efe2c3',WINE='#6b2331',DEEP='#4a1722',GREEN='#1d4f41'
const star8=(g,x,y,r)=>{g.beginPath();for(let i=0;i<16;i++){const a=i*Math.PI/8,q=i%2?r*.765:r;g[i?'lineTo':'moveTo'](x+Math.cos(a)*q,y+Math.sin(a)*q)}g.closePath()}
const rugTexture=()=>tex(2048,1096,(g,W,H)=>{ g.fillStyle=DEEP;g.fillRect(0,0,W,H)
  const box=(m,c,l)=>{g.strokeStyle=c;g.lineWidth=l;g.strokeRect(m,m,W-2*m,H-2*m)}, fill=(m,c)=>{g.fillStyle=c;g.fillRect(m,m,W-2*m,H-2*m)}
  box(26,GOLD,6);fill(46,WINE);box(46,IVORY,4)
  const run=(m,step,f)=>{const nx=Math.round((W-2*m)/step),ny=Math.round((H-2*m)/step);for(let i=0;i<=nx;i++)for(const y of[m,H-m])f(m+i*(W-2*m)/nx,y,i);for(let i=1;i<ny;i++)for(const x of[m,W-m])f(x,m+i*(H-2*m)/ny,i)}
  run(104,72,(x,y,i)=>{star8(g,x,y,25);g.fillStyle=i%2?GREEN:GOLD;g.fill();star8(g,x,y,13);g.fillStyle=i%2?GOLD:DEEP;g.fill();g.fillStyle=IVORY;g.beginPath();g.arc(x,y,4,0,7);g.fill()})
  fill(160,GREEN);box(160,GOLD,6);box(174,IVORY,2)
  // field of small stars behind the niche
  for(let y=200;y<H-180;y+=44)for(let x=200+(y/44%2)*22;x<W-180;x+=44){star8(g,x,y,6);g.fillStyle='rgba(207,168,97,.55)';g.fill()}
  const arch=p=>{g.beginPath();g.moveTo(190,190+p);g.lineTo(1190,190+p);g.bezierCurveTo(1480-p,190+p,1560-p,380,1800-p*1.6,H/2);g.bezierCurveTo(1560-p,H-380,1480-p,H-190-p,1190,H-190-p);g.lineTo(190,H-190-p);g.closePath()}
  arch(0);const G=g.createLinearGradient(190,0,1800,0);G.addColorStop(0,'#5a1c29');G.addColorStop(1,'#7a2a38');g.fillStyle=G;g.fill();g.strokeStyle=GOLD;g.lineWidth=9;g.stroke();arch(22);g.strokeStyle=IVORY;g.lineWidth=2.5;g.stroke();arch(36);g.strokeStyle='rgba(207,168,97,.6)';g.lineWidth=3;g.stroke()
  // hanging lamp motif and medallion
  g.save();g.translate(1330,H/2);for(const [r,c] of[[112,GOLD],[100,WINE],[74,GOLD],[66,GREEN],[36,IVORY],[24,WINE]]){star8(g,0,0,r);g.fillStyle=c;g.fill()}g.restore()
  g.strokeStyle=GOLD;g.lineWidth=5;g.beginPath();g.moveTo(1442,H/2);g.lineTo(1720,H/2);g.stroke()
  for(let i=0;i<9;i++)for(const y of[262,H-262]){star8(g,270+i*112,y,17);g.fillStyle=i%2?GOLD:'#94404d';g.fill()}
  g.globalAlpha=.10;for(let y=0;y<H;y+=4){g.fillStyle=y%8?'#fff':'#000';g.fillRect(0,y,W,2)}g.globalAlpha=.06;for(let x=0;x<W;x+=4){g.fillStyle=x%8?'#fff':'#000';g.fillRect(x,0,2,H)}g.globalAlpha=1})
const tiles=()=>tex(1024,1024,(g,W)=>{g.fillStyle='#f4efe4';g.fillRect(0,0,W,W);let q=9;const r=()=>(q=q*16807%2147483647)/2147483647
  for(let i=0;i<4;i++)for(let j=0;j<4;j++){g.fillStyle=`rgba(${150+r()*40},${135+r()*35},${105+r()*30},${.05+r()*.09})`;g.fillRect(i*256,j*256,256,256)}
  g.lineWidth=1.6;for(let i=0;i<46;i++){g.strokeStyle=`rgba(150,135,110,${.05+r()*.10})`;g.beginPath();let x=r()*W,y=r()*W;g.moveTo(x,y);for(let k=0;k<6;k++)g.lineTo(x+=(r()-.5)*170,y+=(r()-.5)*170);g.stroke()}
  g.strokeStyle='rgba(120,106,82,.34)';g.lineWidth=3;for(let i=0;i<=4;i++){g.strokeRect(-9,i*256,W+20,0);g.strokeRect(i*256,-9,0,W+20)}
  for(let i=0;i<=4;i+=2)for(let j=0;j<=4;j+=2){star8(g,i*256,j*256,46);g.fillStyle='#8fa595';g.fill();g.stroke();star8(g,i*256,j*256,20);g.fillStyle='#d8c294';g.fill()}})
const frieze=()=>tex(1024,128,(g,W,H)=>{g.fillStyle='#235746';g.fillRect(0,0,W,H);g.strokeStyle=GOLD;g.lineWidth=5;g.strokeRect(-9,8,W+20,H-16);for(let i=0;i<8;i++){const x=64+i*128;star8(g,x,64,42);g.fillStyle='#e8dcbc';g.fill();star8(g,x,64,30);g.fillStyle='#2f6d58';g.fill();star8(g,x,64,13);g.fillStyle=GOLD;g.fill();g.beginPath();g.moveTo(x+64,28);g.lineTo(x+78,64);g.lineTo(x+64,100);g.lineTo(x+50,64);g.closePath();g.fillStyle='#caa35d';g.fill()}})
// a quiet skyline of domes and trees, far away
const skyline=()=>tex(2048,256,(g,W,H)=>{g.clearRect(0,0,W,H);g.fillStyle='#fff';let q=5;const r=()=>(q=q*16807%2147483647)/2147483647
  g.beginPath();g.moveTo(0,H);for(let x=0;x<=W;x+=8)g.lineTo(x,H-34-10*Math.sin(x/W*6.283*3)-7*Math.sin(x/W*6.283*7+1));g.lineTo(W,H);g.fill()
  for(let i=0;i<26;i++){const x=r()*W,h=22+r()*30;g.beginPath();g.ellipse(x,H-36-h*.25,h*.62,h*.52,0,0,7);g.fill()}
  for(const [x,s] of[[380,1],[1180,.8],[1760,.62]]){const b=H-36;g.fillRect(x-62*s,b-58*s,124*s,70*s);g.beginPath();g.moveTo(x-46*s,b-56*s);g.bezierCurveTo(x-64*s,b-104*s,x-20*s,b-122*s,x,b-158*s);g.bezierCurveTo(x+20*s,b-122*s,x+64*s,b-104*s,x+46*s,b-56*s);g.fill();g.fillRect(x-1.5*s,b-176*s,3*s,24*s)
    for(const d of[-104,104]){g.fillRect(x+d*s-7*s,b-140*s,14*s,150*s);g.fillRect(x+d*s-12*s,b-118*s,24*s,7*s);g.beginPath();g.moveTo(x+d*s-9*s,b-139*s);g.quadraticCurveTo(x+d*s,b-164*s,x+d*s,b-176*s);g.quadraticCurveTo(x+d*s,b-164*s,x+d*s+9*s,b-139*s);g.fill()}}})
// daylight falling through the arches onto the floor
const beams=()=>tex(1024,512,(g,W,H)=>{g.clearRect(0,0,W,H);g.filter='blur(7px)';for(let i=0;i<7;i++){const x=(i+.5)*W/7,a=W/7*.34,s=26;const G=g.createLinearGradient(0,0,0,H);G.addColorStop(0,'rgba(255,255,255,.95)');G.addColorStop(1,'rgba(255,255,255,.15)');g.fillStyle=G;g.beginPath();g.moveTo(x-a,14);g.lineTo(x-a+s,250);g.quadraticCurveTo(x-a+s+6,360,x+s+22,452);g.quadraticCurveTo(x+a+s+16,360,x+a+s,250);g.lineTo(x+a,14);g.fill()}})
const soft=()=>tex(256,256,(g)=>{const G=g.createRadialGradient(128,128,4,128,128,126);G.addColorStop(0,'rgba(0,0,0,1)');G.addColorStop(.45,'rgba(0,0,0,.55)');G.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=G;g.fillRect(0,0,256,256)})
function label(text, size=64, color='#103d33', bg=null) {
  const c=document.createElement('canvas'); c.width=c.height=128; const g=c.getContext('2d')
  if(bg){g.beginPath();g.arc(64,64,54,0,7);g.fillStyle=bg;g.fill();g.lineWidth=7;g.strokeStyle='#fff';g.stroke()}
  g.fillStyle=color;g.font=`700 ${size}px Georgia,serif`;g.textAlign='center';g.textBaseline='middle';g.fillText(text,64,68)
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t
}

export class Stage {
  constructor(canvas) {
    this.canvas=canvas
    const r=this.r=new T.WebGLRenderer({canvas,antialias:true,preserveDrawingBuffer:false})
    r.shadowMap.enabled=true; r.shadowMap.type=T.PCFShadowMap; r.toneMapping=T.NeutralToneMapping; r.toneMappingExposure=.92
    const s=this.scene=new T.Scene(); this.cam=new T.PerspectiveCamera(32,1,.1,60)
    this.hemi=new T.HemisphereLight('#fff','#8d7a5e',1.5); s.add(this.hemi)
    const sun=this.sun=new T.DirectionalLight('#fff',2.6); sun.position.set(2.2,4.2,2.6); sun.target.position.set(.5,.4,0); s.add(sun,sun.target)
    sun.castShadow=true; sun.shadow.mapSize.set(2048,2048); Object.assign(sun.shadow.camera,{left:-2,right:2,top:2,bottom:-2,near:1,far:10}); sun.shadow.radius=3; sun.shadow.bias=-.0006; sun.shadow.normalBias=.012
    const rim=this.rim=new T.DirectionalLight('#dfeaf5',1.4); rim.position.set(-1.6,3.0,-3.2); s.add(rim); const fill=this.fill=new T.DirectionalLight('#e9eef2',.45); fill.position.set(-2.5,1.6,3); s.add(fill)
    s.fog=new T.Fog('#fff',9,30)
    // sky dome
    this.sky=new T.Mesh(new T.SphereGeometry(28,32,20),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:{a:{value:new T.Color()},b:{value:new T.Color()},n:{value:0}},vertexShader:'varying float h;varying vec3 d;void main(){d=normalize(position);h=d.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying float h;varying vec3 d;uniform vec3 a,b;uniform float n;float H(vec3 p){return fract(sin(dot(p,vec3(12.9898,78.233,37.719)))*43758.5453);}void main(){vec3 c=mix(b,a,smoothstep(-.02,.42,h));if(n>.0){vec3 g=normalize(d)*95.,i=floor(g),f=fract(g)-.5;float k=H(i);c+=n*step(.975,k)*smoothstep(.34,.0,length(f))*(.35+.65*fract(k*91.))*smoothstep(.03,.2,h);vec3 m=normalize(vec3(.30,.36,-.88));float q=dot(normalize(d),m);float moon=smoothstep(.99955,.99975,q)*(1.-smoothstep(.99955,.99975,dot(normalize(d),normalize(m+vec3(.0125,.006,.0)))));c+=n*(vec3(1.,.96,.84)*moon+vec3(.35,.4,.5)*pow(max(q,0.),260.)*.6);}gl_FragColor=vec4(c,1.);\n#include <colorspace_fragment>\n}'})); s.add(this.sky)
    const stone=this.stone=new T.MeshStandardMaterial({color:'#e9e4d3',roughness:.95}), floor=this.floor=new T.MeshStandardMaterial({color:'#d8ccb0',roughness:.62}); const tt=tiles(); tt.repeat.set(14,14); floor.map=tt
    const f=new T.Mesh(new T.PlaneGeometry(40,40),floor); f.rotation.x=-Math.PI/2; f.receiveShadow=true; s.add(f)
    // arcade behind, and one toward the qibla
    const wall=(w,n)=>{const h=3.3,sh=new T.Shape();sh.moveTo(-w/2,0);sh.lineTo(w/2,0);sh.lineTo(w/2,h);sh.lineTo(-w/2,h);sh.closePath()
      const step=w/n;for(let i=0;i<n;i++){const x=-w/2+step*(i+.5),a=step*.34,p=new T.Path();p.moveTo(x-a,.42);p.lineTo(x-a,1.65);p.bezierCurveTo(x-a,2.2,x-a*.35,2.45,x,2.75);p.bezierCurveTo(x+a*.35,2.45,x+a,2.2,x+a,1.65);p.lineTo(x+a,.42);p.closePath();sh.holes.push(p)}
      const m=new T.Mesh(new T.ExtrudeGeometry(sh,{depth:.28,bevelEnabled:true,bevelSize:.025,bevelThickness:.025,bevelSegments:3,curveSegments:20}),stone);m.castShadow=m.receiveShadow=true;return m}
    const back=wall(11,7); back.position.set(.6,0,-2.7); s.add(back)
    const flat=(geo,mat,x,y,z)=>{const m=new T.Mesh(geo,mat);m.position.set(x,y,z);s.add(m);return m}
    const band=frieze(); band.repeat.set(6,1); const fr=flat(new T.BoxGeometry(11,.26,.05),this.band=new T.MeshStandardMaterial({map:band,roughness:.6}),.6,3.0,-2.40); fr.receiveShadow=true
    const trim=new T.MeshStandardMaterial({color:'#c9a45c',roughness:.45,metalness:.35}); for(const y of[2.855,3.145])flat(new T.BoxGeometry(11,.022,.075),trim,.6,y,-2.39)
    this.base=new T.MeshStandardMaterial({color:'#2c5b4a',roughness:.7}); flat(new T.BoxGeometry(11.02,.20,.10),this.base,.6,.10,-2.39).receiveShadow=true
    const sk=skyline(); sk.repeat.set(3,1); this.line=new T.MeshBasicMaterial({map:sk,transparent:true,fog:false,depthWrite:false}); const cy=flat(new T.CylinderGeometry(24,24,3.6,64,1,true),this.line,0,1.55,0); cy.material.side=T.BackSide; cy.renderOrder=-1
    this.beam=new T.MeshBasicMaterial({map:beams(),transparent:true,blending:T.AdditiveBlending,depthWrite:false,fog:false}); const bm=flat(new T.PlaneGeometry(11,1.75),this.beam,.78,.0035,-1.50); bm.rotation.x=-Math.PI/2
    this.blob=flat(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:soft(),transparent:true,opacity:.34,depthWrite:false,color:'#2b1a14'}),0,.0125,0); this.blob.rotation.x=-Math.PI/2
    // brass lamps, lit after sunset
    this.lamps=[]; const brass=new T.MeshStandardMaterial({color:'#b98a3e',roughness:.35,metalness:.75}); this.glass=new T.MeshStandardMaterial({color:'#ffe2ae',emissive:'#ffb658',emissiveIntensity:0,roughness:.4,transparent:true,opacity:.92})
    for(const x of[-.971,.6,2.171]){const g=new T.Group();g.position.set(x,2.02,-2.0);const put=(geo,m,y)=>{const q=new T.Mesh(geo,m);q.position.y=y;g.add(q);return q}
      put(new T.CylinderGeometry(.004,.004,1.4,6),brass,.88);put(new T.ConeGeometry(.075,.10,8),brass,.16);put(new T.CylinderGeometry(.078,.050,.20,8),this.glass,.0);put(new T.TorusGeometry(.078,.007,8,24),brass,.10).rotation.x=Math.PI/2;put(new T.TorusGeometry(.052,.007,8,24),brass,-.10).rotation.x=Math.PI/2;put(new T.ConeGeometry(.045,.07,8),brass,-.14).rotation.x=Math.PI;s.add(g)}
    this.glow=new T.PointLight('#ffb45e',0,7,1.6); this.glow.position.set(.6,1.95,-1.55); s.add(this.glow)
    // rug
    const rug=new T.Mesh(new T.BoxGeometry(1.78,.012,.95),[0,0,1,0,0,0].map(k=>new T.MeshStandardMaterial(k?{map:rugTexture(),roughness:1}:{color:'#6a1c29',roughness:1})))
    rug.position.set(.60,.004,0); rug.receiveShadow=true; s.add(rug)
    // light around the rug while a rukn is being performed
    this.halo=new T.Mesh(new T.PlaneGeometry(2.26,1.43),new T.MeshBasicMaterial({map:tex(512,324,(g,W,H)=>{g.clearRect(0,0,W,H);g.shadowBlur=34;g.shadowColor='#ffb52e';g.strokeStyle='#ffd06a';g.lineWidth=9;for(let i=0;i<3;i++)g.strokeRect(50,50,W-100,H-100)}),transparent:true,opacity:0,depthWrite:false,toneMapped:false,fog:false}))
    this.halo.rotation.x=-Math.PI/2; this.halo.position.set(.60,.006,0); this.halo.visible=false; this.haloOn=0; this.want=0; s.add(this.halo)
    const fr2=tex(64,1024,(g,W,H)=>{g.clearRect(0,0,W,H);for(let y=6;y<H;y+=11){g.strokeStyle=y%3?'#e9dcbd':'#d6c49c';g.lineWidth=4;g.beginPath();g.moveTo(0,y);g.quadraticCurveTo(W*.5,y+(y*7%9-4),W-6,y+(y*5%13-6));g.stroke()}})
    for(const k of[-1,1]){const m=flat(new T.PlaneGeometry(.055,.93),new T.MeshStandardMaterial({map:fr2,transparent:true,alphaTest:.35,roughness:1}),.60+k*.9155,.0045,0);m.rotation.x=-Math.PI/2;if(k<0)m.rotation.z=Math.PI;m.receiveShadow=true}
    this.turbah=new T.Mesh(new T.CylinderGeometry(.036,.038,.022,40),new T.MeshStandardMaterial({color:'#a9835a',roughness:1})); this.turbah.castShadow=true; s.add(this.turbah)
    // seven points of sajdah
    this.marks=new T.Group(); s.add(this.marks); this.markItems=[]
    for(let i=0;i<7;i++){const sp=new T.Sprite(new T.SpriteMaterial({map:label(String(i+1),66,'#fff','#b03a2e'),depthTest:false,transparent:true}));sp.renderOrder=9;this.marks.add(sp);this.markItems.push(sp)}
    this.fig={}; this.poses={}
    for(const w of [false,true]){this.poses[w]=buildPoses(w)}
    this.woman=false; this.view={...this.v('side')}; this.goal={...this.view}; this.auto=true; this.size=[0,0]
    this.controls()
  }
  v(n){const [az,el,d,ty]=VIEWS[n];return{az,el,d,ty,tx:n==='front'||n==='side'?.42:n==='sitback'?.42:n==='sitfeet'?.26:n==='beads'?.30:.55}}
  setPerson(w){this.dirty=true;this.last='';this.woman=w;for(const k in this.fig)this.fig[k].group.visible=false
    if(!this.fig[w]){this.fig[w]=new Figure(w);this.scene.add(this.fig[w].group)}
    this.fig[w].group.visible=true; this.turbah.position.set(this.poses[w].turbah,.017,0)}
  setTime(p){const [a,b,c,pw,am,wall]=TIMES[p],night=TIMES[p]===TIMES.isha,dusk=p==='fajr'||p==='maghrib',C=x=>new T.Color(x),u=this.sky.material.uniforms;this.dirty=true
    u.a.value.set(a);u.b.value.set(b);u.n.value=night?1:p==='fajr'?.35:0;this.sun.color.set(c);this.sun.intensity=pw*.92;this.rim.color.set(c);this.rim.intensity=night?.9:1.5;this.hemi.intensity=am*.92;this.hemi.color.set(b).lerp(C('#fff'),.80);this.hemi.groundColor.set(night?'#3a4258':'#a08f74')
    this.stone.color.set(wall).lerp(C('#fff'),night?0:.12);this.floor.color.set(wall).lerp(C('#f3f0ea'),night?.35:.70);this.scene.fog.color.set(b);this.line.color.set(b).lerp(C(a),night?.75:.42)
    this.beam.color.set(c);this.beam.opacity=night?.13:dusk?.24:.24;this.glass.emissiveIntensity=night?2.6:dusk?1.5:.12;this.glow.intensity=night?7:dusk?2.6:0}
  look(n){this.auto=n==='auto';if(!this.auto)this.goal={...this.v(n)}}
  suggest(n){if(this.auto)this.goal={...this.v(n||'side')}}
  controls(){
    const el=this.canvas,pt=new Map();let pinch=0
    el.addEventListener('pointerdown',e=>{pt.set(e.pointerId,[e.clientX,e.clientY]);el.setPointerCapture(e.pointerId)})
    const up=e=>{pt.delete(e.pointerId);pinch=0}; el.addEventListener('pointerup',up); el.addEventListener('pointercancel',up)
    el.addEventListener('pointermove',e=>{const o=pt.get(e.pointerId);if(!o)return;const n=[e.clientX,e.clientY];pt.set(e.pointerId,n)
      const g=this.goal
      if(pt.size===2){const[a,b]=[...pt.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pinch)g.d=T.MathUtils.clamp(g.d*pinch/d,1.4,4.6);pinch=d}
      else{g.az-=(n[0]-o[0])*.35;g.el=T.MathUtils.clamp(g.el+(n[1]-o[1])*.25,2,70)}
      if(this.auto){this.auto=false;this.onManual?.()}
    })
    el.addEventListener('wheel',e=>{if(!e.ctrlKey&&!e.metaKey)return;e.preventDefault();this.goal.d=T.MathUtils.clamp(this.goal.d*(1+e.deltaY*.002),1.4,4.6)},{passive:false})
  }
  nudge(az,zoom){this.goal.az+=az;this.goal.d=T.MathUtils.clamp(this.goal.d*zoom,1.4,4.6);if(this.auto){this.auto=false;this.onManual?.()}}
  pose(list,u,dt=0){const P=this.poses[this.woman],f=this.fig[this.woman],key=u>=1?list[list.length-1]+this.woman:'';if(key&&key===this.last)return
    const p=blend(list.map(n=>P[n]),u),moving=f.drift(p,dt);f.apply(p);this.dirty=true;this.last=moving?'':key
    // soft contact shadow under whatever is on the ground
    const J=f.joints,x0=Math.min(J.L.ankle.x,J.R.ankle.x)-.10,low=T.MathUtils.smoothstep(.95-p.pel.y,.25,.5),x1=low>.5?Math.max(J.R.knee.x,J.R.wrist.y<.3?J.skull.x:0)+.10:x0+.38;this.blob.position.x+=((x0+x1)/2-this.blob.position.x)*(dt?Math.min(1,dt*6):1);this.blob.scale.set(this.w1=(this.w1||.5)+((x1-x0)*1.35-(this.w1||.5))*(dt?Math.min(1,dt*6):1),.62+.18*low,1)}
  setRukn(on){this.want=on?1:0}
  // the tasbih moves on by one bead for every count
  tasbih(on,n,dt){ if(!on&&!this.beadsOn)return; if(on&&!this.beadsOn)this.beadN=n; const d=n-this.beadN; if(on===this.beadsOn&&Math.abs(d)<.003)return
    this.beadsOn=on; this.beadN=d<0||d>3?n:this.beadN+d*Math.min(1,dt*7); this.fig[this.woman].tasbih(on,this.beadN); this.dirty=true }
  showMarks(k,sit){
    if(sit!==this.sitting){this.sitting=sit;this.dirty=true}
    if(this.want!==this.haloOn){this.haloOn+=(this.want-this.haloOn)*.12;if(Math.abs(this.want-this.haloOn)<.02)this.haloOn=this.want;this.halo.material.opacity=this.haloOn;this.halo.visible=this.haloOn>0;this.dirty=true}
    if(Math.abs(k-(this.k||0))>.002){this.dirty=true;this.k=k}
    this.marks.visible=k>.01; if(k<=.01)return
    const P=this.poses[this.woman],s=P.sajdah,j=this.fig[this.woman].joints,at=sit?[[P.sit.foot.R.pos.x-.20,.19,P.sit.foot.R.pos.z+.02],[P.sit.pel.x+.02,.30,.18],[P.sit.hand.R.pos.x+.05,P.sit.hand.R.pos.y+.07,P.sit.hand.R.pos.z],[P.sit.hand.L.pos.x+.05,P.sit.hand.L.pos.y+.07,P.sit.hand.L.pos.z]]:[[P.turbah+.03,.10,0],[s.hand.R.pos.x+.09,.07,s.hand.R.pos.z],[s.hand.L.pos.x+.09,.07,s.hand.L.pos.z],[j.R.knee.x+.05,.05,j.R.knee.z],[j.L.knee.x+.05,.05,j.L.knee.z],[.10,.03,s.foot.R.pos.z],[.10,.03,s.foot.L.pos.z]]
    this.markItems.forEach((m,i)=>{m.visible=i<at.length})
    at.forEach((p,i)=>{const m=this.markItems[i];m.position.set(...p);m.scale.setScalar(.088*k*(sit?Math.min(1,this.view.d/2.1):1));m.material.opacity=k})
  }
  render(dt,snap){
    const el=this.canvas,w=el.clientWidth,h=el.clientHeight
    if(!w||!h)return
    if(w!==this.size[0]||h!==this.size[1]){this.size=[w,h];this.r.setPixelRatio(Math.min(devicePixelRatio||1,2));this.r.setSize(w,h,false);this.cam.aspect=w/h;this.cam.updateProjectionMatrix();this.dirty=true}
    const v=this.view,g=this.goal,k=snap?1:1-Math.exp(-dt*2.6); for(const q in v){const d=(g[q]-v[q])*k;if(Math.abs(d)>1e-5*(q==='az'||q==='el'?20:1))this.dirty=true;v[q]+=d}
    if(!this.dirty)return            // nothing moved: let the phone rest
    this.dirty=false
    // keep about 2.1 m of width and 2 m of height in frame at any shape of screen
    const fit=Math.max(1,1.28/this.cam.aspect)*(v.d/3.05)*3.8, a=v.az*Math.PI/180,e=v.el*Math.PI/180
    this.cam.position.set(v.tx+Math.sin(a)*Math.cos(e)*fit,v.ty+Math.sin(e)*fit,Math.cos(a)*Math.cos(e)*fit); this.cam.lookAt(v.tx,v.ty,0)
    this.r.render(this.scene,this.cam)
  }
}
