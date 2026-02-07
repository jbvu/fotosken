// GSAP ScrollTrigger Animation System with Lenis Integration
// Handles scroll-triggered section reveals with accessibility support

import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

let lenis: Lenis;
let ctx: gsap.Context;

/**
 * Initialize scroll animations with Lenis smooth scroll + GSAP ScrollTrigger
 * - Syncs Lenis with ScrollTrigger via ticker (no standalone RAF)
 * - Respects prefers-reduced-motion with conditional animations
 * - Uses gsap.context() for proper cleanup
 */
export function initScrollAnimations() {
  // Initialize Lenis smooth scroll (no autoRaf - using GSAP ticker instead)
  lenis = new Lenis({
    lerp: 0.1,
    smoothWheel: true,
  });

  // Sync Lenis scroll events to ScrollTrigger
  lenis.on('scroll', ScrollTrigger.update);

  // Add Lenis to GSAP ticker (convert time from seconds to milliseconds)
  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });

  // Disable lag smoothing for accurate timing
  gsap.ticker.lagSmoothing(0);

  // Create animation context for cleanup
  const mm = gsap.matchMedia();

  ctx = gsap.context(() => {
    // Full animations for users comfortable with motion
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.utils.toArray('.section').forEach((section: any) => {
        gsap.from(section, {
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
          opacity: 0,
          y: 50,
          duration: 0.8,
          ease: 'power2.out',
        });
      });
    });

    // Simplified animations for motion-sensitive users (fade only, no transform)
    mm.add('(prefers-reduced-motion: reduce)', () => {
      gsap.utils.toArray('.section').forEach((section: any) => {
        gsap.from(section, {
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
          opacity: 0,
          duration: 0.2,
        });
      });
    });
  });
}

/**
 * Cleanup scroll animations and Lenis instance
 * Call before page transitions or component unmount to prevent memory leaks
 */
export function cleanupScrollAnimations() {
  ctx?.revert();
  lenis?.destroy();
  ScrollTrigger.getAll().forEach((st) => st.kill());
}
