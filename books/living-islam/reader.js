(() => {
  const one = s => document.querySelector(s)
  const chapter = one('#chapter'), question = one('#question'), size = one('#size')
  const player = one('#listen audio'), resume = one('#resume')
  const storage = 'jb-living-islam-1'
  const items = [...document.querySelectorAll('h2,article')]
  let chapterId = 'top'
  for (const item of items) {
    if (item.matches('h2')) chapterId = item.id
    item.dataset.chapter = chapterId
  }
  // Preserve the full document for desktop and print. A page references existing nodes.
  const phone = matchMedia('screen and (max-width:800px)')
  const book = one('.book')
  if (phone.matches) one('.contents').open = false
  const pages = [{item:one('#top'), nodes:[]}]
  const bar = document.createElement('nav')
  bar.className = 'page-turn'
  bar.setAttribute('aria-label','Reading pages')
  bar.innerHTML = '<button>‹ Back</button><span aria-live="polite"></span><button>Next ›</button>'
  one('.controls').append(bar)
  const [back, label, next] = bar.children
  let page = 0, heading, article
  for (const node of book.children) {
    if (node.matches('h2')) { heading = node; article = null; continue }
    if (!heading) { pages[0].nodes.push(node); continue }
    if (node.matches('article')) article = node
    const item = article || heading
    for (const part of node === article ? node.children : [node]) {
      const last = pages.at(-1)
      const length = part.textContent.length
      if (last.item !== item || (last.length + length > 630 && last.length > 170)) {
        pages.push({item, nodes:article ? [heading,article] : [heading],length:0})
      }
      const current = pages.at(-1)
      current.nodes.push(part)
      current.length += length
    }
  }
  function turn(index, reset) {
    if (index < 0 || index >= pages.length) return
    pages[page].nodes.forEach(node => node.classList.remove('shown'))
    page = index
    const {nodes,item} = pages[page]
    nodes.forEach(node => node.classList.add('shown'))
    book.classList.add('paged')
    document.body.classList.toggle('reading', page > 0)
    back.disabled = page === 0
    next.disabled = page === pages.length-1
    next.textContent = page ? 'Next ›' : 'Start reading ›'
    label.textContent = page ? page + ' / ' + (pages.length-1) : 'Book'
    chapter.value = item.dataset.chapter || 'top'
    question.value = item.matches('article') ? item.id : ''
    if (page > 0) book.querySelectorAll('#audio-editions audio').forEach(track=>track.pause())
    if (reset) window.scrollTo({top:0,behavior:'instant'})
  }
  function pageFor(item) {
    return Math.max(0,pages.findIndex(p => p.item === item || p.nodes.includes(item)))
  }
  function step(delta) {
    const old = pages[page].item
    turn(page+delta,true)
    const item = pages[page].item
    history.replaceState(null,'','#'+item.id)
    if (player && !player.paused && old !== item) player.currentTime = Number(item.querySelector('.cue')?.dataset.t || 0)
  }
  back.onclick = () => step(-1)
  next.onclick = () => step(1)
  function show(item) {
    if (phone.matches) {
      if (pages[page].item !== item) turn(pageFor(item),true)
      return
    }
    chapter.value = item.dataset.chapter || 'top'
    question.value = item.matches('article') ? item.id : ''
  }
  function jump(el) {
    const item = document.getElementById(el.value || chapter.value)
    if (!item) return
    if (phone.matches) turn(pageFor(item),true)
    else if (item.id === 'top') window.scrollTo(0,0)
    else item.scrollIntoView({block:'start'})
    if (!phone.matches) show(item)
    history.replaceState(null,'','#' + item.id)
    if (player && !player.paused) {
      const cue = item.querySelector('.cue')
      player.currentTime = cue ? Number(cue.dataset.t) : 0
    }
  }
  for (const el of [chapter,question]) el.onchange = () => jump(el)
  size.onclick = () => {
    const big = document.body.classList.toggle('large')
    size.textContent = big ? 'A−' : 'A+'
    size.setAttribute('aria-pressed',String(big))
    size.setAttribute('aria-label',big ? 'Standard text' : 'Larger text')
  }
  const initial = document.getElementById(location.hash.slice(1))
  turn(pageFor(initial),false)
  if (initial && items.includes(initial) && !phone.matches) show(initial)
  phone.addEventListener('change',() => {
    if (phone.matches) turn(pageFor(document.getElementById(question.value || chapter.value)),true)
    else pages[page].item.scrollIntoView()
  })
  window.addEventListener('hashchange', () => {
    const item = document.getElementById(location.hash.slice(1))
    if (phone.matches) turn(pageFor(item),true)
    else if (item && items.includes(item)) show(item)
  })
  if (!player) return
  const cues = items.map(item => ({item, t:Number(item.querySelector('.cue').dataset.t)}))
  let active = null, lastSave = -1
  function play(t) {
    player.currentTime = t
    player.play().catch(() => {resume.hidden=false;resume.textContent='Press Play to listen'})
  }
  for (const entry of cues) entry.item.querySelector('.cue').onclick = () => play(entry.t)
  try {
    const t = Number(localStorage.getItem(storage))
    if (t > 5 && t < 5941) {
      resume.hidden = false
      const time = new Date(t*1000).toISOString().slice(11,19)
      resume.textContent = 'Resume ' + time
      resume.onclick = () => {play(t);const spot = cues.filter(x=>x.t<=t).pop();if (spot) phone.matches ? turn(pageFor(spot.item),true) : spot.item.scrollIntoView()}
    }
  } catch {}
  player.onplaying = () => {resume.hidden=true}
  player.ontimeupdate = () => {
    const t = player.currentTime
    const curr = cues.filter(x => x.t <= t).pop()
    if (curr !== active) {
      active?.item.classList.remove('current')
      active = curr
      if (active) {active.item.classList.add('current');show(active.item)}
      else {chapter.value='top';question.value=''}
    }
    if (Math.floor(t) !== lastSave && t > 1) {
      lastSave = Math.floor(t)
      try {localStorage.setItem(storage,String(t))} catch {}
    }
  }
  player.onended = () => {try {localStorage.removeItem(storage)} catch {}}
})()
