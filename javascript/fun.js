// --- 1. Category Filter Logic ---
const filterButtons = document.querySelectorAll('.filter-btn')
const projectCards = document.querySelectorAll('.project-card')

filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    filterButtons.forEach((b) => b.classList.remove('active'))
    btn.classList.add('active')

    const selected = btn.dataset.filter

    projectCards.forEach((card) => {
      const matches = selected === 'all' || card.dataset.category === selected
      card.classList.toggle('hidden', !matches)
    })
  })
})

// --- 2. Live Harmonic Wave Visualizer (HTML5 Canvas) ---
const canvas = document.getElementById('wave-canvas')
const ctx = canvas.getContext('2d')
const freqSlider = document.getElementById('freq-slider')
const harmSlider = document.getElementById('harm-slider')
const freqVal = document.getElementById('freq-val')
const harmVal = document.getElementById('harm-val')

let phase = 0

freqSlider.addEventListener('input', () => {
  freqVal.textContent = freqSlider.value
})

harmSlider.addEventListener('input', () => {
  harmVal.textContent = harmSlider.value
})

function drawWave() {
  const width = canvas.width
  const height = canvas.height
  const midY = height / 2

  const freq = parseFloat(freqSlider.value)
  const harmonics = parseInt(harmSlider.value, 10)

  ctx.clearRect(0, 0, width, height)

  // Draw subtle center axis line
  ctx.strokeStyle = '#262b3d'
  ctx.lineWidth = 1
  ctx.beginPath()
  ctx.moveTo(0, midY)
  ctx.lineTo(width, midY)
  ctx.stroke()

  // Draw composite harmonic wave
  ctx.strokeStyle = '#6c8cff'
  ctx.lineWidth = 3
  ctx.beginPath()

  for (let x = 0; x < width; x++) {
    const normalizedX = (x / width) * Math.PI * 2
    let yOffset = 0

    // Sum fundamental frequency + selected overtones
    for (let n = 1; n <= harmonics; n++) {
      yOffset += (Math.sin(normalizedX * freq * n + phase * n) / n) * 45
    }

    const y = midY + yOffset
    if (x === 0) {
      ctx.moveTo(x, y)
    } else {
      ctx.lineTo(x, y)
    }
  }

  ctx.stroke()
  phase += 0.04
  requestAnimationFrame(drawWave)
}

drawWave()
