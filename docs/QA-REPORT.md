# Quality assurance report

Tested 7 December 2026 on a local static server in a Chromium-based browser, at 1366 × 860, the default desktop pane size and 375 × 812 (mobile emulation), in English/LTR and Arabic/RTL, light and dark themes.

## Functional tests

| Area | Test | Result |
|---|---|---|
| Language | EN ↔ AR toggle, `dir` and `lang` switch, URL `?lang=ar`, preference remembered | Pass |
| Theme | Light ↔ dark toggle, follows device by default, remembered | Pass |
| Navigation | All 8 in-page links resolve (0 dead anchors); active section highlighted; mobile menu opens/closes with button, link, outside click and Esc | Pass |
| Timeline | Filters All / Education / Leadership (3 education entries); entries expand and collapse with `aria-expanded` | Pass |
| Research | Theme cards show live counts and jump to the filtered publication list | Pass (Energy → 13 articles) |
| Publications | Search "graphene" → 5 results with highlighted terms; Computational → 3; Computational + 2021 → 1; "Show all" → 40; empty-state + "Clear filters" | Pass |
| Citation | Copy citation (Clipboard API with fallback) | Pass |
| vCard | Generated `.vcf` validated (vCard 3.0, name, title, organisation, email, phone, address, URL, profiles) | Pass |
| QR code | Shows Dr. Hatshan's own contact-card QR (`assets/img/contact-qr.png`). Decoded with jsQR: valid vCard 3.0 (QR version 14) with name, title, KSU / College of Science, email `mhatshan@ksu.edu.sa`, X and LinkedIn, all matching the site. No phone number or website link in it. Hint text switches with the language; the download button saves the same PNG | Pass |
| Share | Web Share API on supporting devices, copy-link fallback elsewhere | Pass |
| CV | Download link to `assets/files/Hatshan-CV-2026.pdf` | Pass |
| Loader | Removed after load, hard timeout 2.5 s so content is never blocked | Pass |

## Accessibility (WCAG 2.2 AA, where achievable)

- One `h1`, ordered `h2`/`h3`, landmarks (`header`, `nav`, `main`, `footer`), skip link verified with keyboard.
- 0 buttons or links without an accessible name; 0 images without `alt`; 0 duplicate IDs.
- All controls are native buttons, links, inputs and selects; pressed/expanded states exposed with ARIA; result count announced through `aria-live`.
- Colour contrast: body text ≥ 12:1; secondary text 6.6:1; links/buttons use `#006A98` (5.9:1 on white) rather than KSU Blue (4.2:1), which is kept for large text and graphics (≥ 3:1).
- Focus rings visible in both themes; target sizes ≥ 38 px.
- `prefers-reduced-motion` disables reveals, orbit rotation and view transitions.
- Bibliographic text keeps English direction inside the Arabic layout.

## Responsive layout

- No horizontal scrolling at 375 px (document width = viewport width).
- Header compacts below 480 px; navigation collapses below 1080 px; grids reflow 3 → 2 → 1 columns.

## Performance

- No framework and no build step: HTML + CSS + JS ≈ 170 KB uncompressed (≈ 45 KB gzip). Portrait 16 KB; social card 109 KB (only fetched by link previews).
- Fonts load with `display=swap` and preconnect; the portrait is preloaded; scroll handlers are passive and throttled by `requestAnimationFrame`.

## Security and privacy

- Content Security Policy: scripts only from the site itself, styles from the site and Google Fonts, no inline scripts or style attributes (verified: 0 CSP violations after the fixes below).
- No cookies, analytics, trackers, forms or API keys. Contact uses `mailto:`/`tel:` only.
- External links use `rel="noopener noreferrer"`.
- The publishing token is read with a hidden prompt and never written to disk.

## Content accuracy

- Every position, date, committee, qualification and contact detail is taken from the 2026 CV. Education years are not shown because the CV does not state them.
- Publications: 40 journal articles from ORCID, enriched with Crossref (authors, volume, issue, pages). Excluded: one duplicate ORCID entry without DOI, one retracted article and its retraction notice, and one correction notice.
- Research themes are derived from the titles of those articles and are labelled as such.

## Issues found and fixed during review

1. Inline `style` attributes were blocked by the CSP → moved to CSSOM properties.
2. Secondary buttons showed the browser's default grey background in the contact band → reset.
3. Mobile header overflowed by 2 px and clipped the menu button → compact header below 480 px.
4. Old-style numerals made statistics look uneven → lining, tabular numerals.
5. Arabic counts read awkwardly ("5 من 5 بحثًا") → grammatical Arabic plural forms.
6. Hero eyebrow wrapped onto two lines → shortened to department and university.
7. Social card was 430 KB PNG → 109 KB JPEG.
8. A view transition interrupted by a window resize left an unhandled promise rejection in the console → rejections are now caught (the language/theme change itself was unaffected).
9. Arabic title corrected to «أستاذ الكيمياء التحليلية المشارك» at Dr. Hatshan's request.
10. Office 2A135 added before the department in the contact details and in the vCard address; footer disclaimer removed at Dr. Hatshan's request; footer separator made language-neutral (the Latin comma showed in Arabic).

## Not covered locally

- Firefox and Safari were not available in this environment; the code uses only widely supported features (View Transitions and Web Share are progressive enhancements with fallbacks).
11. Research team and supervised students sections added (empty until names and photos are supplied). Tested with temporary sample data in the browser only: both sections and their menu links appear, sections renumber 01–10 and backgrounds keep alternating; degree/status filters (PhD/MSc × current/graduated) give correct counts and an empty-state message; photo and initials avatars render; menu fits without overflow at 1100 and 1200 px in both languages; no horizontal scrolling at 375 px; no console errors. With the lists empty the page is unchanged (sections and menu links hidden, numbering 01–08).
12. Chemical Data Lab moved from claude.ai into the website as `lab/index.html` (copied byte-for-byte from the published artifact, sha256 verified; only a "back to the website" link added in its footer). Tested locally: Chart.js, PapaParse and SheetJS load; the KAPSARC open-data refresh succeeds ("updated from the source"); 6 datasets, chart, regression, statistics and calculators work; 0 console errors. The Digital Tools card now links to `lab/`, and the sitemap includes it.

## Live site (GitHub Pages)

Published 7 December 2026 to https://mhatshan-ksu.github.io/ from https://github.com/mhatshan-ksu/mhatshan-ksu.github.io (24 files). Checked on the live address:

| Test | Result |
|---|---|
| All 18 site files (HTML, CSS, JS, images, CV PDF, manifest, sitemap, robots) return HTTP 200; unknown address returns the custom 404 page with a working link home | Pass |
| Canonical URL, `og:url`, absolute `og:image`, sitemap and robots point to the live address | Pass |
| Arabic title «أستاذ الكيمياء التحليلية المشارك», office 2A135, contact-card QR shown (525 px image loaded), footer note removed | Pass |
| Language EN ↔ AR (`dir`, `lang`, `?lang=ar`), theme light ↔ dark | Pass |
| Publication search "graphene" → 5; Computational → 3; timeline Education → 3 entries | Pass |
| All five web fonts load under the Content Security Policy; 0 console errors from the site | Pass |
| 375 px mobile: no horizontal scrolling; hero and business card render correctly in Arabic | Pass |
| 0 duplicate IDs, 0 dead in-page links | Pass |
