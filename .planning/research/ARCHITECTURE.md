# Architecture Research

**Domain:** Single-page band website
**Researched:** 2026-02-05
**Confidence:** HIGH

## Standard Architecture

### System Overview

```
┌─────────────────────────────────────────────────────────────┐
│                    PRESENTATION LAYER                        │
├─────────────────────────────────────────────────────────────┤
│  ┌─────────┐  ┌─────────┐  ┌─────────┐  ┌─────────┐        │
│  │  Hero   │  │  Bio    │  │ Music   │  │  Gigs   │        │
│  │ Section │  │ Section │  │ Section │  │ Section │        │
│  └────┬────┘  └────┬────┘  └────┬────┘  └────┬────┘        │
│       │            │            │            │              │
├───────┴────────────┴────────────┴────────────┴──────────────┤
│                  CONTROL LAYER                               │
├─────────────────────────────────────────────────────────────┤
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │   Scroll     │  │   Language   │  │   Spotify    │      │
│  │  Controller  │  │   Manager    │  │   Handler    │      │
│  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘      │
│         │                 │                 │              │
├─────────┴─────────────────┴─────────────────┴──────────────┤
│                    STATE LAYER                               │
├─────────────────────────────────────────────────────────────┤
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │  Navigation  │  │  Language    │  │   Content    │      │
│  │    State     │  │    State     │  │    Data      │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
└─────────────────────────────────────────────────────────────┘
```

### Component Responsibilities

| Component | Responsibility | Typical Implementation |
|-----------|----------------|------------------------|
| Section Components | Self-contained page sections (Hero, Bio, Music, Gigs, Contact) | Semantic HTML5 sections with viewport-height styling |
| Scroll Controller | Manages smooth scroll behavior, section transitions, nav highlighting | Intersection Observer API for scroll detection |
| Language Manager | Switches content between Swedish/English, persists choice | localStorage + data attributes or JSON content lookup |
| Spotify Handler | Lazy loads and manages iframe embeds | Intersection Observer triggers iframe loading |
| Navigation State | Tracks active section, updates sticky nav | IntersectionObserver entries update active state |
| Content Data | Bilingual text content and gig listings | JSON or JavaScript objects with language keys |

## Recommended Project Structure

```
fotosken.se/
├── index.html                  # Single HTML file entry point
├── css/
│   ├── reset.css               # CSS reset/normalize
│   ├── variables.css           # Design tokens (colors, spacing)
│   ├── base.css                # Base styles, typography
│   ├── layout.css              # Grid, sections, viewport heights
│   ├── components.css          # Reusable UI components
│   └── sections/               # Section-specific styles
│       ├── hero.css
│       ├── bio.css
│       ├── music.css
│       ├── gigs.css
│       └── contact.css
├── js/
│   ├── main.js                 # App initialization, orchestration
│   ├── scroll.js               # Smooth scroll, section detection
│   ├── language.js             # i18n switcher and content management
│   ├── spotify.js              # Spotify embed lazy loading
│   └── navigation.js           # Nav highlighting, mobile menu
├── data/
│   └── content.json            # Bilingual content and gig data
├── images/
│   ├── hero/                   # Hero section imagery
│   │   ├── hero-mobile.webp
│   │   ├── hero-tablet.webp
│   │   └── hero-desktop.webp
│   ├── band/                   # Band member photos
│   └── favicon/                # Favicon assets
├── netlify.toml                # Netlify configuration
└── README.md
```

### Structure Rationale

- **Single HTML file:** Modern single-page sites benefit from having all structure in one place, reducing HTTP requests and simplifying content flow
- **CSS organization:** Separation by concern (variables, layout, components) aligns with 2026 best practices for vanilla CSS architecture
- **ES Modules:** Modern browsers support native ES modules, eliminating build step complexity
- **Data separation:** JSON content file enables easy bilingual management without duplicating HTML
- **Image organization:** Responsive image variants grouped by context for clarity

## Architectural Patterns

### Pattern 1: Intersection Observer for Scroll Effects

**What:** Use Intersection Observer API to detect when sections enter viewport and trigger visual effects.

**When to use:** For scroll-triggered animations, lazy loading, and navigation highlighting. This is the 2026 standard for scroll-based interactions.

**Trade-offs:**
- **Pros:** 60fps performance, declarative, browser-optimized
- **Cons:** Requires polyfill for legacy browsers (but not needed for 2026 target)

**Example:**
```javascript
// scroll.js
const observerOptions = {
  root: null,
  rootMargin: '-20% 0px -20% 0px',
  threshold: 0
};

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      // Update nav highlighting
      updateActiveNav(entry.target.id);

      // Trigger fade-in animation via CSS class
      entry.target.classList.add('visible');
    }
  });
}, observerOptions);

// Observe all sections
document.querySelectorAll('section').forEach(section => {
  sectionObserver.observe(section);
});
```

### Pattern 2: localStorage Language Persistence

**What:** Store user's language preference in localStorage and apply it on page load, avoiding external i18n services.

**When to use:** For simple bilingual sites (2-3 languages) with static content. Avoids overhead of i18next/react-i18next for this use case.

**Trade-offs:**
- **Pros:** Zero dependencies, instant language switching, works offline
- **Cons:** Manual translation management, no pluralization support (not needed for band site)

**Example:**
```javascript
// language.js
const LANG_KEY = 'fotosken_language';
const DEFAULT_LANG = 'sv';

// Load translations
const translations = {
  sv: {
    'nav.bio': 'Om Oss',
    'nav.music': 'Musik',
    'nav.gigs': 'Spelningar',
    'hero.title': 'Fotosken'
  },
  en: {
    'nav.bio': 'About',
    'nav.music': 'Music',
    'nav.gigs': 'Shows',
    'hero.title': 'Fotosken'
  }
};

function getCurrentLanguage() {
  return localStorage.getItem(LANG_KEY) || DEFAULT_LANG;
}

function setLanguage(lang) {
  localStorage.setItem(LANG_KEY, lang);
  document.documentElement.lang = lang;
  updatePageContent(lang);
}

function updatePageContent(lang) {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    el.textContent = translations[lang][key] || key;
  });
}

// Initialize on load
document.addEventListener('DOMContentLoaded', () => {
  setLanguage(getCurrentLanguage());
});
```

### Pattern 3: Lazy-Loaded Spotify Embeds

**What:** Defer Spotify iframe loading until user scrolls to Music section, improving initial page load performance.

**When to use:** For any third-party embed that adds significant weight (Spotify embeds are ~500KB).

**Trade-offs:**
- **Pros:** Faster initial page load, reduced data usage
- **Cons:** Slight delay when section first comes into view (acceptable UX trade-off)

**Example:**
```javascript
// spotify.js
const spotifyEmbedObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const placeholder = entry.target;
      const iframeSrc = placeholder.getAttribute('data-src');

      // Create and insert iframe
      const iframe = document.createElement('iframe');
      iframe.src = iframeSrc;
      iframe.width = '100%';
      iframe.height = '380';
      iframe.frameBorder = '0';
      iframe.allow = 'encrypted-media';

      placeholder.replaceWith(iframe);
      spotifyEmbedObserver.unobserve(placeholder);
    }
  });
}, { rootMargin: '200px' }); // Load slightly before visible

// Observe all Spotify placeholders
document.querySelectorAll('.spotify-placeholder').forEach(placeholder => {
  spotifyEmbedObserver.observe(placeholder);
});
```

### Pattern 4: Responsive Images with srcset

**What:** Provide multiple image resolutions and let browser choose optimal version based on viewport and device pixel ratio.

**When to use:** For all hero images and large band photos. Critical for performance on mobile devices.

**Trade-offs:**
- **Pros:** Optimal image loading, bandwidth savings, better Core Web Vitals
- **Cons:** Requires generating multiple image sizes (automation recommended)

**Example:**
```html
<!-- Hero section with art direction -->
<picture>
  <source
    media="(min-width: 1280px)"
    srcset="
      images/hero/hero-desktop-1920w.webp 1920w,
      images/hero/hero-desktop-2560w.webp 2560w"
    sizes="100vw">
  <source
    media="(min-width: 768px)"
    srcset="
      images/hero/hero-tablet-1024w.webp 1024w,
      images/hero/hero-tablet-1280w.webp 1280w"
    sizes="100vw">
  <img
    src="images/hero/hero-mobile-640w.webp"
    srcset="
      images/hero/hero-mobile-640w.webp 640w,
      images/hero/hero-mobile-768w.webp 768w"
    sizes="100vw"
    alt="Fotosken band"
    loading="eager">
</picture>
```

### Pattern 5: CSS Custom Properties for Theming

**What:** Use CSS custom properties (variables) for colors, spacing, and effects to maintain consistent dark theme.

**When to use:** Always, for maintainable design tokens and potential theme switching.

**Trade-offs:**
- **Pros:** Single source of truth, runtime theme changes possible, readable code
- **Cons:** None for modern browsers (full support since 2018)

**Example:**
```css
/* variables.css */
:root {
  /* Colors */
  --color-bg: #0a0a0a;
  --color-text: #ffffff;
  --color-accent: #00ff9d; /* Neon green */
  --color-accent-dim: rgba(0, 255, 157, 0.3);

  /* Spacing */
  --space-xs: 0.5rem;
  --space-sm: 1rem;
  --space-md: 2rem;
  --space-lg: 4rem;
  --space-xl: 8rem;

  /* Effects */
  --blend-mode: difference;
  --transition-speed: 0.3s;
}

/* Usage in components */
.hero {
  background-color: var(--color-bg);
  color: var(--color-text);
  padding: var(--space-lg) var(--space-md);
}

.accent-line {
  border-color: var(--color-accent);
  mix-blend-mode: var(--blend-mode);
}
```

## Data Flow

### Page Load Flow

```
[HTML Loads]
    ↓
[Parse & Render Critical CSS]
    ↓
[Execute main.js] → [Initialize Language] → [Check localStorage]
    ↓                      ↓                       ↓
[Setup Observers]   [Load Translations]    [Set lang=sv|en]
    ↓                      ↓                       ↓
[Observe Sections]  [Update DOM Content]   [Apply to <html>]
    ↓
[User Scrolls] → [IntersectionObserver Fires] → [Update Nav + Animations]
    ↓
[Reach Music Section] → [Load Spotify Embed] → [Render iframe]
```

### Language Switch Flow

```
[User Clicks Language Toggle]
    ↓
[Language.js setLanguage('en')]
    ↓
[localStorage.setItem('fotosken_language', 'en')]
    ↓
[Update <html lang="en">]
    ↓
[Query all [data-i18n] elements]
    ↓
[For each: lookup translation key, update textContent]
    ↓
[Page content switches instantly, no reload]
```

### Scroll Interaction Flow

```
[User Scrolls]
    ↓
[IntersectionObserver Callback]
    ↓
[Check entry.isIntersecting]
    ↓
    ├─ YES → [entry.target.id === 'music'?]
    │           ↓
    │           ├─ YES → [Trigger Spotify lazy load]
    │           └─ NO → Continue
    │        [Update Navigation]
    │           ↓
    │        [document.querySelector(`.nav-link[href="#${id}"]`)]
    │           ↓
    │        [Remove .active from all, add to current]
    │        [Add .visible class to section]
    │
    └─ NO → [Remove .visible class]
```

### Key Data Flows

1. **Content Translation:** localStorage → Language Manager → DOM update via data-i18n attributes
2. **Scroll State:** Section visibility → IntersectionObserver → Navigation highlighting + CSS animations
3. **Lazy Loading:** Section intersection → Spotify Handler → iframe insertion

## Scaling Considerations

| Scale | Architecture Adjustments |
|-------|--------------------------|
| 0-10k visitors/month | Current architecture is optimal. Static site on Netlify CDN handles this easily. |
| 10k-100k visitors/month | Consider: (1) Image optimization via Netlify Large Media or Cloudinary, (2) Add preconnect hints for Spotify domain |
| 100k+ visitors/month | Consider: (1) Add service worker for offline support, (2) Implement critical CSS inlining, (3) Use resource hints (preload, prefetch) aggressively |

### Scaling Priorities

1. **First bottleneck:** Image loading on mobile. **Fix:** Implement aggressive responsive images with WebP/AVIF formats, lazy load below-the-fold images.
2. **Second bottleneck:** Third-party embeds (Spotify). **Fix:** Already addressed with lazy loading pattern. Consider using facade pattern (static image until user interaction).

## Anti-Patterns

### Anti-Pattern 1: Framework Overkill

**What people do:** Reach for React/Vue for a simple 5-section site with no complex state or routing needs.

**Why it's wrong:** Adds 50-200KB of JavaScript, requires build tooling, increases complexity, slows initial load. The web platform (ES modules, IntersectionObserver, template strings) handles this use case natively in 2026.

**Do this instead:** Use vanilla JavaScript with native browser APIs. Modern JS has all capabilities needed for this site: modules, async/await, DOM manipulation, Intersection Observer.

### Anti-Pattern 2: Heavy i18n Library

**What people do:** Install i18next (~100KB) for two languages with ~50 translation strings.

**Why it's wrong:** Massive overkill for bilingual site with static content. Loading, parsing, and initializing the library adds latency. Pluralization, interpolation, namespaces are unused features.

**Do this instead:** Simple object lookup pattern with localStorage persistence. Total code: ~50 lines, zero dependencies, instant language switching.

### Anti-Pattern 3: JavaScript-Dependent HTML Structure

**What people do:** Render all HTML sections via JavaScript template strings or DOM manipulation.

**Why it's wrong:** Delays content rendering, hurts SEO (even with JS execution), breaks progressive enhancement, increases time to first contentful paint.

**Do this instead:** Write semantic HTML structure directly. Use JavaScript only for enhancements (scroll effects, language switching). Content is visible even if JS fails to load.

### Anti-Pattern 4: Eager-Loading All Third-Party Content

**What people do:** Load all Spotify embeds immediately in HTML, blocking page render.

**Why it's wrong:** Each Spotify embed is ~500KB and blocks rendering. For 3-4 embeds, this adds 2MB and 2-3 seconds to page load.

**Do this instead:** Lazy load embeds using IntersectionObserver. Only load when user scrolls to Music section. Reduces initial page weight by 80%+.

### Anti-Pattern 5: Overusing mix-blend-mode

**What people do:** Apply mix-blend-mode to animated elements or large sections, expecting smooth 60fps animations.

**Why it's wrong:** Mix-blend-mode forces expensive per-pixel compositing operations. Animating these properties drops frames and breaks hardware acceleration. CSS transitions on blend-mode elements don't run smoothly on GPU.

**Do this instead:** Use mix-blend-mode sparingly on static or pseudo-static elements (hero overlay, accent lines). For animations, use transform and opacity, which are GPU-accelerated. Reserve difference/exclusion for hover states or non-animated accents.

### Anti-Pattern 6: Not Planning for Content Updates

**What people do:** Hardcode gig dates and text directly in HTML, requiring developer intervention for every update.

**Why it's wrong:** Creates deployment friction. Updating a gig date requires editing HTML, committing to git, triggering Netlify build.

**Do this instead:** Separate content into data/content.json. Band members or non-technical users can edit JSON file (or later, connect to Netlify CMS if needed). Build process validates and renders. Reduces update friction by 90%.

## Integration Points

### External Services

| Service | Integration Pattern | Notes |
|---------|---------------------|-------|
| Spotify Embeds | Lazy-loaded iframes | Use IntersectionObserver, load when Music section is ~200px from viewport. Add preconnect: `<link rel="preconnect" href="https://open.spotify.com">` |
| Netlify Hosting | Git-based deployment | Push to main branch triggers automatic build and deploy. Configure redirects in netlify.toml |
| Google Fonts (if used) | Preconnect + font-display: swap | `<link rel="preconnect" href="https://fonts.googleapis.com">` or self-host fonts for performance |

### Internal Boundaries

| Boundary | Communication | Notes |
|----------|---------------|-------|
| Language Manager ↔ DOM | Direct DOM updates via data-i18n attributes | Language manager queries all `[data-i18n]` elements and updates textContent from translation object |
| Scroll Controller ↔ Navigation | Event-based via IntersectionObserver | Observer callback finds matching nav link and toggles .active class |
| Spotify Handler ↔ DOM | Direct iframe insertion | Replaces placeholder div with iframe when intersection detected |
| Content Data ↔ Language Manager | Import/fetch JSON | ES module import for static site, or fetch for dynamic updates |

## Build and Deployment Flow

```
[Developer Push to Git]
    ↓
[Netlify Detects Change]
    ↓
[Clone Repository]
    ↓
[Build Step (Optional)]
    ├─ Minify CSS (optional)
    ├─ Optimize Images (optional)
    └─ Bundle JS modules (optional for older browser support)
    ↓
[Deploy to CDN]
    ↓
[Invalidate Cache]
    ↓
[Site Live at fotosken.se]

Note: For vanilla site, build step is optional.
Can deploy raw HTML/CSS/JS directly to Netlify.
```

### Netlify Configuration

```toml
# netlify.toml
[build]
  publish = "."  # Serve from root

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200  # SPA fallback (though not needed for single-page site)

[[headers]]
  for = "/*.js"
  [headers.values]
    Cache-Control = "public, max-age=31536000, immutable"

[[headers]]
  for = "/*.css"
  [headers.values]
    Cache-Control = "public, max-age=31536000, immutable"

[[headers]]
  for = "/images/*"
  [headers.values]
    Cache-Control = "public, max-age=31536000, immutable"
```

## Progressive Enhancement Strategy

The site follows progressive enhancement principles:

1. **HTML Layer (Core):** Semantic HTML5 structure with all content visible. Works without CSS or JS.
2. **CSS Layer (Enhancement):** Dark theme, layout, typography, responsive design. Degrades gracefully.
3. **JavaScript Layer (Enhancement):** Smooth scroll, language switching, lazy loading. Site functions without it.

**Degradation Levels:**
- **No JavaScript:** All content visible, links work (with jump scroll), default language (Swedish) shown
- **No CSS:** Readable HTML structure with browser default styles
- **Slow Connection:** Critical CSS inline in `<head>`, lazy loading prevents bandwidth waste

## Performance Budget

| Metric | Target | Notes |
|--------|--------|-------|
| Initial Page Load | < 2s (3G) | HTML + critical CSS + main.js |
| Largest Contentful Paint | < 2.5s | Hero image is LCP element |
| First Input Delay | < 100ms | Minimal JS execution |
| Cumulative Layout Shift | < 0.1 | Reserve space for images, no dynamic content insertion above fold |
| Total Page Weight | < 500KB | Before Spotify embeds load |
| JavaScript Bundle | < 20KB | Vanilla JS, no frameworks |

## Sources

**Architecture Patterns:**
- [Frontend Design Patterns That Actually Work in 2026](https://www.netguru.com/blog/frontend-design-patterns)
- [The Complete Guide to Frontend Architecture Patterns in 2026](https://dev.to/sizan_mahmud0_e7c3fd0cb68/the-complete-guide-to-frontend-architecture-patterns-in-2026-3ioo)
- [Modern Single Page Application Architecture](https://www.researchgate.net/publication/334150777_Modern_Single_Page_Application_Architecture_A_Case_Study)

**Vanilla JavaScript SPAs:**
- [Why Developers Are Ditching Frameworks for Vanilla JavaScript](https://thenewstack.io/why-developers-are-ditching-frameworks-for-vanilla-javascript/)
- [Building a Single Page App without frameworks](https://dev.to/dcodeyt/building-a-single-page-app-without-frameworks-hl9)
- [Build a Single Page Application (SPA) Site With Vanilla.js](https://blog.jeremylikness.com/blog/build-a-spa-site-with-vanillajs/)

**Scroll Effects:**
- [Mastering the Intersection Observer API 2026: A Complete Guide](https://future.forem.com/sherry_walker_bba406fb339/mastering-the-intersection-observer-api-2026-a-complete-guide-561k)
- [JavaScript Intersection Observer API: Master Scroll-Triggered Animations](https://peerlist.io/adelpro/articles/javascript-intersection-observer-api-master-animations--opti)
- [Intersection Observer API - MDN](https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API)

**Responsive Images:**
- [Responsive Images: Best Practices in 2025](https://dev.to/razbakov/responsive-images-best-practices-in-2025-4dlb)
- [How to Optimize Website Images: The Complete 2026 Guide](https://requestmetrics.com/web-performance/high-performance-images/)
- [The Ultimate Guide To Responsive Images On The Web](https://www.debugbear.com/blog/responsive-images)

**i18n Approaches:**
- [Internationalization (i18n) in React: Complete Guide 2026](https://www.glorywebs.com/blog/internationalization-in-react)
- [Translations in vanilla JavaScript](https://medium.com/@mihura.ian/translations-in-vanilla-javascript-c942c2095170)
- [Creating a language switcher in JavaScript](https://benfrain.com/creating-a-language-switcher-in-javascript/)

**Spotify Embeds:**
- [Spotify Embeds Documentation](https://developer.spotify.com/documentation/embeds)
- [Using the iFrame API](https://developer.spotify.com/documentation/embeds/tutorials/using-the-iframe-api)

**Mix Blend Mode:**
- [mix-blend-mode - CSS | MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/mix-blend-mode)
- [Blend Modes | web.dev](https://web.dev/learn/css/blend-modes)

**Netlify Deployment:**
- [What Is Netlify? Complete Guide to Deployment, Hosting, and Pricing in 2026](https://kuberns.com/blogs/post/netlify-guide/)
- [A Step-by-Step Guide: Deploying A Static Site or Single-page App](https://www.netlify.com/blog/2016/10/27/a-step-by-step-guide-deploying-a-static-site-or-single-page-app/)

---
*Architecture research for: Fotosken single-page band website*
*Researched: 2026-02-05*
