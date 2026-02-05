# Stack Research

**Domain:** Single-page band website
**Researched:** 2026-02-05
**Confidence:** HIGH

## Recommended Stack

### Core Technologies

| Technology | Version | Purpose | Why Recommended |
|------------|---------|---------|-----------------|
| **Astro** | 5.17+ (stable) or 6.0 (beta) | Static site framework | Zero-JS by default, blazing build speed, perfect for content-heavy static sites. Astro 5.17 is production-ready; Astro 6 beta adds live content collections and improved dev server. For a single-page band site with no CMS, Astro 5.17 stable is recommended. |
| **Vite** | 6.x | Build tool (if not using Astro) | Alternative to Astro for vanilla JS approach. Lightning-fast HMR, framework-agnostic, excellent for simple static sites. Use if you want maximum control without a framework. Astro uses Vite under the hood. |
| **Tailwind CSS** | 4.1.18 | Utility-first CSS framework | Rapid prototyping, consistent design system, built-in purging for minimal production CSS. Tailwind v4 offers performance improvements. Alternative: Vanilla CSS if you prefer complete control and want to minimize dependencies. |
| **Netlify** | N/A | Static hosting platform | Free tier perfect for static sites, automatic HTTPS, Git-based deployment, instant cache invalidation. Native Astro support with zero config needed. |

### Supporting Libraries

| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| **Lenis** | 1.3.17 | Smooth scroll library | Lightweight (3KB), enables position: sticky, integrates with GSAP. Use for buttery-smooth scroll behavior across the single-page experience. |
| **GSAP** | 3.14.1 | Animation library | Industry-standard animations, ScrollTrigger plugin for scroll-driven effects. Use with Lenis for viewport-height sections, parallax, and mix-blend-mode animations. |
| **i18next** | 25.8.3 | Internationalization (i18n) | Mature, framework-agnostic i18n solution for Swedish/English language switching. Works seamlessly with vanilla JS and Astro. |

### Development Tools

| Tool | Purpose | Notes |
|------|---------|-------|
| **ESLint** | Code linting | Standard JavaScript linting for code quality |
| **Prettier** | Code formatting | Consistent code style, integrates with Tailwind plugin for class sorting |
| **PostCSS** | CSS processing | Required by Tailwind, handles autoprefixing |

## Installation

### Option A: Astro Stack (Recommended)

```bash
# Initialize Astro project
npm create astro@latest

# Core dependencies
npm install astro@latest

# Styling
npm install -D tailwindcss@latest postcss autoprefixer
npx tailwindcss init -p

# Animations & Scroll
npm install lenis@latest gsap@latest

# Internationalization
npm install i18next@latest

# Dev dependencies
npm install -D eslint prettier prettier-plugin-tailwindcss
```

### Option B: Vite Stack (Alternative)

```bash
# Initialize Vite project with vanilla template
npm create vite@latest fotosken -- --template vanilla

# Styling
npm install -D tailwindcss@latest postcss autoprefixer
npx tailwindcss init -p

# Animations & Scroll
npm install lenis@latest gsap@latest

# Internationalization
npm install i18next@latest

# Dev dependencies
npm install -D eslint prettier prettier-plugin-tailwindcss
```

## Alternatives Considered

| Recommended | Alternative | When to Use Alternative |
|-------------|-------------|-------------------------|
| **Astro** | Next.js | If you need SSR, API routes, or plan to add dynamic features later. Overkill for a static band site. |
| **Astro** | Vite + Vanilla JS | If you want zero framework abstraction and maximum control. More manual setup required. |
| **Astro** | Hugo | If build speed is absolute priority (Hugo is faster). But Hugo uses Go templates (less familiar for JS devs). |
| **Tailwind CSS** | Vanilla CSS | If you prefer writing custom CSS, want zero build dependencies for styling, or have very specific design requirements. Valid choice for a single-page site. |
| **Lenis** | CSS scroll-behavior: smooth | Native CSS solution is simpler but lacks advanced features like scroll speed control, callbacks, or GSAP integration. |
| **i18next** | Custom vanilla JS i18n | For a simple 2-language site, a 50-line custom solution is viable. i18next provides more features (pluralization, interpolation) if needed later. |

## What NOT to Use

| Avoid | Why | Use Instead |
|-------|-----|-------------|
| **React/Vue/Svelte** | Unnecessary complexity and JavaScript overhead for a static single-page site with no interactive components. | Astro (zero-JS) or Vite + vanilla JS |
| **Gatsby** | Deprecated graphQL-heavy architecture, slow build times, community momentum shifted to Next.js/Astro. | Astro or Next.js |
| **jQuery** | Outdated in 2026. Modern vanilla JS is more performant and readable. | Vanilla JavaScript or GSAP |
| **Bootstrap** | Opinionated component library conflicts with custom minimalist design. Heavy CSS footprint. | Tailwind CSS or vanilla CSS |
| **AOS (Animate On Scroll)** | CSS-only animations lack the power/control needed for complex scroll effects. GSAP is industry standard. | GSAP + ScrollTrigger + Lenis |
| **Webpack** | Vite has replaced Webpack for modern static site builds (faster, simpler config). | Vite (or Astro, which uses Vite) |

## Stack Patterns by Variant

**If prioritizing zero-JavaScript and SEO:**
- Use Astro 5.17 stable
- Vanilla CSS or Tailwind with extreme purging
- Keep GSAP/Lenis usage minimal
- Because: Astro ships zero JS by default; perfect for content-first sites

**If prioritizing rich animations and interactions:**
- Use Astro 5.17 or Vite
- GSAP + ScrollTrigger + Lenis + ScrollSmoother
- Tailwind for rapid styling
- Because: GSAP ecosystem is unmatched for complex scroll-driven animations

**If prioritizing simplicity and speed:**
- Use Vite with vanilla JS
- Vanilla CSS
- Lenis only (skip GSAP unless animations are complex)
- Custom 50-line i18n solution
- Because: Minimal dependencies = less to learn, debug, and maintain

**For Fotosken (recommended variant):**
- Astro 5.17 + Tailwind + Lenis + GSAP + i18next
- Balances modern DX, performance, and animation capabilities
- Astro handles static generation, Tailwind speeds up styling, GSAP/Lenis deliver smooth scroll effects

## Version Compatibility

| Package | Compatible With | Notes |
|---------|-----------------|-------|
| Astro 5.17 | Node 18.17.1+ | Node 22+ required for Astro 6 beta |
| Astro 6.0 (beta) | Node 22+ | Breaking changes: Zod 4, removed Astro.glob(), workerd runtime for Cloudflare |
| Tailwind 4.1.18 | PostCSS 8+ | Vite and Astro both support Tailwind v4 |
| GSAP 3.14.1 | Lenis 1.3.17 | GSAP integrates seamlessly with Lenis for smooth scroll + scroll-triggered animations |
| i18next 25.8.3 | Vanilla JS, Astro | Framework-agnostic, works with any setup |

## Netlify Deployment Notes

**Astro on Netlify:**
- Zero config required for static sites (`output: 'static'`)
- Netlify auto-detects Astro and sets build command: `astro build`
- Output directory: `dist`
- No adapter needed for static sites
- Deploy via Git push (GitHub/GitLab/Bitbucket)

**Build Settings:**
```toml
# netlify.toml (optional, auto-detected)
[build]
  command = "npm run build"
  publish = "dist"
```

**Custom Domain:**
- Add `fotosken.se` in Netlify dashboard under Domain Settings
- Configure DNS with A record or CNAME
- HTTPS automatically provisioned via Let's Encrypt

## Sources

### HIGH Confidence (Official Documentation)
- [Astro Documentation](https://docs.astro.build) — Features, deployment, static site generation
- [Astro 6 Beta Announcement](https://astro.build/blog/astro-6-beta/) — Latest version features (InfoQ, Astro blog)
- [Astro on Netlify Guide](https://docs.netlify.com/build/frameworks/framework-setup-guides/astro/) — Official Netlify docs
- [GSAP ScrollTrigger Docs](https://gsap.com/docs/v3/Plugins/ScrollTrigger/) — Official GSAP documentation
- [Lenis GitHub Repository](https://github.com/darkroomengineering/lenis) — Version 1.3.17, official docs
- [Lenis Official Site](https://lenis.darkroom.engineering/) — Features and integration guides
- [i18next Documentation](https://www.i18next.com) — Official i18next docs
- [Tailwind CSS npm](https://www.npmjs.com/package/tailwindcss) — Version 4.1.18
- [Vite Documentation](https://vite.dev/guide/) — Static site deployment guide

### MEDIUM Confidence (Multiple Sources, Verified)
- [Top 5 Static Site Generators 2026](https://kinsta.com/blog/static-site-generator/) — Ecosystem overview
- [Astro vs Next.js Comparison](https://www.contentful.com/blog/astro-next-js-compared/) — Use case analysis
- [Vite vs Next.js 2026 Guide](https://strapi.io/blog/vite-vs-nextjs-2025-developer-framework-comparison) — Framework comparison
- [Tailwind vs Vanilla CSS Discussion](https://dev.to/toboreeee/its-almost-2026-why-are-we-still-arguing-about-css-vs-tailwind-291f) — Community patterns
- [Dark Minimalist Design Best Practices](https://www.digitalsilk.com/digital-trends/minimalist-web-design-trends/) — 2026 design trends
- [Band Website Design Examples](https://colorlib.com/wp/musician-websites/) — Domain-specific patterns

### Version Verification
- [npm: i18next](https://www.npmjs.com/package/i18next) — v25.8.3 (verified Feb 5, 2026)
- [npm: lenis](https://www.npmjs.com/package/lenis) — v1.3.17 (verified Feb 5, 2026)
- [npm: gsap](https://www.npmjs.com/package/gsap) — v3.14.1 (verified Jan 2026)
- [npm: tailwindcss](https://www.npmjs.com/package/tailwindcss) — v4.1.18 (verified Feb 5, 2026)

---
*Stack research for: Single-page band website (Fotosken)*
*Researched: 2026-02-05*
*Confidence: HIGH — All versions verified via npm/official sources; recommendations based on 2026 ecosystem patterns*
