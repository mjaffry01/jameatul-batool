// Head, hands and feet are sculpted once from blended shapes (signed distances) and turned into one smooth skin.
import * as T from 'three'
const len=Math.hypot
const smin=(a,b,k)=>{const h=Math.max(k-Math.abs(a-b),0)/k;return Math.min(a,b)-h*h*k*.25}
const smax=(a,b,k)=>-smin(-a,-b,k)
const ell=(x,y,z,c,r)=>{const px=x-c[0],py=y-c[1],pz=z-c[2],k0=len(px/r[0],py/r[1],pz/r[2]),k1=len(px/(r[0]*r[0]),py/(r[1]*r[1]),pz/(r[2]*r[2]));return k1<1e-6?-Math.min(...r):k0*(k0-1)/k1}
const cone=(x,y,z,a,b,ra,rb)=>{const bx=b[0]-a[0],by=b[1]-a[1],bz=b[2]-a[2],px=x-a[0],py=y-a[1],pz=z-a[2],h=Math.max(0,Math.min(1,(px*bx+py*by+pz*bz)/(bx*bx+by*by+bz*bz)));return len(px-bx*h,py-by*h,pz-bz*h)-(ra+(rb-ra)*h)}
const mix=(a,b,t)=>a+(b-a)*t, step=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)}

// Surface nets: one vertex per crossed cell; far blocks are skipped
function skinOf(f, lo, hi, s, colour, uv) {
  const n=[0,1,2].map(i=>Math.ceil((hi[i]-lo[i])/s)+1),[nx,ny,nz]=n, B=5, v=new Float32Array(nx*ny*nz).fill(9), at=(i,j,k)=>i+nx*(j+ny*k)
  for(let k=0;k<nz;k+=B)for(let j=0;j<ny;j+=B)for(let i=0;i<nx;i+=B){
    const h=(B-1)/2, d=f(lo[0]+(i+h)*s,lo[1]+(j+h)*s,lo[2]+(k+h)*s), far=Math.abs(d)>s*B*1.35
    for(let c=k;c<Math.min(k+B,nz);c++)for(let b=j;b<Math.min(j+B,ny);b++)for(let a=i;a<Math.min(i+B,nx);a++) v[at(a,b,c)]=far?d:f(lo[0]+a*s,lo[1]+b*s,lo[2]+c*s)
  }
  const id=new Int32Array(nx*ny*nz).fill(-1),P=[],I=[]
  for(let k=0;k<nz-1;k++)for(let j=0;j<ny-1;j++)for(let i=0;i<nx-1;i++){
    let m=0,X=0,Y=0,Z=0,c=0; const g=[]
    for(let q=0;q<8;q++){const d=v[at(i+(q&1),j+(q>>1&1),k+(q>>2))];g.push(d);if(d<0)m|=1<<q}
    if(m===0||m===255)continue
    for(let q=0;q<8;q++)for(let e=0;e<3;e++){const r=q|1<<e;if(r===q||(m>>q&1)===(m>>r&1))continue
      const t=g[q]/(g[q]-g[r]);X+=(q&1)+(e===0?t:0);Y+=(q>>1&1)+(e===1?t:0);Z+=(q>>2)+(e===2?t:0);c++}
    id[at(i,j,k)]=P.length/3; P.push(lo[0]+(i+X/c)*s,lo[1]+(j+Y/c)*s,lo[2]+(k+Z/c)*s)
  }
  const quad=(a,b,c,d,flip)=>{if(a<0||b<0||c<0||d<0)return;flip?I.push(a,c,b,b,c,d):I.push(a,b,c,b,d,c)}
  for(let k=1;k<nz-1;k++)for(let j=1;j<ny-1;j++)for(let i=1;i<nx-1;i++){const d=v[at(i,j,k)]<0
    if(d!==v[at(i+1,j,k)]<0)quad(id[at(i,j-1,k-1)],id[at(i,j,k-1)],id[at(i,j-1,k)],id[at(i,j,k)],!d)
    if(d!==v[at(i,j+1,k)]<0)quad(id[at(i-1,j,k-1)],id[at(i,j,k-1)],id[at(i-1,j,k)],id[at(i,j,k)],d)
    if(d!==v[at(i,j,k+1)]<0)quad(id[at(i-1,j-1,k)],id[at(i,j-1,k)],id[at(i-1,j,k)],id[at(i,j,k)],!d)}
  const N=new Float32Array(P.length),C=colour?new Float32Array(P.length):null,U=uv?new Float32Array(P.length/3*2):null,e=s*.6
  for(let i=0;i<P.length;i+=3){const x=P[i],y=P[i+1],z=P[i+2]
    let a=f(x+e,y,z)-f(x-e,y,z),b=f(x,y+e,z)-f(x,y-e,z),c=f(x,y,z+e)-f(x,y,z-e);const l=len(a,b,c)||1;N[i]=a/l;N[i+1]=b/l;N[i+2]=c/l
    if(C){const q=colour(x,y,z);C[i]=q.r;C[i+1]=q.g;C[i+2]=q.b} if(U){const q=uv(x,y,z);U[i/3*2]=q[0];U[i/3*2+1]=q[1]}}
  const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(P,3));G.setAttribute('normal',new T.BufferAttribute(N,3))
  if(C)G.setAttribute('color',new T.BufferAttribute(C,3)); if(U)G.setAttribute('uv',new T.BufferAttribute(U,2)); G.setIndex(I); return G
}

const SKIN=new T.Color('#d3a583'),WARM=new T.Color('#c4866a'),HAIR=new T.Color('#241813'),LIP=new T.Color('#b06f5c')
function face(x,y,z,w){ const a=Math.abs(z)
  let d=ell(x,y,z,[-.010,.034,0],[.104,.092,.079])
  d=smin(d,ell(x,y,z,[.024,-.030,0],w?[.066,.082,.057]:[.069,.086,.061]),.03)
  d=smin(d,ell(x,y,z,[.042,-.078,0],w?[.040,.031,.034]:[.045,.035,.042]),.03)
  d=smin(d,ell(x,y,z,[.070,-.099,0],[.019,.016,.019]),.022)
  d=smin(d,ell(x,y,a,[.056,-.024,.036],[.027,.022,.024]),.025)                     // cheekbones
  d=smin(d,cone(x,y,a,[.088,.021,0],[.076,.022,.040],w?.0085:.0115,.009),.016)       // brow
  d=smax(d,-ell(x,y,a,[.104,-.002,.031],[.020,.013,.018]),.016)                      // eye sockets
  d=smin(d,ell(x,y,a,[.076,-.003,.0305],[.0125,.0105,.0155]),.004)                   // lowered lids
  d=smin(d,cone(x,y,z,[.088,.010,0],[.108,-.027,0],.0070,w?.0088:.0100),.012)        // nose
  d=smin(d,ell(x,y,a,[.096,-.033,.0105],[.0095,.0068,.0062]),.006)
  d=smin(d,ell(x,y,z,[.086,-.058,0],[.0105,.0052,.019]),.007); d=smin(d,ell(x,y,z,[.084,-.068,0],[.0105,.0062,.016]),.007)
  d=smax(d,-cone(x,y,a,[.0985,-.063,0],[.0885,-.0632,.018],.0014,.0010),.003)        // line of the mouth
  let e=ell(x+.12*(y+.005),y,a,[-.006,-.006,.081],[.0185,.030,.0085]); e=smax(e,-ell(x,y,a,[.001,-.004,.090],[.0095,.0175,.0068]),.005)
  d=smin(d,e,.008)
  return smin(d,cone(x,y,z,[-.014,-.070,0],[-.028,-.150,0],w?.043:.049,w?.034:.036),.022)
}
function beard(x,y,z){ const a=Math.abs(z)
  let b=ell(x,y,z,[.046,-.088,0],[.060,.050,.056]); b=smin(b,cone(x,y,a,[.012,-.030,.063],[.040,-.078,.048],.0095,.020),.02)
  b=smax(b,-ell(x,y,z,[.098,-.046,0],[.028,.031,.031]),.010)                         // clear the mouth
  b=smin(b,cone(x,y,a,[.0955,-.0455,.004],[.080,-.066,.029],.0052,.0055),.006)        // moustache
  return smax(b,y+.036-.35*Math.max(0,.030-x),.012)
}
export function headGeo(w){
  const f=w?(x,y,z)=>face(x,y,z,true):(x,y,z)=>smin(face(x,y,z,false),beard(x,y,z),.004)
  const c=new T.Color()
  return skinOf(f,[-.135,-.19,-.105],[.135,.14,.105],.0034,(x,y,z)=>{const a=Math.abs(z)
    c.copy(SKIN).lerp(WARM,.35*Math.exp(-(((x-.075)/.03)**2+((y+.026)/.02)**2+((a-.036)/.018)**2))+.25*step(.070,.082,a))
    c.lerp(LIP,(w?.75:.5)*step(.004,-.001,Math.min(ell(x,y,z,[.086,-.058,0],[.0105,.0052,.019]),ell(x,y,z,[.084,-.068,0],[.0105,.0062,.016]))))
    c.lerp(HAIR,.9*step(.0035,0,cone(x,y,a,[.091,.0225,.013],[.077,.0255,.042],.0034,.0020)))       // eyebrows
    c.lerp(HAIR,.8*step(.0016,0,cone(x,y,a,[.0885,-.0085,.020],[.0800,-.0090,.042],.0012,.0008)))   // lashes of lowered eyes
    if(!w){ c.lerp(HAIR,step(.0030,-.0004,beard(x,y,z)-face(x,y,z,false)*.35))
      const ear=ell(x+.12*(y+.005),y,a,[-.006,-.006,.081],[.0215,.033,.0115]); c.lerp(HAIR,step(.034,.022,x+.5*Math.max(0,-y-.01))*step(-.082,-.064,y)*step(-.001,.002,ear)) }
    return c})
}
export function hoodGeo(){ // headscarf: hugs the head, folds under the chin, open at the face
  return skinOf((x,y,z)=>{const g=Math.atan2(z,x+.02)
    let d=ell(x,y,z,[-.012,.026,0],[.121,.114,.096]); d=smin(d,cone(x,y,z,[.004,-.055,0],[-.010,-.165,0],.079,.092),.045)
    d-=.0022*Math.sin(y*150+Math.cos(g)*7)*step(-.03,-.10,y)
    d=smax(d,-ell(x,y,z,[.128,-.022,0],[.086,.088,.0585]),.010); return smax(d,-(y+.158),.004)},
    [-.15,-.17,-.12],[.15,.155,.12],.0044,null,(x,y,z)=>[Math.atan2(z,x+.02)/6.283*1.6,y*2.2])
}
export function handGeo(s){ const F=[[-1.5,.058,.0084],[-.5,.069,.0090],[.5,.064,.0089],[1.5,.050,.0080]]
  const f=(x,y,z)=>{ z*=s                                                            // z<0 is the thumb side
    let d=len(Math.max(Math.abs(x-.047)-.030,0),Math.max(Math.abs(y+.001)-.0035,0),Math.max(Math.abs(z)-.0275,0))-.0105
    d=smin(d,cone(x,y*1.12,z,[-.045,0,0],[.022,0,0],.0215,.0205),.022); d=smin(d,ell(x,y,z,[.036,-.007,-.024],[.028,.011,.014]),.014)
    let g=9; for(const [k,l,r] of F){const zz=k*.0178,m=.080+l*.52; g=Math.min(g,smin(cone(x,y,z,[.074,0,zz*.97],[m,-.0008,zz],r*1.06,r),cone(x,y,z,[m,-.0008,zz],[.080+l,-.0050,zz*.985],r,r*.80),.004))}
    d=smin(d,g,.0075)
    const t=smin(cone(x,y,z,[.014,-.003,-.026],[.046,-.007,-.045],.0135,.0105),cone(x,y,z,[.046,-.007,-.045],[.079,-.008,-.0475],.0100,.0078),.005)
    return smin(d,t,.011) }
  return skinOf(f,[-.075,-.036,-.075],[.17,.036,.075],.0029)
}
export function footGeo(s,sock){ const F=[[-.0275,.052,.0118],[-.0085,.050,.0085],[.0070,.044,.0080],[.0205,.037,.0076],[.0325,.029,.0072]]
  const f=(x,y,z)=>{ z*=s                                                            // z<0 is the inner side
    let d=ell(x,y,z,[-.004,-.014,0],[.036,.036,.034]); d=smin(d,ell(x,y,z,[-.030,-.046,0],[.035,.031,.029]),.03)
    d=smin(d,cone(x,y,z,[.008,-.022,0],[.088,-.055,-.002],.033,.020),.03); d=smin(d,ell(x,y,z,[.088,-.056,.001],[.040,.0185,.0425]),.022)
    d=smin(d,ell(x,y,a_(z),[.0,-.012,.028],[.012,.011,.010]),.014)
    let g=9; for(const [zz,l,r] of F) g=Math.min(g,cone(x,y,z,[.104,-.059,zz*.95],[.108+l,-.0655,zz],r,r*.92)); if(sock)g=ell(x,y,z,[.112,-.061,.001],[.042,.0125,.037]); d=smin(d,g,sock?.03:.007)
    return smax(d,-(y+.0752),.006) }
  return skinOf(f,[-.08,-.085,-.06],[.18,.085,.06],.0036)
}
const a_=Math.abs
// roll the toes up around the ball of the foot
export function bendToes(mesh,rest,deg){ if(mesh.userData.toe===deg)return; mesh.userData.toe=deg
  const p=mesh.geometry.attributes.position,n=mesh.geometry.attributes.normal,A=deg*Math.PI/180,R=rest.position.array,Q=rest.normal.array
  for(let i=0;i<p.count;i++){const x=R[i*3],y=R[i*3+1],t=A*step(.094,.126,x),c=Math.cos(t),s=Math.sin(t),dx=x-.110,dy=y+.058
    p.array[i*3]=.110+dx*c-dy*s;p.array[i*3+1]=-.058+dx*s+dy*c;n.array[i*3]=Q[i*3]*c-Q[i*3+1]*s;n.array[i*3+1]=Q[i*3]*s+Q[i*3+1]*c}
  p.needsUpdate=n.needsUpdate=true }
