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
- Live checks of the GitHub Pages address are done after publishing (see the deployment notes in the final summary).
