// Only lesson assets, public audio and the shared on-device model are cached.
const root=self.registration.scope;
const version='jb-tajweed-page-v2',audio='jb-tajweed-audio-v1',model='jb-quran-model-v1';
const shared=new URL('../quran/',root).href;
const assets=['','app.js','audio.js','course.js','extra.js','practice.js','practice.css','speech-data.js','../quran/source/speech.js','../quran/source/feedback.js'].map(s=>new URL(s,root).href);
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const pages=await caches.open(version);
 await pages.addAll(assets.map(url=>new Request(url,{cache:'reload'})));
 await self.skipWaiting()
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith('jb-tajweed-page-')&&key!==version)await caches.delete(key);
 await self.clients.claim()
})()));
async function stored(name,key,request){
 const cache=await caches.open(name).catch(()=>null);
 const hit=await cache?.match(key);
 if(hit)return hit;
 const response=await fetch(request);
 if(response.status===200&&cache)await cache.put(key,response.clone()).catch(()=>{});
 return response
}
self.addEventListener('fetch',event=>{
 const req=event.request;
 if(req.method!=='GET')return;
 const url=new URL(req.url),path=url.origin+url.pathname;
 if(req.mode==='navigate'&&(path===root||path===root+'index.html')){
  event.respondWith(stored(version,root,req));return
 }
 if(assets.includes(req.url))event.respondWith(stored(version,req.url,req));
 else if(path.startsWith(root+'audio/')&&path.endsWith('.mp3'))event.respondWith(stored(audio,req.url,req));
 else if(path.startsWith(shared+'speech/')&&path.endsWith('.bin'))event.respondWith(stored(model,req.url,req))
});
