// Lenis Smooth Scroll Initialization
// Only activates when user has NOT set prefers-reduced-motion
// Respects WCAG SCROLL-04 requirement for motion-sensitive users

import Lenis from 'lenis';

// Check for motion preference BEFORE initializing
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!prefersReducedMotion) {
  // Initialize Lenis with smooth scroll configuration
  const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    orientation: 'vertical',
    smoothWheel: true,
  });

  // Request Animation Frame loop for smooth scrolling
  function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
  }

  requestAnimationFrame(raf);
}
