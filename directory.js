(() => {
  const menu = document.querySelector('.directory')
  const back = document.querySelector('.return-link')
  const sections = [...document.querySelectorAll('main > section')]
  let active = null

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

    if (target?.matches('details.topic')) target.open = true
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
