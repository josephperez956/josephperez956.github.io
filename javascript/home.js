const panels = document.querySelectorAll('.panel')

panels.forEach((panel) => {
  panel.addEventListener('click', (event) => {
    // If the user clicked the <a> link inside an already-active panel,
    // let the browser navigate normally without interfering.
    if (event.target.tagName === 'A' && panel.classList.contains('active')) {
      return
    }

    // Prevent an accidental click on a hidden/collapsed link from navigating
    // before the user has expanded the panel to see it.
    if (event.target.tagName === 'A' && !panel.classList.contains('active')) {
      event.preventDefault()
    }

    // Remove .active from all panels, then add it to the clicked panel
    panels.forEach((p) => p.classList.remove('active'))
    panel.classList.add('active')
  })
})
