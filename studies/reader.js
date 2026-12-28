(() => {
  const one = s => document.querySelector(s)
  const all = s => Array.from(document.querySelectorAll(s))
  const imams = document.body.classList.contains('imamat')
  const sections = all(imams ? '.imam-card' : '.lecture-section')
  const picker = one('.pager select')
  const menu = one('.menu')
  const nav = one('#site-navigation')
  const tools = one('.utilities')
  const size = one('.size')
  const sources = one('.sources-wrap')
  const phone = matchMedia('(max-width: 900px)')
  const lang = () => document.documentElement.lang
  const text = (en, ur) => lang() === 'ur' ? ur : en
  const digits = n => String(n).replace(/\d/g,d => text(d,'۰۱۲۳۴۵۶۷۸۹'[d]))
  const pad = n => digits(String(n).padStart(2,'0'))
  const key = 'jb-studies-large'
  const share = one('[data-share-page] > button')
  const icons = {
    sun:'<path d="M3 17h18M7 17a5 5 0 1 1 10 0M12 3v4m-8 1 3 3m13-3-3 3M5 21h14"/>',
    book:'<path d="M12 6Q8 3 2 4v14q6-1 10 2 4-3 10-2V4q-6-1-10 2v14"/>',
    seed:'<path d="M12 21V11Q12 3 22 3q0 10-10 10M12 17Q2 17 2 8q10 0 10 9Z"/>',
    reflect:'<path d="M4 17a9 9 0 1 1 5 3l-7 2 2-5ZM8 10h8m-8 4h5"/>'
  }
  function icon(name){
    return '<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+icons[name]+'</svg>'
  }
  const entries = sections.map((section,i) => {
    if(!section.id)section.id='section-'+(i+1)
    const button=document.createElement('button')
    button.setAttribute('aria-controls',section.id)
    button.innerHTML='<span class="order"></span><span class="entry-name"></span>'
    button.onclick=()=>show(i,true)
    one('.index').append(button)
    const heading=section.querySelector('h2')
    heading.tabIndex=-1
    if(imams){
      const original=heading.querySelector('.ur-copy').cloneNode(true)
      original.className='name-script'
      original.dir='rtl'
      heading.after(original)
      const bio=section.querySelector('p')
      if(bio)original.after(bio)
    }
    return {section,button,heading,share:section.querySelector('button')}
  })
  const previous=all('.go-prev'), next=all('.go-next')
  const finish=one('.finish')
  const sourceButtons=all('#imam-info,.mobile-sources')
  const labels=['sun','book','seed','reflect']
  if(!imams){
    const questions=[
      ['How might recognising Allah change a choice you make when you are alone?','جب آپ اکیلے ہوں تو اللہ کی پہچان آپ کے فیصلے پر کیا اثر ڈال سکتی ہے؟'],
      ['What do you notice when you watch night turn into day?','رات کو دن میں بدلتے دیکھ کر آپ کس بات پر غور کرتے ہیں؟'],
      ['How is asking what a seedling needs to grow different from asking why it exists?','پودے کو بڑھنے کے لیے کیا چاہیے اور وہ موجود کیوں ہے؟ ان دونوں سوالوں میں کیا فرق ہے؟']
    ]
    questions.forEach(([en,ur],i)=>{
      const reflection=document.createElement('div')
      reflection.className='reflection'
      reflection.innerHTML=icon('reflect')+'<div><strong><span class="en-copy">Pause and reflect</span><span class="ur-copy">غور کیجیے</span></strong><p><span class="en-copy" lang="en">'+en+'</span><span class="ur-copy" lang="ur">'+ur+'</span></p></div>'
      sections[i].append(reflection)
    })
  }
  const sectionMark=document.createElement('span')
  sectionMark.className='section-mark'
  one('.tools').prepend(sectionMark)
  const currentLabel=document.createElement('span')
  currentLabel.className='current-label'
  currentLabel.setAttribute('aria-hidden','true')
  const field=document.createElement('div')
  field.className='field'
  picker.before(field)
  field.append(picker,currentLabel)
  const name=i=>entries[i].heading.querySelector('.'+lang()+'-copy').textContent
  let current=0
  function refreshLabels(){
    picker.setAttribute('aria-label',imams?text('Choose an Imam','امام منتخب کریں'):text('Choose a section','حصہ منتخب کریں'))
    picker.replaceChildren(...entries.map(({button},i)=>{
      button.querySelector('.entry-name').textContent=name(i)
      button.querySelector('.order').textContent=pad(i+1)
      return new Option(digits(i+1)+' / '+digits(entries.length)+'  ·  '+name(i),i)
    }))
    previous.forEach(b=>b.setAttribute('aria-label',imams?text('Previous Imam','پچھلے امام'):text('Previous section','پچھلا حصہ')))
    next.forEach(b=>b.setAttribute('aria-label',imams?text('Next Imam','اگلے امام'):text('Next section','اگلا حصہ')))
    size.title=text('Larger text','بڑے حروف')
    size.setAttribute('aria-label',size.title)
    size.firstElementChild.innerHTML=text('A<span>a</span>','ا<span>ب</span>')
    if(sources)one('.close-sources').setAttribute('aria-label',text('Close','بند کریں'))
    show(current)
  }
  function show(i,navigate=false){
    if(!entries[i])return
    current=i
    const active=entries[i]
    entries.forEach(({section,button},j)=>{
      section.hidden=i!==j
      button.setAttribute('aria-current',i===j?'step':'false')
    })
    picker.selectedIndex=i
    const control=imams?active.share:share
    if(imams)entries.forEach(entry=>{
      if(entry.share && entry!==active && entry.share.parentElement===tools)entry.section.append(entry.share)
    })
    if(control && control.parentElement!==tools)tools.append(control)
    previous.forEach(b=>b.disabled=i===0)
    next.forEach(b=>{b.disabled=i===entries.length-1;b.hidden=b.disabled&&b.closest('.turn')!==null})
    finish.hidden=i!==entries.length-1
    sectionMark.innerHTML=icon(imams?'book':labels[i])
    const unit=imams?text('Imam','امام'):text('Section','حصہ')
    one('.position').textContent=unit+' '+pad(i+1)+text(' of ',' / ')+pad(entries.length)
    currentLabel.textContent=unit+' '+digits(i+1)+text(' of ',' / ')+digits(entries.length)
    if(navigate){
      history.replaceState(null,'','#'+active.section.id)
      if(one('.reading').getBoundingClientRect().top<0)one('.reading').scrollIntoView({block:'start'})
      if(document.activeElement===document.body)active.heading.focus({preventScroll:true})
    }
  }
  function closeMenu(){
    menu.setAttribute('aria-expanded','false')
    nav.classList.remove('open')
  }
  menu.hidden=false
  menu.onclick=()=>{
    if(nav.classList.contains('open'))return closeMenu()
    menu.setAttribute('aria-expanded','true')
    nav.classList.add('open')
  }
  document.addEventListener('click',e=>{if(!menu.contains(e.target))closeMenu()})
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape' && nav.classList.contains('open')){closeMenu();menu.focus()}
  })
  phone.addEventListener('change',closeMenu)
  function enlarge(large){
    document.body.classList.toggle('large',large)
    size.setAttribute('aria-pressed',String(large))
  }
  try {enlarge(localStorage.getItem(key)==='true')} catch {}
  size.onclick=()=>{
    const large=!document.body.classList.contains('large')
    enlarge(large)
    try{localStorage.setItem(key,String(large))}catch{}
  }
  if(sources){
    const modal=document.createElement('dialog')
    modal.className='sources-dialog'
    modal.setAttribute('aria-labelledby','source-title')
    one('.timeline-info h2').id='source-title'
    modal.innerHTML='<button class="close-sources">×</button>'
    modal.append(sources)
    document.body.append(modal)
    one('.close-sources').onclick=()=>modal.close()
    sourceButtons.forEach(b=>{
      b.insertAdjacentHTML('afterbegin',icon('book'))
      b.setAttribute('aria-haspopup','dialog')
      b.onclick=()=>{modal.showModal();modal.scrollTop=0}
    })
  }
  previous.forEach(b=>b.onclick=()=>show(current-1,true))
  next.forEach(b=>b.onclick=()=>show(current+1,true))
  picker.onchange=()=>show(picker.selectedIndex,true)
  function fromAddress(){
    const i=sections.findIndex(s=>'#'+s.id===location.hash)
    if(i!==-1)show(i)
  }
  current=Math.max(0,sections.findIndex(s=>'#'+s.id===location.hash))
  refreshLabels()
  window.addEventListener('hashchange',fromAddress)
  new MutationObserver(refreshLabels).observe(document.documentElement,{attributes:true,attributeFilter:['lang']})
  all('.reader > aside, .tools, .turn').forEach(el=>el.hidden=false)
  document.body.classList.add('enhanced')
})()
