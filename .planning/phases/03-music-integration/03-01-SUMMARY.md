---
phase: 03-music-integration
plan: 01
subsystem: ui
tags: [spotify, web-components, performance, facade-pattern, lazy-loading]

# Dependency graph
requires:
  - phase: 01-foundation-layout
    provides: CSS custom properties, design tokens, responsive layout patterns
  - phase: 02-content-integration
    provides: Bilingual i18n pattern with data-lang attributes
provides:
  - Reusable SpotifyEmbed component implementing facade pattern
  - Custom web component (spotify-facade) for lazy-loading Spotify iframes
  - Optional poster image with fallback to gradient + music note SVG
  - Connection warming via preconnect on hover
affects: [03-02-music-section, music-section-integration]

# Tech tracking
tech-stack:
  added: []
  patterns:
    - Facade pattern for third-party iframe lazy loading
    - Custom web components for interactive UI elements
    - Connection warming with preconnect on hover
    - Conditional fallback rendering (poster vs gradient)

key-files:
  created:
    - src/components/SpotifyEmbed.astro
  modified: []

key-decisions:
  - "Optional posterImage prop falls back to CSS gradient with music note SVG instead of broken image"
  - "Custom web component (spotify-facade) handles facade logic without framework dependency"
  - "Preconnect to Spotify CDN on hover for faster iframe loading"
  - "aspect-ratio: 352 / 352 for square album embeds prevents cumulative layout shift"
  - "encrypted-media in allow attribute enables full track playback (not 30-second previews)"

patterns-established:
  - "Facade pattern: Display lightweight placeholder until user clicks, then inject heavy iframe"
  - "Connection warming: Preconnect to third-party domains on hover to reduce iframe load time"
  - "Bilingual fallback links: Use data-lang spans for noscript and secondary fallback links"

# Metrics
duration: 1min
completed: 2026-02-07
---

# Phase 3 Plan 1: Spotify Embed Facade Summary

**Lightweight Spotify embed component with facade pattern, optional poster fallback to gradient+SVG, and lazy iframe loading on click**

## Performance

- **Duration:** 1 min
- **Started:** 2026-02-07T08:24:29Z
- **Completed:** 2026-02-07T08:25:56Z
- **Tasks:** 1
- **Files modified:** 1

## Accomplishments
- Created SpotifyEmbed.astro component with facade pattern (saves ~500KB on initial page load)
- Implemented optional posterImage prop with fallback to CSS gradient and music note SVG
- Lazy-loads Spotify iframe only on user click to prevent render blocking
- Added connection warming via preconnect on hover for faster iframe loading
- Included encrypted-media in allow attribute for full track playback (not 30-second previews)
- Provided noscript fallback with bilingual Spotify link

## Task Commits

Each task was committed atomically:

1. **Task 1: Create SpotifyEmbed.astro with facade web component** - `d1aad28` (feat)

## Files Created/Modified
- `src/components/SpotifyEmbed.astro` - Reusable Spotify facade component with lazy-loaded iframe, optional poster image (fallback to gradient+music-note), connection warming, and bilingual noscript fallback

## Decisions Made

1. **Optional posterImage with gradient fallback**: When posterImage prop is omitted, the facade displays a CSS gradient (purple to black) with a centered white music note SVG icon instead of a broken image. This provides a clean, on-brand placeholder even when album art is unavailable.

2. **Custom web component approach**: Implemented spotify-facade as a native custom element rather than a framework component. This keeps the facade logic framework-agnostic and ensures it works with zero client-side dependencies.

3. **Connection warming on hover**: Added preconnect link injection on pointerover event to warm connections to `open.spotify.com` and `p.scdn.co` before user clicks. This reduces iframe load time without the cost of preconnecting on initial page load.

4. **Square aspect ratio for albums**: Used `aspect-ratio: 352 / 352` to match Spotify's standard album embed height (352px) and maintain a square layout for album embeds. This prevents cumulative layout shift when the iframe loads.

5. **encrypted-media attribute**: Included `allow="encrypted-media"` in the iframe to enable full track playback. Without this, users only get 30-second previews (verified from research phase).

## Deviations from Plan

None - plan executed exactly as written.

## Issues Encountered

None

## User Setup Required

None - no external service configuration required.

## Next Phase Readiness

- SpotifyEmbed component is ready to be used in the Music section (plan 03-02)
- Component supports both album embeds (with poster) and playlist/artist embeds (with gradient fallback)
- Bilingual fallback links are in place for JavaScript-disabled users
- Performance optimization complete - facade pattern prevents iframe from blocking initial page load

---
*Phase: 03-music-integration*
*Completed: 2026-02-07*

## Self-Check: PASSED

All files and commits verified.
