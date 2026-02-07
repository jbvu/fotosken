# Roadmap: Fotosken

## Overview

The Fotosken band website delivers in 4 phases: Foundation establishes the semantic structure and dark design system, Content Integration adds bilingual text and optimized imagery, Music Integration implements performant Spotify embeds, and Polish finalizes with gig calendar and deployment. Each phase produces a working, demonstrable increment that builds toward the core value: visitors instantly feel the band's identity and can take action.

## Phases

**Phase Numbering:**
- Integer phases (1, 2, 3, 4): Planned milestone work

- [x] **Phase 1: Foundation & Layout** - Semantic structure, dark theme, responsive navigation
- [x] **Phase 2: Content Integration & Bilingual Setup** - Images, bio, members, contact, language system
- [x] **Phase 3: Music Integration** - Performant Spotify embeds with lazy loading
- [x] **Phase 4: Polish, Performance & Deployment** - Gigs, animations, deployment to fotosken.se

## Phase Details

### Phase 1: Foundation & Layout
**Goal**: Visitors see a fully structured, accessible single-page site with working navigation and dark visual identity
**Depends on**: Nothing (first phase)
**Requirements**: HERO-01, HERO-02, HERO-03, HERO-04, HERO-05, NAV-01, NAV-02, NAV-03, SCROLL-01, SCROLL-04, SCROLL-05
**Success Criteria** (what must be TRUE):
  1. Visitor lands on full-viewport hero section with band name and placeholder imagery on any device (mobile, tablet, desktop)
  2. Dark, high-contrast design (off-black background, off-white text, neon accent) renders consistently across all sections
  3. Visitor can click navigation links and smoothly scroll to any section with keyboard or mouse
  4. Active section highlights in navigation as visitor scrolls through the page
  5. Mobile users see navigation that works on small screens without viewport cutoff issues
**Plans**: 4 plans

Plans:
- [x] 01-01-PLAN.md — Astro + Tailwind 4 setup with WCAG-validated dark theme
- [x] 01-02-PLAN.md — Hero section, sticky navigation, and section structure
- [x] 01-03-PLAN.md — Smooth scroll with Lenis and active section highlighting
- [x] 01-04-PLAN.md — Human verification of Phase 1 success criteria

### Phase 2: Content Integration & Bilingual Setup
**Goal**: Visitors read band story, see member profiles, and switch between Swedish and English throughout the site
**Depends on**: Phase 1
**Requirements**: BIO-01, BIO-02, BIO-03, CONTACT-01, CONTACT-02, LANG-01, LANG-02, LANG-03, LANG-04, SOCIAL-01, IMG-01, IMG-02, IMG-03
**Success Criteria** (what must be TRUE):
  1. Visitor reads 2-3 paragraph band bio and views all 5 member cards (name, instrument, photo) in both Swedish and English
  2. Visitor clicks language switcher ("Svenska" / "English") and sees all content update instantly while preserving scroll position
  3. Language preference persists when visitor returns to site
  4. All band photos load quickly (under 3 seconds on 4G) with optimized WebP format and responsive sizing
  5. Visitor can contact the band via visible email or contact form
  6. Visitor can click social media links to Instagram and Spotify
**Plans**: 5 plans

Plans:
- [x] 02-01-PLAN.md — Band photo asset and color palette evolution (purple/gold)
- [x] 02-02-PLAN.md — Language store, translations, and Content Collections
- [x] 02-03-PLAN.md — Hero background and bilingual navigation with language switcher
- [x] 02-04-PLAN.md — Bio section, member cards, and contact with social links
- [x] 02-05-PLAN.md — Human verification of Phase 2 success criteria

### Phase 3: Music Integration
**Goal**: Visitors play Fotosken's music directly on the site without performance degradation
**Depends on**: Phase 2
**Requirements**: MUSIC-01, MUSIC-02, MUSIC-03
**Success Criteria** (what must be TRUE):
  1. Visitor sees static album art placeholder in Music section until they scroll to or interact with it
  2. Spotify player loads and is fully interactive (full playback, not just 30-second previews) when visitor reaches Music section
  3. If Spotify embed fails to load, visitor sees fallback link to band's Spotify profile
  4. Page loads in under 3 seconds despite Spotify embed presence (lazy loading prevents blocking)
**Plans**: 2 plans

Plans:
- [x] 03-01-PLAN.md — SpotifyEmbed facade component with lazy-loaded iframe
- [x] 03-02-PLAN.md — Music section integration with bilingual content and human verification

### Phase 4: Polish, Performance & Deployment
**Goal**: Site is live at fotosken.se with gig calendar, smooth animations, and validated performance
**Depends on**: Phase 3
**Requirements**: GIGS-01, GIGS-02, GIGS-03, SCROLL-02, SCROLL-03, IMG-04, DEPLOY-01, DEPLOY-02, DEPLOY-03, DEPLOY-04
**Success Criteria** (what must be TRUE):
  1. Visitor sees upcoming gigs with date, venue, city or clear message when no shows are scheduled
  2. Scroll-triggered animations reveal sections smoothly without breaking keyboard navigation or motion-sensitive users
  3. Mix-blend-mode effects add visual depth to overlays
  4. Site loads in under 3 seconds on 4G with all content and animations
  5. Site is live at fotosken.se with HTTPS enabled
  6. Site deploys automatically to Netlify from repository
**Plans**: 3 plans

Plans:
- [x] 04-01-PLAN.md — Gigs section with hardcoded JSON data and bilingual empty state
- [x] 04-02-PLAN.md — GSAP ScrollTrigger animations with Lenis migration and mix-blend-mode
- [x] 04-03-PLAN.md — Netlify deployment config, build verification, and live deployment

## Progress

**Execution Order:**
Phases execute in numeric order: 1 -> 2 -> 3 -> 4

| Phase | Plans Complete | Status | Completed |
|-------|----------------|--------|-----------|
| 1. Foundation & Layout | 4/4 | ✓ Complete | 2026-02-06 |
| 2. Content Integration & Bilingual Setup | 5/5 | ✓ Complete | 2026-02-06 |
| 3. Music Integration | 2/2 | ✓ Complete | 2026-02-07 |
| 4. Polish, Performance & Deployment | 3/3 | ✓ Complete | 2026-02-07 |
