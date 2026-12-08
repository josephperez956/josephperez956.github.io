const toggleBtn = document.getElementById('theme-toggle')
const modeStatus = document.getElementById('mode-status')
const swappableElements = document.querySelectorAll('[data-standard][data-dnd]')

function applyTheme(theme) {
  document.body.setAttribute('data-theme', theme)
  const isDnd = theme === 'dnd'

  // Swap text on every dual-mode element
  swappableElements.forEach((el) => {
    el.textContent = isDnd ? el.dataset.dnd : el.dataset.standard
  })

  // Update button label, status indicator, and accessibility state
  modeStatus.textContent = isDnd
    ? 'View: 5e Character Sheet'
    : 'View: Standard Resume'

  toggleBtn.textContent = isDnd
    ? '📄 Return to Standard Resume'
    : '🎲 Roll for Initiative (D&D Mode)'

  toggleBtn.setAttribute('aria-pressed', String(isDnd))
  localStorage.setItem('joseph-resume-theme', theme)
}

toggleBtn.addEventListener('click', () => {
  const currentTheme = document.body.getAttribute('data-theme')
  const nextTheme = currentTheme === 'dnd' ? 'standard' : 'dnd'
  applyTheme(nextTheme)
})

// Load saved preference on page load (defaults to 'standard')
const savedTheme = localStorage.getItem('joseph-resume-theme') || 'standard'
applyTheme(savedTheme)

const statBadges = document.querySelectorAll('.stat-score')
const diceToast = document.getElementById('dice-toast')
let toastTimeout

statBadges.forEach((badge) => {
  badge.setAttribute('title', 'Click to roll a skill check in D&D mode')

  badge.addEventListener('click', () => {
    // Only roll when D&D mode is active
    if (document.body.getAttribute('data-theme') !== 'dnd') return

    const modifier = parseInt(badge.dataset.dnd, 10) || 0
    const skillName = badge.parentElement.querySelector('h3').textContent
    const d20 = Math.floor(Math.random() * 20) + 1
    const total = d20 + modifier

    // Reset special crit classes
    diceToast.classList.remove('crit-success', 'crit-fail')

    let flavor = `${skillName} Check`
    if (d20 === 20) {
      flavor = `🌟 NATURAL 20! ${skillName}`
      diceToast.classList.add('crit-success')
    } else if (d20 === 1) {
      flavor = `💀 CRITICAL FAIL! ${skillName}`
      diceToast.classList.add('crit-fail')
    }

    diceToast.innerHTML = `
      <div>${flavor}</div>
      <span class="roll-total">Rolled ${d20} + ${modifier} = ${total}</span>
    `

    diceToast.classList.add('show')
    clearTimeout(toastTimeout)
    toastTimeout = setTimeout(() => {
      diceToast.classList.remove('show')
    }, 3500)
  })
})
