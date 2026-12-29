// The namaz figure for ghusl: clothed throughout, bareheaded man, barefoot, with cloth and skin that turn wet as water runs down.
import * as T from 'three'
import { Figure as Base } from '../../namaz/source/figure.js'
import { Cloth, weave } from '../../namaz/source/cloth.js'
import { footGeo } from '../../namaz/source/sculpt.js'
import { hairGeo, curl } from '../../wazu/source/figure.js'
const V=(x,y,z)=>new T.Vector3(x,y,z)
export const clockU={value:0}
// where each point is on the way down: hd = head and neck; otherwise s = +right, -left and p = 0 at the neck, 1 at the foot
const ZONE={ head:'hd=1.;p=clamp((.135-vP.y)/.275,0.,.93);', hood:'hd=1.;p=clamp((.135-vP.y)/.275,0.,1.);', neck:'hd=1.;p=.94;', body:'s=vP.z;p=clamp((1.47-vP.y)/1.46,0.,1.);', cape:'s=vP.z;p=clamp((1.47-vP.y)/1.46,0.,1.);',
 armR:'s=1.;p=.56*(1.-vU.y);', armL:'s=-1.;p=.56*(1.-vU.y);', handR:'s=1.;p=.56+.10*clamp((vP.x+.04)/.18,0.,1.);', handL:'s=-1.;p=.56+.10*clamp((vP.x+.04)/.18,0.,1.);',
 legR:'s=1.;p=.36+.60*(1.-vU.y);', legL:'s=-1.;p=.36+.60*(1.-vU.y);', footR:'s=1.;p=.97;', footL:'s=-1.;p=.97;' }
export function wettable(m,zone,U,skin){ m=m.clone()
  m.onBeforeCompile=s=>{ Object.assign(s.uniforms,U)
    s.vertexShader='varying vec3 vP;varying vec2 vU;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvP=position;'+(/arm|leg/.test(zone)?'vU=uv;':'vU=vec2(0.);'))
    s.fragmentShader='varying vec3 vP;varying vec2 vU;uniform vec3 wet,guide,tint;uniform float clk,flow;float wetK=0.;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
      {float hd=0.,s=0.,p=0.;${ZONE[zone]}
      float q=vP.z*70.+vP.x*46.,wob=.5+.5*sin(q+1.7*sin(vP.y*9.+q*.3));
      float R=hd>.5?1.:smoothstep(-.022,.004,s),Lf=hd>.5?0.:smoothstep(.022,-.004,s);
      vec3 w=wet*1.10-.05-.055*wob*step(wet,vec3(.985));
      vec3 on=smoothstep(vec3(p-.012),vec3(p+.012),w)*step(.001,wet);
      float a=hd>.5?on.x:max(R*on.y,Lf*on.z), g=hd>.5?guide.x:max(R*guide.y,Lf*guide.z), now=hd>.5?w.x:(guide.y>0.?w.y:w.z), mine=hd>.5?step(.01,guide.x):max(R*step(.01,guide.y),Lf*step(.01,guide.z));
      wetK=a;
      diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*${skin?'vec3(.84,.88,.93)':'vec3(.60,.71,.80)'}*tint,a*.92);
      // rivulets running down while water is poured
      float line=smoothstep(.80,.98,sin(q*1.5+2.2*sin(vP.y*7.+q*.21)))*smoothstep(.25,.9,.5+.5*sin(vP.y*26.+clk*13.+q*.7));
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.93,1.)*tint,line*a*mine*flow*.55);
      float edge=exp(-pow((now-p)/.030,2.))*mine*step(.02,now)*step(now,1.02);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.62,.86,1.),edge*.55);
      float ch=smoothstep(.40,.5,abs(fract(p*(hd>.5?3.:7.)-clk*.55)-.5));
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.,.76,.26),g*(1.-a)*(hd>.5?1.:max(R,Lf))*(.30+.42*ch));}`)
     .replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>\nroughnessFactor=mix(roughnessFactor,${skin?'.17':'.34'},wetK);`)}
  m.customProgramCacheKey=()=>'ghusl-'+zone+(skin?'s':''); return m }

export class GhuslFigure extends Base {
  constructor(woman,{body=false}={}){ super(woman); const U=this.u={wet:{value:V(0,0,0)},guide:{value:V(0,0,0)},tint:{value:new T.Color('#fff')},clk:clockU,flow:{value:0}}, H=this.head
    const w=(mesh,z,skin)=>{mesh.material=wettable(mesh.material,z,U,skin)}
    w(H.children[0],'head',true)
    if(woman){ w(H.children[1],'hood'); w(this.cape.mesh,'cape'); this.robe.mesh.material.color.set('#c9dcd5') }
    else { while(H.children.length>1)H.remove(H.children[1]); const h=new T.Mesh(hairGeo(0),wettable(new T.MeshStandardMaterial({color:'#2a1d17',roughness:.78}),'head',U,true)); h.castShadow=true; H.add(h) }
    w(this.robe.mesh,'body'); w(this.neck.mesh,'neck',true)
    const skin=new T.MeshStandardMaterial({color:'#d3a583',roughness:.6})
    for(const s of['L','R']){ const m=this.limb[s],k=s==='R'?1:-1
      if(woman){m.sleeve.mesh.material.color.set('#c9dcd5');m.leg.mesh.material.color.set('#c9dcd5')}
      w(m.sleeve.mesh,'arm'+s); w(m.leg.mesh,'leg'+s); const a=m.hand.geometry.attributes; m.fist={p:a.position.array.slice(),n:a.normal.array.slice()}; m.hand.material=wettable(skin,'hand'+s,U,true)
      if(woman){const g=footGeo(k,false);m.foot.geometry=g;m.rest={position:g.attributes.position.clone(),normal:g.attributes.normal.clone()}} m.foot.material=m.ankle.material=wettable(skin,'foot'+s,U,true) }
    if(body){ // under a white cover from the neck to the ankles
      this.sheet=new Cloth(wettable(new T.MeshStandardMaterial({color:'#fbfaf5',roughness:.95,side:T.DoubleSide,bumpMap:weave(4,4),bumpScale:1.4}),'body',U),96,96); this.sheet.round=true; this.group.add(this.sheet.mesh)
      for(const m of[this.robe,this.cape,this.limb.L.sleeve,this.limb.R.sleeve,this.limb.L.leg,this.limb.R.leg])if(m)m.mesh.visible=false; this.limb.L.hand.visible=this.limb.R.hand.visible=false } }
  pose(sc,dt){ const p=sc.p; this.drift(p,dt); this.apply(p); for(const s of['L','R'])curl(this.limb[s].hand,this.limb[s].fist,p.curl?.[s]??.3)
    if(this.woman&&sc.k==='dip'){ // her long robe follows the bent knees under water
      const J=this.joints,mid=(a,b,t)=>a.clone().lerp(b,t),kn=mid(J.L.knee,J.R.knee,.5),an=mid(J.L.ankle,J.R.ankle,.5),P=p.pel,bd=1-Math.max(0,Math.min(1,(P.y-.45)/.5)),b=d=>d<.30?mid(J.neck,J.waist,d/.30):mid(J.waist,P,(d-.30)/.22),z=Math.abs(J.R.knee.z-J.L.knee.z)/2,up=V(0,.03*bd,0)
      this.robe.shape([[mid(J.neck,J.skull,.18),.056,.0575],[b(.004),.0585,.061],[b(.012),.070,.090],[b(.038),.084,.142],[b(.080),.103,.178],[b(.16),.117,.180],[b(.30),.112,.162],[b(.42),.124,.176],[P.clone(),.146,.198],[mid(P,kn,.5).add(up),.140,Math.max(.194,z+.10)],[mid(P,kn,.93).add(up),.118,Math.max(.194,z+.10)],[mid(kn,an,.18).add(V(.02*bd,0,0)),.120,Math.max(.194,z+.09)],[mid(kn,an,.55),.140,.198],[mid(kn,an,.93),.160,.206]],(t,a)=>.007*T.MathUtils.smoothstep(t,.55,1)*(Math.sin(a*7+.8+clockU.value*1.5)+.6*Math.sin(a*12+2.1))) }
    if(this.sheet){ const c=(y,x=0)=>V(x,y,0); this.sheet.shape([[c(1.455),.075,.105],[c(1.425,.005),.098,.175],[c(1.36,.008),.125,.222],[c(1.22,.010),.138,.235],[c(1.05,.008),.130,.232],[c(.92,.004),.126,.228],[c(.70),.112,.205],[c(.48),.100,.180],[c(.30),.088,.160],[c(.17),.082,.150],[c(.095),.080,.148]],
      (t,a)=>.0055*Math.sin(t*26+3*Math.sin(a*2))*Math.max(0,Math.cos(a))+.006*(Math.sin(a*9+4*t)+.6*Math.sin(a*14+7*t))*Math.max(.15,Math.abs(Math.sin(a)))+.010*Math.exp(-(((t-.52)/.05)**2))*Math.max(0,Math.cos(a))) } }
  water(wet,guide,tint,flow){ const U=this.u; U.wet.value.set(wet.head,wet.R,wet.L); U.guide.value.set(guide.head,guide.R,guide.L); U.tint.value.set(tint); U.flow.value=flow }
}
