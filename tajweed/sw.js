// Only lesson assets, public audio and the shared on-device model are cached.
importScripts('../app-network.js')
const root=self.registration.scope;
const version='jb-tajweed-page-v5',audio='jb-tajweed-audio-v1',model='jb-quran-model-v1';
// The first lesson may start loading before this worker takes control.
const narration=Array.from({length:18},(_,i)=>new URL('audio/hi-'+String(i+1).padStart(2,'0')+'.mp3',root).href)
const shared=new URL('../quran/',root).href;
const assets=['','../app-bridge.js','../app-ui.css','../studies/editions.css','../studies/cormorant.woff2','../studies/flight.webp','../manifest.webmanifest','../icons/app-192.png','../icons/app-180.png','app.js','hindi.js','audio.js','course.js','extra.js','practice.js','practice.css','speech-data.js','../quran/source/speech.js','../quran/source/feedback.js'].map(s=>new URL(s,root).href);
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const pages=await caches.open(version);
 await pages.addAll(assets.map(url=>new Request(url,{cache:'reload'})));
 await self.skipWaiting()
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith('jb-tajweed-page-')&&key!==version)await caches.delete(key);
 await self.clients.claim()
 const cache=await caches.open(version)
 for(let i=0;i<narration.length;i+=3){
  await Promise.allSettled(narration.slice(i,i+3).map(async url=>{
   await saveNarration(cache,url)
  }))
 }
})()));
async function stored(name,key,request){
 const cache=await caches.open(name).catch(()=>null);
 const hit=await cache?.match(key);
 if(hit)return hit;
 const response=await fetch(request);
 if(response.status===200&&cache)await cache.put(key,response.clone()).catch(()=>{});
 return response
}
// Keep the full download separate from the player's HTTP range requests.
async function saveNarration(cache,url) {
 const response=await fetch(url+'?full=1',{cache:'no-cache'})
 if(response.status!==200)throw Error('Incomplete narration')
 await cache.put(url,response.clone())
 return response
}
async function hindiTrack(req,path) {
 const cache=await caches.open(version)
 const full=await cache.match(path) || await saveNarration(cache,path)
 const range = /^bytes=(\d+)-(\d*)$/.exec(req.headers.get('Range')||'');
 if(!range || !full.ok)return full;
 const bytes=await full.arrayBuffer(),start=Number(range[1]);
 const end=range[2]?Math.min(Number(range[2]),bytes.byteLength-1):bytes.byteLength-1;
 if(start>end)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+bytes.byteLength}});
 return new Response(bytes.slice(start,end+1),{status:206,headers:{
   'Content-Type':'audio/mpeg','Accept-Ranges':'bytes','Content-Length':String(end-start+1),
   'Content-Range':'bytes '+start+'-'+end+'/'+bytes.byteLength
 }});
}
self.addEventListener('fetch',event=>{
 const req=event.request;
 if(req.method!=='GET')return;
 const url=new URL(req.url),path=url.origin+url.pathname;
 if(req.mode==='navigate'&&(path===root||path===root+'index.html')){
  appResource(event,version,root);return
 }
 if(path.startsWith(root+'audio/hi-')&&path.endsWith('.mp3')){
  event.respondWith(hindiTrack(req,path).catch(()=>Response.error()));return
 }
 if(assets.includes(req.url) || (path.startsWith(root)&&['style','script'].includes(req.destination)))appResource(event,version,req.url);
 else if(path.startsWith(root+'audio/')&&path.endsWith('.mp3'))event.respondWith(stored(audio,req.url,req));
 else if(path.startsWith(shared+'speech/')&&path.endsWith('.bin'))event.respondWith(stored(model,req.url,req))
});
