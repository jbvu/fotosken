# Phase 2: Content Integration & Bilingual Setup - Context

**Gathered:** 2026-02-06
**Status:** Ready for planning

<domain>
## Phase Boundary

Visitors read the band story, see all 5 member profiles, and switch between Swedish and English throughout the site. All band photos are optimized for fast loading. Contact email and social links (Instagram, Spotify) are accessible. This phase does NOT include music playback, gig listings, or animations.

</domain>

<decisions>
## Implementation Decisions

### Image & photo treatment
- Source image: `/Users/johan/Library/Mobile Documents/com~apple~CloudDocs/FotoSken/FotoSken - dots.png`
- Band photo is a duotone (purple/violet + yellow/gold) with halftone dot pattern — screen-print/zine aesthetic
- Only group band photos available (no individual member portraits), 5 members visible
- Band photo used in both placements: hero background (darker/filtered) AND a cleaner version in the bio section
- Visual mood: the duotone halftone IS the band's visual identity — lean into it
- Member card visuals: Claude's discretion (initials, icons, or other approach that fits the aesthetic)

### Color palette evolution
- Keep the dark base (off-black background) from Phase 1
- Incorporate purple/violet and gold/yellow from the band photo as accent colors
- Replace or complement the existing neon accent with these band-identity colors
- The halftone dot texture can inform subtle background patterns or decorative elements

### Contact & social links
- Contact method: email link only (mailto:), no contact form — no backend needed
- Placeholder email (e.g., info@fotosken.se) to be swapped later with real address
- Social platforms: Instagram + Spotify only
- Everything lives in the contact section — no separate footer
- Contact section prominence: Claude's discretion (balance between inviting and fitting the aesthetic)

### Claude's Discretion
- Member card visual representation (initials, instrument icons, or creative alternative)
- Contact section prominence and tone (bold vs understated)
- Bio text layout relative to band photo
- Language switcher placement and interaction pattern
- Exact CSS treatment for duotone/halftone integration with dark theme

</decisions>

<specifics>
## Specific Ideas

- Band photo has a distinctive duotone halftone aesthetic (purple + gold) — this IS the brand identity
- Hero uses the band photo with the duotone treatment intact, darkened to work as background
- Bio section gets a cleaner version of the band photo alongside text
- Purple/gold accents throughout the site tie back to the band photo's palette
- Contact is straightforward: email + Instagram + Spotify, all in one section
- Language switcher should use text labels ("Svenska" / "English"), not flag icons (decided in Phase 1 state)

</specifics>

<deferred>
## Deferred Ideas

None — discussion stayed within phase scope

</deferred>

---

*Phase: 02-content-integration-bilingual-setup*
*Context gathered: 2026-02-06*
