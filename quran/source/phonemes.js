// 16 kHz Kaldi-style 80-channel log-mel features, paired into 20 ms frames.
function features(signal){
 const n=512, frames=1+Math.floor((signal.length-400)/160);
 const out=new Float32Array((frames+frames%2)*80).fill(1);
 const windowFn=Float64Array.from({length:400},(_,i)=>(.5-.5*Math.cos(i*2*Math.PI/399))**.85);
 const re=new Float64Array(n),im=new Float64Array(n);
 const rev=Array.from({length:n},(_,i)=>parseInt(i.toString(2).padStart(9,'0').split('').reverse().join(''),2));
 const cos=re.map((_,i)=>Math.cos(-2*Math.PI*i/n)),sin=im.map((_,i)=>Math.sin(-2*Math.PI*i/n));
 const mel=f=>Math.log1p(f/700);
 const bins=Array.from({length:256},(_,i)=>(mel(i*16000/n)-mel(20))*81/(mel(8000)-mel(20)));
 const energies=new Float64Array(80);
 for(let f=0;f<frames;f++){
  const offset=f*160;
  let mean=0;
  for(let j=0;j<400;j++)mean+=signal[offset+j]/400;
  re.fill(0);im.fill(0);
  let prev=(signal[offset]-mean)*32768;
  for(let j=0;j<400;j++){
   const value=(signal[offset+j]-mean)*32768;
   re[rev[j]]=(value-.97*prev)*windowFn[j];prev=value
  }
  for(let span=2;span<=512;span*=2){
   const half=span/2;
   for(let a=0;a<512;a+=span)for(let j=0;j<half;j++){
    const k=a+j,b=k+half,t=j*512/span;
    const x=re[b]*cos[t]-im[b]*sin[t],y=re[b]*sin[t]+im[b]*cos[t];
    re[b]=re[k]-x;im[b]=im[k]-y;re[k]+=x;im[k]+=y
   }
  }
  energies.fill(0);
  for(let i=1;i<256;i++){
   const pos=bins[i],lo=Math.floor(pos),d=pos-lo;
   const power=re[i]**2+im[i]**2;
   if(lo>0)energies[lo-1]+=(1-d)*power;
   if(lo<80)energies[lo]+=d*power
  }
  for(let j=0;j<80;j++)out[f*80+j]=Math.log(Math.max(energies[j],1.1920929e-7))
 }
 for(let b=0;b<80;b++){
  let sum=0,ss=0;
  for(let i=b;i<frames*80;i+=80){sum+=out[i];ss+=out[i]**2}
  const avg=sum/frames,sd=Math.sqrt((ss-sum*avg)/(frames-1)+1e-7);
  for(let i=b;i<frames*80;i+=80)out[i]=(out[i]-avg)/sd
 }
 return out
}
function prepare(a){
 const energy=[];
 let peak=0,clipped=0,cross=0;
 for(let i=0;i+160<=a.length;i+=160){
  let sum=0;
  for(let j=i;j<i+160;j++){
   sum+=a[j]*a[j];if(Math.abs(a[j])>.998)clipped++;
   if(j&&a[j]*a[j-1]<0)cross++
  }
  const rms=Math.sqrt(sum/160);energy.push(rms);peak=Math.max(rms,peak)
 }
 if(peak<.005)return {error:'quiet'};
 if(clipped>a.length*.03)return {error:'loud'};
 const cutoff=peak*.055,first=energy.findIndex(e=>e>cutoff),last=energy.findLastIndex(e=>e>cutoff);
 if(last-first<7||energy.filter(e=>e>cutoff).length<7)return {error:'short'};
 if(cross/a.length>.37||energy.filter(e=>e>peak*.76).length>energy.length*.88)return {error:'noise'};
 const start=Math.max(0,first-9)*160;
 const crop=a.slice(start,Math.min(a.length,(last+13)*160));
 const pad=2000;
 const pcm=new Float32Array(Math.max(16000,crop.length+2*pad));pcm.set(crop,pad);
 return {pcm,offset:(start-pad)/16000,duration:(last-first+1)*.01}
}
async function infer(input){
 const a=prepare(input);if(a.error)return a;
 const x=features(a.pcm),n=x.length/160;
 const output=new Float32Array(Math.ceil(n/2)*43),weights=new Float32Array(Math.ceil(n/2));
 for(let i=0;i<n;i+=200){
  const frames=Math.min(250,n-i);
  const input_features=new ort.Tensor('float32',x.subarray(i*160,(i+frames)*160),[1,frames,160]);
  const result=await session.run({input_features});
  const y=result.log_probs.data;
  for(let t=0;t<y.length/43;t++){
   const w=Math.min(t+1,y.length/43-t,26);
   const j=i/2+t;
   weights[j]+=w;
   for(let k=0;k<43;k++)output[j*43+k]+=w*y[t*43+k]
  }
  if(i+frames>=n)break
 }
 const tokens=[];let last=-1;
 for(let i=0;i<weights.length;i++){
  let id=0;
  for(let k=1;k<43;k++)if(output[i*43+k]>output[i*43+id])id=k;
  if(id){
   const p=Math.exp(output[i*43+id]/weights[i]),t=Math.max(0,i*.04+a.offset);
   if(id===last)tokens.at(-1).p=Math.max(tokens.at(-1).p,p);
   else tokens.push({id,t,p})
  }
  last=id
 }
 return {tokens,duration:a.duration}
}
let session;
self.onmessage=async({data})=>{
 const {id,weights,wasm,pcm}=data;
 try{
  if(weights){
   ort.env.wasm.numThreads=1;ort.env.wasm.proxy=false;
   const binary=URL.createObjectURL(new Blob([wasm],{type:'application/wasm'}));
   const mjs=URL.createObjectURL(new Blob([runtimeModule],{type:'text/javascript'}));
   ort.env.wasm.wasmPaths={mjs,wasm:binary};
   try{session=await ort.InferenceSession.create(weights,{executionProviders:['wasm'],graphOptimizationLevel:'all'})}
   finally{URL.revokeObjectURL(mjs);URL.revokeObjectURL(binary)}
   self.postMessage({id,result:'ready'})
  }else self.postMessage({id,result:await infer(pcm)})
 }catch(e){self.postMessage({id,error:String(e).slice(0,240)})}
}
