# Fotosken

## What This Is

A single-page band website for Fotosken, a 5-piece band from Uppsala, Sweden. Live at fotosken.se — a dark, high-contrast site where fans, bookers, and curious listeners can learn about the band, hear their music via Spotify, check upcoming gigs, and get in touch. Bilingual Swedish/English with smooth scroll animations.

## Core Value

Visitors instantly feel the band's identity and can take action — listen, book, or show up to a gig.

## Requirements

### Validated

- ✓ Hero section with band imagery and name — v1.0
- ✓ Bio section introducing the band — v1.0
- ✓ Individual member profiles (5 members with instruments) — v1.0
- ✓ Music section with embedded Spotify player (facade pattern) — v1.0
- ✓ Gigs section showing upcoming shows (hardcoded data) — v1.0
- ✓ Contact/booking section with email and social links — v1.0
- ✓ Language switcher (Swedish / English) with persistent preference — v1.0
- ✓ All content available in both Swedish and English — v1.0
- ✓ Dark, high-contrast design inspired by Architects reference site — v1.0
- ✓ Band imagery from Instagram (@fotosken_band) — v1.0
- ✓ Single-page smooth scroll with GSAP + Lenis — v1.0
- ✓ Sticky navigation with active section highlighting — v1.0
- ✓ Responsive design (mobile + desktop) — v1.0
- ✓ Deployed to Netlify with custom domain fotosken.se — v1.0

### Active

(None — v1.0 complete. Define for next milestone.)

### Out of Scope

- CMS or admin panel — gig data is hardcoded, updated in code
- E-commerce / merch store — not needed for v1
- Blog or news section — social media handles that
- Video embeds — audio-first via Spotify
- User accounts or login — static site
- Flag icons for language switcher — flags represent countries, not languages
- Autoplay audio — intrusive UX; user must initiate playback

## Context

**Shipped v1.0** with 2,134 LOC across 23 source files.
**Tech stack:** Astro 5, Tailwind CSS 4, GSAP + ScrollTrigger, Lenis, Nanostores.
**Hosting:** Netlify with automated CI/CD from GitHub.
**Performance:** 208KB code bundle, sub-3-second load on 4G.

- **Band:** Fotosken, professional musicians based in Uppsala, Sweden
- **Members:** Elias Rimsen (vocals/guitar), Ebba Hedin (bass), Ludde K (drums), Elis Strand (guitar), Einar Lundström (keyboards)
- **Instagram:** @fotosken_band
- **Domain:** fotosken.se (live)
- **Design reference:** Architects x Sinyard Framer site — dark backgrounds, white text, accent colors, smooth scroll, mix-blend-mode effects

## Constraints

- **Hosting:** Netlify free tier
- **Tech stack:** Astro 5 + Tailwind CSS 4 + GSAP + Lenis
- **Content:** Bilingual (Swedish + English) via client-side data-lang pattern
- **Data:** Gig listings hardcoded in JSON

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| Single-page scroll layout | Matches Architects reference, works well for band sites | ✓ Good |
| Hardcoded gig data | Simplest approach, band can update code directly | ✓ Good |
| Bilingual with language switcher | Band is Swedish but wants international reach | ✓ Good |
| Spotify embeds for music | Band's music is on Spotify, native embeds look clean | ✓ Good |
| Netlify hosting | Free tier sufficient, simple deploys, custom domain support | ✓ Good |
| Astro 5 static site generator | Zero JS by default, component islands for interactivity | ✓ Good |
| Tailwind CSS 4 with @theme directive | No config file needed, oklch() color space | ✓ Good |
| Lenis + GSAP ticker integration | Unified animation loop, no dual RAF conflict | ✓ Good |
| Facade pattern for Spotify embed | Defers iframe until click, fast initial load | ✓ Good |
| Nanostores persistentAtom for language | Cross-tab sync, localStorage persistence | ✓ Good |
| data-lang attribute pattern | Client-side content switching without page reload | ✓ Good |

---
*Last updated: 2026-02-07 after v1.0 milestone*
