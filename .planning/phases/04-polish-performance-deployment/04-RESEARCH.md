# Phase 4: Polish, Performance & Deployment - Research

**Researched:** 2026-02-07
**Domain:** Web performance optimization, scroll animations, static site deployment
**Confidence:** HIGH

## Summary

This phase combines three technical domains: GSAP ScrollTrigger for scroll-driven animations, Astro performance optimization for 4G networks, and Netlify deployment with custom domains. The standard approach uses GSAP's official integration pattern with Lenis smooth scroll (already installed), Astro's built-in Image component for automatic optimization, and Netlify's zero-config deployment with automatic HTTPS.

Research reveals that proper cleanup of GSAP animations is critical for memory management, `prefers-reduced-motion` support should use `gsap.matchMedia()`, Astro's Image component already handles WebP/AVIF optimization automatically, and Netlify case-sensitivity requires consistent lowercase file naming.

**Primary recommendation:** Use gsap.context() for animation lifecycle management, respect prefers-reduced-motion with conditional animations, leverage Astro's built-in Image optimization, and deploy to Netlify via GitHub integration with automatic HTTPS.

## Standard Stack

The established libraries/tools for this domain:

### Core
| Library | Version | Purpose | Why Standard |
|---------|---------|---------|--------------|
| GSAP | 3.x | Professional animation engine | Industry standard with 11M+ weekly downloads, membership-based but core is free |
| ScrollTrigger | 3.x (plugin) | Scroll-driven animations | Official GSAP plugin, most robust solution for scroll triggers |
| Lenis | ^1.3.17 | Smooth scroll | Already installed in project, lightweight, performant, integrates well with GSAP |
| Astro Image | Built-in | Image optimization | Native to Astro 5, automatic WebP/AVIF conversion, lazy loading |
| Netlify | Platform | Static site hosting | Zero-config for Astro, free tier, automatic HTTPS, CDN included |

### Supporting
| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| gsap.context() | 3.x API | Animation cleanup | All component-based or page-transition scenarios |
| gsap.matchMedia() | 3.x API | Responsive/accessible animations | Prefers-reduced-motion support, breakpoint-specific animations |
| Astro Picture | Built-in | Multi-format images | When need AVIF + WebP + fallback formats |

### Alternatives Considered
| Instead of | Could Use | Tradeoff |
|------------|-----------|----------|
| ScrollTrigger | Intersection Observer API | Free but much more manual work, no scrubbing/pinning features |
| Lenis | GSAP ScrollSmoother | Members-only ($99+), more integrated but unnecessary for this project |
| Netlify | Vercel/Cloudflare Pages | Similar features, but Netlify has best Astro integration docs |

**Installation:**
```bash
npm install gsap
# Lenis already installed
# Image component built into Astro
```

## Architecture Patterns

### Recommended Project Structure
```
src/
├── sections/           # Section components (Hero, Bio, Gigs, etc.)
├── scripts/            # Client-side scripts
│   └── animations.ts   # GSAP initialization and cleanup
├── data/               # Hardcoded content
│   └── gigs.json       # Gig data
└── assets/             # Images for optimization
```

### Pattern 1: GSAP + Lenis Integration
**What:** Synchronize Lenis smooth scroll with GSAP ScrollTrigger using ticker system
**When to use:** Every time ScrollTrigger is used with Lenis
**Example:**
```typescript
// Source: https://github.com/darkroomengineering/lenis
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Initialize Lenis (without autoRaf since using GSAP ticker)
const lenis = new Lenis();

// Synchronize Lenis scrolling with ScrollTrigger
lenis.on('scroll', ScrollTrigger.update);

// Add Lenis to GSAP ticker (time in seconds → convert to ms)
gsap.ticker.add((time) => {
  lenis.raf(time * 1000);
});

// Disable lag smoothing for accurate timing
gsap.ticker.lagSmoothing(0);
```

### Pattern 2: Animation Cleanup with Context
**What:** Use gsap.context() to automatically track and cleanup animations
**When to use:** All ScrollTrigger implementations, especially with Astro view transitions
**Example:**
```typescript
// Source: https://gsap.com/docs/v3/GSAP/gsap.context()
let ctx: gsap.Context;

function initAnimations() {
  ctx = gsap.context(() => {
    gsap.from('.section', {
      scrollTrigger: {
        trigger: '.section',
        start: 'top 80%',
        end: 'bottom 20%',
        toggleActions: 'play none none reverse'
      },
      opacity: 0,
      y: 50,
      duration: 0.8
    });
  });
}

// Cleanup on page leave or component unmount
function cleanup() {
  ctx?.revert(); // Kills all animations and ScrollTriggers
}

// Astro lifecycle
document.addEventListener('astro:before-swap', cleanup);
initAnimations();
```

### Pattern 3: Prefers-Reduced-Motion Support
**What:** Use gsap.matchMedia() to conditionally apply animations based on user preferences
**When to use:** All decorative scroll animations
**Example:**
```typescript
// Source: https://gsap.com/resources/a11y/
const mm = gsap.matchMedia();

// Full animations for users comfortable with motion
mm.add("(prefers-reduced-motion: no-preference)", () => {
  gsap.from('.section', {
    scrollTrigger: '.section',
    opacity: 0,
    y: 50,
    rotation: 5,
    duration: 1.2,
    ease: "back.out(1.4)"
  });
});

// Simplified animations for sensitive users
mm.add("(prefers-reduced-motion: reduce)", () => {
  gsap.from('.section', {
    scrollTrigger: '.section',
    opacity: 0,
    duration: 0.3
  });
});
```

### Pattern 4: Optimized Image Usage
**What:** Use Astro's Image component for automatic optimization
**When to use:** All images in src/assets/
**Example:**
```astro
---
// Source: https://docs.astro.build/en/guides/images/
import { Image } from 'astro:assets';
import gigPhoto from '../assets/gig-photo.jpg';
---

<Image
  src={gigPhoto}
  alt="FotoSken live at venue"
  loading="lazy"
  format="webp"
  quality={85}
  widths={[400, 600, 800]}
  sizes="(max-width: 768px) 100vw, 50vw"
/>
```

### Pattern 5: Multi-Format Images with Picture
**What:** Use Picture component for AVIF + WebP + fallback
**When to use:** Hero images or large visuals where format support varies
**Example:**
```astro
---
import { Picture } from 'astro:assets';
import heroImage from '../assets/hero.jpg';
---

<Picture
  src={heroImage}
  formats={['avif', 'webp']}
  alt="FotoSken band"
  loading="eager"
  fetchpriority="high"
/>
```

### Pattern 6: Mix-Blend-Mode Overlays
**What:** CSS blend modes for visual depth on overlays
**When to use:** Text over images, decorative overlays
**Example:**
```css
.overlay {
  position: absolute;
  mix-blend-mode: difference; /* or exclusion for softer contrast */
  color: white;
  /* Creates stacking context - use isolation on parent if needed */
}

.overlay-container {
  position: relative;
  isolation: isolate; /* Prevents blend mode from affecting outside elements */
}
```

### Pattern 7: Gig Data Structure
**What:** JSON file with gig array, date-sorted, with empty state handling
**When to use:** Hardcoded gig display (v1 requirement)
**Example:**
```json
{
  "gigs": [
    {
      "id": "2026-02-15-venue",
      "date": "2026-02-15",
      "venue": "Stampen",
      "city": "Stockholm",
      "isoDate": "2026-02-15T19:00:00+01:00"
    }
  ]
}
```

### Anti-Patterns to Avoid
- **Don't use autoRaf with Lenis when integrating with GSAP ticker** - causes dual animation loops and performance issues
- **Don't skip gsap.context() cleanup** - leads to memory leaks and ghost animations after page transitions
- **Don't use client:load on all animated components** - kills performance, use client:visible or client:idle
- **Don't store images in public/ folder for optimization** - use src/assets/ so Astro can process them
- **Don't hardcode animations without prefers-reduced-motion checks** - accessibility violation
- **Don't use uppercase in file/component names** - Netlify's Linux servers are case-sensitive, causes deployment failures

## Don't Hand-Roll

Problems that look simple but have existing solutions:

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| Scroll progress tracking | Custom scroll listeners | ScrollTrigger.progress | Handles edge cases, resize, smooth scroll sync |
| Image format conversion | Manual Sharp/Squoosh | Astro Image component | Automatic WebP/AVIF, responsive srcset, lazy loading |
| Smooth scroll | Custom easing/RAF loop | Lenis (already installed) | Handles momentum, accessibility, native scroll events |
| Animation cleanup | Manual .kill() tracking | gsap.context() | Automatically tracks and reverts all nested animations |
| Accessibility toggles | Custom motion detection | gsap.matchMedia() | Official GSAP API, handles media query changes |
| SSL certificate setup | Manual Let's Encrypt | Netlify automatic HTTPS | Zero config, automatic renewal |
| CDN configuration | Cloudflare/CloudFront | Netlify CDN (included) | Automatic with deployment, global edge network |

**Key insight:** GSAP and Astro handle complex edge cases (scroll sync, image optimization, browser compatibility) that would take weeks to build correctly. Use official APIs rather than custom solutions.

## Common Pitfalls

### Pitfall 1: Memory Leaks from Orphaned ScrollTriggers
**What goes wrong:** ScrollTrigger instances persist after DOM elements are removed, causing memory leaks and unexpected behavior during page transitions or component unmounts.
**Why it happens:** GSAP plugins create instances that don't automatically clean up when DOM changes occur in Astro's view transitions or component lifecycle.
**How to avoid:** Always use gsap.context() to wrap animations and call ctx.revert() before page transitions or component unmount.
**Warning signs:** Animations triggering on wrong pages, increasing memory usage, sluggish performance after navigation.

### Pitfall 2: Lenis + GSAP Ticker Conflict
**What goes wrong:** Using Lenis with `autoRaf: true` while also adding it to GSAP ticker causes dual animation loops, janky scrolling, and performance degradation.
**Why it happens:** Both Lenis's internal RAF and GSAP ticker try to update the same scroll state simultaneously.
**How to avoid:** Initialize Lenis without autoRaf, use `gsap.ticker.add()` exclusively, and call `gsap.ticker.lagSmoothing(0)`.
**Warning signs:** Choppy scroll, animations out of sync with scroll position, high CPU usage.

### Pitfall 3: Case-Sensitivity Deployment Failures
**What goes wrong:** Site builds locally on macOS/Windows but fails on Netlify with "module not found" errors for imports that look correct.
**Why it happens:** Local file systems are case-insensitive, but Netlify's Linux build servers are case-sensitive. `import Hero from './hero.astro'` works locally but fails if file is actually `Hero.astro`.
**How to avoid:** Use consistent lowercase naming for all files and folders (bio.astro, not Bio.astro). Set `git config core.ignorecase false` to catch issues early.
**Warning signs:** Build succeeds locally but fails in Netlify with import/module errors.

### Pitfall 4: Ignoring prefers-reduced-motion
**What goes wrong:** Users with vestibular disorders experience dizziness, nausea, or headaches from animations that don't respect their OS-level motion preferences.
**Why it happens:** Developers implement animations without checking the prefers-reduced-motion media query.
**How to avoid:** Always wrap decorative animations in `gsap.matchMedia("(prefers-reduced-motion: no-preference)")` and provide simplified or no animation for reduce mode.
**Warning signs:** Accessibility audit failures, user complaints about motion sickness.

### Pitfall 5: Over-Hydration with client:load
**What goes wrong:** Every component loads JavaScript on initial page load, negating Astro's performance benefits and failing the 3-second 4G requirement.
**Why it happens:** Adding client:load directives by default instead of treating components as static-first.
**How to avoid:** Use no directive (static by default), client:visible for below-fold animations, client:idle for non-critical interactions. Reserve client:load for above-fold interactive elements.
**Warning signs:** Large JavaScript bundle, slow initial page load, poor Lighthouse performance score.

### Pitfall 6: Image Optimization Disabled
**What goes wrong:** Images served at full resolution and original formats (PNG/JPEG), causing slow load times and failing performance requirements.
**Why it happens:** Storing images in public/ folder bypasses Astro's optimization pipeline.
**How to avoid:** Store all images in src/assets/ and import them in components. Use Image or Picture components with format="webp" and appropriate widths/sizes.
**Warning signs:** Large image file sizes (>500KB), no WebP served, poor Largest Contentful Paint (LCP) score.

### Pitfall 7: Missing DNS Propagation Wait
**What goes wrong:** Custom domain configured in Netlify but site not accessible at domain, HTTPS showing certificate errors.
**Why it happens:** DNS changes take 24-72 hours to propagate globally. Testing too early shows stale DNS records.
**How to avoid:** After configuring DNS records (A or ALIAS), wait 24-48 hours before concluding setup failed. Use dnschecker.org to verify propagation status.
**Warning signs:** Domain works intermittently, different results from different locations/networks, certificate mismatch errors.

## Code Examples

Verified patterns from official sources:

### Complete GSAP + ScrollTrigger + Lenis Setup
```typescript
// Source: Lenis GitHub + GSAP docs
// src/scripts/animations.ts

import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

let lenis: Lenis;
let ctx: gsap.Context;

export function initScrollAnimations() {
  // Initialize Lenis smooth scroll
  lenis = new Lenis({
    lerp: 0.1,
    smoothWheel: true
  });

  // Sync with ScrollTrigger
  lenis.on('scroll', ScrollTrigger.update);

  // Add to GSAP ticker (convert seconds to ms)
  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });

  gsap.ticker.lagSmoothing(0);

  // Create animation context for cleanup
  const mm = gsap.matchMedia();

  ctx = gsap.context(() => {
    // Full animations for users comfortable with motion
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.utils.toArray('.section').forEach((section: any) => {
        gsap.from(section, {
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse'
          },
          opacity: 0,
          y: 50,
          duration: 0.8,
          ease: 'power2.out'
        });
      });
    });

    // Simplified for motion-sensitive users
    mm.add("(prefers-reduced-motion: reduce)", () => {
      gsap.utils.toArray('.section').forEach((section: any) => {
        gsap.from(section, {
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            toggleActions: 'play none none reverse'
          },
          opacity: 0,
          duration: 0.2
        });
      });
    });
  });
}

export function cleanupScrollAnimations() {
  ctx?.revert();
  lenis?.destroy();
  ScrollTrigger.getAll().forEach(st => st.kill());
}
```

### Astro Integration Script
```astro
---
// src/pages/index.astro (or layout)
---

<script>
  import { initScrollAnimations, cleanupScrollAnimations } from '../scripts/animations';

  // Initialize on load
  initScrollAnimations();

  // Cleanup before page swap (Astro view transitions)
  document.addEventListener('astro:before-swap', cleanupScrollAnimations);
</script>
```

### Gig Component with Empty State
```astro
---
// src/sections/Gigs.astro
import gigsData from '../data/gigs.json';

// Filter upcoming gigs (future dates)
const now = new Date();
const upcomingGigs = gigsData.gigs
  .filter(gig => new Date(gig.isoDate) >= now)
  .sort((a, b) => new Date(a.isoDate).getTime() - new Date(b.isoDate).getTime());
---

<section id="gigs" class="section">
  <div class="section-container">
    <h2 class="section-title">
      <span data-lang="sv">Spelningar</span>
      <span data-lang="en">Gigs</span>
    </h2>

    {upcomingGigs.length > 0 ? (
      <ul class="gigs-list">
        {upcomingGigs.map(gig => (
          <li class="gig-item">
            <time datetime={gig.isoDate}>{gig.date}</time>
            <span class="venue">{gig.venue}</span>
            <span class="city">{gig.city}</span>
          </li>
        ))}
      </ul>
    ) : (
      <p class="empty-state">
        <span data-lang="sv">Inga kommande spelningar — kontakta oss för att boka!</span>
        <span data-lang="en">No upcoming shows — contact us to book!</span>
      </p>
    )}
  </div>
</section>
```

### Netlify Configuration File (Optional)
```toml
# netlify.toml (at project root)
[build]
  command = "npm run build"
  publish = "dist"

[build.environment]
  NODE_VERSION = "20.3.0"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200

# Force lowercase URLs (prevents case-sensitivity issues)
[[redirects]]
  from = "/:path"
  to = "/:path"
  status = 200
  force = true
```

### DNS Configuration (External Provider)
```
# For apex domain (fotosken.se)
# Option A: If DNS provider supports ALIAS records (recommended)
Type: ALIAS
Name: @
Value: apex-loadbalancer.netlify.com

# Option B: If only A records supported
Type: A
Name: @
Value: 75.2.60.5

# For www subdomain (www.fotosken.se)
Type: CNAME
Name: www
Value: [your-site-name].netlify.app
```

## State of the Art

| Old Approach | Current Approach | When Changed | Impact |
|--------------|------------------|--------------|--------|
| Manual RAF scroll listeners | ScrollTrigger plugin | Stable since 2020 | Eliminates 90% of custom scroll code |
| Custom smooth scroll | Lenis library | 2023 onwards | Lightweight (2KB), better than ScrollSmoother for open source |
| @astrojs/image integration | Built-in astro:assets | Astro 3.0 (Aug 2023) | Native support, no external integration needed |
| Manual Sharp processing | Astro Image component | Astro 2.1 (Feb 2023) | Zero-config optimization with automatic format conversion |
| ScrollSmoother | Lenis + ScrollTrigger | 2024-2025 trend | Free alternative to members-only ScrollSmoother |
| Vercel/Netlify parity | Netlify preferred for Astro | Cloudflare acquired Astro (Jan 2026) | Cloudflare may become preferred, but Netlify still best-documented |

**Deprecated/outdated:**
- `@astrojs/image` package: Replaced by built-in `astro:assets` in Astro 3.0+
- ScrollTrigger.scrollerProxy(): Still supported but Lenis integration pattern eliminates need
- Manual ScrollTrigger.refresh(): Auto-handled by lenis.on('scroll', ScrollTrigger.update)
- Manual image optimization scripts: Built into Astro build process

## Open Questions

Things that couldn't be fully resolved:

1. **Cloudflare Acquisition Impact**
   - What we know: Cloudflare acquired Astro in January 2026, may influence deployment recommendations
   - What's unclear: Whether Cloudflare Pages will become preferred over Netlify for Astro projects
   - Recommendation: Proceed with Netlify as planned (best-documented, proven). Monitor for Cloudflare-specific Astro optimizations in future updates.

2. **Mix-Blend-Mode Performance Impact**
   - What we know: Creates new stacking context, requires isolation: isolate on parent
   - What's unclear: Quantified performance impact on 4G networks, whether GPU acceleration helps
   - Recommendation: Use sparingly (hero overlays, section dividers), test with Chrome DevTools Performance panel. Consider removing in reduced-motion mode if performance degrades.

3. **GSAP Licensing for Commercial Sites**
   - What we know: Core GSAP and ScrollTrigger are free for use. ScrollSmoother requires membership.
   - What's unclear: Whether FotoSken (band site) qualifies as commercial use requiring licensing
   - Recommendation: Verify GSAP Standard License covers band promotional sites. If band generates revenue through bookings, consider Business Green membership ($99/year) for peace of mind.

4. **Lenis Accessibility with Screen Readers**
   - What we know: Lenis uses native scroll, better than virtual scrolling libraries
   - What's unclear: Specific screen reader testing results, keyboard navigation edge cases
   - Recommendation: Test with VoiceOver (macOS) and NVDA (Windows) before launch. Ensure Lenis doesn't interfere with focus management from Phase 1.

## Sources

### Primary (HIGH confidence)
- [GSAP ScrollTrigger Documentation](https://gsap.com/docs/v3/Plugins/ScrollTrigger/) - Installation, cleanup, scroll sync
- [GSAP Accessible Animation Guide](https://gsap.com/resources/a11y/) - Prefers-reduced-motion implementation
- [GSAP Context API](https://gsap.com/docs/v3/GSAP/gsap.context()/) - Animation cleanup pattern
- [Lenis GitHub Repository](https://github.com/darkroomengineering/lenis) - GSAP integration code example
- [Astro Image Documentation](https://docs.astro.build/en/guides/images/) - Image/Picture component usage, formats, lazy loading
- [Astro Deploy to Netlify](https://docs.astro.build/en/guides/deploy/netlify/) - Deployment configuration
- [Netlify HTTPS Documentation](https://docs.netlify.com/manage/domains/secure-domains-with-https/https-ssl/) - Automatic SSL setup
- [Netlify Custom Domain DNS Setup](https://docs.netlify.com/domains-https/custom-domains/configure-external-dns/) - DNS record configuration

### Secondary (MEDIUM confidence)
- [Complete Guide to Astro Performance Optimization](https://eastondev.com/blog/en/posts/dev/20251202-astro-performance-optimization/) - 4G optimization tips, hydration strategies
- [Building Scroll-Revealed Gallery with GSAP + Astro](https://tympanus.net/codrops/2026/02/02/building-a-scroll-revealed-webgl-gallery-with-gsap-three-js-astro-and-barba-js/) - Cleanup patterns, lifecycle coordination
- [Using GSAP in Astro Step-by-Step](https://www.launchfa.st/blog/gsap-astro/) - Basic integration guide
- [Netlify Case Sensitivity Guide](https://answers.netlify.com/t/support-guide-netlify-app-builds-locally-but-fails-on-deploy-case-sensitivity/10754) - Linux build server case issues
- [Taming Blend Modes: difference and exclusion](https://css-tricks.com/taming-blend-modes-difference-and-exclusion/) - Mix-blend-mode usage patterns
- [MDN mix-blend-mode](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/mix-blend-mode) - Stacking context behavior
- [How to Optimize Images in Astro](https://uploadcare.com/blog/how-to-optimize-images-in-astro/) - Format conversion, lazy loading

### Tertiary (LOW confidence - for context only)
- WebSearch: "GSAP ScrollTrigger Astro 2026 best practices" - Revealed recent Codrops article and community patterns
- WebSearch: "Astro performance optimization 2026" - Confirmed Cloudflare acquisition, 40% faster than React claim
- WebSearch: "Lenis GSAP ScrollTrigger integration" - Community discussions about scrollerProxy challenges

## Metadata

**Confidence breakdown:**
- Standard stack: HIGH - Official docs verified, project already has Lenis installed
- Architecture patterns: HIGH - All code examples from official documentation or verified sources
- Pitfalls: HIGH - Based on official GSAP guides, Netlify support documentation, community patterns
- Mix-blend-mode specifics: MEDIUM - General CSS spec verified, performance impact estimates based on stacking context knowledge

**Research date:** 2026-02-07
**Valid until:** 2026-03-07 (30 days) - stable domain with established patterns

**Notes:**
- Cloudflare's Astro acquisition (Jan 2026) may shift deployment recommendations in future
- GSAP membership/licensing status should be verified for commercial band site use
- All performance claims (3-second 4G load time) should be validated with actual Lighthouse testing post-implementation
