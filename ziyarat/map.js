// The map: pins that gather into groups by city, on a land outline of our own, with OpenStreetMap streets when close
const ALBUM_MAP=(()=>{
  const CITY=[['Mecca','مکہ',21.42,39.83],['Medina','مدینہ',24.47,39.61],['Karbala','کربلا',32.61,44.03],['Najaf and Kufa','نجف اور کوفہ',32.01,44.35],['Baghdad','بغداد',33.33,44.4],['Samarra','سامرہ',34.2,43.87],['Qom','قم',34.64,50.88],['Tehran','تہران',35.65,51.42],['Mashhad','مشہد',36.29,59.61],['Shiraz','شیراز',29.61,52.54],['Damascus','دمشق',33.5,36.31],['Aleppo','حلب',36.2,37.14],['Jerusalem','بیت المقدس',31.77,35.23],['Cairo','قاہرہ',30.05,31.25],['Hyderabad','حیدرآباد',17.42,78.5],['Lucknow','لکھنؤ',26.86,80.93],['Lahore','لاہور',31.56,74.34]]
  const LANDN={sa:['Saudi Arabia','سعودی عرب'],iq:['Iraq','عراق'],kb:['Iraq','عراق'],ir:['Iran','ایران'],sy:['Syria','شام']}
  const still=matchMedia('(prefers-reduced-motion:reduce)').matches
  const pts=[...PLACES.map((p,i)=>({id:p.id,i,n:p.n,la:p.at[0],lo:p.at[1],ap:p.ap,c:p.c,main:1})),...MORE.map((m,i)=>({id:'m'+i,n:[m[1],m[2]],s:[m[3],m[4]],la:m[5],lo:m[6],ap:m[7],c:m[0],g:m[8]}))]
  pts.forEach(p=>{ let b=.5; CITY.forEach(c=>{const d=Math.hypot(c[2]-p.la,c[3]-p.lo);if(d<b){b=d;p.city=c}}) })
  const map=L.map('map',{zoomSnap:.25,zoomDelta:1,wheelPxPerZoomLevel:90,minZoom:3,maxZoom:19,maxBounds:[[-8,-5],[68,125]],maxBoundsViscosity:.8,zoomControl:false,attributionControl:false})
  L.control.zoom({position:'bottomright'}).addTo(map); L.control.attribution({position:'bottomleft',prefix:false}).addTo(map)
  map.createPane('land').style.zIndex=150
  L.geoJSON(LAND,{pane:'land',renderer:L.canvas({pane:'land',padding:.4}),interactive:false,style:{color:'#b9a878',weight:1,fillColor:'#f3ecd9',fillOpacity:1}}).addTo(map)
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{minZoom:8,maxZoom:19,attribution:'© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>'}).addTo(map)
  let on=new Set(pts.map(p=>p.id)), layer=L.layerGroup().addTo(map), hotId=null, openId=null, marks=[], ready=false
  const WHOLE=[[15.5,30],[37.5,83]]
  const name=g=>{ if(g.length===1)return map.getZoom()<8.5&&g[0].city?g[0].city[lang]:g[0].n[lang].split(/[:(،,]/)[0].trim()
    const cs=[...new Set(g.map(p=>p.city))]; if(cs.length===1&&cs[0])return cs[0][lang]; const ls=[...new Set(g.map(p=>LANDN[p.c]?.[lang]))]; return ls.length===1&&ls[0]?ls[0]:[...new Set(g.map(p=>p.city?.[lang]).filter(Boolean))][0]||'' }
  function draw(){ if(!ready)return; layer.clearLayers(); marks=[]; const z=map.getZoom(), R=z>=18?24:42, groups=[]
    pts.filter(p=>on.has(p.id)).forEach(p=>{ const q=map.project([p.la,p.lo],z); let b=null,d=R; for(const g of groups){const e=g.q.distanceTo(q);if(e<d){d=e;b=g}} if(b)b.m.push(p); else groups.push({q,m:[p]}) })
    const boxes=groups.map(g=>[g.q.x-19,g.q.y-19,g.q.x+19,g.q.y+19]);
    const V=map.getPixelBounds(), out=r=>r[0]<V.min.x||r[2]>V.max.x?1:0
    groups.sort((a,b)=>b.m.length-a.m.length).forEach(g=>{ const m=g.m, one=m.length===1, p=m[0], c=one?[p.la,p.lo]:[m.reduce((s,x)=>s+x.la,0)/m.length,m.reduce((s,x)=>s+x.lo,0)/m.length]; const text=name(m), hot=m.some(x=>x.id===hotId||x.id===openId)
      const w=text.length*(lang?6.6:7.1)+8, at=map.project(c,z), side=[[at.x-w/2,at.y+(one?6:18),at.x+w/2,at.y+(one?26:40),'below'],[at.x+18,at.y-13,at.x+22+w,at.y+13,'right'],[at.x-22-w,at.y-13,at.x-18,at.y+13,'left'],[at.x-w/2,at.y-(one?56:42),at.x+w/2,at.y-(one?34:21),'above']].sort((a,b)=>out(a)-out(b)).find(r=>text&&!boxes.some(b=>(Math.abs((b[0]+b[2])/2-at.x)>1||Math.abs((b[1]+b[3])/2-at.y)>8)&&r[0]<b[2]&&r[2]>b[0]&&r[1]<b[3]&&r[3]>b[1]))
      if(side)boxes.push(side.slice(0,4))
      const d=document.createElement('div'); d.className=(one?'mk one'+(p.main?'':' minor')+(p.ap?' ap':''):'mk many')+(hot?' hot':''); if(!one){const s=document.createElement('span');s.textContent=m.length;d.append(s)} if(side){const i=document.createElement('i');i.className=side[4];i.dir=lang?'rtl':'ltr';i.textContent=text;d.append(i)}
      const k=L.marker(c,{icon:L.divIcon({html:d,className:'mw',iconSize:one?[26,34]:[36,36],iconAnchor:one?[13,32]:[18,18]}),title:one?p.n[lang]:'',alt:one?p.n[lang]:`${text}: ${m.length}`,riseOnHover:true,zIndexOffset:hot?900:p.main?100:0}).addTo(layer)
      k.on('click',()=>one?pop(p):zoom(m)); marks.push({m,k,d}) }) }
  function zoom(m,cap=19){ map.closePopup(); const b=L.latLngBounds(m.map(p=>[p.la,p.lo])), o={padding:[60,60],maxZoom:cap,animate:!still,duration:1.1}; if(!b.isValid())return; const d=Math.max(b.getNorth()-b.getSouth(),b.getEast()-b.getWest()); if(d<.0002)o.maxZoom=19; still?map.fitBounds(b,o):map.flyToBounds(b,o) }
  function pop(p){ openId=p.id; const E=document.createElement('div'); E.className='pop'; E.dir=lang?'rtl':'ltr'; E.lang=lang?'ur':'en'
    const P=p.main?PLACES[p.i]:null; if(P||p.g){const d=el('div','pic'),m=el('img');motif(d,P||{});show(m,P?P.g:p.g,CARD);d.append(m);E.append(d)}
    E.append(el('b','',p.n[lang]),el('small','',P?P.w[lang]:p.s[lang])); if(p.ap)E.append(el('small','apx',t('ap')))
    const g=el('div','go'); if(P){const b=el('button','',t('read'));b.type='button';b.onclick=()=>{location.hash=p.id};g.append(b)} const a=el('a','',t('dir')); a.href=wayTo(p.la,p.lo,p.ap,p.n[0]+(P?', '+P.w[0]:'')); a.target='_blank'; a.rel='noopener'; g.append(a); E.append(g)
    L.popup({offset:[0,-28],maxWidth:260,minWidth:236,autoPanPadding:[14,14],autoPanPaddingTopLeft:[14,60]}).setLatLng([p.la,p.lo]).setContent(E).openOn(map); draw() }
  map.on('popupclose',()=>{openId=null;setTimeout(draw)}); map.on('zoomend resize',draw); map.on('dragend',draw)
  const whole=()=>({paddingBottomRight:[0,innerWidth<900?0:Math.round(map.getSize().y*.3)]})
  map.fitBounds(WHOLE,{animate:false,...whole()})
  return { draw:()=>{ready=true;map.closePopup();draw()}, size:()=>setTimeout(()=>map.invalidateSize(),40),
    hot:id=>{hotId=id||null; marks.forEach(x=>x.d.classList.toggle('hot',x.m.some(p=>p.id===hotId||p.id===openId)))},
    only:(s,move)=>{on=s; draw(); if(move)s.size===pts.length?(map.closePopup(),still?map.fitBounds(WHOLE,whole()):map.flyToBounds(WHOLE,{duration:1.1,...whole()})):zoom((a=>a.some(p=>p.main)?a.filter(p=>p.main):a)(pts.filter(p=>s.has(p.id))),16)},
    show:id=>{const p=pts.find(x=>x.id===id); if(!on.has(id)){land='all';$('q').value='';filter()} map.invalidateSize(); const near=pts.some(x=>x!==p&&Math.hypot(x.la-p.la,x.lo-p.lo)<.0012); map.once('moveend',()=>pop(p)); map.setView([p.la,p.lo],near?19:p.ap?14:16,{animate:false}); draw() }, map }
})()
