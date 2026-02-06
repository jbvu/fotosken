---
phase: 02-content-integration-bilingual-setup
plan: 02
subsystem: content-management
tags: [nanostores, astro-content-collections, i18n, bilingual, localStorage, zod]

# Dependency graph
requires:
  - phase: 01-foundation-layout
    provides: Base Astro 5 project with Tailwind CSS 4 styling
provides:
  - Language store with localStorage persistence and cross-tab sync
  - Translation system for all UI strings in Swedish and English
  - Content Collections for band bio and member profiles
  - Type-safe content schemas with Zod validation
affects: [03-photo-integration, 04-bio-members-sections, 05-contact-section, all-future-content-plans]

# Tech tracking
tech-stack:
  added: [nanostores, @nanostores/persistent, astro:content, astro/loaders]
  patterns: [persistent-client-state, bilingual-translations, json-content-collections, glob-loaders]

key-files:
  created:
    - src/stores/language.ts
    - src/utils/i18n.ts
    - src/content/content.config.ts
    - src/content/band/bio-sv.json
    - src/content/band/bio-en.json
    - src/content/members/members.json
  modified: []

key-decisions:
  - "Use nanostores persistentAtom for language state with localStorage and cross-tab sync"
  - "Default to Swedish with browser detection fallback for first-time visitors"
  - "Translation helper reads from client-side store, not Astro's built-in i18n routing"
  - "Content Collections use Astro 5 glob loader with JSON pattern"
  - "Bio text stored as array of paragraphs for flexible rendering"
  - "Member instruments defined bilingually at data layer, not UI layer"

patterns-established:
  - "Language state pattern: persistentAtom with SSR check and cross-tab sync"
  - "Translation pattern: nested object structure with sv/en keys, accessed via t() helper"
  - "Content schema pattern: Zod validation with bilingual fields as nested objects"

# Metrics
duration: 2min
completed: 2026-02-06
---

# Phase 02 Plan 02: Language Store & Content Collections Summary

**Persistent language state with nanostores, bilingual translation system, and type-safe Content Collections for band bio and all 5 member profiles**

## Performance

- **Duration:** 2 min 17 sec
- **Started:** 2026-02-06T14:49:16Z
- **Completed:** 2026-02-06T14:51:35Z
- **Tasks:** 2
- **Files modified:** 6 files created (stores, utils, content)

## Accomplishments
- Language store with localStorage persistence, browser detection fallback, and cross-tab synchronization
- Translation helper providing Swedish and English UI strings for all sections (nav, hero, bio, contact)
- Content Collections with Zod schemas validating band bio and member data
- Complete band bio in Swedish and English (3 paragraphs each)
- All 5 members defined with bilingual instrument names

## Task Commits

Each task was committed atomically:

1. **Task 1: Install nanostores and create language store + translations** - `04eba1c` (feat)
   - Installed nanostores and @nanostores/persistent dependencies
   - Created language store with localStorage persistence and cross-tab sync
   - Built translation system with all UI strings in both languages

2. **Task 2: Create Content Collections for band bio and members** - `6e18808` (feat)
   - Defined Astro 5 Content Collections with glob loaders
   - Created Zod schemas for band and members collections
   - Added Swedish and English bio text (3 paragraphs each)
   - Added all 5 members with bilingual instrument names

## Files Created/Modified

**Created:**
- `src/stores/language.ts` - Persistent language store with localStorage, browser detection, SSR safety, and cross-tab sync
- `src/utils/i18n.ts` - Translation helper with nested object structure and t() function
- `src/content/content.config.ts` - Content Collections configuration with Zod schemas
- `src/content/band/bio-sv.json` - Swedish bio (3 paragraphs about FotoSken's sound and story)
- `src/content/band/bio-en.json` - English bio (3 paragraphs matching Swedish content)
- `src/content/members/members.json` - All 5 members (Elias Rimsen, Ebba Hedin, Ludde K, Elis Strand, Einar Lundström) with bilingual instruments

**Modified:**
- `package.json` - Added nanostores dependencies
- `package-lock.json` - Locked nanostores versions

## Decisions Made

**Language state architecture:**
- Chose nanostores persistentAtom over React Context or Svelte stores for framework-agnostic state
- Implemented localStorage-first check before browser detection to respect returning visitor preferences
- Enabled cross-tab sync with `{ listen: true }` for consistent language across browser tabs
- SSR safety with `typeof window === 'undefined'` check to prevent build-time errors

**Translation system approach:**
- Client-side translation helper instead of Astro's built-in i18n routing (no route duplication needed)
- Nested object structure (`nav.home`, `bio.title`) for organized translation keys
- Direct store access via `$language.get()` for reactive updates

**Content organization:**
- Bio text as array of paragraphs allows flexible rendering (map over paragraphs vs single block)
- Bilingual data at content layer (instrument.sv / instrument.en) keeps translation logic centralized
- Member order field enables consistent presentation across language switches

## Deviations from Plan

None - plan executed exactly as written.

## Issues Encountered

None - all dependencies installed successfully, TypeScript compilation passed, Content Collections validated without schema errors.

## User Setup Required

None - no external service configuration required.

## Next Phase Readiness

**Ready for downstream plans:**
- ✅ Language store exported and ready for import in components
- ✅ Translation helper `t()` function ready for use across all sections
- ✅ Content Collections typed and validated, ready for `getCollection()` queries
- ✅ All band data (bio, members) populated and bilingual

**For Plan 03 (Photo Integration):**
- Band photo processing will need to integrate with existing dark theme colors
- Image optimization pipeline must be established before photo implementation

**For Plans 04-05 (Bio/Members and Contact sections):**
- Can immediately import language store and translation helper
- Can query Content Collections for bio and member data
- Ready to implement bilingual UI with no additional setup

## Self-Check: PASSED

All created files verified to exist:
- ✅ src/stores/language.ts
- ✅ src/utils/i18n.ts
- ✅ src/content/content.config.ts
- ✅ src/content/band/bio-sv.json
- ✅ src/content/band/bio-en.json
- ✅ src/content/members/members.json

All commits verified to exist:
- ✅ 04eba1c (Task 1)
- ✅ 6e18808 (Task 2)

---
*Phase: 02-content-integration-bilingual-setup*
*Completed: 2026-02-06*
