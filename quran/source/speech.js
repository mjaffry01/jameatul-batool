const speechAI=(()=>{
 let thread,ready,id=0;
 const requests=new Map();
 const base=new URL(document.documentElement.dataset.speech||'course/speech/',document.baseURI);
 const local=location.protocol==='file:';
 const report=message=>{if(state.speechEnabled&&$('analysisStatus'))$('analysisStatus').innerHTML=message};
 function getPart(part){
  if(!local)return fetch(new URL(part.name.replace('.js','.bin'),base),{integrity:part.binaryHash,credentials:'omit'}).then(async response=>{
   if(!response.ok)throw Error('Unavailable model part');
   const b=await response.arrayBuffer();
   if(b.byteLength!==part.size)throw Error('Incomplete download');
   return new Uint8Array(b)
  });
  return new Promise((resolve,reject)=>{
   const script=document.createElement('script');
   script.src=new URL(part.name,base);
   window.acceptSpeechPart=encoded=>{
    clear();const text=atob(encoded);
    if(text.length!==part.size){reject(Error('Incomplete model part'));return}
    const bytes=new Uint8Array(text.length);
    for(let j=0;j<text.length;j++)bytes[j]=text.charCodeAt(j);
    resolve(bytes)
   };
   const clear=()=>{script.remove();delete window.acceptSpeechPart};
   script.onerror=()=>{clear();reject(Error('Unable to load local speech files'))};
   script.onload=()=>{script.remove()};
   document.head.append(script)
  })
 }
 function send(payload,transfer){
  return new Promise((resolve,reject)=>{
   requests.set(++id,{resolve,reject});
   thread.postMessage({id,...payload},transfer)
  })
 }
 function reset(){
  thread?.terminate();thread=null;ready=null;
  requests.forEach(r=>r.reject(Error('Recognition stopped')));requests.clear()
 }
 async function init(){
  const parts=speechConfig.parts;
  const weights=new Uint8Array(parts.slice(1).reduce((s,f)=>s+f.size,0));
  let wasm,at=0;
  for(const [i,part] of parts.entries()){
   report(bi('आवाज़ की जाँच तैयार हो रही है · '+(i+1)+' / '+parts.length,'Loading speech model · '+(i+1)+' / '+parts.length));
   const bytes=await getPart(part);
   if(i===0)wasm=bytes;
   else{weights.set(bytes,at);at+=bytes.length}
  }
  const url=URL.createObjectURL(new Blob([speechConfig.worker],{type:'text/javascript'}));
  thread=new Worker(url);URL.revokeObjectURL(url);
  thread.onmessage=({data})=>{
   const r=requests.get(data.id);if(!r)return;
   requests.delete(data.id);if(data.error)r.reject(Error(data.error));else r.resolve(data.result)
  };
  thread.onerror=reset;
  const loaded=await send({weights,wasm},[weights.buffer,wasm.buffer]);
  return loaded
 }
 const load=()=>ready??=init().catch(e=>{reset();throw e});
 async function check(pcm){
  await load();
  return send({pcm},[pcm.buffer])
 }
 async function decode(blob){
  const bytes=typeof blob==='string'?await (await fetch(blob)).arrayBuffer():await blob.arrayBuffer();
  const context=new OfflineAudioContext(1,16000,16000);
  const decoded=await context.decodeAudioData(bytes);
  return decoded.getChannelData(0).slice()
 }
 return {load,check,decode,reset,active:()=>!!thread}
})();
