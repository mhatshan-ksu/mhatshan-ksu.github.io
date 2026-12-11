# Dr. Mohammad Rafe Hatshan · Academic Website

Personal academic website of **Dr. Mohammad Rafe Hatshan**, Associate Professor, Analytical Chemistry, Department of Chemistry, College of Science, King Saud University.

## Features

- Bilingual **English / Arabic** with full **LTR / RTL** layout, remembered per visitor and shareable via `?lang=ar`
- **Light and dark** themes (follows the device, with a manual toggle)
- Hero with portrait, academic title and affiliation; downloadable **CV (PDF)**
- **Interactive timeline** of education and leadership roles (filter + expandable entries)
- **Research themes** linked to the publication filter
- **Publication library**: 40 peer-reviewed articles from ORCID + Crossref, with search, theme and year filters, sorting, DOI links and one-click citation copy
- Teaching, academic activities and **digital tools** sections
- **Research team** and **supervised students** sections (photo cards, degree/status filters); each appears automatically once it has entries
- **Digital business card**: contact-card QR code, downloadable vCard (`.vcf`), QR image download, native share / copy link
- Scroll-triggered reveals, view transitions, loading screen, scroll progress; all reduced when the visitor prefers reduced motion
- Accessibility: skip link, landmarks, keyboard support, visible focus, ARIA states, contrast-checked colours
- SEO: descriptive meta tags, Open Graph card, schema.org `Person` data, sitemap and robots file
- Security: strict Content Security Policy, no inline scripts, no trackers, no API keys, external links opened with `noopener`

## Technology

Plain **HTML, CSS and JavaScript**: no build step and no framework.
This keeps the site fast (about 170 KB of uncompressed code, roughly 45 KB over the wire, plus a 16 KB portrait), lets GitHub Pages serve it directly, and means content edits never need Node.js or a compiler.
The only third-party code is the MIT-licensed [qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator) by Kazuhiko Arase, stored locally in `assets/js/vendor/`. Fonts come from Google Fonts.

## Structure

```
index.html                 page skeleton, meta tags, structured data
content/site.js            ALL editable text: profile, bio, timeline, team, students, teaching, activities, tools, links
content/publications.js    publication list
content/team-publications.js  team research-output figures (generated; do not edit by hand)
assets/css/styles.css      design system and layout
assets/js/app.js           rendering, language/theme, filters, QR, vCard
assets/img/                portrait, icons, social-share card
assets/files/              CV (PDF)
lab/index.html             Chemical Data Lab (self-contained Arabic teaching tool; uses Chart.js, PapaParse and SheetJS from cdnjs and the KAPSARC open-data API)
docs/EDITING.md            how to update content (English + Arabic)
docs/DESIGN.md             colour palette and typography specification
docs/QA-REPORT.md          quality-assurance and test report
tools/publish.ps1          one-command publish/update to GitHub Pages (Windows, no Git needed)
tools/team-pubs.ps1        refreshes content/team-publications.js from the team's public ORCID records
404.html, robots.txt, sitemap.xml, site.webmanifest, .nojekyll
```

## Updating

See **[docs/EDITING.md](docs/EDITING.md)**. In short: edit `content/site.js` or `content/publications.js`, replace files in `assets/`, then publish.

To refresh the team research-output graphic (for example after new papers, or after adding a team member's ORCID link in `content/site.js`), run `powershell -ExecutionPolicy Bypass -File .\tools\team-pubs.ps1`, then publish. Each article is counted once even when several team members co-authored it (matched by DOI).

## Publishing

**Option A, from Windows without Git:**

```powershell
powershell -ExecutionPolicy Bypass -File .\tools\publish.ps1
```

You are asked for a GitHub token (classic, scope `repo`, short expiry, created at https://github.com/settings/tokens/new). The script creates the repository if needed, uploads only changed files, sets the live address in the site, writes the sitemap and enables GitHub Pages.

**Option B, through the GitHub website:** open the repository, choose *Add file → Upload files*, drag in the changed files keeping their folders, and commit. GitHub Pages redeploys automatically.

## Preview locally

Any static server works, for example `python -m http.server` in this folder, then open http://localhost:8000.

## Content sources

- Profile, positions, teaching, committees, education and links: the CV provided by Dr. Hatshan (2026).
- Publications: public ORCID record [0000-0003-3100-5747](https://orcid.org/0000-0003-3100-5747) with bibliographic details from Crossref (December 2026). Retraction and correction notices are not listed.
- Colours: [KSU Identity, Color Palette](https://identity.ksu.edu.sa/en/color-palette).
