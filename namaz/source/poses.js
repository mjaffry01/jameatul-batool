// Every posture as numbers. Axes: x = toward the qibla, y = up, z = the worshipper's right. Units: metres.
import { Vector3, Quaternion, Matrix4 } from 'three'
export const L = { thigh:.44, shin:.43, spine1:.22, spine2:.30, upper:.29, fore:.26, hip:.095, shoulder:.168 }
const V = (x,y,z) => new Vector3(x,y,z)
const rad = d => d*Math.PI/180
export const tilt = d => V(Math.sin(rad(d)), Math.cos(rad(d)), 0)
export function frame(dir, top) {
  const x = dir.clone().normalize(), z = x.clone().cross(top).normalize(), y = z.clone().cross(x)
  return new Quaternion().setFromRotationMatrix(new Matrix4().makeBasis(x,y,z))
}
const SIDES = { L:-1, R:1 }
const both = fn => ({ L:fn(-1), R:fn(1) })
// Foot rolled up on its ball: pitch 0 = flat, -90 = toes tucked under (sajdah)
function foot(pitch, z, ball=.12) {
  const a = rad(pitch), c = Math.cos(a), s = Math.sin(a), bx=.12, by=-.075
  return { pos:V(ball-(bx*c-by*s), -(bx*s+by*c), z), q:frame(V(c,s,0), V(-s,c,0)), toe:-pitch }
}
const down = s => frame(V(.06,-1,-.04*s), V(.45,0,.9*s))

export function spine(p) {
  const waist = p.pel.clone().addScaledVector(tilt(p.a1), L.spine1)
  const neck = waist.clone().addScaledVector(tilt(p.a2), L.spine2)
  const up = tilt(p.head), face = V(up.y,-up.x,0)
  const skull = neck.clone().addScaledVector(tilt((p.a2+p.head)/2), .070).addScaledVector(up,.115)
  const forehead = skull.clone().addScaledVector(up,.05).addScaledVector(face,.095)
  const drop = tilt(p.a2).multiplyScalar(-.058)
  const shoulder = both(s => neck.clone().add(drop).add(V(0,0,s*L.shoulder)))
  return { waist, neck, up, face, skull, forehead, shoulder }
}

export function buildPoses(woman) {
  const gap = woman ? .065 : .10
  const P = {}
  const stand = {
    pel:V(0,.952,0), a1:1, a2:1, head:16,
    knee:both(s=>V(.6,.5,s*gap)), foot:both(s=>foot(0,s*gap)),
    hand:both(s=> woman
      ? { pos:V(.165,1.23,s*.10), q:frame(V(.12,.45,-s*.9), V(1,.1,.1*s)) }
      : { pos:V(.115,.90,s*.185), q:down(s) }),
    elbow:both(s=> woman ? V(-.05,.9,s*.6) : V(-.7,1.2,s*.5))
  }
  P.stand = stand
  const at = (base, extra) => ({ ...base, ...extra })
  P.takbir = at(stand, { head:6,
    hand:both(s=>({ pos:V(.115,1.455,s*.225), q:frame(V(.05,1,-.06*s), V(-1,.05,0)) })),
    elbow:both(s=>V(.05,.6,s*.75)) })
  P.qunut = at(stand, { head:20,
    hand:both(s=>({ pos:V(.255,1.385,s*.062), q:frame(V(.86,.5,0), V(.5,-.86,0)) })),
    elbow:both(s=>V(-.05,.5,s*.32)) })
  P.ruku = woman
    ? { pel:V(-.11,.915,0), a1:62, a2:84, head:92, knee:both(s=>V(.6,.5,s*gap)), foot:stand.foot,
        hand:both(s=>({ pos:V(.095,.66,s*.10), q:frame(V(.25,-1,0), V(1,.25,.1*s)) })), elbow:both(s=>V(.1,.9,s*.9)) }
    : { pel:V(-.13,.943,0), a1:88, a2:90, head:90, knee:both(s=>V(.3,.5,s*gap)), foot:stand.foot,
        hand:both(s=>({ pos:V(.055,.565,s*.105), q:frame(V(.10,-1,0), V(1,.1,.15*s)) })), elbow:both(s=>V(.1,.8,s*1)) }
  // --- on the ground: knees stay at x = .60, toes at x = .12
  const tucked = both(s=>foot(-90,s*gap))
  const kneel = both(s=>V(.9,.02,s*gap*1.15))
  const palm = (x,z,y=.03) => both(s=>({ pos:V(x,y,s*z), q:frame(V(1,-.05,0), V(.05,1,0)) }))
  const handX = woman ? .83 : 1.085
  P.crouch = { pel:V(.20,.60,0), a1:92, a2:102, head:92, knee:both(s=>V(.9,.4,s*gap*1.6)), foot:both(s=>foot(-52,s*gap)),
    hand:palm(.90,.22), elbow:both(s=>V(.4,.35,s*.8)) }
  P.kneelUp = { pel:V(.50,.505,0), a1:14, a2:16, head:26, knee:kneel, foot:tucked,
    hand:both(s=>({ pos:V(.70,.50,s*.17), q:frame(V(.5,-.85,0), V(.85,.5,.2*s)) })), elbow:both(s=>V(-.2,.7,s*.6)) }
  P.fours = { pel:V(.545,.50,0), a1:80, a2:88, head:92, knee:kneel, foot:tucked,
    hand:palm(woman?.86:1.0,.21), elbow:both(s=>V(.4,.3,s*.9)) }
  const sajdah = woman
    ? { pel:V(.30,.385,0), knee:kneel, foot:tucked, head:117, hand:palm(.835,.175), elbow:both(s=>V(.3,-.4,s*.22)) }
    : { pel:V(.55,.505,0), knee:kneel, foot:tucked, head:117, hand:palm(handX,.235), elbow:both(s=>V(.55,.34,s*.75)) }
  // bend the back until the forehead rests exactly on the turbah (3 cm high)
  let lo=90, hi=150
  for (let i=0;i<40;i++) { const m=(lo+hi)/2; sajdah.a1=m-6; sajdah.a2=m+4; spine(sajdah).forehead.y>.031 ? lo=m : hi=m }
  P.sajdah = sajdah
  // tawarruk: weight on the left thigh, top of the right foot resting on the sole of the left
  const zk = woman ? .10 : .15
  P.sit = { pel:V(.21,.195,-.035), a1:3, a2:4, head:26,
    knee:{ L:V(.95,.10,-zk), R:V(.95,.16,zk) },
    foot:{ L:{ pos:V(.26,.048,.015), q:frame(V(-.62,0,.78), V(0,-1,0)), toe:0 },
           R:{ pos:V(.235,.135,.135), q:frame(V(-.9,.0,.42), V(0,-1,0)), toe:0 } },
    hand:both(s=>({ pos:V(.45,woman?.262:.268,s*(woman?.095:.135)), q:frame(V(1,-.22,-.05*s), V(.22,1,0)) })),
    elbow:both(s=>V(-.1,.3,s*.55)) }
  P.sitTakbir = at(P.sit, { head:8,
    hand:both(s=>({ pos:V(.325,.70,s*.225-.035), q:frame(V(.05,1,-.06*s), V(-1,.05,0)) })),
    elbow:both(s=>V(.2,-.1,s*.75)) })
  // the tasbih hangs over the fingers of the right hand
  P.sitTasbih = at(P.sit, { head:25,
    hand:{ L:P.sit.hand.L, R:{ pos:V(.355,.455,.150), q:frame(V(1,.10,-.42), V(.30,.42,.85)) } },
    elbow:{ L:V(-.1,.3,-.55), R:V(-.05,.15,.75) } })
  P.sitDua = at(P.sit, { head:18,
    hand:both(s=>({ pos:V(.455,.615,s*.062-.035), q:frame(V(.86,.5,0), V(.5,-.86,0)) })),
    elbow:both(s=>V(.15,-.2,s*.32)) })
  P.sitLean = { ...P.kneelUp, pel:V(.40,.38,-.015), a1:28, a2:34 }
  P.turbah = spine(sajdah).forehead.x
  return P
}

// Going down, a man's hands meet the ground first; a woman's knees do. Rising, a man lifts his knees before his hands.
export function route(from, to, woman) {
  const ground = p => /^sit|sajdah/.test(p)
  if (from===to) return [to]
  if (!ground(from) && ground(to)) return woman ? ['kneelUp','fours',to] : ['crouch','fours',to]
  if (ground(from) && !ground(to)) return woman ? ['sitLean','kneelUp','crouch',to] : ['sitLean','fours','crouch',to]
  if (from==='sajdah') return ['fours','sitLean',to]
  if (to==='sajdah') return ['sitLean','fours',to]
  return [to]
}

const cr = (a,b,c,d,t) => .5*((2*b)+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t*t*t)
const crV = (a,b,c,d,t) => V(cr(a.x,b.x,c.x,d.x,t),cr(a.y,b.y,c.y,d.y,t),cr(a.z,b.z,c.z,d.z,t))
// Smooth travel through a list of poses, u in 0..1
export function blend(list, u) {
  if(u>=1||list.length<2) return mixAt(list,1)
  const b=mixAt(list,u), h=mixAt(list,Math.min(1,u*1.10))
  b.head=h.head                                               // the gaze goes first
  return b
}
function mixAt(list, u) {
  const n = list.length-1
  if (n<1 || u>=1) return list[n]
  const e = u*u*u*(u*(6*u-15)+10)*n, i = Math.min(n-1,Math.floor(e)), t = e-i
  const p = [list[Math.max(0,i-1)],list[i],list[i+1],list[Math.min(n,i+2)]]
  const num = k => cr(p[0][k],p[1][k],p[2][k],p[3][k],t)
  const vec = f => crV(f(p[0]),f(p[1]),f(p[2]),f(p[3]),t)
  const out = { pel:vec(q=>q.pel), a1:num('a1'), a2:num('a2'), head:num('head'), knee:{}, elbow:{}, foot:{}, hand:{} }
  for (const s in SIDES) {
    out.knee[s]=vec(q=>q.knee[s]); out.elbow[s]=vec(q=>q.elbow[s])
    for (const k of ['foot','hand']) {
      const pos = vec(q=>q[k][s].pos); pos.y=Math.max(pos.y,.028)
      out[k][s] = { pos, q:p[1][k][s].q.clone().slerp(p[2][k][s].q,t) }
    }
    out.foot[s].toe = p[1].foot[s].toe*(1-t)+p[2].foot[s].toe*t
  }
  return out
}
export function ik(a, target, l1, l2, hint, floor=.05) {
  const d = target.clone().sub(a); let len = d.length()
  const max = l1+l2-.002, end = target.clone()
  if (len>max) { end.copy(a).addScaledVector(d,max/len); len=max }
  d.normalize()
  const k = (l1*l1-l2*l2+len*len)/(2*len), h = Math.sqrt(Math.max(0,l1*l1-k*k))
  const mid = a.clone().addScaledVector(d,k)
  const pole = hint.clone().sub(mid); pole.addScaledVector(d,-pole.dot(d)).normalize()
  const joint = mid.clone().addScaledVector(pole,h)
  for (let i=0;i<30 && joint.y<floor;i++) {
    pole.y+=.06; pole.addScaledVector(d,-pole.dot(d)).normalize(); joint.copy(mid).addScaledVector(pole,h)
  }
  return { joint, end }
}
