(() => {
  const menu = document.querySelector('.directory')
  const back = document.querySelector('.return-link')
  const sections = [...document.querySelectorAll('main > section')]
  let active = null
  const compact = matchMedia('(max-width:780px)')
  const groups = [...document.querySelectorAll('#subjects .subject-group')]
  const picker = document.createElement('select')
  picker.className = 'subject-picker'
  groups[0].parentNode.before(picker)
  function selectGroup(index) {
    picker.selectedIndex = index
    groups.forEach((group,i) => group.classList.toggle('chosen', i === index))
  }
  function translate() {
    const index = Math.max(0, picker.selectedIndex)
    const lang = document.documentElement.lang === 'ur' ? 'ur' : 'en'
    picker.setAttribute('aria-label',document.querySelector('#subjects h2 .' + lang + '-copy').textContent)
    picker.replaceChildren(...groups.map(group => new Option(group.querySelector('h3 .' + lang + '-copy').textContent)))
    selectGroup(index)
  }
  translate()
  new MutationObserver(translate).observe(document.documentElement,{attributes:true,attributeFilter:['lang']})
  picker.onchange = () => selectGroup(picker.selectedIndex)
  document.querySelectorAll('details.topic').forEach(topic => topic.addEventListener('toggle', () => {
    if (compact.matches && topic.open) {
      document.querySelectorAll('details.topic[open]').forEach(other => {
        if (other !== topic) other.open = false
      })
    }
  }))
  const voices = document.querySelector('#books .li-voices')
  const audioToggle = document.createElement('button')
  audioToggle.className = 'audio-toggle'
  audioToggle.setAttribute('aria-expanded','false')
  audioToggle.setAttribute('aria-controls',voices.id)
  voices.querySelectorAll('.lv-label').forEach(label => audioToggle.append(label.cloneNode(true)))
  voices.before(audioToggle)
  function expandAudio(open) {
    audioToggle.setAttribute('aria-expanded',String(open))
    if (!open) voices.querySelectorAll('audio').forEach(a => a.pause())
  }
  audioToggle.onclick = () => expandAudio(audioToggle.getAttribute('aria-expanded') !== 'true')

  function displaySection(event) {
    const target = document.getElementById(location.hash.slice(1))
    const section = target?.closest('main > section') || null
    const previous = active
    active = section

    if (previous && previous !== section) {
      previous.querySelectorAll('audio').forEach(player => player.pause())
    }
    sections.forEach(item => { item.hidden = item !== section })
    menu.hidden = !!section
    back.hidden = !section

    if (target?.matches('details.topic')) {
      selectGroup(groups.indexOf(target.closest('.subject-group')))
      target.open = true
    }
    if (target && voices.contains(target)) expandAudio(true)
    if (section && target !== section) {
      target.scrollIntoView({block:'start',behavior:'instant'})
    } else {
      window.scrollTo({top:0,behavior:'instant'})
    }
    if (!event) return
    if (section) {
      const focus = target.matches('details.topic') ? target.querySelector('summary') : target
      if (focus === target) focus.tabIndex = -1
      focus.focus({preventScroll:true})
    } else if (previous) {
      menu.querySelector('a[href="#' + previous.id + '"]')?.focus({preventScroll:true})
    }
  }

  displaySection()
  window.addEventListener('hashchange',displaySection)
  window.addEventListener('pageshow',event => {
    if (event.persisted) displaySection()
  })
})()
