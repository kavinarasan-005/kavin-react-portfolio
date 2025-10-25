// Simple smooth scroll implementation
export const smoothScrollTo = (targetId) => {
  const target = document.querySelector(targetId)
  if (target) {
    const offset = 80 // Account for fixed navbar
    const targetPosition = target.offsetTop - offset
    
    window.scrollTo({
      top: targetPosition,
      behavior: 'smooth'
    })
  }
}

// Initialize smooth scroll for all anchor links
export const initSmoothScroll = () => {
  const handleClick = (e) => {
    const href = e.target.getAttribute('href')
    if (href && href.startsWith('#')) {
      e.preventDefault()
      smoothScrollTo(href)
    }
  }

  // Add event listeners to all anchor links
  document.addEventListener('click', (e) => {
    if (e.target.tagName === 'A' && e.target.getAttribute('href')?.startsWith('#')) {
      handleClick(e)
    }
  })
}
