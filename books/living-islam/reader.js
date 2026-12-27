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
  function show(item) {
    chapter.value = item.dataset.chapter || 'top'
    question.value = item.matches('article') ? item.id : ''
  }
  function jump(el) {
    const item = document.getElementById(el.value)
    if (!item) return
    if (item.id === 'top') window.scrollTo(0,0)
    else item.scrollIntoView({block:'start'})
    show(item)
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
  if (initial && items.includes(initial)) show(initial)
  window.addEventListener('hashchange', () => {
    const item = document.getElementById(location.hash.slice(1))
    if (item && items.includes(item)) show(item)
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
      resume.onclick = () => {play(t);const spot = cues.filter(x=>x.t<=t).pop();if (spot) spot.item.scrollIntoView()}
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
