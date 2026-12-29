importScripts('../app-network.js')
const scope=self.registration.scope;
const current='jb-quran-page-app-1',media='jb-quran-ayah-v1',model='jb-quran-model-v1';
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const page=await fetch(scope,{cache:'reload'});
 if(!page.ok)throw Error('Course unavailable');
 const cache=await caches.open(current);
 await saveResource(cache,scope,page);
 await cache.addAll(['../app-bridge.js','../app-ui.css','../studies/editions.css','../studies/cormorant.woff2','../studies/recite.webp','../manifest.webmanifest','../icons/app-192.png','../icons/app-180.png'].map(p=>new Request(new URL(p,scope),{cache:'reload'})));
 await self.skipWaiting()
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const name of await caches.keys())if(name.startsWith('jb-quran-page-')&&name!==current)await caches.delete(name);
 await self.clients.claim()
})()));
async function stored(name,url,request){
 const cache=await caches.open(name).catch(()=>null);
 const hit=await cache?.match(url);
 if(hit)return hit;
 const response=await fetch(request);
 if(response.status===200&&cache)await cache.put(url,response.clone()).catch(()=>{});
 return response
}
async function ayah(request,local){
 const response=await stored(media,request.url,local?new Request(request.url):new Request(request.url,{mode:'cors',credentials:'omit',referrerPolicy:'no-referrer'}));
 const range=request.headers.get('Range')?.match(/^bytes=(\d*)-(\d*)$/);
 if(!range||!response.ok)return response;
 const bytes=await response.arrayBuffer(),n=bytes.byteLength;
 const start=range[1]?Number(range[1]):Math.max(n-Number(range[2]),0);
 const end=range[1]&&range[2]?Math.min(n-1,Number(range[2])):n-1;
 if(start>end||start>=n)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+n}});
 return new Response(bytes.slice(start,end+1),{status:206,headers:{
  'Content-Range':'bytes '+start+'-'+end+'/'+n,'Accept-Ranges':'bytes','Content-Length':String(end-start+1),
  'Content-Type':response.headers.get('Content-Type')||'audio/mpeg','Access-Control-Allow-Origin':'*'
 }})
}
self.addEventListener('fetch',event=>{
 const req=event.request;
 if(req.method!=='GET')return;
 const url=new URL(req.url);
 if(url.origin==='https://everyayah.com'&&/^\/data\/Husary_64kbps\/\d{6}\.mp3$/.test(url.pathname)){
  event.respondWith(ayah(req));return
 }
 const clean=url.origin+url.pathname;
 if(clean.startsWith(scope+'media/')&&!clean.endsWith('.json')){event.respondWith(ayah(req,true));return}
 if(req.mode==='navigate'&&(clean===scope||clean===scope+'index.html')){
  appResource(event,current,scope);
  // The course's own sounds are saved for offline use after the page has opened.
  fillCache(event,media,async()=>(await (await fetch(scope+'media/list.json')).json()).map(n=>scope+'media/'+n));return
 }
 if(['../app-bridge.js','../app-ui.css','../studies/editions.css','../studies/cormorant.woff2','../studies/recite.webp','../manifest.webmanifest','../icons/app-192.png','../icons/app-180.png'].some(p=>new URL(p,scope).href===req.url)){
  appResource(event,current,req.url);return
 }
 if(clean.startsWith(scope+'speech/')&&clean.endsWith('.bin')){
  event.respondWith(stored(model,req.url,req))
 }
});
