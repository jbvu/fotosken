# Pitfalls Research

**Domain:** Band/Artist Single-Page Website
**Researched:** 2026-02-05
**Confidence:** MEDIUM

## Critical Pitfalls

### Pitfall 1: Using 100vh for Full-Viewport Hero on Mobile

**What goes wrong:**
The hero section appears cut off on mobile browsers. Users can't see the full hero content or the call-to-action because mobile browser address bars create a viewport height mismatch. Setting `height: 100vh` uses the maximum possible viewport height (when browser UI is hidden), meaning content gets obscured by the visible address bar on page load.

**Why it happens:**
Mobile browsers like Chrome and Safari have dynamic address bars that hide on scroll to maximize screen real estate. The viewport height changes as users scroll, but `100vh` is calculated based on the hidden-UI state, not the initial visible state.

**How to avoid:**
Use the new CSS viewport units `100svh` (small viewport height) instead of `100vh` for full-screen hero sections. The `svh` unit represents viewport height when the address bar is expanded, ensuring content is fully visible on load. Include `100vh` as a fallback for older browsers.

```css
.hero {
  height: 100vh; /* Fallback */
  height: 100svh; /* Modern browsers - address bar visible */
}
```

**Warning signs:**
- Testing only on desktop browsers
- Users reporting "can't see the button" on mobile
- Bottom of hero section cut off in mobile screenshots

**Phase to address:**
Phase 1: Design/Layout Foundation - Set viewport units correctly from the start to avoid rework.

---

### Pitfall 2: Image-Heavy Page Without Optimization Strategy

**What goes wrong:**
The page takes 8-15 seconds to load on mobile, causing 46% of visitors to leave before seeing anything. Unoptimized high-resolution images (2-5MB each) for band photos and album art create massive initial page loads. Core Web Vitals fail catastrophically: LCP (Largest Contentful Paint) exceeds 4 seconds, CLS (Cumulative Layout Shift) scores above 0.25.

**Why it happens:**
Photographers and designers deliver high-res images (4000x3000px+) optimized for print, not web. Developers drop them into the site without resizing, compressing, or converting to modern formats. Single-page architecture loads all images at once instead of progressively.

**How to avoid:**
1. **Resize images to actual display dimensions** - Hero at 1920px wide max, thumbnails at actual size
2. **Convert to modern formats** - Use WebP or AVIF (70% smaller than JPEG)
3. **Implement lazy loading** - `loading="lazy"` for all below-the-fold images
4. **Set explicit dimensions** - Prevent CLS by defining width/height attributes
5. **Use responsive images** - `<picture>` element with multiple sizes for different viewports

```html
<img
  src="band-hero.webp"
  alt="Fotosken live performance"
  width="1920"
  height="1080"
  loading="eager" <!-- Hero image loads immediately -->
/>

<img
  src="band-member.webp"
  alt="Band member portrait"
  width="800"
  height="600"
  loading="lazy" <!-- Below fold loads on scroll -->
/>
```

**Warning signs:**
- PageSpeed Insights score below 50
- Images over 500KB in Network tab
- LCP above 2.5 seconds
- Multiple layout shifts as images load

**Phase to address:**
Phase 2: Content Integration - Establish image pipeline before adding photos. Create build script or manual process for optimization.

---

### Pitfall 3: Smooth Scroll Breaking Accessibility for Keyboard Users

**What goes wrong:**
Screen reader and keyboard-only users can't navigate the page. When tabbing to anchor links (Bio, Music, Gigs sections), focus jumps to the wrong element or gets lost entirely. The smooth scroll animation works visually but fails to move keyboard focus to the target section, creating the sensation of lag and uncontrolled motion for keyboard users.

**Why it happens:**
CSS `scroll-behavior: smooth` or JavaScript smooth scroll libraries only animate the scroll position—they don't manage keyboard focus. Additionally, smooth scrolling can trigger motion sickness for users with vestibular disorders.

**How to avoid:**
1. **Respect user preferences** - Check `prefers-reduced-motion` media query
2. **Manage focus explicitly** - Use JavaScript to move focus to target element after scroll
3. **Make targets keyboard-focusable** - Add `tabindex="-1"` to section elements

```css
/* Respect user motion preferences */
@media (prefers-reduced-motion: no-preference) {
  html {
    scroll-behavior: smooth;
  }
}
```

```javascript
// After smooth scroll completes, move focus
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.setAttribute('tabindex', '-1');
      target.focus();
    }
  });
});
```

**Warning signs:**
- Testing only with mouse/trackpad
- Skip-navigation links not working with keyboard
- Users report "can't use Tab key to navigate"
- Smooth scroll feels laggy or disorienting

**Phase to address:**
Phase 1: Design/Layout Foundation - Implement accessible smooth scroll from the start, before navigation patterns are established.

---

### Pitfall 4: Spotify Embed Performance Degradation

**What goes wrong:**
The Spotify embed takes 3-5 seconds to load, blocking the rest of the page. Sometimes embeds fail entirely with timeout errors (503/504 status codes) or only play 30-second previews instead of full tracks. The iframe adds 500KB+ to page weight and makes 15+ network requests.

**Why it happens:**
Spotify embeds are heavy third-party iframes dependent on Spotify's servers. Network issues, server timeouts, and iframe misconfigurations cause frequent failures. The `allow="encrypted-media"` attribute is critical—removing it breaks full playback. Loading embeds eagerly on page load delays First Contentful Paint.

**How to avoid:**
1. **Lazy load the embed** - Don't load iframe until user scrolls to Music section
2. **Use facade pattern** - Show static placeholder (album art + play button), load real embed on click
3. **Verify iframe attributes** - Never modify auto-generated embed code, especially `allow` attribute
4. **Handle failures gracefully** - Provide fallback link to Spotify if embed fails

```html
<!-- Facade approach: lightweight placeholder -->
<div class="spotify-placeholder" data-spotify-uri="spotify:track:xxxxx">
  <img src="album-art.webp" alt="Album cover">
  <button>Play on Spotify</button>
</div>

<!-- Real embed loaded on click via JavaScript -->
```

**Warning signs:**
- Music section feels slow or janky
- Console errors about iframe permissions
- Embed shows "Preview" label instead of full playback
- PageSpeed Insights flags "Eliminate render-blocking resources"

**Phase to address:**
Phase 3: Music Integration - Implement facade pattern and lazy loading before embedding Spotify. Test embed configuration thoroughly.

---

### Pitfall 5: Language Switcher Using Flags Instead of Language Names

**What goes wrong:**
Swedish and international visitors can't identify which language they're switching to. Using a Swedish flag 🇸🇪 and UK/US flag 🇬🇧 creates confusion because flags represent nations, not languages. Screen readers announce flags as images without meaningful text, making the switcher unusable for visually impaired users.

**Why it happens:**
Flags are visually appealing and seem intuitive, but they conflate nation and language. Many languages are spoken across multiple countries, and many countries have multiple official languages. Developers assume visual recognition without considering accessibility.

**How to avoid:**
1. **Use language names in target language** - "Svenska" and "English", not "Swedish" and "English"
2. **Never use flags alone** - If using flags decoratively, include text labels
3. **Make labels readable regardless of current language** - Don't assume user can read the current page language
4. **Preserve scroll position** - Switching language shouldn't jump user back to top

```html
<!-- Good: Text in destination language -->
<nav aria-label="Language switcher">
  <button onclick="switchLang('sv')" lang="sv">Svenska</button>
  <button onclick="switchLang('en')" lang="en">English</button>
</nav>

<!-- Bad: Flags without text -->
<button>🇸🇪</button>
<button>🇬🇧</button>
```

**Warning signs:**
- Using flag emojis or flag icons
- Language switcher fails automated accessibility scans
- International users asking "which language is which?"
- Screen reader announces "image" instead of language name

**Phase to address:**
Phase 2: Content Integration (Bilingual Setup) - Design language switcher UI with text labels from the beginning.

---

### Pitfall 6: Dark Design Failing WCAG Contrast Requirements

**What goes wrong:**
Text is difficult or impossible to read for users with low vision, dyslexia, or astigmatism. Dark gray text (#666) on dark background (#121212) creates contrast ratio of 2.5:1, failing WCAG AA requirement of 4.5:1. Pure black (#000) background with pure white (#FFF) text creates harsh contrast that causes eye strain and visual fatigue.

**Why it happens:**
Designers prioritize aesthetic "gritty, minimalist" look over readability. Pure black feels edgy but is too harsh. Subtle gray looks sophisticated but fails accessibility. Rushed dark mode implementations skip contrast validation.

**How to avoid:**
1. **Test all color combinations** - Use WebAIM Contrast Checker for every text/background pair
2. **Use off-black and off-white** - #121212 background with #E0E0E0 text is gentler than pure values
3. **Meet WCAG AA minimum** - 4.5:1 for normal text, 3:1 for large text (18pt+)
4. **Consider AAA for body text** - 7:1 ratio for critical content improves readability
5. **Don't rely on dark mode toggle** - WCAG doesn't allow "accessible in dark mode" exception

```css
/* Good: Passes WCAG AA */
:root {
  --bg-dark: #121212;      /* Off-black, not pure black */
  --text-light: #E0E0E0;   /* Off-white, not pure white */
  --accent: #FF6B35;       /* High contrast for CTAs */
}

/* Bad: Fails contrast requirements */
.bad-example {
  background: #000;        /* Pure black - too harsh */
  color: #666;             /* Gray - too low contrast */
}
```

**Warning signs:**
- Squinting to read text in design mockups
- WebAIM Contrast Checker shows red warnings
- Text feels "hard to read" but you can't explain why
- Automated accessibility scanners flag contrast issues

**Phase to address:**
Phase 1: Design/Layout Foundation - Validate color palette before implementing any styles. Test with WebAIM Contrast Checker during design phase.

---

### Pitfall 7: Single-Page Site Destroying SEO Potential

**What goes wrong:**
The band website doesn't appear in Google results for "Uppsala metal bands" or "Swedish rock bands 2026" despite having all that content. Single-page architecture prevents creating unique page titles, meta descriptions, and URLs for each section (Bio, Music, Gigs). Search engines can't index individual "pages" effectively, and social media previews show the same generic card regardless of which section is shared.

**Why it happens:**
Single-page sites have one URL, one `<title>`, one `<meta description>`. Google can index content within sections, but ranking is diluted because everything competes under one page. No ability to target different keywords per section or create semantic URL structure like `/music` or `/gigs`.

**How to avoid:**
1. **Use semantic HTML5 sections** - `<section id="music">` with proper headings
2. **Implement schema.org markup** - MusicGroup schema for band info, Event schema for gigs
3. **Optimize the single page title** - Include band name, genre, location: "Fotosken | Metal Band from Uppsala, Sweden"
4. **Add meaningful meta description** - Summarize all sections in 155 characters
5. **Consider hybrid approach** - Single-page UX with dedicated routes using History API

```html
<!-- Good: Semantic structure + schema -->
<section id="music" itemscope itemtype="https://schema.org/MusicGroup">
  <h2>Music</h2>
  <meta itemprop="name" content="Fotosken">
  <meta itemprop="genre" content="Metal">
</section>

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "MusicGroup",
  "name": "Fotosken",
  "genre": "Metal",
  "foundingLocation": "Uppsala, Sweden"
}
</script>
```

**Warning signs:**
- Band name doesn't appear on Google first page
- Site doesn't rank for obvious keywords
- Social media shares show generic preview
- Google Search Console shows poor indexing

**Phase to address:**
Phase 1: Design/Layout Foundation - Plan semantic HTML structure and schema markup from the start. Optimize meta tags before launch.

---

### Pitfall 8: Netlify Build Failing Due to Case-Sensitive File Paths

**What goes wrong:**
The site builds perfectly on Mac/Windows local development but fails on Netlify with cryptic errors like "Module not found" or "File not found." Code references `heroImage.jpg` but the actual file is named `HeroImage.jpg`. The build exits with status code 128 or file loading errors.

**Why it happens:**
macOS and Windows file systems are case-insensitive by default (`heroImage.jpg` and `HeroImage.jpg` are treated as the same file). Netlify's Linux build environment is case-sensitive—these are different files. Developers don't notice the mismatch locally.

**How to avoid:**
1. **Establish naming convention** - All lowercase with hyphens: `hero-image.jpg`
2. **Match case exactly** - If file is `HeroImage.jpg`, reference it exactly as `HeroImage.jpg`
3. **Test build locally first** - Run build script before pushing to ensure it works
4. **Check build logs carefully** - Netlify logs often show the exact file path mismatch
5. **Watch for package version mismatches** - Ensure `package.json` versions match local environment

```bash
# Good: Consistent lowercase naming
images/
  hero-image.webp
  band-members.webp
  gig-photo-1.webp

# Bad: Inconsistent casing
images/
  HeroImage.webp
  Band-Members.webp
  gig_Photo_1.webp
```

**Warning signs:**
- "Works on my machine" but fails on Netlify
- Build errors mentioning file paths
- Exit code 128 (repository permissions) or file not found errors
- Builds fail after renaming files

**Phase to address:**
Phase 0: Project Setup - Establish file naming conventions in project documentation. Configure linter to flag case inconsistencies.

---

## Technical Debt Patterns

Shortcuts that seem reasonable but create long-term problems.

| Shortcut | Immediate Benefit | Long-term Cost | When Acceptable |
|----------|-------------------|----------------|-----------------|
| Hardcoding gig dates in HTML | Fast to implement, no database needed | Manual updates required, dates get stale, no automation | MVP only - plan migration to JSON/CMS by v1.0 |
| Using unoptimized original photos | Looks amazing in preview, easy workflow | 10+ second load times, terrible Core Web Vitals, high bounce rate | Never - optimize before adding |
| Inline CSS in HTML | Quick styling changes, no build step | Unmaintainable, no caching, bloated HTML | Never for production |
| Skip i18n library, use manual show/hide | Simple for 2 languages, no dependencies | Becomes unmaintainable with content growth, error-prone | Acceptable if <10 translatable strings |
| Google Fonts via CDN link | Easy to add, one line of code | External dependency, GDPR concerns, slower than self-hosted | MVP only - self-host for production |
| Pure CSS smooth scroll (no JS focus management) | One line of CSS, works for mouse users | Breaks keyboard navigation, fails accessibility | Never - always manage focus |

## Integration Gotchas

Common mistakes when connecting to external services.

| Integration | Common Mistake | Correct Approach |
|-------------|----------------|------------------|
| Spotify Embed | Modifying auto-generated iframe code, removing `allow="encrypted-media"` | Never touch iframe attributes, use facade pattern for performance |
| Netlify Deploy | Assuming builds match local environment | Verify Node version, test build script locally, check case-sensitive paths |
| Custom Domain (fotosken.se) | Forgetting to configure DNS after deploy | Add DNS records in domain registrar, verify in Netlify dashboard, allow 24-48h propagation |
| Google Fonts | Loading 6+ font weights/styles | Load only weights actually used (regular + bold max), consider variable fonts |
| Social Media Embeds | Embedding Instagram/Facebook iframes | Use static images linking to profiles - lighter and more reliable |

## Performance Traps

Patterns that work at small scale but fail as usage grows.

| Trap | Symptoms | Prevention | When It Breaks |
|------|----------|------------|----------------|
| Loading all images eagerly | Fine with 5 images, page loads instantly | Use lazy loading for below-fold images, optimize all images | 10+ images, load time exceeds 3 seconds |
| No image srcset/responsive images | Desktop looks great, mobile seems okay | Implement `<picture>` with multiple sizes for mobile/tablet/desktop | Mobile users waste bandwidth on oversized images |
| Embedding multiple Spotify players | One embed works fine | Limit to one primary embed, link to Spotify for full discography | 2+ embeds add 1+ second load time each |
| Synchronous font loading | Looks fine initially | Use `font-display: swap` to show text before fonts load | Custom fonts delay text visibility 2+ seconds |
| CSS animations on scroll | Smooth and performant with a few elements | Use `will-change` sparingly, prefer `transform` over `top/left` | 5+ simultaneous animations cause jank |

## Security Mistakes

Domain-specific security issues beyond general web security.

| Mistake | Risk | Prevention |
|---------|------|------------|
| Exposing email addresses in mailto links | Email harvesting by bots, spam increase | Use contact form or obfuscate email (JS-based reveal) |
| Hotlinking to external images | Images disappear if source changes URL, external tracking | Self-host all critical images, use CDN for own content |
| Loading scripts from untrusted CDNs | Supply chain attacks, tracking without consent | Self-host libraries, use SRI (Subresource Integrity) hashes |
| No HTTPS enforcement on Netlify | Mixed content warnings, SEO penalty | Netlify provides free SSL - always enable HTTPS redirect |
| Embedding third-party widgets without review | Unknown trackers, GDPR violations, performance impact | Audit all third-party scripts, minimize external dependencies |

## UX Pitfalls

Common user experience mistakes in this domain.

| Pitfall | User Impact | Better Approach |
|---------|-------------|-----------------|
| Auto-playing music on page load | Jarring, annoying, accessibility nightmare | Never auto-play - require user interaction to start playback |
| Gigs section with past dates | Looks abandoned, suggests band is inactive | Show only upcoming dates, link to archive or hide section if no future gigs |
| Contact form without validation | Users submit empty forms, no feedback on errors | Client-side validation + clear error messages |
| Long smooth scroll distances | Disorienting, causes motion sickness, wastes time | Limit scroll animation duration (500ms max), respect `prefers-reduced-motion` |
| Language switcher reloading entire page | Jarring, loses scroll position, feels broken | JavaScript-based swap, preserve scroll position and state |
| Mobile navigation hidden in hamburger | Extra tap required, reduced discoverability | Consider showing section links on mobile, minimize hamburger reliance |
| No loading states for Spotify embed | User sees blank space, unclear if it's broken | Show skeleton loader or album art placeholder while embed loads |

## "Looks Done But Isn't" Checklist

Things that appear complete but are missing critical pieces.

- [ ] **Images added:** Often missing width/height attributes - verify CLS score < 0.1
- [ ] **Smooth scroll working:** Often missing focus management - verify keyboard navigation with Tab key
- [ ] **Language switcher functional:** Often missing scroll position preservation - verify user stays on same section after switch
- [ ] **Spotify embed playing:** Often only playing 30-second preview - verify full playback, check `allow` attribute
- [ ] **Dark design looks great:** Often failing contrast requirements - verify all text passes WebAIM 4.5:1 minimum
- [ ] **Site deployed to Netlify:** Often missing custom domain configuration - verify fotosken.se DNS, not just netlify.app subdomain
- [ ] **Mobile looks good:** Often using 100vh causing cut-off hero - verify full visibility on iOS Safari and Chrome Android
- [ ] **SEO metadata added:** Often using defaults - verify unique title, description, Open Graph tags for social sharing
- [ ] **Accessibility tested:** Often only tested with mouse - verify keyboard navigation, screen reader announcements, focus indicators

## Recovery Strategies

When pitfalls occur despite prevention, how to recover.

| Pitfall | Recovery Cost | Recovery Steps |
|---------|---------------|----------------|
| 100vh hero cut-off on mobile | LOW | Replace `100vh` with `100svh`, add fallback, test on mobile devices |
| Images not optimized | MEDIUM | Batch process all images through image optimizer, update HTML with dimensions, implement lazy loading |
| Smooth scroll breaks keyboard nav | LOW | Add JavaScript focus management function, test with keyboard only |
| Spotify embed failing/slow | LOW | Implement facade pattern, lazy load iframe, verify `allow` attribute intact |
| Language switcher uses flags | LOW | Replace with text labels ("Svenska"/"English"), add `lang` attributes, test with screen reader |
| Dark design fails contrast | MEDIUM | Audit all color combinations with WebAIM, adjust palette, retest entire site |
| Single-page SEO poor | MEDIUM | Add schema.org markup, optimize meta tags, consider adding sub-routes with History API |
| Netlify build failing | LOW | Check build logs for exact error, match file case, verify Node version, test build locally |
| Site loads slowly (poor Core Web Vitals) | HIGH | Full performance audit, optimize images, lazy load embeds, minimize JavaScript, implement caching |

## Pitfall-to-Phase Mapping

How roadmap phases should address these pitfalls.

| Pitfall | Prevention Phase | Verification |
|---------|------------------|--------------|
| 100vh mobile viewport issue | Phase 1: Layout Foundation | Test hero section on iOS Safari and Chrome Android, verify no content cut-off |
| Unoptimized images | Phase 2: Content Integration | Run PageSpeed Insights, verify LCP < 2.5s, all images have width/height |
| Smooth scroll accessibility | Phase 1: Layout Foundation | Navigate entire site with keyboard only, verify focus moves correctly |
| Spotify embed performance | Phase 3: Music Integration | Measure embed load time, verify facade pattern working, test full playback |
| Language switcher UX | Phase 2: Bilingual Setup | Test with screen reader, verify text labels in destination language |
| Dark design contrast | Phase 1: Layout Foundation | Run automated accessibility scan, manually check all text with WebAIM Contrast Checker |
| Single-page SEO weakness | Phase 1: Layout Foundation | Verify schema.org markup, check meta tags, test social media preview |
| Netlify build failures | Phase 0: Project Setup | Test build locally before first deploy, verify case-sensitive file paths |
| Overall performance issues | Phase 4: Polish & Performance | Run Lighthouse audit, verify Core Web Vitals pass, test on 3G network |

## Sources

**Band Website Design Pitfalls:**
- [21 Dos and Don'ts of Band Website Design - Flypaper](https://flypaper.soundfly.com/hustle/21-dos-donts-band-website-design/)
- [21 dos and don'ts of band website design - Bandzoogle](https://bandzoogle.com/blog/21-dos-and-don-ts-of-band-website-design)
- [Band Websites: Common Mistakes Made Using WordPress](https://wideinfo.org/band-websites-common-band-website-mistakes-made-using-wordpress/)

**Image Performance & Optimization:**
- [How to Optimize Website Images: Complete 2026 Guide - Request Metrics](https://requestmetrics.com/web-performance/high-performance-images/)
- [Best image sizes for websites in 2026](https://www.foregroundweb.com/image-size/)
- [6 proven ways to speed up image-heavy websites - Uploadcare](https://uploadcare.com/blog/6-proven-techniques-to-load-an-image-heavy-website-faster/)

**Spotify Embed Issues:**
- [Spotify Embeds Documentation](https://developer.spotify.com/documentation/embeds)
- [Spotify Embeds Troubleshooting](https://developer.spotify.com/documentation/embeds/tutorials/troubleshooting)
- [BUG: Spotify Embed iframe playback blocked - Spotify Community](https://community.spotify.com/t5/Spotify-for-Developers/BUG-Spotify-Embed-iframe-playback-suddenly-blocked-was-working/td-p/6931733)

**Bilingual/i18n Implementation:**
- [Internationalization And Localization For Static Sites - Smashing Magazine](https://www.smashingmagazine.com/2020/11/internationalization-localization-static-sites/)
- [Designing A Perfect Language Selector UX - Smashing Magazine](https://www.smashingmagazine.com/2022/05/designing-better-language-selector/)
- [The elusive perfect language switcher - DEV Community](https://dev.to/fastly/the-elusive-perfect-language-switcher-2mp9)

**Smooth Scroll Accessibility:**
- [The Impact of Smooth Scrolling on Accessibility](https://theadminbar.com/accessibility-weekly/watch-out-for-smooth-scroll/)
- [Smooth Scrolling and Accessibility - CSS-Tricks](https://css-tricks.com/smooth-scrolling-accessibility/)
- [Smooth Scroll and Long Home Pages Accessibility](https://www.davidmacd.com/blog/smooth-scroll-long-pages.html)

**Mobile Viewport (100vh) Issues:**
- [Understanding Mobile Viewport Units: svh, lvh, and dvh - Medium](https://medium.com/@tharunbalaji110/understanding-mobile-viewport-units-a-complete-guide-to-svh-lvh-and-dvh-0c905d96e21a)
- [Don't use 100vh for mobile responsive - DEV Community](https://dev.to/nirazanbasnet/dont-use-100vh-for-mobile-responsive-3o97)
- [Fix mobile viewport 100vh bug - Medium](https://medium.com/@alekswebnet/fix-mobile-100vh-bug-in-one-line-of-css-dynamic-viewport-units-in-action-102231e2ed56)

**Dark Design & Contrast Accessibility:**
- [Why Dark Mode Design Converts Better: 2026 Guide](https://www.digitalsilk.com/digital-trends/dark-mode-design-guide/)
- [Dark Mode: Best Practices for Accessibility - DubBot](https://dubbot.com/dubblog/2023/dark-mode-a11y.html)
- [WebAIM: Contrast and Color Accessibility](https://webaim.org/articles/contrast/)
- [Designing Accessible Dark Mode - Medium](https://medium.com/@design.ebuniged/designing-accessible-dark-mode-a-wcag-compliant-interface-redesign-0e0225833aa4)

**SEO for Band/Artist Websites:**
- [SEO For Artist Websites: A Super Simple Guide 2026](https://chriswilsonstudio.com/seo-for-artist-websites/)
- [10 SEO tips for musicians - Bandzoogle](https://bandzoogle.com/blog/10-seo-tips-for-musicians)
- [SEO for Musicians: Tips from Working with a Recording Artist](https://ethanlazuk.com/blog/seo-for-musicians/)

**Netlify Deployment Issues:**
- [Build troubleshooting tips - Netlify Docs](https://docs.netlify.com/build/configure-builds/troubleshooting-tips/)
- [Netlify Deployment Build Failure - Complete Solution - Medium](https://medium.com/@Harshit_Raj_14/netlify-deployment-build-failure-complete-solution-fb8c4bcb1a3a)
- [Fix a failed deploy - Netlify Docs](https://docs.netlify.com/resources/troubleshooting/fix-a-failed-deploy/)

**Core Web Vitals & CLS:**
- [Optimize Cumulative Layout Shift - web.dev](https://web.dev/articles/optimize-cls)
- [Cumulative Layout Shift (CLS) - web.dev](https://web.dev/articles/cls)
- [How To Fix Cumulative Layout Shift Issues - Smashing Magazine](https://www.smashingmagazine.com/2021/06/how-to-fix-cumulative-layout-shift-issues/)

---
*Pitfalls research for: Fotosken band website (dark minimalist single-page, Spotify embeds, bilingual, image-heavy, smooth scroll, Netlify)*
*Researched: 2026-02-05*
