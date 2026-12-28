import * as T from 'three'
import { Figure } from './figure.js'
import { buildPoses, blend } from './poses.js'

const TIMES = { // sky top, sky horizon, sun colour, sun power, ambient, wall
 fajr:['#24406b','#e9b9a0','#ffe0c8',2.2,1.5,'#a9b8bd'], zuhr:['#5fa3c9','#d9eef0','#fff4dc',3.0,1.7,'#a3b9ac'],
 asr:['#6d9fb8','#f6d99a','#ffd58a',2.8,1.45,'#a3b3ae'], maghrib:['#4a3a66','#ee8f5d','#ffc49c',2.4,1.4,'#b39f98'], isha:['#0b1738','#2f4672','#a9c0f0',1.7,1.15,'#5f7088'] }
const VIEWS = { side:[8,9,3.05,.86], front:[62,8,2.95,.86], low:[26,13,2.6,.42], back:[-38,15,2.9,.55] }

TIMES.shab=TIMES.fishar=TIMES.wahshat=TIMES.isha
function rugTexture() {
  const c=document.createElement('canvas'); c.width=1024; c.height=560; const g=c.getContext('2d')
  g.fillStyle='#5e1f2a'; g.fillRect(0,0,1024,560)
  g.strokeStyle='#d9b26a'; g.lineWidth=5; g.strokeRect(22,22,980,516); g.lineWidth=2; g.strokeRect(34,34,956,492)
  g.fillStyle='#164b3d'; g.fillRect(74,74,876,412)
  const star=(x,y,r,col)=>{g.fillStyle=col;for(const a of[0,Math.PI/4]){g.save();g.translate(x,y);g.rotate(a);g.fillRect(-r,-r,2*r,2*r);g.restore()}}
  for(let i=0;i<27;i++){const x=54+i*35.2;star(x,54,6.5,i%2?'#d9b26a':'#efe3c4');star(x,506,6.5,i%2?'#d9b26a':'#efe3c4')}
  for(let i=1;i<13;i++){star(54,54+i*35,6.5,i%2?'#d9b26a':'#efe3c4');star(970,54+i*35,6.5,i%2?'#d9b26a':'#efe3c4')}
  // mihrab pointing toward the qibla (right edge)
  const arch=(p,col,fill)=>{g.beginPath();g.moveTo(96,96+p);g.lineTo(610,96+p);g.bezierCurveTo(760-p,96+p,800-p,200,905-p*1.6,280);g.bezierCurveTo(800-p,360,760-p,464-p,610,464-p);g.lineTo(96,464-p);g.closePath();if(fill){g.fillStyle=col;g.fill()}else{g.strokeStyle=col;g.lineWidth=4;g.stroke()}}
  arch(0,'#6f2833',1);arch(0,'#d9b26a');arch(20,'#d9b26a88')
  g.globalAlpha=.10;for(let y=0;y<560;y+=3){g.fillStyle=y%2?'#000':'#fff';g.fillRect(0,y,1024,1)}g.globalAlpha=1
  const t=new T.CanvasTexture(c); t.colorSpace=T.SRGBColorSpace; t.anisotropy=8; return t
}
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
    r.shadowMap.enabled=true; r.shadowMap.type=T.PCFShadowMap; r.toneMapping=T.ACESFilmicToneMapping; r.toneMappingExposure=1.02
    const s=this.scene=new T.Scene(); this.cam=new T.PerspectiveCamera(32,1,.1,60)
    this.hemi=new T.HemisphereLight('#fff','#8d7a5e',1.5); s.add(this.hemi)
    const sun=this.sun=new T.DirectionalLight('#fff',2.6); sun.position.set(2.2,4.2,2.6); sun.target.position.set(.5,.4,0); s.add(sun,sun.target)
    sun.castShadow=true; sun.shadow.mapSize.set(2048,2048); Object.assign(sun.shadow.camera,{left:-2,right:2,top:2,bottom:-2,near:1,far:10}); sun.shadow.radius=3; sun.shadow.bias=-.0006; sun.shadow.normalBias=.012
    const rim=new T.DirectionalLight('#dfeaf5',.8); rim.position.set(-3,2.5,-2.5); s.add(rim)
    // sky dome
    this.sky=new T.Mesh(new T.SphereGeometry(28,32,20),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:{a:{value:new T.Color()},b:{value:new T.Color()}},vertexShader:'varying float h;void main(){h=normalize(position).y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying float h;uniform vec3 a,b;void main(){gl_FragColor=vec4(mix(b,a,smoothstep(-.02,.42,h)),1.);\n#include <colorspace_fragment>\n}'})); s.add(this.sky)
    const stone=this.stone=new T.MeshStandardMaterial({color:'#e9e4d3',roughness:.95}), floor=this.floor=new T.MeshStandardMaterial({color:'#d8ccb0',roughness:.9})
    const f=new T.Mesh(new T.PlaneGeometry(40,40),floor); f.rotation.x=-Math.PI/2; f.receiveShadow=true; s.add(f)
    // arcade behind, and one toward the qibla
    const wall=(w,n)=>{const h=3.3,sh=new T.Shape();sh.moveTo(-w/2,0);sh.lineTo(w/2,0);sh.lineTo(w/2,h);sh.lineTo(-w/2,h);sh.closePath()
      const step=w/n;for(let i=0;i<n;i++){const x=-w/2+step*(i+.5),a=step*.34,p=new T.Path();p.moveTo(x-a,.42);p.lineTo(x-a,1.65);p.bezierCurveTo(x-a,2.2,x-a*.35,2.45,x,2.75);p.bezierCurveTo(x+a*.35,2.45,x+a,2.2,x+a,1.65);p.lineTo(x+a,.42);p.closePath();sh.holes.push(p)}
      const m=new T.Mesh(new T.ExtrudeGeometry(sh,{depth:.28,bevelEnabled:true,bevelSize:.025,bevelThickness:.025,bevelSegments:3,curveSegments:20}),stone);m.castShadow=m.receiveShadow=true;return m}
    const back=wall(11,7); back.position.set(.6,0,-2.7); s.add(back)
    // rug
    const rug=new T.Mesh(new T.BoxGeometry(1.78,.012,.95),[0,0,1,0,0,0].map(k=>new T.MeshStandardMaterial(k?{map:rugTexture(),roughness:1}:{color:'#6a1c29',roughness:1})))
    rug.position.set(.60,.004,0); rug.receiveShadow=true; s.add(rug)
    this.turbah=new T.Mesh(new T.CylinderGeometry(.036,.038,.022,40),new T.MeshStandardMaterial({color:'#a9835a',roughness:1})); this.turbah.castShadow=true; s.add(this.turbah)
    // seven points of sajdah
    this.marks=new T.Group(); s.add(this.marks); this.markItems=[]
    for(let i=0;i<7;i++){const sp=new T.Sprite(new T.SpriteMaterial({map:label(String(i+1),66,'#fff','#b03a2e'),depthTest:false,transparent:true}));sp.renderOrder=9;this.marks.add(sp);this.markItems.push(sp)}
    this.fig={}; this.poses={}
    for(const w of [false,true]){this.poses[w]=buildPoses(w)}
    this.woman=false; this.view={...this.v('side')}; this.goal={...this.view}; this.auto=true; this.size=[0,0]
    this.controls()
  }
  v(n){const [az,el,d,ty]=VIEWS[n];return{az,el,d,ty,tx:n==='front'||n==='side'?.42:.55}}
  setPerson(w){this.woman=w;for(const k in this.fig)this.fig[k].group.visible=false
    if(!this.fig[w]){this.fig[w]=new Figure(w);this.scene.add(this.fig[w].group)}
    this.fig[w].group.visible=true; this.turbah.position.set(this.poses[w].turbah,.017,0)}
  setTime(p){const [a,b,c,pw,am,wall]=TIMES[p];this.sky.material.uniforms.a.value.set(a);this.sky.material.uniforms.b.value.set(b);this.sun.color.set(c);this.sun.intensity=pw;this.hemi.intensity=am;this.hemi.color.set(b).lerp(new T.Color('#fff'),.78);this.stone.color.set(wall);this.floor.color.set(wall).lerp(new T.Color('#efe6d2'),.55)}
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
  pose(list,u){const P=this.poses[this.woman];this.fig[this.woman].apply(blend(list.map(n=>P[n]),u))}
  showMarks(k){
    this.marks.visible=k>.01; if(k<=.01)return
    const P=this.poses[this.woman],s=P.sajdah,j=this.fig[this.woman].joints,at=[[P.turbah+.03,.10,0],[s.hand.R.pos.x+.09,.07,s.hand.R.pos.z],[s.hand.L.pos.x+.09,.07,s.hand.L.pos.z],[j.R.knee.x+.05,.05,j.R.knee.z],[j.L.knee.x+.05,.05,j.L.knee.z],[.10,.03,s.foot.R.pos.z],[.10,.03,s.foot.L.pos.z]]
    at.forEach((p,i)=>{const m=this.markItems[i];m.position.set(...p);m.scale.setScalar(.088*k);m.material.opacity=k})
  }
  render(dt,snap){
    const el=this.canvas,w=el.clientWidth,h=el.clientHeight
    if(!w||!h)return
    if(w!==this.size[0]||h!==this.size[1]){this.size=[w,h];this.r.setPixelRatio(Math.min(devicePixelRatio||1,2));this.r.setSize(w,h,false);this.cam.aspect=w/h;this.cam.updateProjectionMatrix()}
    const v=this.view,g=this.goal,k=snap?1:1-Math.exp(-dt*2.6); for(const q in v)v[q]+=(g[q]-v[q])*k
    // keep about 2.1 m of width and 2 m of height in frame at any shape of screen
    const fit=Math.max(1,1.28/this.cam.aspect)*(v.d/3.05)*3.8, a=v.az*Math.PI/180,e=v.el*Math.PI/180
    this.cam.position.set(v.tx+Math.sin(a)*Math.cos(e)*fit,v.ty+Math.sin(e)*fit,Math.cos(a)*Math.cos(e)*fit); this.cam.lookAt(v.tx,v.ty,0)
    this.r.render(this.scene,this.cam)
  }
}
