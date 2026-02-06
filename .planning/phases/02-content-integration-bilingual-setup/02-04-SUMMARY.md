---
phase: 02-content-integration-bilingual-setup
plan: 04
subsystem: ui
tags: [astro, content-collections, nanostores, bilingual, i18n, responsive-design]

# Dependency graph
requires:
  - phase: 02-01
    provides: Purple/gold accent colors from band photo duotone palette
  - phase: 02-02
    provides: Content Collections setup with band bio and members data, language store with nanostores

provides:
  - Bio section with band photo, bilingual bio text, and 5 member cards
  - Contact section with mailto link and social media (Instagram, Spotify)
  - MemberCard component with gradient avatars and bilingual instruments
  - Dynamic HTML lang attribute synced with language switcher

affects: [02-05, 03-music-gigs, 04-polish-deploy]

# Tech tracking
tech-stack:
  added: []
  patterns:
    - "Astro Image component with lazy loading, WebP conversion, responsive srcset"
    - "2-column grid layout (photo + text) collapsing to single column on mobile"
    - "Circular gradient avatars with initials for member cards"
    - "Centered contact layout with prominent mailto link styled as CTA"
    - "Dynamic document.documentElement.lang updates via nanostores subscribe"

key-files:
  created:
    - src/components/MemberCard.astro
  modified:
    - src/sections/Bio.astro
    - src/sections/Contact.astro
    - src/layouts/BaseLayout.astro

key-decisions:
  - "Band photo uses lazy loading (below the fold) with format=webp and multiple widths"
  - "Member avatars use purple-to-gold gradient (matching accent palette)"
  - "Contact section: email only (no form), Instagram + Spotify social links"
  - "HTML lang attribute defaults to 'sv' and updates dynamically with language switch"
  - "MemberCard generates initials from first/last name for avatar text"

patterns-established:
  - "data-lang bilingual toggle pattern: Swedish first, English second, toggled via $language.subscribe"
  - "Section structure: #id.section > .section-container > .section-title + content"
  - "Inline SVG icons for social links (24x24 outline style)"

# Metrics
duration: 3min
completed: 2026-02-06
---

# Phase 02 Plan 04: Bio & Contact Content Summary

**Bio section with band photo, 5 member cards with gradient avatars, and contact section with mailto link and social media, all with full bilingual support**

## Performance

- **Duration:** 3 min
- **Started:** 2026-02-06T14:55:25Z
- **Completed:** 2026-02-06T14:58:43Z
- **Tasks:** 3
- **Files modified:** 4

## Accomplishments

- Bio section displays band photo (lazy loaded, WebP optimized) in 2-column layout with bilingual bio text from Content Collections
- 5 member cards with circular purple-to-gold gradient avatars showing initials, sorted by order field
- Contact section with prominent mailto:info@fotosken.se link styled with gold accent, plus Instagram and Spotify links
- HTML lang attribute defaults to Swedish and updates dynamically when language switches

## Task Commits

Each task was committed atomically:

1. **Task 1: Bio section with band photo and bilingual text** - `ec0825c` (feat)
   - Created MemberCard.astro component
   - Rewrote Bio.astro with Content Collections, Image component, members grid

2. **Task 2: Contact section with email and social links** - `913e03e` (feat)
   - Rewrote Contact.astro with mailto link and social SVG icons
   - Bilingual intro paragraph with proper Swedish characters (å, ä, ö)

3. **Task 3: Update BaseLayout html lang attribute** - `5b68337` (feat)
   - Changed default lang="en" to lang="sv"
   - Added $language.subscribe to update document.documentElement.lang dynamically

## Files Created/Modified

- `src/components/MemberCard.astro` - Member display with gradient avatar, name, bilingual instrument
- `src/sections/Bio.astro` - Band photo + bio text + members grid with Content Collections integration
- `src/sections/Contact.astro` - Mailto link, Instagram/Spotify social links with SVG icons
- `src/layouts/BaseLayout.astro` - HTML lang attribute defaulting to 'sv' with dynamic updates

## Decisions Made

- **Band photo lazy loading**: Bio photo appears below the fold, so loading="lazy" improves initial page load
- **Member avatar design**: Purple-to-gold gradient matches accent palette, initials generated from name splits
- **Contact simplicity**: Email-only approach (no form) keeps implementation simple, social links for discovery
- **HTML lang sync**: Default to Swedish (primary audience) but sync with language switcher for accessibility

## Deviations from Plan

None - plan executed exactly as written.

## Issues Encountered

None.

## User Setup Required

None - no external service configuration required.

## Next Phase Readiness

- Bio and Contact sections complete with bilingual content rendering correctly
- Ready for Music section implementation (plan 02-05) with Spotify embeds
- All Content Collections loading successfully, image optimization pipeline working
- Language switcher fully functional across all completed sections

## Self-Check: PASSED

All created files exist:
- src/components/MemberCard.astro ✓
- src/sections/Bio.astro (modified) ✓
- src/sections/Contact.astro (modified) ✓
- src/layouts/BaseLayout.astro (modified) ✓

All commits verified:
- ec0825c ✓
- 913e03e ✓
- 5b68337 ✓

---
*Phase: 02-content-integration-bilingual-setup*
*Completed: 2026-02-06*
