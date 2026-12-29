// Cache the timed Ziyarat reader and its matching passage data together.
importScripts('./app-network.js')
const root = self.registration.scope
const shell = 'jb-main-shell-v1'
const book = 'books/living-islam/'
const local = path => new URL(path,root).href
const files = [
  'studies/welcome.css','studies/editions.css',
  'studies/garden.webp','studies/hyderabad.webp','studies/moon.webp','studies/water.webp','studies/ghusl.webp',
  'studies/recite.webp','studies/flight.webp','studies/lane.webp','studies/lamp.webp',
  'studies/compass.webp','studies/study.webp','studies/lecture.webp','studies/seed.webp',
  '', 'DenyatClass_of_Hydrabad.html','Twelve_Imams.html','Marifat_e_Khuda.html',
  'studies/najaf.webp','studies/baqi.webp','studies/karbala.webp','studies/kadhimayn.webp','studies/mashhad.webp','studies/samarra.webp','studies/jamkaran.webp',
  'studies/reader.css','studies/reader.js','studies/ziyarat.js','studies/dawn.webp','studies/shrine.webp',
  'studies/cormorant.woff2','namaz/fonts/amiri-arabic.woff2','namaz/fonts/nastaliq-urdu.woff2',
  'manifest.webmanifest','icons/install-qr.png','icons/app-192.png','icons/app-512.png','icons/app-180.png','icons/maskable-512.png',
  'icons/logo-192.webp','studies/about.jpg','studies/upi-qr.png','studies/shrine-small.webp',
  'app-bridge.js','app-ui.css','offline.html','directory.css?v=2','directory.js?v=2',
  'prayer.css?v=2','prayer.js?v=2','sharing.css','sharing.js','navigation.css?v=2','navigation.js?v=2',
  book,book+'reader.css?v=5',book+'reader.js?v=3',book+'feature.css?v=4',
  book+'selections.css?v=2',book+'selections.js'
].map(local)
// Pictures and fonts are saved later, so they do not slow the first visit.
const picture = url => /\.(webp|png|jpg|woff2)$/.test(new URL(url).pathname)
const first = files.filter(url => !picture(url) || url.endsWith('app-192.png'))
self.addEventListener('install',event=>event.waitUntil((async()=>{
  const cache = await caches.open(shell)
  await cache.addAll(first.map(url=>new Request(url,{cache:'reload'})))
  await self.skipWaiting()
})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  for (const name of await caches.keys()) {
    if (name.startsWith('jb-main-shell-') && name!==shell) await caches.delete(name)
  }
  await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
  const req=event.request
  if(req.method!=='GET' || !req.url.startsWith(root))return
  const url=new URL(req.url)
  const path=(url.origin+url.pathname).slice(root.length)
  const course=path.startsWith('quran/') || path.startsWith('tajweed/')
  if(course) {
    // First-time visitors may be offline before either course has installed.
    if(req.mode==='navigate' && /^(quran|tajweed)\/(index\.html)?$/.test(path)){
      event.respondWith(fetch(req,{cache:'no-cache'}).catch(()=>caches.open(shell).then(c=>c.match(local('offline.html')))))
    }
    return
  }
  if(req.mode==='navigate' && (path==='' || path.endsWith('/') || path.endsWith('.html'))){
    appResource(event,shell,local(path.replace(/index\.html$/,'')),local('offline.html'))
    fillCache(event,shell,()=>files)
  } else if(path==='books/baqiyat-salihat/book.json' || path==='books/baqiyat-salihat/audio.json'){
    appResource(event,shell,req.url)
  } else if(files.includes(req.url) && picture(req.url)){
    savedFirst(event,shell,true)
  } else if(/^\?v=\w+$/.test(url.search) && ['script','style'].includes(req.destination)){
    savedFirst(event,shell)
  } else if(files.includes(req.url) || ['script','style'].includes(req.destination)){
    appResource(event,shell,req.url)
  }
})
