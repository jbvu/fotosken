# Feature Research

**Domain:** Band/Artist Website
**Researched:** 2026-02-05
**Confidence:** MEDIUM

## Feature Landscape

### Table Stakes (Users Expect These)

Features users assume exist. Missing these = product feels incomplete.

| Feature | Why Expected | Complexity | Notes |
|---------|--------------|------------|-------|
| Band Bio | Fans and bookers need to know who you are | LOW | Can be brief (1-2 paragraphs). Include location, genre, key facts |
| Music Player (Streaming Integration) | Fans expect to listen immediately | LOW | Spotify embeds are standard. Avoid autoplay |
| Tour Dates / Gig Calendar | Fans want to know when/where to see you live | LOW | Even if minimal — empty is worse than "No upcoming shows" |
| High-Quality Photos | Visual identity is crucial for bands | LOW | Hero image + band photos. Phone snapshots look unprofessional |
| Contact Information | Bookers need a way to reach you | LOW | Email or contact form visible and easy to find |
| Social Media Links | Fans expect to follow on Instagram, Facebook, etc. | LOW | Standard icons in header or footer |
| Mobile Responsiveness | 60%+ traffic is mobile | MEDIUM | Non-negotiable in 2026. Single-page helps with this |
| Fast Page Load | Slow sites lose visitors quickly | MEDIUM | Optimize images, minimize scripts |

### Differentiators (Competitive Advantage)

Features that set the product apart. Not required, but valuable.

| Feature | Value Proposition | Complexity | Notes |
|---------|-------------------|------------|-------|
| Bilingual Content (Swedish + English) | Serves local fans AND international bookers | MEDIUM | Language switcher. Swedish bands often default to English-only |
| Strong Visual Identity (Dark, High-Contrast) | Instantly communicates band personality | MEDIUM | Design choice that reinforces brand |
| Single-Page Storytelling | Linear narrative keeps visitor engaged | MEDIUM | Controls the journey: Hero → Bio → Music → Gigs → Contact |
| Behind-the-Scenes Content | Builds connection with fans | MEDIUM | Tour stories, photos, creative process. Could be in Bio section |
| Embedded Spotify Albums | Direct access to full discography | LOW | Better than just "Listen on Spotify" link |
| Professional Band Photos (All 5 Members) | Shows you're serious and organized | LOW | Many bands skip individual member info |
| Geographic Tour Calendar | Bookers see where you've played | MEDIUM | Future enhancement: map view or region filters |
| Call-to-Action Clarity | Visitors know what to do next | LOW | "Book us", "Listen now", "Next show" buttons |

### Anti-Features (Commonly Requested, Often Problematic)

Features that seem good but create problems.

| Feature | Why Requested | Why Problematic | Alternative |
|---------|---------------|-----------------|-------------|
| Autoplay Audio | "Let them hear us immediately!" | Intrusive, especially if speakers are loud. Visitor leaves instantly | Prominent "Play" button with album art |
| Complex Navigation (Multi-page with dropdowns) | "We have so much content!" | Confusing, slow, bad for SEO on small sites | Single-page scroll with anchor links |
| CMS / Admin Panel for Gigs | "We update gigs often" | Over-engineered for 5-10 shows/year. Adds cost and complexity | Hardcode gigs, update via code when needed |
| Merch Store | "We could sell t-shirts!" | Requires inventory, payment processing, shipping. High overhead | Link to Bandcamp or external merch platform |
| Blog / News Section | "We should post updates!" | Rarely maintained. Stale blog looks worse than no blog | Use social media for updates, embed feed if needed |
| Video Backgrounds on Hero | "It looks cinematic!" | Heavy file size, slow load, distracting, accessibility issues | Static high-quality image or subtle animation |
| Flash/Complex Animations | "It should feel interactive!" | Slow, bad for SEO, maintenance nightmare | Minimal tasteful CSS animations |
| Custom Audio Player | "Spotify players look generic" | High development cost, worse UX than Spotify | Use Spotify embeds, style wrapper if needed |
| Multiple Language Variants Beyond 2 | "What about German fans?" | Maintenance burden, content drift between versions | Swedish + English covers 95% of audience |
| Flag Icons for Language Switcher | "Flags look nice!" | Flags represent countries, not languages. Swedish flag excludes Swedish speakers in other countries | Text labels: "Svenska" / "English" or "SV" / "EN" |

## Feature Dependencies

```
[Mobile Responsiveness]
    └──required for──> All visual features

[Band Bio]
    └──enhances──> [Music Player] (context for why to listen)
    └──enhances──> [Gig Calendar] (where you've been informs where you'll be)

[Spotify Embeds]
    └──requires──> [Fast Page Load] (embeds add weight, optimize elsewhere)

[Bilingual Content]
    └──requires──> [Language Switcher] (visible, accessible)
    └──requires──> [Content Parity] (both languages should have same info)

[Contact Form]
    └──enhances──> [Gig Calendar] (bookers can reach you after seeing tour history)

[High-Quality Photos]
    └──enhances──> [Visual Identity] (dark theme needs great images to stand out)

[Single-Page Design]
    ──conflicts with──> [Multi-page SEO Strategy] (can't target multiple keywords)
```

### Dependency Notes

- **Mobile Responsiveness is foundational:** All other features must work on mobile first. Single-page design naturally supports this.
- **Bio enhances Music/Gigs:** Visitors who read bio are more likely to listen and attend. Order matters: Bio → Music → Gigs.
- **Spotify embeds add page weight:** If using multiple Spotify players, ensure images are optimized and scripts are minimal to maintain fast load.
- **Bilingual requires content parity:** Swedish and English versions must have identical information. Partial translation looks unprofessional.
- **Single-page conflicts with broad SEO:** You can't rank for "Uppsala band," "Swedish rock," "book Fotosken" all effectively. Focus on one primary keyword + brand name.

## MVP Definition

### Launch With (v1)

Minimum viable product — what's needed to validate the concept.

- [ ] **Hero Section** — Band name, tagline, striking dark hero image, primary CTA
- [ ] **Bio Section** — 2-3 paragraphs about the band + individual member cards (names, instruments, photos)
- [ ] **Music Section** — Embedded Spotify players (latest album/EP + top tracks)
- [ ] **Gig Calendar** — Hardcoded upcoming shows (even if zero, show "No upcoming shows — contact us to book!")
- [ ] **Contact/Booking Section** — Simple form or email link for bookers/fans
- [ ] **Language Switcher** — Svenska ⇄ English toggle in header
- [ ] **Social Media Links** — Instagram, Facebook, Spotify in footer
- [ ] **Mobile Responsive** — Works flawlessly on phones and tablets
- [ ] **Fast Load Time** — Under 3 seconds on 4G

### Add After Validation (v1.x)

Features to add once core is working.

- [ ] **Behind-the-Scenes Content** — Photos from recording, tours, rehearsals (add to Bio or separate section)
- [ ] **Past Shows Archive** — Where you've played (builds credibility for bookers)
- [ ] **Press Quotes** — If you get reviews or media mentions, add to Bio
- [ ] **Newsletter Signup** — Email list for announcements (only if you'll actually use it)
- [ ] **Enhanced Gig Details** — Venue info, ticket links, supporting acts
- [ ] **Embedded Social Media Feed** — Show latest Instagram posts on site
- [ ] **Analytics** — Google Analytics to see visitor behavior

### Future Consideration (v2+)

Features to defer until product-market fit is established.

- [ ] **CMS for Gigs** — Only if updating 2+ times per month becomes painful
- [ ] **Video Section** — YouTube embeds for music videos, live performances
- [ ] **Merch Integration** — Link to Bandcamp or external store if demand exists
- [ ] **Blog** — Only if committed to writing regularly (otherwise skip entirely)
- [ ] **Interactive Tour Map** — Geographic visualization of past/future shows
- [ ] **Multiple Band Photos Gallery** — Expandable photo gallery with lightbox
- [ ] **Lyrics Page** — Song lyrics for superfans

## Feature Prioritization Matrix

| Feature | User Value | Implementation Cost | Priority |
|---------|------------|---------------------|----------|
| Mobile Responsiveness | HIGH | MEDIUM | P1 |
| Hero Section | HIGH | LOW | P1 |
| Band Bio | HIGH | LOW | P1 |
| Music Player (Spotify) | HIGH | LOW | P1 |
| Gig Calendar (hardcoded) | HIGH | LOW | P1 |
| Contact Form/Email | HIGH | LOW | P1 |
| Language Switcher | MEDIUM | MEDIUM | P1 |
| Social Media Links | HIGH | LOW | P1 |
| High-Quality Photos | HIGH | MEDIUM | P1 |
| Behind-the-Scenes Content | MEDIUM | MEDIUM | P2 |
| Past Shows Archive | MEDIUM | LOW | P2 |
| Press Quotes | MEDIUM | LOW | P2 |
| Newsletter Signup | MEDIUM | MEDIUM | P2 |
| Analytics | MEDIUM | LOW | P2 |
| Social Media Feed Embed | LOW | MEDIUM | P3 |
| Video Section | MEDIUM | MEDIUM | P3 |
| CMS for Gigs | LOW | HIGH | P3 |
| Merch Store | LOW | HIGH | P3 |
| Blog | LOW | MEDIUM | P3 |

**Priority key:**
- P1: Must have for launch
- P2: Should have, add when possible (post-launch enhancements)
- P3: Nice to have, future consideration (only if validated need)

## Competitor Feature Analysis

| Feature | Small Indie Bands (Typical) | Professional Touring Acts | Fotosken Approach |
|---------|---------------------------|--------------------------|-------------------|
| Music Streaming | Link to Spotify | Embedded players | Embedded Spotify (pro approach) |
| Band Photos | Casual phone photos | Professional shots | High-quality dark aesthetic photos |
| Tour Dates | Often missing/outdated | Calendar + ticket integrations | Simple list, always current |
| Bio | Generic/missing | Story-driven, professional | Concise + member details |
| Contact | Hidden or generic email | Dedicated booking contact | Clear booking form/email |
| Language Options | English only (even Swedish bands) | English only | Svenska + English (differentiator) |
| Site Structure | Multi-page, slow | Single or multi-page, polished | Single-page scroll (clean UX) |
| Mobile Experience | Often broken | Responsive | Fully responsive (priority) |
| Visual Design | Generic templates | Custom branding | Dark, high-contrast minimalist |
| Content Updates | Stale/abandoned | Frequently updated | Hardcoded but fresh (low-maintenance strategy) |

**Key differentiators for Fotosken:**
- Bilingual (Swedish + English) while most bands default to English-only
- Single-page storytelling vs. cluttered multi-page sites
- Dark, minimalist aesthetic vs. generic bright templates
- Hardcoded but well-maintained vs. CMS-driven but stale

## Audience-Specific Feature Breakdown

### For Fans (Casual Visitors)
**Primary needs:** Discover the music, find next show, follow on social
- Music player (Spotify embeds) — P1
- Gig calendar — P1
- Social media links — P1
- Band photos — P1
- Bio (get to know the band) — P1

### For Bookers (Venues, Promoters, Festivals)
**Primary needs:** Assess professionalism, book the band, see track record
- Contact form — P1
- Bio (genre, location, history) — P1
- Past shows (credibility) — P2
- High-quality promo photos — P1
- Music samples (assess fit) — P1
- EPK-style content (press quotes, stats) — P2

### For Curious Listeners (New Discoveries)
**Primary needs:** Quick understanding of who the band is, sample the music
- Hero section (immediate identity) — P1
- Music player (instant listening) — P1
- Bio (context) — P1
- Language switcher (accessibility) — P1

## Sources

### Table Stakes & Differentiators
- [Bandzoogle: Band Websites that Work](https://bandzoogle.com/)
- [Colorlib: 21 Best Musician Websites (Examples) 2026](https://colorlib.com/wp/musician-websites/)
- [Promo Hype: The 10 Best Band Websites Of 2026](https://www.promohype.com/blog/best-band-websites)
- [SiteBuilderReport: Music & Musician Websites: 25+ Inspiring Examples (2026)](https://www.sitebuilderreport.com/inspiration/musician-website-examples)
- [CreatingAWebsiteToday: Band Websites 2026](https://creatingawebsitetoday.com/band-and-musician-websites/)
- [Wix: 21 stunning band website examples](https://www.wix.com/blog/best-band-websites)
- [Musicians Institute: How to Build an Impactful Band Website](https://www.mi.edu/in-the-know/music-promotion-building-band-website/)

### Anti-Features & Common Mistakes
- [Bandzoogle Blog: 21 dos and don'ts of band website design](https://bandzoogle.com/blog/21-dos-and-don-ts-of-band-website-design)
- [WideInfo: Common Band Website Mistakes Made Using WordPress](https://wideinfo.org/band-websites-common-band-website-mistakes-made-using-wordpress/)
- [Cyber PR Music: Musician's Website Dos & Don'ts](https://cyberprmusic.com/musicians-website-dos-donts/)
- [SonicScoop: Top 5 Mistakes That Musicians Make on Their Websites](https://sonicscoop.com/5-top-mistakes-musicians-make-websites/)
- [CD Baby: The top 10 website mistakes musicians make](https://diymusician.cdbaby.com/musician-tips/the-top-5-website-mistakes-musicians-make)

### Single-Page vs Multi-Page
- [JustInMind: Single-page vs multi-page websites](https://www.justinmind.com/blog/single-page-vs-multi-page-websites-design-battle/)
- [ZooMedia: Single-Page versus Multi-page Websites](https://www.zoomedia.ca/single-page-website-vs-multi-page-website/)
- [UXPin: Single-Page vs. Multi-Page Web Design](https://www.uxpin.com/studio/blog/single-page-vs-multi-page-ui-design-pros-cons/)
- [Wix: Multi-page vs Single-page Website: Impact on SEO & UX](https://www.wix.com/blog/multi-page-website-vs-single-page-website)

### Bilingual & Language Switcher
- [Smartling: Website language selectors: Best practices](https://www.smartling.com/blog/language-selector-best-practices)
- [Weglot: Website Language Selector: Tips, Best Practices, & Examples](https://www.weglot.com/blog/website-language-selector)
- [Wix: How to Build a Multilingual Website](https://www.wix.com/blog/how-to-build-multilingual-website)
- [TranslatePress: Multi Language Website Best Practices](https://translatepress.com/multi-language-website-tutorial-best-practices/)

### Spotify Embeds
- [Spotify for Developers: Creating an Embed](https://developer.spotify.com/documentation/embeds/tutorials/creating-an-embed)
- [Spotify Support: Embedded players](https://support.spotify.com/us/artists/article/embedded-players/)
- [SociableKit: How to Embed Spotify Tracks, Playlists, & Podcasts](https://www.sociablekit.com/spotify-embed/)

### Booking & Contact Forms
- [Bandzoogle: How to design a booking page](https://bandzoogle.com/blog/how-to-design-a-booking-page-for-your-music-website)
- [Bandzoogle: The 5 Elements of a Perfect Contact Page](https://bandzoogle.com/blog/the-5-elements-of-a-perfect-contact-page-for-your-band-website)
- [SonicBids: How to Book a Band the Right Way](https://blog.sonicbids.com/how-to-book-a-band)
- [AudioTheme: What to Include On a Band's Contact Page](https://audiotheme.com/blog/what-to-include-on-a-bands-contact-page/)

### Booker/Industry Needs
- [MusicIDB: Features for Venue Managers and Promoters](https://musicidb.com/user/promoterFeatures.htm)
- [Gigwell: How to Book a Show: A Tactical Approach](https://www.gigwell.com/blog/how-to-book-shows)
- [Indie on the Move: Show Availabilities](https://www.indieonthemove.com/show-availabilities)

---
*Feature research for: Fotosken — Band Website (Uppsala, Sweden)*
*Researched: 2026-02-05*
*Confidence: MEDIUM (based on multiple web sources cross-referenced; no Context7 or official band website guidelines available)*
