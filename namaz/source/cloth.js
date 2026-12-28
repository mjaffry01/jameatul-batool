import * as T from 'three'
const V=(x,y,z)=>new T.Vector3(x,y,z), Z=V(0,0,1)
const cr=(a,b,c,d,u)=>.5*((2*b)+(c-a)*u+(2*a-5*b+4*c-d)*u*u+(3*b-a-3*c+d)*u*u*u)
// A sleeve, trouser leg or robe: rings of cloth along a bending line, re-laid whenever the body moves
export class Cloth {
  constructor(mat,rows,cols,{flat=true,folds=0}={}){ Object.assign(this,{rows,cols,flat,folds})
    const n=(rows+1)*(cols+1),I=[],uv=new Float32Array(n*2),g=this.g=new T.BufferGeometry(); this.P=new Float32Array(n*3)
    g.setAttribute('position',new T.BufferAttribute(this.P,3)); g.setAttribute('normal',new T.BufferAttribute(this.N=new Float32Array(n*3),3)); g.setAttribute('uv',new T.BufferAttribute(uv,2))
    for(let i=0;i<=rows;i++)for(let j=0;j<=cols;j++){const k=(i*(cols+1)+j)*2;uv[k]=j/cols;uv[k+1]=1-i/rows}
    for(let i=0;i<rows;i++)for(let j=0;j<cols;j++){const a=i*(cols+1)+j,b=a+cols+1;I.push(a,a+1,b,b,a+1,b+1)}
    g.setIndex(I); this.mesh=new T.Mesh(g,mat); this.mesh.castShadow=this.mesh.receiveShadow=true; this.mesh.frustumCulled=false }
  // rings: [centre, halfDepth, halfWidth]; wrinkle(t, angle) returns metres to add outward
  shape(rings,wrinkle,side=Z){ const {rows,cols,P,N}=this,n=rings.length-1,curve=new T.CatmullRomCurve3(rings.map(r=>r[0]),false,'centripetal'); let ref=side.clone()
    for(let i=0;i<=rows;i++){ const t=i/rows,f=t*n,k=Math.min(n-1,Math.floor(f)),u=f-k,g=q=>cr(rings[Math.max(0,k-1)][q],rings[k][q],rings[k+1][q],rings[Math.min(n,k+2)][q],u)
      const c=curve.getPoint(t),tan=curve.getTangent(t); let B,F
      if(this.flat){tan.z*=.0;tan.normalize();B=Z;F=Z.clone().cross(tan)}
      else{ref.addScaledVector(tan,-ref.dot(tan)).normalize();B=ref;F=B.clone().cross(tan)}
      const dep=g(1),wid=g(2)
      for(let j=0;j<=cols;j++){const a=j/cols*Math.PI*2,ca=Math.cos(a),sa=Math.sin(a),p=this.flat?(this.round?2.35-.35*T.MathUtils.smoothstep(t,.6,.9):2.35):2,sq=Math.pow(Math.abs(ca)**p+Math.abs(sa)**p,-1/p),w=wrinkle?wrinkle(t,a):0,d=(dep+w)*ca*sq,b=(wid+w)*sa*sq,o=(i*(cols+1)+j)*3
        P[o]=c.x+F.x*d+B.x*b;P[o+1]=Math.max(.012+.004*Math.sin(j*1.7),c.y+F.y*d+B.y*b);P[o+2]=c.z+F.z*d+B.z*b} }
    this.g.attributes.position.needsUpdate=true; this.g.computeVertexNormals()
    for(let i=0;i<=rows;i++){const a=i*(cols+1)*3,b=a+cols*3,v=V(N[a]+N[b],N[a+1]+N[b+1],N[a+2]+N[b+2]).normalize();N[a]=N[b]=v.x;N[a+1]=N[b+1]=v.y;N[a+2]=N[b+2]=v.z}
    this.g.attributes.normal.needsUpdate=true }
}
function rand(seed){return()=>(seed=(seed*16807)%2147483647)/2147483647}
function tex(w,h,draw,srgb=true,rx=1,ry=1){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);if(srgb)t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=8;return t}
// weave and soft creases, used as relief
export const weave=(rx,ry)=>tex(512,512,(g,w,h)=>{const r=rand(7);g.fillStyle='#808080';g.fillRect(0,0,w,h)
  for(let i=0;i<90;i++){const x=r()*w,y=r()*h,l=60+r()*190,b=5+r()*14,q=r()<.5?255:0;for(const dx of[-w,0,w])for(const dy of[-h,0,h]){g.save();g.translate(x+dx,y+dy);g.rotate((r()-.5)*.0+(i%7-3)*.09);const G=g.createLinearGradient(-b,0,b,0);G.addColorStop(0,`rgba(${q},${q},${q},0)`);G.addColorStop(.5,`rgba(${q},${q},${q},.13)`);G.addColorStop(1,`rgba(${q},${q},${q},0)`);g.fillStyle=G;g.beginPath();g.ellipse(0,0,b,l/2,0,0,7);g.fill();g.restore()}}
  g.globalAlpha=.10;for(let y=0;y<h;y+=2){g.fillStyle=y%4?'#fff':'#000';g.fillRect(0,y,w,1)}for(let x=0;x<w;x+=2){g.fillStyle=x%4?'#fff':'#000';g.fillRect(x,0,1,h)}},false,rx,ry)
export const kurta=()=>tex(1024,1024,(g,w,h)=>{g.fillStyle='#fff';g.fillRect(0,0,w,h);const line=(x0,y0,x1,y1,a=.30,l=2)=>{g.strokeStyle=`rgba(96,84,66,${a})`;g.lineWidth=l;g.beginPath();g.moveTo(x0,y0);g.lineTo(x1,y1);g.stroke()}
  line(0,h*.030,w,h*.030,.42,3);g.setLineDash([5,4]);line(0,h*.974,w,h*.974,.40);line(w*.25,h*.12,w*.25,h,.16);line(w*.75,h*.12,w*.75,h,.16)
  for(const x of[0,w]){for(const s of[-1,1]){g.setLineDash([]);line(x+s*17,h*.03,x+s*17,h*.34,.34);g.setLineDash([4,4]);line(x+s*13,h*.03,x+s*13,h*.335,.22)}g.setLineDash([]);line(x-17,h*.34,x+17,h*.34,.34)
    for(let i=0;i<4;i++){const y=h*(.055+i*.078);g.fillStyle='rgba(70,60,46,.30)';g.beginPath();g.ellipse(x,y+3,7,8,0,0,7);g.fill();g.fillStyle='#e9dfc8';g.beginPath();g.ellipse(x,y,6,7,0,0,7);g.fill()}}
  // folded chest pocket on the wearer's left
  line(w*.885,h*.235,w*.955,h*.235,.30);line(w*.885,h*.235,w*.885,h*.315,.2);line(w*.955,h*.235,w*.955,h*.315,.2);line(w*.885,h*.315,w*.955,h*.315,.2)})
export const floral=(rx,ry)=>tex(512,512,(g,w,h)=>{const r=rand(11);g.fillStyle='#fbfaf6';g.fillRect(0,0,w,h)
  const flower=(x,y,s,a)=>{g.save();g.translate(x,y);g.rotate(a);g.strokeStyle='#9db39a';g.lineWidth=1.6*s;g.beginPath();g.moveTo(0,4*s);g.quadraticCurveTo(5*s,14*s,1*s,24*s);g.stroke();g.fillStyle='#a9bfa4';for(const q of[-1,1]){g.beginPath();g.ellipse(q*5*s,15*s,5.5*s,2.3*s,q*-.7,0,7);g.fill()}
    for(let i=0;i<5;i++){g.save();g.rotate(i*1.257);g.fillStyle=i%2?'#d9a3a8':'#cf9299';g.beginPath();g.ellipse(0,-5.2*s,3.3*s,4.9*s,0,0,7);g.fill();g.restore()}g.fillStyle='#e0c07c';g.beginPath();g.arc(0,0,2.5*s,0,7);g.fill();g.restore()}
  for(let j=0;j<4;j++)for(let i=0;i<4;i++){const x=(i+.5+(j%2)*.5)*128+(r()-.5)*26,y=(j+.5)*128+(r()-.5)*26,s=.95+r()*.35,a=r()*6.28;for(const d of[-512,0,512])flower(x+d,y,s,a)}
  g.fillStyle='#c9d3c2';for(let i=0;i<60;i++){g.beginPath();g.arc(r()*w,r()*h,1.5,0,7);g.fill()}},true,rx,ry)
export const topi=()=>tex(1024,128,(g,w,h)=>{g.fillStyle='#fffdf7';g.fillRect(0,0,w,h);g.strokeStyle='rgba(168,136,76,.75)';g.lineWidth=2.4;for(const y of[12,20,108,116]){g.beginPath();g.moveTo(0,y);g.lineTo(w,y);g.stroke()}
  for(let i=0;i<16;i++){g.save();g.translate((i+.5)*64,64);for(const a of[0,Math.PI/4]){g.save();g.rotate(a);g.strokeRect(-15,-15,30,30);g.restore()}g.beginPath();g.arc(0,0,6,0,7);g.stroke();g.beginPath();g.moveTo(32,-30);g.lineTo(32,30);g.stroke();g.restore()}})
export {tex,rand}
