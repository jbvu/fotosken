// Navigation Active Section Highlighting
// Uses IntersectionObserver to detect visible section and highlight corresponding nav link

document.addEventListener('DOMContentLoaded', () => {
  const navLinks = document.querySelectorAll('[data-nav-link]');
  const sections = document.querySelectorAll('section[id]');

  // IntersectionObserver configuration
  // threshold: 0.5 means section must be 50% visible to be considered "active"
  // rootMargin: Creates a viewport region in the center 60% of screen for detection
  const options = {
    threshold: 0.5,
    rootMargin: '-20% 0px -20% 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Remove active class from all nav links
        navLinks.forEach(link => link.classList.remove('active'));

        // Add active class to the link targeting this section
        const activeLink = document.querySelector(`[data-nav-link="${entry.target.id}"]`);
        if (activeLink) {
          activeLink.classList.add('active');
        }
      }
    });
  }, options);

  // Observe all sections with IDs
  sections.forEach(section => observer.observe(section));
});
