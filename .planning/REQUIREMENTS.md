# Requirements: Fotosken

**Defined:** 2026-02-05
**Core Value:** Visitors instantly feel the band's identity and can take action — listen, book, or show up to a gig.

## v1 Requirements

### Hero & Visual Identity

- [ ] **HERO-01**: Full-viewport hero section with band name and striking background image
- [ ] **HERO-02**: Dark, high-contrast color scheme (off-black background, off-white text, neon accent color)
- [ ] **HERO-03**: Responsive layout that works on mobile, tablet, and desktop
- [ ] **HERO-04**: Use 100svh (with 100vh fallback) for mobile viewport correctness
- [ ] **HERO-05**: CSS custom properties for consistent design tokens across all sections

### Navigation

- [ ] **NAV-01**: Sticky navigation bar with section anchor links
- [ ] **NAV-02**: Active section highlighting as user scrolls (IntersectionObserver)
- [ ] **NAV-03**: Mobile-responsive navigation (hamburger or compact layout)

### Scroll & Animation

- [ ] **SCROLL-01**: Smooth scroll between sections using Lenis
- [ ] **SCROLL-02**: Scroll-triggered section reveal animations using GSAP + ScrollTrigger
- [ ] **SCROLL-03**: Mix-blend-mode effects on overlays (difference/exclusion for visual depth)
- [ ] **SCROLL-04**: Respect prefers-reduced-motion for accessibility
- [ ] **SCROLL-05**: Keyboard focus management after scroll navigation

### Band Bio & Members

- [ ] **BIO-01**: Band bio section with 2-3 paragraph description of Fotosken
- [ ] **BIO-02**: Individual member cards for all 5 members (Elias, Ebba, Ludde, Elis, Einar)
- [ ] **BIO-03**: Each member card shows name, instrument/role, and photo

### Music

- [ ] **MUSIC-01**: Music section with embedded Spotify player
- [ ] **MUSIC-02**: Lazy-load Spotify iframe using facade pattern (static placeholder until interaction)
- [ ] **MUSIC-03**: Fallback link to Spotify profile if embed fails

### Gigs

- [ ] **GIGS-01**: Gigs section showing upcoming shows (date, venue, city)
- [ ] **GIGS-02**: Hardcoded gig data in JSON or content file
- [ ] **GIGS-03**: Empty state message when no upcoming shows ("No upcoming shows — contact us to book!")

### Contact & Booking

- [ ] **CONTACT-01**: Contact/booking section with a way to reach the band
- [ ] **CONTACT-02**: Contact form or visible email for booking inquiries

### Bilingual

- [ ] **LANG-01**: Language switcher in navigation (text labels: "Svenska" / "English")
- [ ] **LANG-02**: All section content available in both Swedish and English
- [ ] **LANG-03**: Language preference persisted in localStorage
- [ ] **LANG-04**: Scroll position preserved when switching language

### Social & Links

- [ ] **SOCIAL-01**: Social media links (Instagram, Spotify) in header or footer

### Images & Performance

- [ ] **IMG-01**: Band photos sourced from Instagram (@fotosken_band)
- [ ] **IMG-02**: All images optimized (WebP format, responsive srcset, explicit width/height)
- [ ] **IMG-03**: Lazy loading for below-the-fold images
- [ ] **IMG-04**: Page loads in under 3 seconds on 4G

### Deployment

- [ ] **DEPLOY-01**: Site deployed to Netlify
- [ ] **DEPLOY-02**: Custom domain fotosken.se configured
- [ ] **DEPLOY-03**: HTTPS enabled (automatic via Netlify)
- [ ] **DEPLOY-04**: Lowercase file naming convention for case-sensitive build compatibility

## v2 Requirements

### SEO & Discoverability

- **SEO-01**: Schema.org MusicGroup structured data markup
- **SEO-02**: Schema.org Event markup for gig listings
- **SEO-03**: Open Graph meta tags for social media previews
- **SEO-04**: Optimized page title and meta description

### Content Enhancements

- **CONTENT-01**: Past shows archive section
- **CONTENT-02**: Press quotes or review excerpts
- **CONTENT-03**: Behind-the-scenes photo gallery
- **CONTENT-04**: Newsletter signup

### Analytics

- **ANALYTICS-01**: Google Analytics or Plausible integration

## Out of Scope

| Feature | Reason |
|---------|--------|
| CMS or admin panel | Gig data is hardcoded; too few updates to justify CMS complexity |
| Merch store | Requires payment processing, inventory — link to Bandcamp if needed |
| Blog or news | Social media handles updates; stale blog looks worse than none |
| Video embeds | Audio-first via Spotify; video adds significant page weight |
| User accounts / login | Static site, no dynamic user features |
| React/Vue/Svelte framework | Overkill for static single-page site; vanilla JS with Astro is sufficient |
| Multiple language beyond SV/EN | Two languages covers 95%+ of audience |
| Flag icons for language switcher | Flags represent countries, not languages; use text labels |
| Autoplay audio | Intrusive UX; user must initiate playback |

## Traceability

| Requirement | Phase | Status |
|-------------|-------|--------|
| HERO-01 | Phase 1 | Complete |
| HERO-02 | Phase 1 | Complete |
| HERO-03 | Phase 1 | Complete |
| HERO-04 | Phase 1 | Complete |
| HERO-05 | Phase 1 | Complete |
| NAV-01 | Phase 1 | Complete |
| NAV-02 | Phase 1 | Complete |
| NAV-03 | Phase 1 | Complete |
| SCROLL-01 | Phase 1 | Complete |
| SCROLL-04 | Phase 1 | Complete |
| SCROLL-05 | Phase 1 | Complete |
| BIO-01 | Phase 2 | Complete |
| BIO-02 | Phase 2 | Complete |
| BIO-03 | Phase 2 | Complete |
| CONTACT-01 | Phase 2 | Complete |
| CONTACT-02 | Phase 2 | Complete |
| LANG-01 | Phase 2 | Complete |
| LANG-02 | Phase 2 | Complete |
| LANG-03 | Phase 2 | Complete |
| LANG-04 | Phase 2 | Complete |
| SOCIAL-01 | Phase 2 | Complete |
| IMG-01 | Phase 2 | Complete |
| IMG-02 | Phase 2 | Complete |
| IMG-03 | Phase 2 | Complete |
| MUSIC-01 | Phase 3 | Complete |
| MUSIC-02 | Phase 3 | Complete |
| MUSIC-03 | Phase 3 | Complete |
| GIGS-01 | Phase 4 | Complete |
| GIGS-02 | Phase 4 | Complete |
| GIGS-03 | Phase 4 | Complete |
| SCROLL-02 | Phase 4 | Complete |
| SCROLL-03 | Phase 4 | Complete |
| IMG-04 | Phase 4 | Complete |
| DEPLOY-01 | Phase 4 | Complete |
| DEPLOY-02 | Phase 4 | Complete |
| DEPLOY-03 | Phase 4 | Complete |
| DEPLOY-04 | Phase 4 | Complete |

**Coverage:**
- v1 requirements: 37 total
- Mapped to phases: 37
- Unmapped: 0

---
*Requirements defined: 2026-02-05*
*Last updated: 2026-02-07 after Phase 4 completion (all v1 requirements complete)*
