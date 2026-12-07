# Design specification

## Colour palette

### Official King Saud University colours
Source: KSU Identity, Color Palette (identity.ksu.edu.sa/en/color-palette, page updated 15 October 2024). The guideline states that HEX values are to be used for websites.

| Name | HEX | RGB | CMYK | Pantone | Use on this site |
|---|---|---|---|---|---|
| KSU Blue | `#0084BD` | 0 132 189 | 100 25 10 0 | PMS 640 C | Primary accent: rules, icons, charts, large display numerals, focus rings |
| KSU Cream | `#E3E0D2` | 227 224 210 | 10 8 16 0 | PMS 9143 C | Paper tones, digital business card, dark-mode text tint |
| KSU Grey | `#748995` | 116 137 149 | 20 0 0 50 | PMS 7544 C | Secondary decoration and muted UI lines |
| KSU Black | `#000000` | 0 0 0 | 0 0 0 100 | Process Black C | Basis of the ink tones |

### Derived tones (tints and shades of the official colours)
| Token | HEX | Purpose |
|---|---|---|
| `--blue-700` | `#006A98` | Text-safe KSU Blue for links and buttons (5.9:1 on white; KSU Blue itself is 4.2:1, so it is used only for large text and graphics) |
| `--blue-900` | `#0B2231` | Deep ink-blue: dark surfaces, button hover |
| `--blue-950` | `#071822` | Contact band and footer |
| `--cream-50` | `#FAF8F2` | Light-mode page background |
| `--cream-100` | `#F2EFE5` | Alternating section background |
| `--grey-700` | `#4E5F69` | Text-safe grey for secondary text (6.6:1 on paper) |
| Dark accent | `#3FA9DA` / `#7CC6EA` | KSU Blue lightened for contrast on dark backgrounds |

## Typography

| Role | Latin | Arabic |
|---|---|---|
| Display (names, headings) | Cormorant Garamond 500–700 | Amiri 400/700 |
| Body and interface | Inter 400–600 | IBM Plex Sans Arabic 400–600 |
| Data (DOIs, indices, counts) | IBM Plex Mono 400/500 | — |

All fonts are open-licence (SIL OFL) and served by Google Fonts. The university's own corporate typefaces are not freely licensed for web use, so these were chosen to echo a classical, scholarly register while staying highly legible. Numerals use lining, tabular figures in statistics and dates.

Scale: hero name up to 4.6 rem, section titles up to 3.3 rem, body 17 px (Arabic 17.4 px with 1.9 line height).

## Scientific motifs

- **Graphene honeycomb lattice** behind the hero: regular hexagons with equal bond lengths, revealed by a soft spotlight that follows the pointer. Chosen because graphene and reduced graphene oxide recur in the publication record.
- **Hexagonal ring with atoms** framing the portrait and as the monogram, timeline nodes and loader.
- **Chromatographic peak** icon for sensing and analysis; orbital and lattice icons for computational and materials themes.
- No laboratory clip-art, beakers or cartoon molecules.

## Layout

12-column feeling on a 1180 px container, generous vertical rhythm (72–128 px section padding), numbered section heads (01–08), cards with 14 px radius, hairline borders and soft long shadows. Breakpoints at 1080, 980, 900, 860, 620, 520 and 480 px; tested at 375 px with a 16 px side gutter.
