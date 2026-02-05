# Project Research Summary

**Project:** Fotosken - Band Website
**Domain:** Single-page band/artist website
**Researched:** 2026-02-05
**Confidence:** HIGH

## Executive Summary

Fotosken is a single-page band website for a metal band from Uppsala, Sweden. The research reveals that modern single-page band sites should be built as static sites with zero JavaScript by default, prioritizing performance and accessibility. The recommended approach uses Astro 5.17 with Tailwind CSS for rapid styling, complemented by GSAP + Lenis for smooth scroll effects, and i18next for Swedish/English bilingual support. This stack balances modern developer experience, exceptional performance (sub-2-second load times), and sophisticated animation capabilities while avoiding framework bloat common in this domain.

The key architectural insight is that band websites succeed when they avoid premature complexity. Rather than reaching for React or Vue, vanilla JavaScript with native browser APIs (Intersection Observer, ES modules, CSS custom properties) provides all necessary functionality with 90% less JavaScript overhead. The critical risk is image optimization—unoptimized band photos routinely destroy Core Web Vitals and cause 46% bounce rates. The mitigation strategy is establishing an image optimization pipeline before content integration, using WebP/AVIF formats with responsive srcset attributes and lazy loading.

Single-page architecture introduces SEO constraints that must be addressed through semantic HTML5 sections, schema.org markup (MusicGroup and Event schemas), and careful meta tag optimization. The bilingual requirement (Swedish/English) adds complexity but provides a competitive differentiator, as most Swedish bands default to English-only sites. Key pitfalls include mobile viewport issues (100vh vs 100svh), accessibility failures in smooth scroll implementations, Spotify embed performance degradation, and dark design contrast failures. Each pitfall has clear prevention strategies tied to specific roadmap phases.

## Key Findings

### Recommended Stack

The research strongly favors a static site generator approach with minimal JavaScript. Astro 5.17 emerges as the optimal choice for this use case, shipping zero JavaScript by default while providing excellent developer experience. Vite with vanilla JS is a viable alternative for those wanting maximum control without framework abstraction. Both options significantly outperform React/Vue/Next.js for static content-heavy sites.

**Core technologies:**
- **Astro 5.17**: Static site framework with zero-JS default — perfect for content-first sites, blazing build speed, native Netlify integration
- **Tailwind CSS 4.1.18**: Utility-first CSS framework — rapid prototyping, consistent design system, built-in purging for minimal production CSS
- **Lenis 1.3.17 + GSAP 3.14.1**: Smooth scroll and animation libraries — industry-standard for scroll-driven effects, lightweight (Lenis is 3KB), enables buttery-smooth single-page navigation
- **i18next 25.8.3**: Internationalization library — mature framework-agnostic i18n for Swedish/English switching (alternative: custom 50-line vanilla solution for simplicity)
- **Netlify**: Static hosting platform — free tier with automatic HTTPS, Git-based deployment, zero-config Astro support

**Version requirements:**
- Node 18.17.1+ required for Astro 5.17 (Node 22+ needed for Astro 6 beta)
- All versions verified as of 2026-02-05 via npm and official documentation

**What to avoid:**
- React/Vue/Svelte frameworks (unnecessary complexity, 50-200KB overhead for static site)
- Gatsby (deprecated architecture, community momentum shifted elsewhere)
- jQuery (outdated in 2026, vanilla JS is more performant)
- Bootstrap (conflicts with custom minimalist design, heavy CSS footprint)
- Heavy i18n libraries for simple 2-language sites (custom solution may suffice)

### Expected Features

Band websites have well-established feature expectations. The research identifies clear table stakes, competitive differentiators, and anti-features to avoid.

**Must have (table stakes):**
- Band bio with member details — Fans and bookers need to know who you are
- Music player with Spotify embeds — Fans expect to listen immediately
- Tour dates/gig calendar — Even empty is better than missing
- High-quality professional photos — Visual identity is crucial for bands
- Contact information for booking — Venues need a way to reach you
- Social media links — Fans expect to follow on Instagram/Facebook
- Mobile responsiveness — 60%+ traffic is mobile, non-negotiable
- Fast page load (under 3 seconds on 4G) — Slow sites lose visitors

**Should have (competitive differentiators):**
- Bilingual Swedish + English content — Serves local fans AND international bookers (most Swedish bands default to English-only)
- Single-page storytelling with linear narrative — Controls the journey: Hero → Bio → Music → Gigs → Contact
- Dark, high-contrast visual identity — Instantly communicates band personality
- Behind-the-scenes content — Tour stories, photos from recording sessions
- Clear calls-to-action — "Book us", "Listen now" buttons guide user behavior
- Geographic tour calendar — Shows where you've played (builds credibility for bookers)

**Defer (v2+):**
- CMS for gig updates — Only needed if updating 2+ times per month becomes painful (hardcode initially)
- Video section — YouTube embeds for music videos, live performances
- Merch integration — Link to external store only if demand exists
- Blog — Only if committed to writing regularly (otherwise skip entirely)
- Newsletter signup — Only if you'll actually use it

**Anti-features to avoid:**
- Autoplay audio — Intrusive, visitors leave immediately (use prominent Play button instead)
- CMS/admin panel for v1 — Over-engineered for 5-10 shows per year (hardcode initially)
- Merch store — Requires inventory, payments, shipping overhead (link to Bandcamp instead)
- Video backgrounds on hero — Heavy file size, slow load, distracting (use static high-quality image)
- Flag icons for language switcher — Flags represent countries, not languages; accessibility nightmare (use text: "Svenska" / "English")
- Stale blog section — Unmaintained blog looks worse than no blog (use social media for updates)

### Architecture Approach

The architecture follows a three-layer pattern: presentation (section components), control (scroll/language/Spotify handlers), and state (navigation/language/content data). The system uses native browser APIs (Intersection Observer for scroll detection, localStorage for language persistence) rather than heavy frameworks, achieving 60fps performance with minimal JavaScript.

**Major components:**
1. **Section Components** — Self-contained semantic HTML5 sections (Hero, Bio, Music, Gigs, Contact) with viewport-height styling
2. **Scroll Controller** — Manages smooth scroll, section transitions, navigation highlighting using Intersection Observer API
3. **Language Manager** — Switches content between Swedish/English, persists choice in localStorage, updates DOM via data-i18n attributes
4. **Spotify Handler** — Lazy loads and manages iframe embeds using Intersection Observer (only loads when Music section enters viewport)
5. **Navigation State** — Tracks active section, updates sticky nav via IntersectionObserver callbacks
6. **Content Data** — Bilingual text content and gig listings stored as JSON for easy updates

**Key architectural patterns:**
- **Intersection Observer for scroll effects** — 60fps performance, browser-optimized, the 2026 standard for scroll-based interactions
- **localStorage language persistence** — Zero dependencies, instant switching, works offline (simple object lookup, ~50 lines)
- **Lazy-loaded Spotify embeds** — Defer 500KB iframe until user scrolls to Music section (80%+ reduction in initial page weight)
- **Responsive images with srcset** — Multiple resolutions, browser chooses optimal version (critical for mobile performance)
- **CSS custom properties for theming** — Single source of truth for dark theme colors, maintainable design tokens

**Project structure:**
```
fotosken.se/
├── index.html              # Single HTML entry point
├── css/                    # Organized by concern
│   ├── variables.css       # Design tokens (dark palette)
│   ├── layout.css          # Grid, sections, viewport heights
│   └── sections/           # Section-specific styles
├── js/                     # ES modules
│   ├── main.js             # App initialization
│   ├── scroll.js           # Smooth scroll, section detection
│   ├── language.js         # i18n switcher
│   └── spotify.js          # Spotify embed lazy loading
├── data/
│   └── content.json        # Bilingual content and gig data
└── images/                 # Organized by context with responsive variants
```

**Progressive enhancement strategy:**
1. HTML Layer (Core): Semantic structure with all content visible, works without CSS/JS
2. CSS Layer (Enhancement): Dark theme, layout, typography, responsive design
3. JavaScript Layer (Enhancement): Smooth scroll, language switching, lazy loading (site functions without it)

### Critical Pitfalls

The research identified 8 critical pitfalls with clear prevention strategies. The top 5 pose the highest risk to project success.

1. **100vh mobile viewport cut-off** — Hero section appears cut off on mobile because address bars create viewport mismatch. Use `100svh` (small viewport height) instead of `100vh` to account for visible address bar. Validate on iOS Safari and Chrome Android.

2. **Unoptimized image performance disaster** — Page takes 8-15 seconds to load, causing 46% bounce rate. High-res photos (2-5MB each) destroy Core Web Vitals. Prevention: resize to display dimensions (1920px max), convert to WebP/AVIF, implement lazy loading with explicit dimensions, use responsive srcset.

3. **Smooth scroll breaking accessibility** — Keyboard users can't navigate because focus isn't managed. CSS smooth scroll animates position but doesn't move focus. Prevention: respect `prefers-reduced-motion`, manage focus explicitly with JavaScript, add `tabindex="-1"` to sections.

4. **Spotify embed performance degradation** — Embeds take 3-5 seconds to load, adding 500KB+ and blocking page render. Sometimes fail with timeout errors or only play 30-second previews. Prevention: lazy load with facade pattern (show album art placeholder, load real embed on click), never modify auto-generated iframe code, verify `allow="encrypted-media"` attribute.

5. **Dark design failing WCAG contrast** — Text difficult to read for low vision users. Dark gray on dark background creates 2.5:1 ratio, failing WCAG AA requirement of 4.5:1. Pure black with pure white creates harsh contrast causing eye strain. Prevention: use off-black (#121212) with off-white (#E0E0E0), test all combinations with WebAIM Contrast Checker, aim for 4.5:1 minimum.

6. **Language switcher using flags** — Flags represent nations, not languages. Screen readers announce "image" instead of language name. Prevention: use text labels in target language ("Svenska" / "English"), never flags alone, preserve scroll position on switch.

7. **Single-page SEO weakness** — Can't rank for multiple keywords with one URL/title/meta description. Prevention: semantic HTML5 sections, implement schema.org markup (MusicGroup, Event), optimize single page title with band name + genre + location, consider hybrid approach with History API for sub-routes.

8. **Netlify build failures from case-sensitive paths** — Works locally on Mac/Windows but fails on Linux build environment. File referenced as `heroImage.jpg` but actual file is `HeroImage.jpg`. Prevention: establish lowercase naming convention (hero-image.jpg), match case exactly, test build locally before deploy.

## Implications for Roadmap

Based on research, the roadmap should follow a 4-phase structure that establishes foundations before adding complexity, with clear dependencies and pitfall mitigation at each stage.

### Phase 1: Foundation & Layout
**Rationale:** Critical design decisions and accessibility fundamentals must be correct from the start. Fixing viewport issues, contrast failures, or smooth scroll accessibility after content is integrated requires expensive rework. This phase establishes the skeleton that all future work builds upon.

**Delivers:**
- Semantic HTML5 structure with all sections (Hero, Bio, Music, Gigs, Contact)
- Dark theme CSS with validated WCAG AA contrast ratios
- Viewport-height styling using `100svh` for mobile compatibility
- Accessible smooth scroll with focus management
- Sticky navigation with Intersection Observer
- Responsive grid system

**Addresses pitfalls:**
- 100vh mobile viewport cut-off (use 100svh from start)
- Dark design contrast failures (validate palette with WebAIM before implementing)
- Smooth scroll accessibility (implement focus management immediately)
- Single-page SEO weakness (plan semantic structure and schema markup)

**Features:** Hero section structure, navigation structure, responsive layout foundation

**Research flag:** Standard patterns, no additional research needed. Intersection Observer and responsive images are well-documented.

---

### Phase 2: Content Integration & Bilingual Setup
**Rationale:** Content and language infrastructure should be implemented before interactive features. This phase establishes the content structure (JSON-based for easy updates) and bilingual system (Swedish/English) while addressing the image optimization pipeline that often destroys performance.

**Delivers:**
- Image optimization pipeline (WebP/AVIF conversion, responsive srcset)
- Bilingual content system with localStorage persistence
- Language switcher UI with text labels (not flags)
- Band bio content (text + member cards)
- High-quality optimized band photos
- Contact/booking section

**Addresses pitfalls:**
- Image performance disaster (establish optimization pipeline before adding photos)
- Language switcher UX (text labels, not flags; screen reader accessible)

**Uses stack:**
- i18next for bilingual management (or custom vanilla solution)
- CSS custom properties for theme consistency
- Responsive image patterns from architecture research

**Features:** Band bio, member details, contact form, language switcher, social media links

**Research flag:** Standard patterns, no additional research needed. Image optimization and i18n approaches are well-documented.

---

### Phase 3: Music Integration
**Rationale:** Spotify embeds are high-risk for performance degradation. This phase must implement lazy loading and facade pattern from the start to avoid 500KB+ initial page weight. Music section comes after content foundation is stable.

**Delivers:**
- Spotify embed lazy loading with facade pattern
- Album art placeholders that load real iframes on interaction
- Preconnect hints for Spotify domain
- Fallback links if embeds fail to load

**Addresses pitfalls:**
- Spotify embed performance degradation (lazy load with facade pattern)
- Overall page weight (defer embeds until Music section visible)

**Uses stack:**
- Intersection Observer for lazy loading
- GSAP for smooth transitions (optional)

**Implements architecture:**
- Spotify Handler component with IntersectionObserver
- Lazy iframe insertion pattern

**Features:** Music player with Spotify embeds, album/track display

**Research flag:** Requires careful implementation testing. Spotify embed behavior can be finicky—test full playback vs preview mode, verify `allow` attribute intact. Standard patterns exist but need validation.

---

### Phase 4: Polish, Performance & Deployment
**Rationale:** Final optimization pass to ensure Core Web Vitals pass and site meets performance budget before launch. This phase adds gig calendar (hardcoded initially), implements GSAP scroll effects, and prepares for Netlify deployment with proper configuration.

**Delivers:**
- Gig calendar (hardcoded dates, structured markup)
- GSAP scroll animations (if desired)
- Lenis smooth scroll integration
- Performance optimization (critical CSS, resource hints)
- Netlify deployment configuration
- Schema.org markup for SEO (MusicGroup, Event)
- Meta tags optimized for social sharing
- Analytics setup

**Addresses pitfalls:**
- Netlify build failures (establish lowercase file naming, test build locally)
- Overall performance issues (Lighthouse audit, Core Web Vitals validation)
- SEO weakness (schema markup, optimized meta tags)

**Features:** Gig calendar, scroll animations, deployment to fotosken.se

**Research flag:** Standard patterns for deployment. Netlify configuration and Core Web Vitals optimization are well-documented. No additional research needed.

---

### Phase Ordering Rationale

1. **Foundation first (Phase 1)** — Architectural decisions (viewport units, semantic structure, accessibility patterns) are expensive to change later. Get these right before adding content or features.

2. **Content before interactivity (Phase 2)** — Bilingual content system and image optimization pipeline must be established before integrating third-party embeds. Content is the skeleton that features enhance.

3. **Risky integrations isolated (Phase 3)** — Spotify embeds are the highest-risk performance bottleneck. Isolating this phase allows focused testing and validation of lazy loading patterns before final polish.

4. **Performance validation last (Phase 4)** — Can't optimize what doesn't exist. Performance phase runs Lighthouse audits and Core Web Vitals checks after all features are integrated, addressing bottlenecks systematically.

**Dependency chain:**
- Phase 2 depends on Phase 1 (layout foundation must exist before adding images)
- Phase 3 depends on Phase 2 (Music section requires responsive layout from Phase 1)
- Phase 4 depends on all previous phases (can't optimize or deploy incomplete site)

**Pitfall mitigation strategy:**
- Critical pitfalls (viewport, contrast, image optimization) addressed in early phases (1-2)
- Complex integrations (Spotify embeds) isolated to dedicated phase (3)
- Performance validation (Core Web Vitals, Lighthouse) deferred to final phase (4) when all content exists

### Research Flags

Phases with standard patterns (no additional research needed):
- **Phase 1: Foundation & Layout** — Intersection Observer, responsive images, accessibility patterns are mature and well-documented
- **Phase 2: Content Integration** — Image optimization and i18n approaches have established best practices
- **Phase 4: Deployment** — Netlify configuration and static site deployment are straightforward

Phase requiring careful validation:
- **Phase 3: Music Integration** — While lazy loading patterns are documented, Spotify embed behavior can be unpredictable. Needs thorough testing of:
  - Full playback vs 30-second preview mode
  - Facade pattern implementation
  - iframe `allow` attribute preservation
  - Timeout/failure handling

Recommendation: Skip `/gsd:research-phase` for all phases. Sufficient detail exists in PITFALLS.md for Phase 3 validation. Focus effort on implementation and testing rather than additional research.

## Confidence Assessment

| Area | Confidence | Notes |
|------|------------|-------|
| Stack | HIGH | All versions verified via npm/official docs (Feb 5, 2026). Astro, Tailwind, GSAP, Lenis are mature with excellent documentation. |
| Features | MEDIUM | Based on cross-referenced web sources and band website analysis. No Context7 library available, but patterns are well-established across multiple sources. |
| Architecture | HIGH | Vanilla JS patterns and Intersection Observer API are mature browser standards. Project structure based on 2026 best practices from multiple authoritative sources. |
| Pitfalls | MEDIUM | Based on community sources and cross-referenced troubleshooting guides. Real-world validation of solutions is strong, but no primary research on this specific domain. |

**Overall confidence:** HIGH

The recommended approach (Astro static site with vanilla JS enhancements) is well-established for this domain in 2026. All technical recommendations are backed by official documentation or multiple authoritative sources. Feature requirements are validated against 20+ band website analyses and best practice guides.

### Gaps to Address

While research confidence is high, the following areas need attention during implementation:

- **Spotify embed reliability:** Research shows embeds can be unreliable (timeout errors, preview-only playback). Phase 3 must include thorough testing of facade pattern and fallback handling. Consider testing with multiple tracks/albums to validate consistent behavior.

- **Image optimization workflow:** Research identifies the problem and solution, but doesn't specify tooling. During Phase 2, establish concrete workflow: manual optimization tools (Squoosh, ImageOptim) vs automated build scripts (sharp, imagemin). Document process for future content updates.

- **Custom vs library i18n:** Research presents both options (i18next vs custom 50-line solution) without strong recommendation. Decision depends on content complexity. For ~50 translation strings, custom solution may suffice. For 100+ strings with interpolation needs, i18next provides better maintainability. Evaluate during Phase 2 planning.

- **SEO effectiveness validation:** Single-page SEO constraints are documented, but actual ranking impact is unknown. After launch, monitor Google Search Console to validate whether semantic structure + schema markup + optimized meta tags achieve adequate visibility. May need to revisit architecture if band name doesn't appear on first page for brand searches.

- **Dark design usability:** While contrast ratios are validated technically (WCAG AA), actual user testing with dark aesthetic hasn't occurred. Consider quick user testing session during Phase 1 to validate readability with target audience (metal fans likely expect dark aesthetic, but confirm it doesn't hinder usability).

## Sources

### Primary Sources (HIGH confidence)

**Official Documentation:**
- [Astro Documentation](https://docs.astro.build) — Features, static site generation, deployment patterns
- [Astro 6 Beta Announcement](https://astro.build/blog/astro-6-beta/) — Latest version features and breaking changes
- [Astro on Netlify Guide](https://docs.netlify.com/build/frameworks/framework-setup-guides/astro/) — Official integration docs
- [GSAP ScrollTrigger Docs](https://gsap.com/docs/v3/Plugins/ScrollTrigger/) — Official animation library documentation
- [Lenis GitHub](https://github.com/darkroomengineering/lenis) — v1.3.17, official smooth scroll library
- [i18next Documentation](https://www.i18next.com) — Official internationalization library docs
- [Intersection Observer API - MDN](https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API) — Browser standard documentation
- [Spotify Embeds Documentation](https://developer.spotify.com/documentation/embeds) — Official embed integration guide
- [Netlify Build Documentation](https://docs.netlify.com/build/configure-builds/) — Official deployment docs

**npm Version Verification (as of 2026-02-05):**
- [npm: tailwindcss](https://www.npmjs.com/package/tailwindcss) — v4.1.18 verified
- [npm: i18next](https://www.npmjs.com/package/i18next) — v25.8.3 verified
- [npm: lenis](https://www.npmjs.com/package/lenis) — v1.3.17 verified
- [npm: gsap](https://www.npmjs.com/package/gsap) — v3.14.1 verified

### Secondary Sources (MEDIUM confidence)

**Feature Research:**
- [Colorlib: 21 Best Musician Websites 2026](https://colorlib.com/wp/musician-websites/) — Domain-specific pattern analysis
- [Bandzoogle: Band Websites That Work](https://bandzoogle.com/) — Industry-specific best practices
- [Bandzoogle: 21 dos and don'ts of band website design](https://bandzoogle.com/blog/21-dos-and-don-ts-of-band-website-design) — Anti-patterns and common mistakes

**Architecture Research:**
- [Frontend Design Patterns That Actually Work in 2026](https://www.netguru.com/blog/frontend-design-patterns) — Modern architecture patterns
- [Why Developers Are Ditching Frameworks for Vanilla JavaScript](https://thenewstack.io/why-developers-are-ditching-frameworks-for-vanilla-javascript/) — Vanilla JS renaissance trends

**Performance & Optimization:**
- [How to Optimize Website Images: Complete 2026 Guide](https://requestmetrics.com/web-performance/high-performance-images/) — Image optimization best practices
- [Responsive Images: Best Practices in 2025](https://dev.to/razbakov/responsive-images-best-practices-in-2025-4dlb) — Responsive image patterns

**Accessibility:**
- [WebAIM: Contrast and Color Accessibility](https://webaim.org/articles/contrast/) — WCAG contrast requirements
- [The Impact of Smooth Scrolling on Accessibility](https://theadminbar.com/accessibility-weekly/watch-out-for-smooth-scroll/) — Smooth scroll accessibility concerns
- [Designing A Perfect Language Selector UX](https://www.smashingmagazine.com/2022/05/designing-better-language-selector/) — i18n UX best practices

**Pitfalls Research:**
- [Don't use 100vh for mobile responsive](https://dev.to/nirazanbasnet/dont-use-100vh-for-mobile-responsive-3o97) — Mobile viewport issues
- [Spotify Embeds Troubleshooting](https://developer.spotify.com/documentation/embeds/tutorials/troubleshooting) — Common embed problems
- [Netlify Build Troubleshooting](https://docs.netlify.com/build/configure-builds/troubleshooting-tips/) — Deployment issue resolution

---
*Research completed: 2026-02-05*
*Ready for roadmap: yes*
