# Phase 1: Foundation & Layout - Research

**Researched:** 2026-02-05
**Domain:** Static site generation, CSS design systems, smooth scroll, accessibility
**Confidence:** HIGH

## Summary

Phase 1 establishes the foundation for a high-performance, accessible single-page band website using modern web standards. The research confirms that Astro 5 + Tailwind CSS 4 + Lenis smooth scroll is the optimal stack for this phase, offering zero-JS defaults, CSS-first design token management, and performant smooth scrolling with proper accessibility support.

The technical landscape has matured significantly: Astro's Islands architecture eliminates unnecessary JavaScript by default, Tailwind CSS 4's @theme directive enables runtime-accessible design tokens through native CSS variables, and Lenis provides 3KB smooth scrolling that respects system accessibility preferences. Critical implementation concerns center on mobile viewport units (100svh vs 100vh), WCAG AA contrast ratios for dark themes (4.5:1 minimum), keyboard focus management during smooth scroll navigation, and prefers-reduced-motion support.

The phase requires careful attention to three validated concerns: mobile viewport cut-off issues (solved with 100svh + 100vh fallback), dark design contrast failures (requires validation against WCAG AA 4.5:1 ratio), and smooth scroll accessibility (demands explicit focus management and motion preference detection).

**Primary recommendation:** Use Astro 5 with zero-JS defaults for structure, Tailwind CSS 4 @theme for semantic design tokens, 100svh with 100vh fallback for hero sections, IntersectionObserver for navigation highlighting, Lenis with prefers-reduced-motion support for smooth scroll, and explicit focus management for keyboard navigation.

## Standard Stack

The established libraries/tools for this domain:

### Core

| Library | Version | Purpose | Why Standard |
|---------|---------|---------|--------------|
| Astro | 5.17+ | Static site framework | Zero-JS default, Islands architecture, MPA performance, content-focused design |
| Tailwind CSS | 4.1.18+ | Utility-first CSS | CSS-first config with @theme, native CSS variables, runtime token access, 5x faster builds |
| Lenis | 1.3.17 | Smooth scroll | 3KB footprint, position:sticky support, GSAP integration, accessibility-aware |

### Supporting

| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| GSAP ScrollTrigger | 3.14.1+ | Scroll animations | Phase 4 (animations), but structure layout for it now |
| @tailwindcss/vite | 4.x | Tailwind Vite plugin | Required for Tailwind 4 in Astro |

### Alternatives Considered

| Instead of | Could Use | Tradeoff |
|------------|-----------|----------|
| Astro | Next.js | Heavier (SPA overhead), needs more client-side JS, overkill for static content |
| Astro | Eleventy | More config needed, less modern DX, no Islands architecture |
| Lenis | Locomotive Scroll | Heavier (20KB+), more complex setup, doesn't support position:sticky |
| Lenis | Native CSS scroll-behavior: smooth | No control over easing/duration, can't cancel, poor mobile support |
| Tailwind 4 | Tailwind 3 | Miss CSS-first config, runtime token access, modern performance improvements |

**Installation:**
```bash
# Create Astro project
npm create astro@latest

# Add Tailwind 4 (use Vite plugin, NOT @astrojs/tailwind)
npm install @tailwindcss/vite

# Add Lenis
npm install lenis

# GSAP (for future phases, but plan for it)
npm install gsap
```

## Architecture Patterns

### Recommended Project Structure
```
src/
├── layouts/           # Base layouts (BaseLayout.astro)
├── components/        # Reusable components (Header.astro, Nav.astro, Footer.astro)
├── sections/          # Section components (Hero.astro, Bio.astro, Music.astro, etc.)
├── scripts/           # Client-side scripts (lenis.js, navigation.js)
├── styles/            # Global styles (global.css with @theme)
└── pages/             # Routes (index.astro for single-page)
```

### Pattern 1: Astro Islands with Client Directives

**What:** Astro renders all components to static HTML by default. Use `client:*` directives only for interactive components.

**When to use:** Navigation highlighting needs `client:load`, modal interactions need `client:idle`, lazy-loaded content needs `client:visible`.

**Example:**
```astro
---
// Header.astro - Static by default
import Nav from '../components/Nav.astro';
---
<header>
  <Nav /> <!-- Static HTML, no JS -->
</header>

<!-- For interactive components: -->
<Nav client:load /> <!-- Hydrate immediately -->
<Modal client:idle /> <!-- Hydrate when browser idle -->
<Gallery client:visible /> <!-- Hydrate when scrolled into view -->
```

**Source:** [Astro Islands Documentation](https://docs.astro.build/en/concepts/islands/)

### Pattern 2: Tailwind CSS 4 @theme for Design Tokens

**What:** Define all design tokens (colors, spacing, typography) in CSS using @theme directive, making them available as CSS variables at runtime.

**When to use:** Always. This is the foundation of the design system.

**Example:**
```css
/* src/styles/global.css */
@import "tailwindcss";

@theme {
  /* Colors - use oklch for P3 gamut */
  --color-background: oklch(0.15 0 0);        /* off-black */
  --color-text: oklch(0.95 0 0);              /* off-white */
  --color-accent: oklch(0.75 0.25 330);       /* neon accent */

  /* Spacing */
  --spacing: 0.25rem;  /* Generates .mt-8, .w-17, etc. */

  /* Typography */
  --font-display: "Inter", sans-serif;
  --font-body: "Inter", sans-serif;

  /* Breakpoints */
  --breakpoint-sm: 640px;
  --breakpoint-md: 768px;
  --breakpoint-lg: 1024px;
  --breakpoint-xl: 1280px;
}

/* Tokens are available as CSS variables */
.custom-element {
  background: var(--color-background);
  color: var(--color-text);
}
```

**Source:** [Tailwind CSS v4 @theme](https://tailwindcss.com/blog/tailwindcss-v4)

### Pattern 3: 100svh with 100vh Fallback for Mobile

**What:** Use `100svh` (small viewport height) for hero sections with `100vh` as fallback for older browsers.

**When to use:** Any full-viewport-height section, especially hero sections.

**Example:**
```css
.hero {
  min-height: 100vh;      /* Fallback for older browsers */
  min-height: 100svh;     /* Override with small viewport height */
}
```

**Why:** Mobile browsers have retracting toolbars. `100vh` represents the viewport when toolbars are collapsed (after scrolling), but on initial load the toolbar is expanded, causing content cutoff. `100svh` always represents the smallest visible viewport height.

**Sources:**
- [Understanding Mobile Viewport Units](https://medium.com/@tharunbalaji110/understanding-mobile-viewport-units-a-complete-guide-to-svh-lvh-and-dvh-0c905d96e21a)
- [Fix 100vh Mobile Layout Issues](https://medium.com/@TusharKanjariya/why-100vh-breaks-on-mobile-and-what-to-use-instead-a4e65cb2797f)

### Pattern 4: IntersectionObserver for Navigation Highlighting

**What:** Use IntersectionObserver API to detect which section is visible and highlight the corresponding navigation link.

**When to use:** Active section highlighting in sticky navigation.

**Example:**
```javascript
// src/scripts/navigation.js
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('nav a[href^="#"]');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      // Remove active class from all links
      navLinks.forEach(link => link.classList.remove('active'));

      // Add active class to corresponding link
      const id = entry.target.getAttribute('id');
      const activeLink = document.querySelector(`nav a[href="#${id}"]`);
      if (activeLink) {
        activeLink.classList.add('active');
      }
    }
  });
}, {
  threshold: 0.5, // Trigger when section is 50% visible
  rootMargin: '-20% 0px -20% 0px' // Account for sticky nav height
});

sections.forEach(section => observer.observe(section));
```

**Source:** [IntersectionObserver for Navigation Highlighting](https://www.thomasledoux.be/blog/highlighting-navigation-items-on-scroll)

### Pattern 5: Lenis Smooth Scroll with Accessibility Support

**What:** Initialize Lenis smooth scroll with prefers-reduced-motion detection and keyboard focus management.

**When to use:** Global smooth scroll behavior throughout the site.

**Example:**
```javascript
// src/scripts/lenis.js
import Lenis from 'lenis';

// Detect reduced motion preference
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Initialize Lenis only if user doesn't prefer reduced motion
if (!prefersReducedMotion) {
  const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    orientation: 'vertical',
    smoothWheel: true,
    wheelMultiplier: 1,
    touchMultiplier: 1.5,
  });

  // Animation frame loop
  function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
  }
  requestAnimationFrame(raf);

  // Anchor link handling with focus management
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.querySelector(anchor.getAttribute('href'));

      if (target) {
        // Scroll to target
        lenis.scrollTo(target, {
          offset: -80, // Account for sticky nav height
          duration: 1.5,
          onComplete: () => {
            // Move focus to target for keyboard users
            target.setAttribute('tabindex', '-1');
            target.focus();
            target.addEventListener('blur', () => {
              target.removeAttribute('tabindex');
            }, { once: true });
          }
        });
      }
    });
  });
}
```

**Sources:**
- [Lenis GitHub](https://github.com/darkroomengineering/lenis)
- [Keyboard Focus Management with Smooth Scroll](https://www.yanandcoffee.com/2020/05/08/accessible-smooth-scrolling-and-focus-management-solutions/)

### Pattern 6: Semantic Design Tokens for Dark Theme

**What:** Use layered token abstraction (primitives → semantic → component) for maintainable dark theme.

**When to use:** Defining color scheme, especially for dark themes.

**Example:**
```css
@theme {
  /* Primitives */
  --color-neutral-950: oklch(0.15 0 0);
  --color-neutral-50: oklch(0.95 0 0);
  --color-purple-500: oklch(0.75 0.25 330);

  /* Semantic tokens */
  --color-background-primary: var(--color-neutral-950);
  --color-text-primary: var(--color-neutral-50);
  --color-text-secondary: oklch(0.70 0 0);
  --color-interactive: var(--color-purple-500);

  /* Component tokens */
  --nav-background: var(--color-background-primary);
  --nav-text: var(--color-text-primary);
  --nav-active: var(--color-interactive);
}
```

**Source:** [Dark Mode with Design Tokens](https://www.richinfante.com/2024/10/21/tailwind-dark-mode-design-tokens-themes-css)

### Anti-Patterns to Avoid

- **Don't use @astrojs/tailwind integration** — It's deprecated. Use @tailwindcss/vite plugin instead.
- **Don't use 100vh without 100svh fallback** — Causes mobile viewport cutoff issues.
- **Don't add client:load to every component** — Defeats Astro's zero-JS default. Use sparingly.
- **Don't use scrollerProxy with Lenis + GSAP** — Outdated pattern. Lenis handles scroll automatically.
- **Don't skip focus management with smooth scroll** — Breaks keyboard navigation for a11y users.
- **Don't ignore prefers-reduced-motion** — Causes vestibular issues for users with motion sensitivity.
- **Don't use hard-coded hex colors throughout** — Use semantic design tokens for maintainability.

## Don't Hand-Roll

Problems that look simple but have existing solutions:

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| Smooth scrolling | Custom RAF loop with scroll events | Lenis | Performance optimization, easing curves, mobile support, 3KB |
| Section visibility detection | Scroll event listeners with throttling | IntersectionObserver | Async, non-blocking, more performant, native API |
| Viewport height on mobile | JavaScript to measure window.innerHeight | 100svh CSS unit | Native browser support, no layout shift, no JS needed |
| Design token system | SCSS variables or separate config files | Tailwind @theme with CSS variables | Runtime access, type-safe, single source of truth |
| Reduced motion detection | Feature detection library | prefers-reduced-motion media query | Native, reliable, respects OS settings |
| Contrast checking | Manual eyeballing | WebAIM Contrast Checker | Precise WCAG compliance, catch edge cases |

**Key insight:** Modern CSS and browser APIs have matured to the point where many common interactions (viewport units, intersection detection, motion preferences) no longer require JavaScript libraries or custom code. Use platform features first, add libraries only for complex interactions like easing-based smooth scroll.

## Common Pitfalls

### Pitfall 1: Mobile Viewport Cut-Off with 100vh

**What goes wrong:** Hero section appears cut off on mobile browsers on initial page load because browser toolbars are expanded.

**Why it happens:** `100vh` represents the viewport height when browser toolbars are collapsed (after scrolling), not on initial load when toolbars are expanded. The difference can be 60-100px depending on browser and device.

**How to avoid:** Always use `100svh` with `100vh` as fallback:
```css
.hero {
  min-height: 100vh;   /* Fallback */
  min-height: 100svh;  /* Small viewport height */
}
```

**Warning signs:**
- Content appears cut off at bottom of viewport on mobile Safari/Chrome
- Users must scroll slightly to see full hero section
- Layout shift when toolbar collapses after scroll

**Source:** [Fix 100vh Mobile Layout Issues](https://medium.com/@TusharKanjariya/why-100vh-breaks-on-mobile-and-what-to-use-instead-a4e65cb2797f)

### Pitfall 2: WCAG AA Contrast Failures in Dark Themes

**What goes wrong:** Dark theme text doesn't meet WCAG AA contrast ratio requirements (4.5:1 for normal text, 3:1 for large text), failing accessibility standards.

**Why it happens:** Developers assume "white on black" is sufficient, but off-black backgrounds (#1a1a1a) with off-white text (#e0e0e0) often fall below 4.5:1 ratio. Neon accent colors on dark backgrounds frequently fail contrast requirements.

**How to avoid:**
1. Use contrast checking tools during design (WebAIM Contrast Checker)
2. Test actual hex/oklch values, not assumptions
3. Document contrast ratios in design tokens
4. Validate against WCAG AA 4.5:1 minimum (4.499:1 fails - no rounding)

**Warning signs:**
- Text appears washed out or hard to read
- Neon accent colors look vibrant but text is illegible
- Users increase brightness to read content

**Sources:**
- [WCAG 2.2 Contrast Requirements](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)
- [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/)

### Pitfall 3: Smooth Scroll Breaking Keyboard Navigation

**What goes wrong:** After clicking a navigation link, keyboard users can't tab to the scrolled-to section because focus remains on the navigation link.

**Why it happens:** JavaScript smooth scroll intercepts default anchor behavior but doesn't move keyboard focus to the target element. Screen readers and keyboard users are left at the navigation, not the content they requested.

**How to avoid:** Explicitly move focus to target after scroll completes:
```javascript
lenis.scrollTo(target, {
  onComplete: () => {
    target.setAttribute('tabindex', '-1');
    target.focus();
    target.addEventListener('blur', () => {
      target.removeAttribute('tabindex');
    }, { once: true });
  }
});
```

**Warning signs:**
- Keyboard navigation doesn't follow smooth scroll
- Screen reader announces wrong section
- Can't tab into scrolled-to content without manual navigation

**Source:** [Accessible Smooth Scrolling and Focus Management](https://www.yanandcoffee.com/2020/05/08/accessible-smooth-scrolling-and-focus-management-solutions/)

### Pitfall 4: Ignoring prefers-reduced-motion

**What goes wrong:** Smooth scroll and animations cause dizziness, nausea, and headaches for users with vestibular disorders.

**Why it happens:** Developers implement smooth scroll and animations without checking user's motion preference settings. Vestibular disorders affect 70+ million people.

**How to avoid:** Wrap all animations in prefers-reduced-motion check:
```javascript
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!prefersReducedMotion) {
  // Initialize Lenis
}
```

```css
/* Default: animations enabled */
.element {
  transition: transform 0.3s;
}

/* User prefers reduced motion */
@media (prefers-reduced-motion: reduce) {
  .element {
    transition: opacity 0.2s; /* Fade instead of move */
  }
}
```

**Warning signs:**
- Users report motion sickness or discomfort
- Animations play even when OS motion settings are disabled
- Accessibility audits flag motion issues

**Sources:**
- [MDN prefers-reduced-motion](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion)
- [WCAG 2.3.3 Animation from Interactions](https://www.w3.org/WAI/WCAG21/Understanding/animation-from-interactions.html)

### Pitfall 5: Using @astrojs/tailwind (Deprecated Integration)

**What goes wrong:** Following outdated tutorials that use `@astrojs/tailwind` integration leads to configuration issues and missing modern features.

**Why it happens:** Tailwind CSS now provides native Vite plugin support, making the Astro-specific integration obsolete. Documentation changed in 2024-2025.

**How to avoid:**
- Install `@tailwindcss/vite` (NOT `@astrojs/tailwind`)
- Configure via `astro.config.ts` with Vite plugins
- Use @theme directive in CSS files

**Warning signs:**
- `npx astro add tailwind` fails or shows deprecation warnings
- Can't access @theme directive
- Config requires separate `tailwind.config.js` file

**Source:** [Astro Tailwind Integration Docs](https://docs.astro.build/en/guides/integrations-guide/tailwind/)

### Pitfall 6: Overusing client:load in Astro

**What goes wrong:** Adding `client:load` to many components defeats Astro's zero-JS default, bloating page weight and degrading performance.

**Why it happens:** Developers coming from React/Vue/Svelte add client directives to everything out of habit, not understanding Astro's static-first approach.

**How to avoid:**
- Default to static (no client directive)
- Use `client:idle` for non-critical interactivity
- Use `client:visible` for below-fold components
- Reserve `client:load` for above-fold critical interactive elements only

**Warning signs:**
- Large JavaScript bundles (inspect network tab)
- Slow Time to Interactive metrics
- Components that could be static are hydrating

**Source:** [Astro Islands Architecture](https://docs.astro.build/en/concepts/islands/)

### Pitfall 7: Lenis Performance Issues with Large Images

**What goes wrong:** Smooth scroll feels laggy or jumpy on image-heavy pages.

**Why it happens:** Ultra-high resolution images (5000x3000px+) cause layout reflow during scroll. This is an image optimization issue, not a Lenis issue.

**How to avoid:**
- Optimize images to appropriate resolutions (max 2000px wide for fullscreen)
- Use responsive images with srcset
- Implement lazy loading for below-fold images
- Convert to modern formats (WebP, AVIF)

**Warning signs:**
- Scroll feels janky on pages with many images
- Performance drops when scrolling through gallery sections
- Mobile devices struggle more than desktop

**Source:** [Lenis Performance with Images Discussion](https://github.com/darkroomengineering/lenis/discussions/307)

## Code Examples

Verified patterns from official sources:

### Astro Base Layout with Tailwind

```astro
---
// src/layouts/BaseLayout.astro
interface Props {
  title: string;
}

const { title } = Astro.props;
---

<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>{title}</title>
  </head>
  <body>
    <slot />
  </body>
</html>

<style is:global>
  @import "../styles/global.css";
</style>
```

**Source:** Astro Documentation - Layouts

### Tailwind Global Styles with @theme

```css
/* src/styles/global.css */
@import "tailwindcss";

@theme {
  /* Colors - Dark theme with WCAG AA contrast */
  --color-background: oklch(0.15 0 0);         /* #1a1a1a equivalent */
  --color-text: oklch(0.95 0 0);               /* #f0f0f0 equivalent */
  --color-text-secondary: oklch(0.70 0 0);     /* #a8a8a8 equivalent */
  --color-accent: oklch(0.75 0.25 330);        /* Neon purple */

  /* Spacing scale */
  --spacing: 0.25rem;

  /* Typography */
  --font-display: "Inter", sans-serif;
  --font-body: "Inter", sans-serif;
  --text-base: 16px;

  /* Breakpoints */
  --breakpoint-sm: 640px;
  --breakpoint-md: 768px;
  --breakpoint-lg: 1024px;
  --breakpoint-xl: 1280px;
}

/* Base styles */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html {
  font-family: var(--font-body);
  background: var(--color-background);
  color: var(--color-text);
  scroll-behavior: smooth;
}

@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }
}
```

**Source:** [Tailwind CSS v4 @theme](https://tailwindcss.com/blog/tailwindcss-v4)

### Hero Section with 100svh

```astro
---
// src/sections/Hero.astro
---

<section id="hero" class="hero">
  <div class="hero-content">
    <h1>Fotosken</h1>
    <p>Uppsala's darkest soundscape</p>
  </div>
</section>

<style>
  .hero {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 100vh;      /* Fallback */
    min-height: 100svh;     /* Small viewport height */
    background: var(--color-background);
    overflow: hidden;
  }

  .hero-content {
    position: relative;
    z-index: 10;
    text-align: center;
  }

  .hero h1 {
    font-size: clamp(3rem, 8vw, 6rem);
    font-weight: 700;
    color: var(--color-text);
    margin-bottom: 1rem;
  }

  .hero p {
    font-size: clamp(1rem, 2vw, 1.5rem);
    color: var(--color-text-secondary);
  }
</style>
```

### Sticky Navigation with Accessibility

```astro
---
// src/components/Nav.astro
const navItems = [
  { href: '#hero', label: 'Home' },
  { href: '#bio', label: 'Bio' },
  { href: '#music', label: 'Music' },
  { href: '#gigs', label: 'Gigs' },
  { href: '#contact', label: 'Contact' },
];
---

<nav class="nav">
  <ul>
    {navItems.map(item => (
      <li>
        <a href={item.href}>
          {item.label}
        </a>
      </li>
    ))}
  </ul>
</nav>

<style>
  .nav {
    position: sticky;
    top: 0;
    z-index: 100;
    background: var(--nav-background);
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  }

  .nav ul {
    display: flex;
    gap: 2rem;
    list-style: none;
    padding: 1.5rem 2rem;
  }

  .nav a {
    color: var(--nav-text);
    text-decoration: none;
    transition: color 0.2s;
  }

  @media (prefers-reduced-motion: reduce) {
    .nav a {
      transition: none;
    }
  }

  .nav a:hover,
  .nav a:focus {
    color: var(--nav-active);
  }

  .nav a.active {
    color: var(--nav-active);
  }

  .nav a:focus-visible {
    outline: 2px solid var(--nav-active);
    outline-offset: 4px;
  }
</style>
```

### Client-Side Script for Lenis + Navigation

```javascript
// src/scripts/smooth-scroll.js
import Lenis from 'lenis';

// Check for reduced motion preference
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!prefersReducedMotion) {
  // Initialize Lenis
  const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    orientation: 'vertical',
    smoothWheel: true,
    wheelMultiplier: 1,
    touchMultiplier: 1.5,
  });

  // RAF loop
  function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
  }
  requestAnimationFrame(raf);

  // Anchor link handling with focus management
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = anchor.getAttribute('href').slice(1);
      const target = document.getElementById(targetId);

      if (target) {
        lenis.scrollTo(target, {
          offset: -80, // Nav height
          duration: 1.5,
          onComplete: () => {
            // Focus management for keyboard users
            target.setAttribute('tabindex', '-1');
            target.focus();
            target.addEventListener('blur', () => {
              target.removeAttribute('tabindex');
            }, { once: true });
          }
        });
      }
    });
  });
}

// IntersectionObserver for active navigation highlighting
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('nav a[href^="#"]');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => link.classList.remove('active'));

      const id = entry.target.getAttribute('id');
      const activeLink = document.querySelector(`nav a[href="#${id}"]`);
      if (activeLink) {
        activeLink.classList.add('active');
      }
    }
  });
}, {
  threshold: 0.5,
  rootMargin: '-20% 0px -20% 0px'
});

sections.forEach(section => observer.observe(section));
```

### Including Client Script in Astro

```astro
---
// src/pages/index.astro
import BaseLayout from '../layouts/BaseLayout.astro';
import Nav from '../components/Nav.astro';
import Hero from '../sections/Hero.astro';
---

<BaseLayout title="Fotosken - Band Website">
  <Nav />
  <Hero />
  <!-- More sections -->
</BaseLayout>

<script>
  import '../scripts/smooth-scroll.js';
</script>
```

**Note:** Astro processes `<script>` tags in `.astro` files. They're bundled and optimized automatically. Use `<script is:inline>` to prevent bundling if needed.

**Source:** [Astro Script Documentation](https://docs.astro.build/en/guides/client-side-scripts/)

## State of the Art

| Old Approach | Current Approach | When Changed | Impact |
|--------------|------------------|--------------|--------|
| `@astrojs/tailwind` integration | `@tailwindcss/vite` plugin | Tailwind v4 (2024) | Simpler setup, native Vite support, access to @theme |
| `100vh` for mobile hero | `100svh` with `100vh` fallback | CSS Viewport Units spec (2022) | Fixes mobile viewport cut-off issues |
| Scroll event listeners | IntersectionObserver API | Widely supported (2020+) | Better performance, async, non-blocking |
| JavaScript feature detection for reduced motion | `prefers-reduced-motion` CSS media query | WCAG 2.1 (2018), widely supported | Native, reliable, respects OS settings |
| RGB/hex color definitions | oklch() color space in Tailwind 4 | Tailwind v4 (2024) | Access to P3 color gamut, more vibrant colors |
| Separate `tailwind.config.js` | CSS-first @theme directive | Tailwind v4 (2024) | Single source of truth, runtime access, simpler |
| Manual GSAP scrollerProxy setup | Lenis native integration | Lenis 1.x (2023+) | Simpler GSAP sync, no proxy needed |

**Deprecated/outdated:**
- **@astrojs/tailwind**: Replaced by @tailwindcss/vite plugin for Tailwind 4
- **scrollerProxy with Lenis**: Outdated GSAP integration pattern, Lenis handles scroll directly
- **rgb() colors in Tailwind**: Use oklch() for P3 gamut access in Tailwind 4
- **100vh without 100svh**: Causes mobile viewport issues, always use fallback pattern

## Open Questions

Things that couldn't be fully resolved:

1. **Lenis iOS Scroll-to-Top Bug**
   - What we know: GitHub issue #288 reports scroll-to-top on iOS (Safari/Chrome) after page load
   - What's unclear: Specific iOS versions affected, reliable workaround, fix status
   - Recommendation: Test on iOS devices during implementation. Monitor Lenis GitHub for updates. Consider disabling Lenis on iOS if issue persists (prefers-reduced-motion approach).

2. **Tailwind 4 @theme IDE Support**
   - What we know: CSS variables from @theme are available at runtime
   - What's unclear: Level of autocomplete/IntelliSense support in VSCode/WebStorm
   - Recommendation: Install Tailwind CSS IntelliSense extension, test during setup, document any IDE config needed.

3. **GSAP ScrollTrigger Integration for Phase 4**
   - What we know: Lenis integrates with GSAP via `lenis.on('scroll', ScrollTrigger.update)`
   - What's unclear: Best practices for structuring code in Phase 1 to prepare for Phase 4 animations
   - Recommendation: Structure sections with data attributes or classes that can be targeted later. Don't add GSAP in Phase 1, but design markup with animation in mind.

4. **Contrast Ratios for Neon Accent Colors**
   - What we know: WCAG AA requires 4.5:1 for normal text, 3:1 for large text
   - What's unclear: Specific oklch values for neon purple/pink that meet contrast on dark background
   - Recommendation: Use WebAIM Contrast Checker during implementation to validate actual values. Document passing ratios in design tokens.

## Sources

### Primary (HIGH confidence)

- [Astro Documentation - Why Astro](https://docs.astro.build/en/concepts/why-astro/) - Core principles, architecture
- [Astro Documentation - Islands](https://docs.astro.build/en/concepts/islands/) - Client directives, hydration strategies
- [Tailwind CSS v4 Announcement](https://tailwindcss.com/blog/tailwindcss-v4) - @theme directive, CSS-first config
- [Lenis GitHub Repository](https://github.com/darkroomengineering/lenis) - Installation, configuration, API
- [MDN prefers-reduced-motion](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion) - Syntax, values, examples
- [WCAG 2.2 Contrast Requirements](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) - Level AA standards
- [Astro Tailwind Integration Docs](https://docs.astro.build/en/guides/integrations-guide/tailwind/) - Deprecation notice

### Secondary (MEDIUM confidence)

- [Understanding Mobile Viewport Units](https://medium.com/@tharunbalaji110/understanding-mobile-viewport-units-a-complete-guide-to-svh-lvh-and-dvh-0c905d96e21a) - 100svh explanation
- [IntersectionObserver Navigation Highlighting](https://www.thomasledoux.be/blog/highlighting-navigation-items-on-scroll) - Implementation pattern
- [Accessible Smooth Scrolling and Focus Management](https://www.yanandcoffee.com/2020/05/08/accessible-smooth-scrolling-and-focus-management-solutions/) - Focus management pattern
- [Dark Mode with Design Tokens](https://www.richinfante.com/2024/10/21/tailwind-dark-mode-design-tokens-themes-css) - Semantic token strategy
- [Tailwind CSS Best Practices 2025-2026](https://www.frontendtools.tech/blog/tailwind-css-best-practices-design-system-patterns) - Design system patterns
- [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/) - Contrast validation tool

### Tertiary (LOW confidence - WebSearch only)

- [Astro in 2026 Article](https://medium.com/@dedikusniadi/astro-in-2026-a-modern-lightweight-and-relevant-framework-for-todays-web-4facee25a4e5) - General overview
- [Mobile Navigation Best Practices 2026](https://phone-simulator.com/blog/mobile-navigation-patterns-in-2026) - Touch target sizing
- [Lenis Performance Discussion](https://github.com/darkroomengineering/lenis/discussions/307) - Image optimization context

## Metadata

**Confidence breakdown:**
- Standard stack: **HIGH** - Verified through official documentation (Astro docs, Tailwind blog, Lenis GitHub)
- Architecture: **HIGH** - Patterns extracted from official docs and verified with WebFetch
- Pitfalls: **MEDIUM-HIGH** - Mix of official docs (prefers-reduced-motion, WCAG) and community-verified issues (GitHub discussions, verified blog posts)

**Research date:** 2026-02-05
**Valid until:** ~2026-03-05 (30 days - stable stack, but monitor Lenis iOS bug fixes and Tailwind 4 updates)
