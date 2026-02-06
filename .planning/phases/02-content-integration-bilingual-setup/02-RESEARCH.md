# Phase 2: Content Integration & Bilingual Setup - Research

**Researched:** 2026-02-06
**Domain:** Astro i18n, Image Optimization, Content Collections
**Confidence:** HIGH

## Summary

This phase implements bilingual content (Swedish/English) with language switching, optimized image delivery, and structured content for band bio and member profiles. Astro provides built-in i18n routing, but this project requires client-side language switching with localStorage persistence and scroll position preservation—which requires custom implementation beyond Astro's routing system.

The standard approach uses Astro's Content Collections with Zod schemas for type-safe bilingual content, nanostores with @nanostores/persistent for client-side language state, and Astro's built-in Image component with Sharp for WebP optimization. The duotone/halftone aesthetic uses CSS blend modes with pseudo-elements overlaying two colors.

For this static site with client-side language switching (not route-based), the pattern is: structured JSON/YAML for translations + nanostores for reactive state + localStorage for persistence. Astro's i18n routing config is NOT needed since language switching happens client-side without URL changes.

**Primary recommendation:** Use Content Collections for structured band/member data, nanostores persistent for language state, custom translation helper for UI strings, Astro Image component for optimization, and CSS mix-blend-mode for duotone effects.

---

<user_constraints>
## User Constraints (from CONTEXT.md)

### Locked Decisions

**Image & photo treatment:**
- Source image: `/Users/johan/Library/Mobile Documents/com~apple~CloudDocs/FotoSken/FotoSken - dots.png`
- Band photo is a duotone (purple/violet + yellow/gold) with halftone dot pattern — screen-print/zine aesthetic
- Only group band photos available (no individual member portraits), 5 members visible
- Band photo used in both placements: hero background (darker/filtered) AND a cleaner version in the bio section
- Visual mood: the duotone halftone IS the band's visual identity — lean into it

**Color palette evolution:**
- Keep the dark base (off-black background) from Phase 1
- Incorporate purple/violet and gold/yellow from the band photo as accent colors
- Replace or complement the existing neon accent with these band-identity colors
- The halftone dot texture can inform subtle background patterns or decorative elements

**Contact & social links:**
- Contact method: email link only (mailto:), no contact form — no backend needed
- Placeholder email (e.g., info@fotosken.se) to be swapped later with real address
- Social platforms: Instagram + Spotify only
- Everything lives in the contact section — no separate footer

**Language switcher:**
- Text labels ("Svenska" / "English"), not flag icons (decided in Phase 1 state)

### Claude's Discretion

- Member card visual representation (initials, instrument icons, or creative alternative)
- Contact section prominence and tone (bold vs understated)
- Bio text layout relative to band photo
- Language switcher placement and interaction pattern
- Exact CSS treatment for duotone/halftone integration with dark theme

### Deferred Ideas (OUT OF SCOPE)

None — discussion stayed within phase scope

</user_constraints>

---

## Standard Stack

The established libraries/tools for this domain:

### Core
| Library | Version | Purpose | Why Standard |
|---------|---------|---------|--------------|
| Astro | 5.0+ | Static site framework | Already in project, built-in Image component, Content Collections |
| Sharp | (auto-installed) | Image processing | Default for astro:assets, 4-5x faster than ImageMagick, handles WebP conversion |
| @nanostores/persistent | latest | Client-side state + localStorage | 296 bytes, framework-agnostic, cross-tab sync, SSR-safe |

### Supporting
| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| nanostores | latest | Reactive state primitives | Required by @nanostores/persistent, <1KB base library |
| @nanostores/react | latest (optional) | React hooks for stores | If using React islands for interactive components |

### Alternatives Considered
| Instead of | Could Use | Tradeoff |
|------------|-----------|----------|
| nanostores | zustand | Zustand is React-specific (1KB), nanostores is framework-agnostic (286 bytes) |
| Sharp | Squoosh | Squoosh is WASM-based, slower but no native dependencies |
| Content Collections | Plain JSON imports | Collections provide type safety, validation, and better DX |

**Installation:**
```bash
npm install nanostores @nanostores/persistent
# Sharp auto-installed by Astro for image optimization
```

## Architecture Patterns

### Recommended Project Structure
```
src/
├── content/
│   ├── content.config.ts      # Zod schemas for collections
│   ├── band/
│   │   ├── bio-sv.json        # Swedish bio text
│   │   └── bio-en.json        # English bio text
│   └── members/
│       └── members.json       # All 5 members (bilingual)
├── stores/
│   └── language.ts            # Persistent language store
├── utils/
│   ├── i18n.ts                # Translation helpers
│   └── images.ts              # Image helper functions
├── components/
│   ├── LanguageSwitcher.astro # Language toggle UI
│   └── MemberCard.astro       # Individual member display
└── sections/
    ├── Bio.astro              # Band bio + photo
    └── Contact.astro          # Email + social links
```

### Pattern 1: Client-Side i18n (No Route-Based)
**What:** Language switching without URL changes, using reactive stores and localStorage.

**When to use:** Static sites where all languages load on initial page render, switching via JavaScript.

**Why this approach:** Requirements specify "language preference persists when visitor returns" and "scroll position preserved when switching language" — both indicate client-side switching, not navigation-based routing.

**Example:**
```typescript
// src/stores/language.ts
import { persistentAtom } from '@nanostores/persistent';

// Detects browser language on first visit, falls back to 'sv'
const detectInitialLanguage = (): 'sv' | 'en' => {
  if (typeof window === 'undefined') return 'sv';
  const browserLang = navigator.language.split('-')[0];
  return browserLang === 'en' ? 'en' : 'sv';
};

export const $language = persistentAtom<'sv' | 'en'>(
  'language',
  detectInitialLanguage(),
  {
    listen: true, // Cross-tab sync
  }
);
```

### Pattern 2: Content Collections for Bilingual Data
**What:** Type-safe content structure with Zod schemas.

**When to use:** Structured data like band members, bio paragraphs, UI strings.

**Example:**
```typescript
// src/content/content.config.ts
import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const members = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/members' }),
  schema: z.object({
    name: z.string(),
    instrument: z.object({
      sv: z.string(),
      en: z.string(),
    }),
    order: z.number(),
  }),
});

const band = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/band' }),
  schema: z.object({
    bio: z.array(z.string()), // Array of paragraphs
  }),
});

export const collections = { members, band };
```

### Pattern 3: Duotone Effect with CSS Blend Modes
**What:** Two-color overlay on images using pseudo-elements and mix-blend-mode.

**When to use:** Creating branded duotone effects without image processing.

**Example:**
```css
/* Source: https://jmperezperez.com/blog/duotone-using-css-blend-modes/ */
.duotone-container {
  position: relative;
  background-image: url('/band-photo.webp');
  background-size: cover;
}

.duotone-container::before {
  content: '';
  position: absolute;
  inset: 0;
  background: oklch(0.65 0.25 280); /* Purple/violet */
  mix-blend-mode: darken; /* Affects highlights */
  pointer-events: none;
}

.duotone-container::after {
  content: '';
  position: absolute;
  inset: 0;
  background: oklch(0.80 0.20 80); /* Gold/yellow */
  mix-blend-mode: lighten; /* Affects shadows */
  pointer-events: none;
}
```

### Pattern 4: Responsive Image with Astro
**What:** Optimized WebP images with responsive srcset and lazy loading.

**When to use:** All images, especially band photos.

**Example:**
```astro
---
import { Image } from 'astro:assets';
import bandPhoto from '../assets/band-photo.png';
---

<Image
  src={bandPhoto}
  alt="Fotosken band members"
  width={1200}
  height={800}
  format="webp"
  quality={85}
  loading="lazy"
  decoding="async"
/>
```

### Pattern 5: Translation Helper Function
**What:** Simple function to get translated strings based on current language.

**When to use:** UI labels, section titles, button text.

**Example:**
```typescript
// src/utils/i18n.ts
import { $language } from '../stores/language';

type TranslationKey = 'nav.bio' | 'nav.music' | 'contact.email' | 'language.switch';

const translations = {
  sv: {
    'nav.bio': 'Bio',
    'nav.music': 'Musik',
    'contact.email': 'E-post',
    'language.switch': 'English',
  },
  en: {
    'nav.bio': 'Bio',
    'nav.music': 'Music',
    'contact.email': 'Email',
    'language.switch': 'Svenska',
  },
};

export const t = (key: TranslationKey): string => {
  const lang = $language.get();
  return translations[lang][key] || translations.sv[key];
};

// For use in components with reactivity
export const useTranslation = (key: TranslationKey) => {
  return translations[$language.get()][key];
};
```

### Anti-Patterns to Avoid

- **Using Astro i18n routing for client-side switching:** Astro's i18n config is for route-based localization (/en/, /sv/). This project needs client-side switching without navigation. Don't mix routing patterns with client-side state management.

- **Lazy loading hero/LCP images:** Never add `loading="lazy"` to above-the-fold images. The band photo in the hero is the Largest Contentful Paint element and MUST use `loading="eager"` or omit the attribute entirely.

- **Using getRelativeLocaleUrl for language switcher:** This helper is for generating links to localized routes, not for toggling language on the same page. Use reactive store updates instead.

- **Missing width/height on images:** Always set explicit dimensions to prevent Cumulative Layout Shift (CLS). Astro's Image component does this automatically, but don't bypass it.

- **Forgetting alt text:** Astro's Image component requires the `alt` attribute. This is intentional for accessibility — always provide descriptive text.

## Don't Hand-Roll

Problems that look simple but have existing solutions:

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| Image optimization pipeline | Custom Sharp scripts, manual WebP conversion | Astro's `<Image />` component | Handles format conversion, responsive srcset, lazy loading, CLS prevention, and caching automatically |
| localStorage persistence | Custom localStorage wrapper with JSON.stringify/parse | @nanostores/persistent | Handles SSR safety, cross-tab sync, type safety, encoding/decoding, and only 296 bytes |
| Reactive state management | Custom event emitters or global variables | nanostores | Framework-agnostic, TypeScript-first, tree-shakable, battle-tested |
| Content validation | Manual JSON parsing with try/catch | Content Collections with Zod | Type-safe schemas, automatic validation, TypeScript inference, better DX |
| Scroll position preservation | Custom scroll tracking on language switch | Save scrollY to sessionStorage, restore after re-render | Standard pattern, works with Astro's client:load directives |

**Key insight:** Astro's built-in tools (Image, Content Collections) are optimized for static site generation and handle edge cases you'll encounter (SSR safety, build-time optimization, type generation). Third-party tools like nanostores are tiny and framework-agnostic, avoiding vendor lock-in.

## Common Pitfalls

### Pitfall 1: Route-Based i18n vs. Client-Side Language Switching
**What goes wrong:** Developer adds Astro i18n config with `locales: ['sv', 'en']` expecting client-side switching, but Astro generates separate routes (/sv/, /en/) requiring navigation.

**Why it happens:** Astro's i18n documentation focuses on routing patterns. The requirement "scroll position preserved" implies client-side switching, but this isn't obvious.

**How to avoid:** Don't use `i18n` config in astro.config.mjs for this project. Instead, use nanostores for client-side language state and conditional rendering based on store value.

**Warning signs:** URLs changing when clicking language switcher, losing scroll position, flash of wrong language on page load.

### Pitfall 2: Lazy Loading Above-the-Fold Images
**What goes wrong:** Adding `loading="lazy"` to the hero band photo delays LCP by 500-1000ms, failing Core Web Vitals.

**Why it happens:** Developers think "optimize all images" means lazy load everything. Browser treats lazy-loaded images as low priority.

**How to avoid:** Hero image and any above-the-fold content MUST use `loading="eager"` or omit the attribute. Only lazy load images below the initial viewport (member cards, bio section photo if below fold).

**Warning signs:** Poor Lighthouse LCP score, delayed image loading in DevTools Network waterfall, "Lazy loading above-the-fold images" warning in PageSpeed Insights.

### Pitfall 3: Missing Image Dimensions Causing CLS
**What goes wrong:** Images load without reserved space, causing content to shift down when they appear, increasing CLS score.

**Why it happens:** Developer uses raw `<img>` tags instead of Astro's `<Image />` component, or forgets to pass width/height to the component.

**How to avoid:** Always use Astro's `<Image />` component with explicit width and height attributes. Component automatically generates proper aspect-ratio styles.

**Warning signs:** Content jumping during page load, poor Lighthouse CLS score, layout shift detected in DevTools Performance monitor.

### Pitfall 4: Double-Prefix URLs with getRelativeLocaleUrl
**What goes wrong:** Using `getRelativeLocaleUrl(newLang)` in language switcher generates URLs like `/en/en/` or redirects to root instead of staying on current page.

**Why it happens:** Helper is designed for static link generation in templates, not dynamic language switching. It assumes you're building links at build time, not runtime.

**How to avoid:** For client-side language switching, update the language store (`$language.set('en')`) and let components reactively re-render with new translations. Don't use URL helpers.

**Warning signs:** Unexpected navigation, URL changes when switching language, scroll position lost.

### Pitfall 5: localStorage Not Working in SSR Context
**What goes wrong:** Trying to read localStorage in component's frontmatter (Astro's server-side code) throws "localStorage is not defined" error at build time.

**Why it happens:** Astro components render on the server during build. localStorage only exists in browser.

**How to avoid:** Use `@nanostores/persistent` which handles SSR gracefully, or check `typeof window !== 'undefined'` before accessing localStorage. nanostores returns default value on server, then hydrates with stored value on client.

**Warning signs:** Build errors mentioning "ReferenceError: localStorage is not defined", hydration mismatches between server and client HTML.

### Pitfall 6: Forgetting Cross-Tab Synchronization
**What goes wrong:** User changes language in one tab, opens another tab, sees old language preference.

**Why it happens:** localStorage changes don't automatically sync across tabs without storage event listeners.

**How to avoid:** Use `@nanostores/persistent` with default `listen: true` setting. It automatically listens for storage events and syncs state across tabs.

**Warning signs:** Language preference not consistent across multiple tabs of the same site.

### Pitfall 7: Browser Language Detection Overriding User Choice
**What goes wrong:** User explicitly selects English, but on next visit the site resets to Swedish because browser language is Swedish.

**Why it happens:** Language detection runs on every page load instead of only on first visit when localStorage is empty.

**How to avoid:** Check if language preference exists in localStorage BEFORE detecting browser language. Only detect browser language as fallback for first-time visitors.

**Warning signs:** User complaints about language resetting, localStorage value being overwritten on page load.

## Code Examples

Verified patterns from official sources:

### Example 1: Language Store with Browser Detection
```typescript
// src/stores/language.ts
// Source: https://github.com/nanostores/persistent
import { persistentAtom } from '@nanostores/persistent';

type Language = 'sv' | 'en';

// Only detect browser language if no stored preference exists
const getInitialLanguage = (): Language => {
  if (typeof window === 'undefined') return 'sv'; // SSR default

  // Check localStorage first (persistentAtom handles this, but explicit for clarity)
  const stored = localStorage.getItem('language');
  if (stored === 'sv' || stored === 'en') return stored;

  // Fallback to browser detection
  const browserLang = navigator.language.split('-')[0];
  return browserLang === 'en' ? 'en' : 'sv';
};

export const $language = persistentAtom<Language>(
  'language', // localStorage key
  getInitialLanguage(),
  { listen: true } // Enable cross-tab sync
);
```

### Example 2: Language Switcher Component
```astro
---
// src/components/LanguageSwitcher.astro
---

<button id="language-toggle" type="button" aria-label="Switch language">
  <span data-lang="sv">English</span>
  <span data-lang="en">Svenska</span>
</button>

<script>
  import { $language } from '../stores/language';
  import { useStore } from '@nanostores/react'; // Or direct .subscribe()

  const button = document.getElementById('language-toggle');
  const spans = button?.querySelectorAll('span');

  // Update visible text based on current language
  const updateUI = (lang: 'sv' | 'en') => {
    spans?.forEach(span => {
      span.style.display = span.dataset.lang === lang ? 'inline' : 'none';
    });
  };

  // Subscribe to language changes
  $language.subscribe(updateUI);

  // Toggle language on click
  button?.addEventListener('click', () => {
    const current = $language.get();
    const next = current === 'sv' ? 'en' : 'sv';

    // Save scroll position
    const scrollY = window.scrollY;

    // Update language (triggers all subscriptions)
    $language.set(next);

    // Restore scroll position after re-render
    // Use requestAnimationFrame to wait for DOM updates
    requestAnimationFrame(() => {
      window.scrollTo(0, scrollY);
    });
  });
</script>

<style>
  button {
    padding: var(--space-2) var(--space-4);
    background: transparent;
    border: 1px solid var(--color-text-secondary);
    color: var(--color-text);
    cursor: pointer;
    transition: all 0.2s;
  }

  button:hover {
    background: var(--color-text-secondary);
    color: var(--color-background);
  }
</style>
```

### Example 3: Bilingual Content Display
```astro
---
// src/sections/Bio.astro
// Source: https://docs.astro.build/en/guides/content-collections/
import { getCollection } from 'astro:content';
import { Image } from 'astro:assets';
import bandPhoto from '../assets/band-photo.png';

const bioSv = await getCollection('band', ({ id }) => id === 'bio-sv');
const bioEn = await getCollection('band', ({ id }) => id === 'bio-en');
---

<section id="bio" class="section" data-section>
  <div class="section-container">
    <h2 class="section-title" data-i18n="bio.title" data-sv="Bio" data-en="Bio">Bio</h2>

    <div class="bio-content">
      <div class="bio-photo duotone-container">
        <Image
          src={bandPhoto}
          alt="Fotosken band members"
          width={800}
          height={600}
          format="webp"
          quality={85}
          loading="lazy"
        />
      </div>

      <div class="bio-text">
        <div class="bio-lang" data-lang="sv">
          {bioSv[0].data.bio.map(paragraph => <p>{paragraph}</p>)}
        </div>
        <div class="bio-lang" data-lang="en">
          {bioEn[0].data.bio.map(paragraph => <p>{paragraph}</p>)}
        </div>
      </div>
    </div>
  </div>
</section>

<script>
  import { $language } from '../stores/language';

  const updateContent = (lang: 'sv' | 'en') => {
    document.querySelectorAll('[data-lang]').forEach(el => {
      if (el instanceof HTMLElement) {
        el.style.display = el.dataset.lang === lang ? 'block' : 'none';
      }
    });
  };

  // Initial render
  updateContent($language.get());

  // Subscribe to language changes
  $language.subscribe(updateContent);
</script>

<style>
  .duotone-container {
    position: relative;
    overflow: hidden;
  }

  /* Duotone overlay - purple for highlights */
  .duotone-container::before {
    content: '';
    position: absolute;
    inset: 0;
    background: oklch(0.65 0.25 280); /* Purple/violet */
    mix-blend-mode: darken;
    pointer-events: none;
  }

  /* Duotone overlay - gold for shadows */
  .duotone-container::after {
    content: '';
    position: absolute;
    inset: 0;
    background: oklch(0.80 0.20 80); /* Gold/yellow */
    mix-blend-mode: lighten;
    pointer-events: none;
  }
</style>
```

### Example 4: Member Cards with Bilingual Data
```astro
---
// src/components/MemberCard.astro
import type { CollectionEntry } from 'astro:content';

interface Props {
  member: CollectionEntry<'members'>;
}

const { member } = Astro.props;
const { name, instrument } = member.data;
---

<div class="member-card">
  <div class="member-avatar">
    {name.split(' ').map(n => n[0]).join('')}
  </div>
  <h3 class="member-name">{name}</h3>
  <p class="member-instrument">
    <span data-lang="sv">{instrument.sv}</span>
    <span data-lang="en">{instrument.en}</span>
  </p>
</div>

<script>
  import { $language } from '../stores/language';

  const updateInstruments = (lang: 'sv' | 'en') => {
    document.querySelectorAll('.member-instrument [data-lang]').forEach(el => {
      if (el instanceof HTMLElement) {
        el.style.display = el.dataset.lang === lang ? 'inline' : 'none';
      }
    });
  };

  updateInstruments($language.get());
  $language.subscribe(updateInstruments);
</script>
```

### Example 5: Optimized Hero Background Image
```astro
---
// src/sections/Hero.astro
// Source: https://docs.astro.build/en/guides/images/
import { Image } from 'astro:assets';
import heroBg from '../assets/band-photo.png';
---

<section id="hero" class="hero">
  <div class="hero-background">
    <!-- LCP element: MUST NOT use loading="lazy" -->
    <Image
      src={heroBg}
      alt=""
      width={1920}
      height={1080}
      format="webp"
      quality={80}
      loading="eager"
      decoding="async"
      class="hero-image"
    />
  </div>

  <div class="hero-content">
    <h1 data-i18n="hero.title" data-sv="Fotosken" data-en="Fotosken">Fotosken</h1>
    <p data-i18n="hero.tagline" data-sv="Indie rock från Uppsala" data-en="Indie rock from Uppsala">
      Indie rock från Uppsala
    </p>
  </div>
</section>

<style>
  .hero {
    position: relative;
    min-height: 100svh;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
  }

  .hero-background {
    position: absolute;
    inset: 0;
    z-index: 0;
  }

  .hero-image {
    width: 100%;
    height: 100%;
    object-fit: cover;
    /* Darken for text contrast */
    filter: brightness(0.4);
  }

  /* Apply duotone to hero background */
  .hero-background::before {
    content: '';
    position: absolute;
    inset: 0;
    background: oklch(0.55 0.20 280); /* Darker purple */
    mix-blend-mode: darken;
    pointer-events: none;
    z-index: 1;
  }

  .hero-background::after {
    content: '';
    position: absolute;
    inset: 0;
    background: oklch(0.65 0.15 80); /* Darker gold */
    mix-blend-mode: lighten;
    pointer-events: none;
    z-index: 1;
  }

  .hero-content {
    position: relative;
    z-index: 2;
    text-align: center;
  }
</style>
```

### Example 6: Contact Section with Social Links
```astro
---
// src/sections/Contact.astro
const email = 'info@fotosken.se'; // Placeholder
const instagram = 'https://instagram.com/fotosken_band';
const spotify = 'https://open.spotify.com/artist/fotosken'; // Placeholder
---

<section id="contact" class="section">
  <div class="section-container">
    <h2 class="section-title">
      <span data-lang="sv">Kontakt</span>
      <span data-lang="en">Contact</span>
    </h2>

    <div class="contact-content">
      <p class="contact-intro">
        <span data-lang="sv">Intresserad av bokning eller har frågor? Hör av dig!</span>
        <span data-lang="en">Interested in booking or have questions? Get in touch!</span>
      </p>

      <a href="mailto:{email}" class="contact-email">
        {email}
      </a>

      <div class="social-links">
        <a href={instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
          <svg><!-- Instagram icon --></svg>
          <span>Instagram</span>
        </a>
        <a href={spotify} target="_blank" rel="noopener noreferrer" aria-label="Spotify">
          <svg><!-- Spotify icon --></svg>
          <span>Spotify</span>
        </a>
      </div>
    </div>
  </div>
</section>

<script>
  import { $language } from '../stores/language';

  const updateContact = (lang: 'sv' | 'en') => {
    document.querySelectorAll('#contact [data-lang]').forEach(el => {
      if (el instanceof HTMLElement) {
        el.style.display = el.dataset.lang === lang ? 'inline' : 'none';
      }
    });
  };

  updateContact($language.get());
  $language.subscribe(updateContact);
</script>
```

## State of the Art

| Old Approach | Current Approach | When Changed | Impact |
|--------------|------------------|--------------|--------|
| Route-based i18n only | Client-side i18n with nanostores | Astro 2.0+ (2023) | Enables SPA-like language switching in static sites |
| Manual image optimization scripts | Built-in `<Image />` component | Astro 3.0 (2023) | Zero-config optimization, automatic WebP/AVIF |
| Custom content loaders | Content Collections with loaders | Astro 5.0 (2025) | Type-safe content, remote data support |
| ImageMagick/GraphicsMagick | Sharp | Astro 3.0 default | 4-5x faster processing, libvips backend |
| @astrojs/image integration | Built-in astro:assets | Astro 3.0 | No integration needed, better DX |

**Deprecated/outdated:**
- `@astrojs/image` integration: Merged into core as `astro:assets` in v3.0
- Squoosh image service: Sharp is now standard, Squoosh available but slower
- Type-only content collections: Astro 5.0 added data loaders for any source

## Open Questions

1. **Halftone dot pattern implementation**
   - What we know: CSS can create duotone with blend modes, source image has halftone dots
   - What's unclear: Whether to preserve halftone from source image or add CSS pattern overlay
   - Recommendation: Start with source image's built-in halftone, evaluate if CSS pattern needed for brand consistency

2. **Member card visual representation**
   - What we know: No individual portraits available, need creative approach
   - What's unclear: User preference between initials, instrument icons, or abstract shapes
   - Recommendation: Use initials in circular avatars with purple/gold gradient — matches duotone aesthetic, accessible, no icon dependencies

3. **Language detection priority**
   - What we know: Should detect browser language for first-time visitors
   - What's unclear: Whether Swedish or English should be ultimate fallback if browser language is neither
   - Recommendation: Default to Swedish (band is Swedish, likely Swedish audience), but provide clear language switcher in header

## Sources

### Primary (HIGH confidence)
- Astro i18n Routing: https://docs.astro.build/en/guides/internationalization/
- Astro i18n Recipes: https://docs.astro.build/en/recipes/i18n/
- Astro Images Guide: https://docs.astro.build/en/guides/images/
- Astro Content Collections: https://docs.astro.build/en/guides/content-collections/
- Astro Sharing State: https://docs.astro.build/en/recipes/sharing-state-islands/
- nanostores/persistent GitHub: https://github.com/nanostores/persistent

### Secondary (MEDIUM confidence)
- Duotone CSS technique: https://jmperezperez.com/blog/duotone-using-css-blend-modes/
- CSS Duotone Generator: https://cssduotone.com/
- Image optimization guide: https://requestmetrics.com/web-performance/high-performance-images/
- Core Web Vitals image best practices: https://searchxpro.com/core-web-vitals-image-delivery-best-practices/

### Tertiary (LOW confidence)
- Browser language detection patterns: https://portalzine.de/detect-browser-language/
- i18next-browser-languageDetector: https://github.com/i18next/i18next-browser-languageDetector (reference for detection order, not used in project)

## Metadata

**Confidence breakdown:**
- Standard stack: HIGH - All libraries verified via official docs and Context7 equivalents
- Architecture: HIGH - Patterns from Astro docs and nanostores official repo
- Pitfalls: HIGH - Verified via official docs, Core Web Vitals documentation, and common GitHub issues

**Research date:** 2026-02-06
**Valid until:** 2026-03-06 (30 days, stack is mature and stable)
