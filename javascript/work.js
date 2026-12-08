const contactForm = document.getElementById('contact-form')
const formStatus = document.getElementById('form-status')

contactForm.addEventListener('submit', async (event) => {
  event.preventDefault()

  const formData = new FormData(contactForm)
  const payload = Object.fromEntries(formData.entries())

  formStatus.style.color = 'var(--text-muted)'
  formStatus.textContent = 'Sending message...'

  try {
    /* -----------------------------------------------------------
       FUTURE FULL-STACK STEP: Uncomment once your backend API is live
       -----------------------------------------------------------
    const response = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (!response.ok) throw new Error('Server error');
    */

    // Temporary static-site simulation so you can test the UI right now
    await new Promise((resolve) => setTimeout(resolve, 400))
    console.log('Form payload ready for backend:', payload)

    formStatus.style.color = '#4ade80'
    formStatus.textContent = `Thanks, ${payload.name}! Your note is logged (check browser console for the JSON payload).`
    contactForm.reset()
  } catch (err) {
    formStatus.style.color = '#f87171'
    formStatus.textContent =
      'Something went wrong sending your message. Please try again.'
  }
})
