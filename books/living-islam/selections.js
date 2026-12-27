(() => {
  const stamp = t => new Date(t*1000).toISOString().slice(11,19)
  for (const track of document.querySelectorAll('.lv-track')) {
    const a=track.querySelector('audio'), menu=track.querySelector('select'), btn=track.querySelector('button')
    const key='jb-book-v1-'+a.lang
    function jump(t) {
      a.currentTime=t
      a.play().catch(()=>{})
    }
    menu.onchange=()=>jump(Number(menu.value))
    let last=0
    try {
      const t=Number(localStorage.getItem(key))
      if(t>5 && t<Number(track.dataset.length)-5){
        btn.hidden=false
        btn.textContent=(a.lang==='ur'?'یہاں سے سنیں ':'यहाँ से सुनें ')+stamp(t)
        btn.onclick=()=>jump(t)
      }
    } catch {}
    a.onplaying=()=>{btn.hidden=true}
    a.ontimeupdate=()=>{
      const t=a.currentTime
      if (document.activeElement!==menu) menu.value=[...menu.options].filter(o=>Number(o.value)<=t+.02).pop()?.value || menu.options[0].value
      if(!a.paused && Math.abs(t-last)>3) {
        last=t
        try{localStorage.setItem(key,String(t))}catch{}
      }
    }
    a.onended=()=>{try{localStorage.removeItem(key)}catch{}}
  }
})()
