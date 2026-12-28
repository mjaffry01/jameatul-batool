// "Share" button and dialog for a lesson page. Use: <script src="../share.js" defer data-en="Learn Namaz" data-ur="نماز سیکھیے"></script>
(()=>{
  const me=document.currentScript, title={en:me.dataset.en,ur:me.dataset.ur}, about={en:me.dataset.aboutEn,ur:me.dataset.aboutUr}
  const link=(document.querySelector('link[rel=canonical]')||{}).href||location.origin+location.pathname
  const ur=()=>document.documentElement.lang==='ur', T=(a,b)=>ur()?b:a
  const msg=()=>T(`${title.en}: ${about.en}`,`${title.ur}: ${about.ur}`), e=encodeURIComponent
  const icons={
    WhatsApp:['#0b7a43','<path d="M12 2.6a9.3 9.3 0 0 0-8 14.1L2.8 21.2l4.6-1.2A9.3 9.3 0 1 0 12 2.6Z" fill="none" stroke="#fff" stroke-width="1.9"/><path d="M8.6 7.6c-.9.5-1.2 1.7-.5 3.2 1 2.300 2.900 4.200 5.200 5.100 1.500.6 2.600.2 3-.7l.1-.9-2.200-1.100-.9 1c-1.500-.6-2.700-1.700-3.300-3.200l.8-.9-.9-2.300Z" fill="#fff"/>'],
    Facebook:['#1462c4','<path d="M13.6 21v-7.700h2.700l.4-3.100h-3.100V8.300c0-.9.300-1.500 1.600-1.500h1.600V4c-.3 0-1.300-.1-2.400-.1-2.400 0-4 1.400-4 4.100v2.300H7.700v3.100h2.700V21Z" fill="#fff"/>'],
    X:['#111','<path d="m4.500 4 15 16M19 4 5 20" stroke="#fff" stroke-width="2.300" fill="none"/>'],
    LinkedIn:['#0a5ea8','<path d="M5 9.700h3V20H5ZM6.500 4.500a1.700 1.700 0 1 1 0 3.500 1.700 1.700 0 0 1 0-3.500ZM10 9.700h2.900v1.400c.5-.9 1.600-1.700 3.200-1.700 3 0 3.900 1.900 3.900 4.800V20h-3v-5.200c0-1.500-.4-2.700-1.900-2.700s-2.100 1.200-2.100 2.700V20h-3Z" fill="#fff"/>'],
    Telegram:['#1a7fb8','<path d="m3.500 11.500 16.500-6.700-2.700 14.400-5-3.700-2.700 2.700-.6-4.500 7-6.200-8.700 5.400Z" fill="#fff"/>'],
    Email:['#7a5514','<path d="M3.500 6h17v12.500h-17Zm0 .5 8.500 6.500 8.500-6.500" fill="none" stroke="#fff" stroke-width="1.900"/>'] }
  const url={ WhatsApp:()=>'https://wa.me/?text='+e(msg()+'\n'+link), Facebook:()=>'https://www.facebook.com/sharer/sharer.php?u='+e(link), X:()=>'https://twitter.com/intent/tweet?text='+e(msg())+'&url='+e(link),
    LinkedIn:()=>'https://www.linkedin.com/sharing/share-offsite/?url='+e(link), Telegram:()=>'https://t.me/share/url?url='+e(link)+'&text='+e(msg()), Email:()=>'mailto:?subject='+e(T(title.en,title.ur)+' | Jameatul Batool')+'&body='+e(msg()+'\n\n'+link) }
  const ur_={WhatsApp:'واٹس ایپ',Facebook:'فیس بک',X:'ایکس',LinkedIn:'لنکڈ اِن',Telegram:'ٹیلی گرام',Email:'ای میل'}
  const css=document.createElement('style'); css.textContent=`
#shareBtn{display:inline-flex;align-items:center;justify-content:center;gap:7px}#shareBtn svg{width:18px;height:18px;flex:none}
#shareDlg{width:min(520px,95vw)}#shareDlg .sb{padding:16px 22px 22px}#shareDlg .sg2{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:4px 0 18px}
#shareDlg .sg2 a{display:flex;flex-direction:column;align-items:center;gap:6px;text-decoration:none;color:inherit;border:1px solid var(--line,#dcd8c8);border-radius:12px;padding:11px 4px;background:#fff;font-size:14.500px}#shareDlg .sg2 a:hover{background:#f3efe0}
#shareDlg .sg2 i{width:42px;height:42px;border-radius:50%;display:grid;place-items:center}#shareDlg .sg2 svg{width:24px;height:24px}
#shareDlg label{display:block;font-size:14px;opacity:.75;margin-bottom:4px}#shareDlg .cp{display:flex;gap:8px}#shareDlg input{flex:1;min-width:0;min-height:46px;border:1px solid #a9bfb2;border-radius:9px;padding:4px 12px;font:15px "Segoe UI",system-ui,sans-serif;background:#fff;color:inherit}
#shareDlg .cp button,#shareMore{min-height:46px;border-radius:24px;border:1px solid #103d33;background:#103d33;color:#fff;padding:3px 20px;font-weight:600}#shareMore{width:100%;margin-top:14px;background:#fff;color:#103d33}#shareSaid{min-height:1.400em;margin:8px 0 0;color:#0d6b45;font-weight:600}
html[lang=ur] :is(#shareBtn,#shareDlg .sg2 a,#shareDlg label,#shareDlg button:not(#shareX),#shareSaid){font-family:"Nastaliq Local",serif;line-height:2}`
  document.head.append(css)
  const btn=document.createElement('button'); btn.id='shareBtn'; btn.type='button'
  const dlg=document.createElement('dialog'); dlg.id='shareDlg'
  dlg.innerHTML='<div class="gh"><h2></h2><button id="shareX">×</button></div><div class="sb"><div class="sg2"></div><label for="shareUrl"></label><div class="cp"><input id="shareUrl" readonly dir="ltr"><button id="shareCopy"></button></div><p id="shareSaid" role="status"></p><button id="shareMore" hidden></button></div>'
  const q=s=>dlg.querySelector(s)
  const label=()=>{ const s=T('Share','شیئر کریں'); if(btn.dataset.l!==s){btn.dataset.l=s;btn.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="18" cy="5" r="2.800"/><circle cx="6" cy="12" r="2.800"/><circle cx="18" cy="19" r="2.800"/><path d="m8.500 10.600 7-4.100M8.500 13.400l7 4.100"/></svg><span>'+s+'</span>'} }
  function draw(){ q('h2').textContent=T('Share this lesson','یہ سبق شیئر کریں'); q('#shareX').setAttribute('aria-label',T('Close','بند کریں')); q('label').textContent=T('Or copy the link and share it anywhere','یا لنک کاپی کر کے کہیں بھی بھیجیں'); q('#shareCopy').textContent=T('Copy link','لنک کاپی کریں'); q('#shareUrl').value=link; q('#shareSaid').textContent=''
    q('.sg2').replaceChildren(...Object.keys(url).map(k=>{const a=document.createElement('a');a.href=url[k]();a.dataset.k=k;if(k!=='Email'){a.target='_blank';a.rel='noopener noreferrer'} a.innerHTML=`<i style="background:${icons[k][0]}"><svg viewBox="0 0 24 24" aria-hidden="true">${icons[k][1]}</svg></i>`;a.append(T(k,ur_[k]));return a}))
    const m=q('#shareMore'); m.hidden=!navigator.share; m.textContent=T('Instagram, Messages and other apps','انسٹاگرام، پیغامات اور دوسری ایپس') }
  btn.onclick=()=>{ const p=document.getElementById('play'); if(p&&p.dataset.on==='true')p.click(); draw(); dlg.showModal() }
  q('#shareX').onclick=()=>dlg.close(); dlg.onclick=ev=>{if(ev.target===dlg)dlg.close()}
  q('#shareCopy').onclick=async()=>{ const i=q('#shareUrl'); let ok=true; try{await navigator.clipboard.writeText(link)}catch{i.focus();i.select();try{ok=document.execCommand('copy')}catch{ok=false}} q('#shareSaid').textContent=ok?T('Link copied. Paste it anywhere.','لنک کاپی ہو گیا۔ اسے کہیں بھی پیسٹ کریں۔'):T('Press and hold the link to copy it.','لنک کاپی کرنے کے لیے اسے دبا کر رکھیں۔') }
  q('#shareMore').onclick=()=>navigator.share({title:T(title.en,title.ur),text:msg(),url:link}).catch(()=>{})
  const put=()=>{ const h=document.querySelector('header'), l=document.getElementById('lang'); if(l)h.insertBefore(btn,l); else h.append(btn); document.body.append(dlg); label(); new MutationObserver(label).observe(document.documentElement,{attributes:true,attributeFilter:['lang']}) }
  document.readyState==='loading'?document.addEventListener('DOMContentLoaded',put):put()
})()
