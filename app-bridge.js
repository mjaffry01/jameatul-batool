(() => {
  const base = new URL('./',document.currentScript.src)
  const directory = document.querySelector('.directory')
  const standalone = matchMedia('(display-mode: standalone)')
  const installed = () => standalone.matches || navigator.standalone === true
  const ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform==='MacIntel' && navigator.maxTouchPoints>1)
  const txt = (en,ur,hi) => document.documentElement.lang==='ur' ? ur : document.documentElement.lang==='hi' ? hi : en
  const element = (tag,id,parent) => {
    const node=document.createElement(tag)
    node.id=id
    parent.append(node)
    return node
  }
  let registration
  if ('serviceWorker' in navigator && window.isSecureContext) {
    navigator.serviceWorker.register(new URL('sw.js',base),{scope:base.href,updateViaCache:'none'})
      .then(reg=>{registration=reg}).catch(()=>{})
  }

  // GitHub Pages stamps the manifest on each deployment. Compare within this
  // document, since another open tab may already be using the newer release.
  let revision, checking, missedCheck=false, pending=false, refreshing=false
  let timer, lastAction=0
  const idleDelay=2500
  const homeReady=()=>directory && !directory.hidden && !document.hidden &&
    navigator.onLine && !document.querySelector('dialog[open], :fullscreen') &&
    ![...document.querySelectorAll('audio,video')].some(media=>!media.paused && !media.ended)

  // Only the directory has no lesson, recorder, prayer or reader state.
  // Everywhere else the network-first worker updates on normal navigation.
  function scheduleRefresh(){
    clearTimeout(timer)
    if (!pending || refreshing || !homeReady()) return
    timer=setTimeout(()=>{
      if (!homeReady() || refreshing) return
      refreshing=true
      location.reload()
    },Math.max(350,lastAction+idleDelay-Date.now()))
  }
  if(directory){
    const activity=()=>{lastAction=Date.now();scheduleRefresh()}
    for(const event of ['pointerdown','keydown','scroll','touchmove']){
      addEventListener(event,activity,{passive:true})
    }
    // The router toggles the directory after the hash has changed.
    new MutationObserver(activity).observe(directory,{attributes:true,attributeFilter:['hidden']})
    for(const event of ['close','pause','ended','fullscreenchange']){
      document.addEventListener(event,scheduleRefresh,true)
    }
  }

  async function probeRelease(){
    if(!navigator.onLine){missedCheck=true;return 'offline'}
    const controller=new AbortController()
    const timeout=setTimeout(()=>controller.abort(),10000)
    try{
      const probe=new URL('manifest.webmanifest',base)
      probe.searchParams.set('check',String(Date.now()))
      const response=await fetch(probe,{method:'HEAD',cache:'no-store',signal:controller.signal})
      const stamp=response.headers.get('Last-Modified') || response.headers.get('ETag')
      if(!response.ok || !stamp){missedCheck=true;return 'unknown'}
      // A page started offline may be stale even if a different tab updated.
      const changed=revision ? stamp!==revision : missedCheck
      revision=stamp
      missedCheck=false
      if(changed){
        pending=true
        registration?.update().catch(()=>{})
        navigator.serviceWorker?.getRegistration().then(local=>{
          if(local && local.scope!==base.href)return local.update()
        }).catch(()=>{})
      }
      scheduleRefresh()
      return pending?'new':'current'
    }catch{
      missedCheck=true
      return navigator.onLine?'unknown':'offline'
    }finally{clearTimeout(timeout)}
  }
  // Some browsers stay "online" through a connection loss. Retry missed
  // checks with backoff, even when no online event is delivered.
  let retry, delay=8000
  function check(){
    if(!checking){
      clearTimeout(retry)
      checking=probeRelease().then(result=>{
        if(result==='unknown'){
          retry=setTimeout(()=>{if(!document.hidden)check()},delay)
          delay=Math.min(delay*2,120000)
        }else delay=8000
        return result
      }).finally(()=>{checking=null})
    }
    return checking
  }
  check()
  addEventListener('online',check)
  addEventListener('pageshow',event=>{if(event.persisted)check()})
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)check()})
  setInterval(()=>{if(!document.hidden)check()},5*60*1000)
  if(!directory)return

  let invitation
  const actions=document.createElement('div')
  actions.id='jb-actions'
  directory.after(actions)
  const install=element('button','jb-install',actions)
  const share=element('a','jb-share',actions)
  share.target='_blank'
  share.rel='noopener noreferrer'
  share.innerHTML='<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M12 1a10.8 10.8 0 0 0-9.36 16.2L1.1 23l5.94-1.55A10.8 10.8 0 1 0 12 1Zm0 1.95a8.85 8.85 0 1 1-4.43 16.52l-.34-.2-3.37.88.89-3.28-.22-.35A8.85 8.85 0 0 1 12 2.95Zm-3.66 4c-.39 0-.7.12-.98.43-.47.48-1.04 1.22-1.04 2.37 0 1.36.93 2.76 1.22 3.14 1.63 2.25 3.53 3.95 6.49 4.72 1.09.27 1.98.05 2.7-.43.62-.42 1.02-1.32 1-1.97-.01-.22-.12-.32-.44-.47l-2.2-1.05c-.31-.13-.5-.1-.7.19l-.98 1.18c-.15.2-.35.24-.65.09-1.46-.68-2.62-1.6-3.47-3.03-.14-.25-.09-.4.1-.6l.73-.93c.13-.21.13-.38.02-.63l-1.01-2.43c-.17-.45-.35-.58-.79-.58Z"/></svg><span></span>'
  const qr=element('button','jb-qr',actions)
  qr.setAttribute('aria-haspopup','dialog')
  qr.innerHTML='<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path fill-rule="evenodd" d="M2 2h8v8H2zm2 2v4h4V4zm10-2h8v8h-8zm2 2v4h4V4zM2 14h8v8H2zm2 2v4h4v-4z"/><path d="M13 13h4v4h-4zm6 0h3v6h-3zm-6 6h3v3h-3zm5 1h4v2h-4z"/></svg><span></span>'
  const manage=element('button','jb-manage',actions)
  manage.innerHTML='<svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10a8 8 0 0 0-14-3L3 10m0-6v6h6m-5 4a8 8 0 0 0 14 3l3-3m0 6v-6h-6"/></svg><span></span>'

  function prepareShare(){
    const link='https://mjaffry01.github.io/jameatul-batool/'
    const message=[
      txt('*Jameatul Batool*','*جامعۃ البتول*'),
      txt('Learn Qur’an reading and Tajweed, check prayer times and find the Qibla.','قرآن پڑھنا اور تجوید سیکھیں، نماز کے اوقات دیکھیں اور قبلہ معلوم کریں۔'),
      link,
      '',
      '*Android*',
      txt('Open the link in Chrome and tap Install app. If needed, open the ⋮ menu and choose Install app or Add to Home screen. Confirm with Install or Add.',
          'لنک کروم میں کھولیں اور ایپ انسٹال کریں کا بٹن دبائیں۔ ضرورت ہو تو ⋮ مینو میں Install app یا Add to Home screen منتخب کریں، پھر Install یا Add دبائیں۔'),
      '',
      '*iPhone*',
      txt('Open the link in Safari. Tap Share → Add to Home Screen. Turn on Open as Web App if shown, then tap Add.',
          'لنک سفاری میں کھولیں۔ Share دبائیں، پھر Add to Home Screen منتخب کریں۔ اگر Open as Web App نظر آئے تو اسے آن کریں، پھر Add دبائیں۔')
    ].join('\n')
    share.href='https://wa.me/?text='+encodeURIComponent(message)
    share.querySelector('span').textContent=txt('Share app','شیئر کریں')
    share.title=txt('Share app on WhatsApp','واٹس ایپ پر ایپ شیئر کریں')
    share.setAttribute('aria-label',share.title)
  }
  const dialog=element('dialog','jb-settings',document.body)
  dialog.setAttribute('aria-labelledby','jb-title')
  dialog.innerHTML='<div class="jb-heading"><img width="50" height="50" src="'+new URL('icons/app-180.png',base)+'" alt=""><h2 id="jb-title"></h2><button id="jb-close">×</button></div><div id="jb-guide"></div><button id="jb-confirm"></button><p class="jb-note"></p><button id="jb-check"></button><p id="jb-status" role="status"></p>'
  const find=id=>dialog.querySelector('#jb-'+id)
  const status=find('status')
  const qrPanel=element('div','jb-qr-panel',dialog)
  const qrIntro=element('p','jb-qr-intro',qrPanel)
  const qrImage=element('img','jb-qr-image',qrPanel)
  qrImage.src=new URL('icons/install-qr.png',base).href
  qrImage.width=270
  qrImage.height=270
  const qrSave=element('a','jb-qr-save',qrPanel)
  qrSave.href=qrImage.src
  qrSave.download='Jameatul-Batool-Install.png'
  const qrHere=element('button','jb-qr-here',qrPanel)
  qrHere.onclick=()=>open(true)
  find('close').onclick=()=>dialog.close()
  dialog.onclick=e=>{
    if(e.target!==dialog)return
    const box=dialog.getBoundingClientRect()
    if(e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom)dialog.close()
  }
  function render(){
    install.hidden=installed()
    install.innerHTML='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5"/></svg>'+txt('Install app','انسٹال کریں')
    install.setAttribute('aria-label',txt('Install app','ایپ انسٹال کریں'))
    prepareShare()
    manage.querySelector('span').textContent=txt('Updates','اپ ڈیٹس')
    manage.setAttribute('aria-label',txt('App updates','ایپ اپ ڈیٹس'))
    qr.querySelector('span').textContent=txt('Install QR','کیو آر کوڈ')
    qr.title=txt('Show install QR code','ایپ انسٹال کرنے کا کیو آر کوڈ دکھائیں')
    qr.setAttribute('aria-label',qr.title)
    qrIntro.textContent=txt('Scan with your phone camera and open the link for Android or iPhone installation steps.','اینڈرائیڈ یا آئی فون پر ایپ انسٹال کرنے کے لیے کوڈ اسکین کر کے لنک کھولیں۔')
    qrImage.alt=txt('QR code to install Jameatul Batool','جامعۃ البتول ایپ انسٹال کرنے کا کیو آر کوڈ')
    qrSave.textContent=txt('Download QR code','کیو آر کوڈ ڈاؤن لوڈ کریں')
    qrHere.textContent=txt('Install on this device','اسی فون پر انسٹال کریں')
    qrHere.hidden=installed()
    find('close').setAttribute('aria-label',txt('Close','بند کریں'))
    find('title').textContent=txt('Jameatul Batool','جامعۃ البتول')
    find('confirm').textContent=txt('Install app','ایپ انسٹال کریں')
    find('confirm').hidden=installed() || !invitation || find('guide').hidden
    find('check').textContent=txt('Check for updates','اپ ڈیٹ چیک کریں')
    dialog.querySelector('.jb-note').textContent=txt(
      'Updates apply automatically when you open the app online or return to the home screen. Lessons and recordings are never interrupted. Saved pages work offline. Live prayer times and new downloads need internet.',
      'انٹرنیٹ سے جڑے ہونے پر ایپ کھولتے ہی یا مرکزی صفحے پر واپس آتے ہی اپ ڈیٹ خود بخود ہو جاتی ہے۔ سبق یا ریکارڈنگ میں خلل نہیں پڑتا۔ محفوظ صفحات آف لائن بھی کھلتے ہیں۔ نماز کے تازہ اوقات اور نئی فائلوں کے لیے انٹرنیٹ ضروری ہے۔')
    const apple=txt('iPhone or iPad · Safari','آئی فون یا آئی پیڈ · سفاری')
    const android=txt('Android · Chrome','اینڈرائیڈ · کروم')
    const safari=txt('<ol><li>Open this website in Safari and tap <b>Share</b>.</li><li>Choose <b>Add to Home Screen</b>.</li><li>Turn on <b>Open as Web App</b> if shown, then tap <b>Add</b>.</li></ol>',
      '<ol><li>سفاری میں یہ ویب سائٹ کھول کر <b>Share</b> دبائیں۔</li><li><b>Add to Home Screen</b> منتخب کریں۔</li><li>اگر <b>Open as Web App</b> نظر آئے تو اسے آن کریں، پھر <b>Add</b> دبائیں۔</li></ol>')
    const chrome=txt('<ol><li>Open this website in Chrome. Tap the <b>⋮</b> menu.</li><li>Choose <b>Install app</b>, <b>Install and create shortcut</b> or <b>Add to Home screen</b>.</li><li>Tap <b>Install</b> or <b>Add</b> to confirm.</li></ol>',
      '<ol><li>کروم میں یہ ویب سائٹ کھول کر <b>⋮</b> مینو دبائیں۔</li><li><b>Install app</b>، <b>Install and create shortcut</b> یا <b>Add to Home screen</b> منتخب کریں۔</li><li>تصدیق کے لیے <b>Install</b> یا <b>Add</b> دبائیں۔</li></ol>')
    find('guide').innerHTML='<h3>'+(ios?apple:android)+'</h3>'+(ios?safari:chrome)+'<details><summary>'+(ios?android:apple)+'</summary>'+(ios?chrome:safari)+'</details>'
  }
  function open(guide,showQR=false){
    qrPanel.hidden=!showQR
    find('guide').hidden=!guide
    dialog.querySelector('.jb-note').hidden=showQR
    find('check').hidden=showQR
    status.hidden=showQR
    status.textContent=''
    render()
    if(!dialog.open)dialog.showModal()
    else find('close').focus()
    dialog.scrollTop=0
  }
  qr.onclick=()=>open(false,true)
  async function promptInstall(){
    if (!invitation) return open(true)
    const prompt=invitation
    invitation=null
    if(dialog.open)dialog.close()
    try {
      await prompt.prompt()
      if((await prompt.userChoice).outcome==='accepted')install.hidden=true
    } catch {open(true)}
  }
  addEventListener('beforeinstallprompt',event=>{
    event.preventDefault()
    invitation=event
    render()
  })
  addEventListener('appinstalled',()=>{
    invitation=null
    install.hidden=true
    if(dialog.open)dialog.close()
  })
  standalone.addEventListener('change',render)
  install.onclick=find('confirm').onclick=promptInstall
  manage.onclick=()=>open(false)
  find('check').onclick=async()=>{
    find('check').disabled=true
    status.textContent=txt('Checking…','چیک ہو رہا ہے…')
    const result=await check()
    find('check').disabled=false
    if(result==='new'){dialog.close();scheduleRefresh();return}
    status.textContent=result==='current'?txt('You’re up to date.','آپ کے پاس تازہ ترین ورژن ہے۔'):
      result==='offline'?txt('Connect to the internet to check.','چیک کرنے کے لیے انٹرنیٹ سے جڑیں۔'):
      txt('Unable to check. Check your internet connection and try again.','چیک نہیں ہو سکا۔ دوبارہ کوشش کریں۔')
  }
  new MutationObserver(render).observe(document.documentElement,{attributes:true,attributeFilter:['lang']})
  render()
  const entry=new URL(location.href)
  if(entry.searchParams.get('install')==='1'){
    entry.searchParams.delete('install')
    history.replaceState(history.state,'',entry.href)
    if(!installed())open(true)
  }
})()
