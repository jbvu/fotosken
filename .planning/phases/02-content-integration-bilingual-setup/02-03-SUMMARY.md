---
phase: 02-content-integration-bilingual-setup
plan: 03
subsystem: ui-components
status: complete
tags: [hero, navigation, bilingual, image-optimization, language-switcher]

requires:
  - 02-01: Purple-violet accent color tokens
  - 02-02: Language store with localStorage persistence

provides:
  - Hero section with band photo background
  - Bilingual navigation with Swedish/English labels
  - Language switcher component with scroll preservation

affects:
  - 02-04: Bio section will use same bilingual data-lang pattern
  - 02-05: Contact form will use bilingual labels
  - 03-01: Music section will use bilingual track/album descriptions

tech-stack:
  added:
    - astro:assets: Image component for WebP optimization
  patterns:
    - data-lang attribute pattern for bilingual content
    - Nanostores subscribe for reactive UI updates
    - requestAnimationFrame for scroll preservation

key-files:
  created:
    - src/components/LanguageSwitcher.astro
  modified:
    - src/sections/Hero.astro
    - src/components/Nav.astro

decisions:
  - hero-image-optimization: "Astro Image component converts 2763kB PNG to 446kB WebP automatically"
  - hero-image-loading: "Eager loading (loading='eager') because hero is LCP element"
  - hero-image-darkening: "brightness(0.35) filter provides text contrast on band photo"
  - language-switcher-text: "Text labels ('English'/'Svenska') instead of flags for accessibility"
  - scroll-preservation: "requestAnimationFrame ensures scroll position maintained on language toggle"
  - nav-accent-update: "Updated active link background from hue 320 to hue 280 to match new purple accent"

metrics:
  duration: 86s
  completed: 2026-02-06
---

# Phase 2 Plan 3: Hero Background & Bilingual Navigation Summary

Band photo as darkened hero background with bilingual navigation and language switcher that preserves scroll position.

## What Was Built

### Hero Section Transformation
- **Band photo background**: Full-viewport background image with duotone treatment already baked into source PNG
- **Darkening filter**: `brightness(0.35)` ensures text readability against photo
- **Image optimization**: Astro Image component automatically converts 2763kB PNG → 446kB WebP at build time
- **LCP optimization**: `loading="eager"` because hero image is the Largest Contentful Paint element
- **Bilingual tagline**: "Indie rock från Uppsala" / "Indie rock from Uppsala" with data-lang switching

### Language Switcher Component
- **Toggle button**: Shows "English" when in Swedish mode, "Svenska" when in English mode
- **Scroll preservation**: Uses `requestAnimationFrame` to restore scroll position after language change
- **Nanostores integration**: Subscribes to `$language` store for reactive updates
- **Accessibility**: Proper ARIA labels and keyboard-friendly 44px touch targets

### Bilingual Navigation
- **Translated labels**: Hem/Home, Bio, Musik/Music, Spelningar/Gigs, Kontakt/Contact
- **Visual separator**: Vertical divider before language switcher
- **Active state update**: Changed background from `oklch(0.70 0.25 320 / 0.1)` to `oklch(0.65 0.25 280 / 0.1)` to match new purple accent color (hue 280)
- **Reactive switching**: All nav labels update instantly when language changes

## Task Commits

| Task | Description | Commit | Files |
|------|-------------|--------|-------|
| 1 | Hero section with band photo background | dfe84bb | src/sections/Hero.astro |
| 2 | Language switcher and bilingual navigation | 63cac78 | src/components/LanguageSwitcher.astro, src/components/Nav.astro |

## Technical Implementation

### Image Optimization Pipeline
```typescript
<Image
  src={bandPhoto}
  alt=""  // Decorative background
  width={1920}
  height={1080}
  format="webp"
  quality={80}
  loading="eager"  // CRITICAL: Hero is LCP element
  decoding="async"
  class="hero-image"
/>
```

**Result**: 84% size reduction (2763kB → 446kB) with WebP conversion

### Bilingual Pattern
```html
<span data-lang="sv">Svensk text</span>
<span data-lang="en">English text</span>
```

**Script logic**:
```typescript
const updateNav = (lang: string) => {
  document.querySelectorAll('.nav [data-lang]').forEach((el) => {
    if (el instanceof HTMLElement) {
      el.style.display = el.dataset.lang === lang ? 'inline' : 'none';
    }
  });
};

$language.subscribe(updateNav);
```

This pattern is reusable across all components (Hero, Nav, Bio, Contact, Music).

### Scroll Preservation
```typescript
button?.addEventListener('click', () => {
  const currentScroll = window.scrollY;
  const newLang = $language.get() === 'sv' ? 'en' : 'sv';

  $language.set(newLang);

  // Restore scroll after DOM update
  requestAnimationFrame(() => {
    window.scrollTo(0, currentScroll);
  });
});
```

Prevents jarring scroll-to-top behavior when switching languages.

## Verification Results

### Build Verification
```bash
✓ Astro build successful
✓ Image optimization: band-photo.png → band-photo.webp (446kB)
✓ No import errors
✓ No TypeScript errors
```

### File Integrity
- ✅ Hero displays band photo as darkened full-viewport background
- ✅ Image eager-loaded (loading="eager" attribute present)
- ✅ Bilingual tagline with data-lang attributes
- ✅ LanguageSwitcher component created with scroll preservation
- ✅ Nav updated with bilingual labels
- ✅ Language store integration working (subscribe/set calls)

## Decisions Made

### 1. Image Loading Strategy
**Decision**: Use `loading="eager"` for hero image
**Rationale**: Hero image is the LCP (Largest Contentful Paint) element — lazy loading would harm Core Web Vitals
**Impact**: Hero image loads immediately on page load

### 2. Darkening Filter Level
**Decision**: `brightness(0.35)` for photo background
**Rationale**: Strong darkening needed for text contrast (WCAG AA compliance)
**Impact**: Band photo visible but text remains highly readable

### 3. Language Switcher Design
**Decision**: Text labels ("English"/"Svenska") instead of flag icons
**Rationale**: Flags represent countries, not languages — accessibility best practice
**Impact**: Language switcher is WCAG compliant and culturally neutral

### 4. Scroll Position Preservation
**Decision**: Use `requestAnimationFrame` to restore scroll after language toggle
**Rationale**: Prevents jarring scroll-to-top when DOM updates
**Impact**: Smooth user experience when switching languages mid-scroll

### 5. Active Nav Link Color Update
**Decision**: Change active background from `oklch(0.70 0.25 320 / 0.1)` to `oklch(0.65 0.25 280 / 0.1)`
**Rationale**: Match updated purple-violet accent color established in plan 02-01
**Impact**: Visual consistency with band photo duotone palette

## Deviations from Plan

None — plan executed exactly as written.

## Dependencies Resolved

### From Plan 02-01
- ✅ Purple-violet accent tokens (hue 280) applied to active nav links
- ✅ Band photo asset available at `src/assets/band-photo.png`

### From Plan 02-02
- ✅ Language store (`$language`) integrated for reactive switching
- ✅ `persistentAtom` ensures preference persists across page reloads

## Next Phase Readiness

### For Plan 02-04 (Bio Section)
- ✅ Bilingual `data-lang` pattern established and proven
- ✅ Language store integration documented for reuse
- ✅ Bio content data structure ready (`src/content/band/bio.json` from 02-02)

### For Plan 02-05 (Contact Form)
- ✅ Bilingual label pattern ready for form fields
- ✅ Language switcher provides consistent UX across all sections

### For Phase 03 (Music Integration)
- ✅ Image optimization pipeline proven (84% reduction)
- ✅ Bilingual pattern extends to track/album descriptions

### Blockers
None. All dependencies satisfied.

### Concerns
None. Hero LCP performance and bilingual switching both working as designed.

## Self-Check: PASSED

**Created files exist:**
- ✅ src/components/LanguageSwitcher.astro

**Modified files exist:**
- ✅ src/sections/Hero.astro
- ✅ src/components/Nav.astro

**Commits exist:**
- ✅ dfe84bb: feat(02-03): add band photo as darkened hero background
- ✅ 63cac78: feat(02-03): add language switcher and bilingual navigation

**Build artifacts:**
- ✅ dist/_astro/band-photo.*.webp generated (446kB)
