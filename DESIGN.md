# DESIGN.md — AWS Certifications Wiki

Permanent product design brief for the public site. Read this before changing any UI.
It records the MSFTHub-referenced direction, the tokens that implement it, and the
rules that keep a certification reference usable rather than a generic marketing page.

Last reviewed: 2026-12-03. Reference: <https://msfthub.com/>. Stack: Astro 7 +
Starlight 0.43, static output, GitHub Pages base `/AWSCertificationsWiki`.

## 1. Product truth

- **Product:** an independent, community-maintained AWS certification hub for
  r/AWSCertifications, published at `https://awscertifications.github.io/AWSCertificationsWiki/`.
- **Audience:** candidates choosing, booking, retaking or renewing an AWS certification;
  people arriving from Reddit search results, old threads and study plans.
- **Primary jobs:** find an exam; understand its verified lifecycle; reach the official
  exam guide; find community-backed preparation; see current vouchers and eligibility;
  understand what changed; contribute a correction.
- **Mode:** a compact **directory + reading** product, not a SaaS dashboard and not a
  marketing site. The home page persuades only enough to route people into the catalogue,
  offers, updates and community.
- **Source hierarchy:** verified content and stated facts win over this brief. This brief
  wins over reference imitation. MSFTHub is the observed UX/layout reference, never a
  source of Microsoft branding, copy, code or assets.

## 2. Reference analysis

MSFTHub was inspected live on 2026-12-03 at 1440, 1280, 1024, 768, 390 and 320 CSS px,
in light and dark, including computed styles and DOM structure.

| Reference behaviour | Observed value | AWS adaptation |
| --- | --- | --- |
| Masthead | 64px high, inset 1360px row, 14px nav, 288×36 search | 72px, `85rem` inner row, 15px nav, 320×40 search |
| Brand | 32px white tile + compact wordmark | 40px white tile with the existing official AWS wordmark SVG + `AWS CERTIFICATIONS / WIKI` |
| Primary nav | Home, News, Certification Hub, Community | Home, Updates, Certification Hub, Community |
| Hero | 768px column, 14px eyebrow, 48px serif H1, 32px rule | full-width editorial hero, 14px eyebrow, 48px sans H1; no rule |
| Announcement | compact link/banner near the hero | compact `Latest verified` pill above the headline |
| Home grid | 12 columns, 16px gap, 7/5 split (749/531 at 1440) | same split and gap |
| Onboarding | dark 16px-radius card, 32px padding, three step tiles | same, with AWS lifecycle steps |
| Quick access | three 239×167 cards, 20px padding, 16px radius | same geometry, three resource cards |
| Offer board | 749px card, compact rows, right-aligned status chips | 749px card, flat offer rows, semantic chips |
| Community | 531px card, 48px rows, icon + label + arrow | same, Reddit/GitHub/contribution/rules |
| Status changes | 531px card, 48px rows, code + chip | 531px card, current New/Beta/Changed/Retiring records, archive link |
| Catalogue shell | 320px sidebar, 768px content, 48px H1 | same; search, tier and lifecycle filters |
| Exam card | 2-up, 12–16px radius, real badge, code, title, tags | 2-up, 12px radius, official badge, code, title, tier/fee/duration |
| Docs leading | 48px serif H1, 16px/28px body, 28px serif H2 | same; IBM Plex Serif + Sans |
| Right outline | 200–215px, only on long guide pages | retained on guide/voucher pages, removed from catalogue and exam pages |
| Surfaces | light `#e5e5e5`/white; dark `#262626`/`#1f1f1f` | same relationship; designed separately, not inverted |

The reference itself overflows horizontally at 320 and 390px in its hero cards. That
defect is deliberately **not** copied.

## 3. Design principles

1. **Find the exam first.** Search, filters, codes and lifecycle must be visible early.
2. **One strong editorial voice.** IBM Plex Serif for headings, IBM Plex Sans for UI,
   IBM Plex Mono for codes, dates and measured values. No generic Inter/Geist default.
3. **Quiet surfaces, clear rules.** White cards on a neutral canvas, 1px borders and
   spacing carry hierarchy. No gradients, glass, glow or decorative blobs.
4. **Compact, not cramped.** 16px cards and 44–48px rows are dense enough for a directory
   but keep 4.5:1 body contrast and readable long-form prose.
5. **Status is semantic.** Active is green, conditional is amber, redemption is blue,
   retiring is red, beta is a distinct pink/informational accent, retired is neutral.
6. **Evidence stays attached.** Every material fact keeps its source and last-verified
   date; visual simplification never removes provenance.
7. **One responsive composition.** Mobile is a deliberate single-column reading and
   browsing order, not every desktop card stacked without hierarchy.
8. **No invented content.** Counts, offers, badges, dates and claims come from typed data.

## 4. Tokens

Tokens live in `src/styles/custom.css`. Use the semantic roles, not raw hex values, in
components.

### 4.1 Colour — light

| Token | Value | Role |
| --- | --- | --- |
| `--atlas-bg` | `#f3f4f6` | page shell |
| `--atlas-surface` | `#ffffff` | cards, header, fields |
| `--atlas-surface-muted` | `#f6f6f6` | docs canvas, inset surfaces |
| `--atlas-ink` | `#171717` | primary text |
| `--atlas-ink-secondary` | `#525252` | body copy |
| `--atlas-ink-muted` | `#666666` | captions, metadata |
| `--atlas-border` | `#d4d4d4` | default border |
| `--atlas-border-strong` | `#a3a3a3` | strong rule / hover |
| `--atlas-accent` | `#2563eb` | active marks, icon accents |
| `--atlas-accent-text` | `#1d4ed8` | links and selected text |
| `--atlas-orange` | `#9a3412` | editorial eyebrow text |
| `--hub-charcoal` | `#232f3e` | AWS-inspired dark action surface |
| `--hub-amber` | `#ff9900` | restrained AWS accent rule/dot |
| `--hub-amber-text` | `#92400e` | accent text on light |

### 4.2 Colour — dark

| Token | Value | Role |
| --- | --- | --- |
| `--atlas-bg` | `#262626` | page shell |
| `--atlas-surface` | `#1f1f1f` | cards and header |
| `--atlas-surface-muted` | `#262626` | docs canvas |
| `--atlas-ink` | `#f5f5f5` | primary text |
| `--atlas-ink-secondary` | `#d4d4d4` | body copy |
| `--atlas-ink-muted` | `#a3a3a3` | captions |
| `--atlas-border` | `#404040` | border |
| `--atlas-accent` | `#60a5fa` | active marks |
| `--atlas-accent-text` | `#93c5fd` | links |
| `--atlas-orange` | `#fdba74` | eyebrow |
| `--hub-onboarding-bg` | `#1b2430` | dark onboarding panel |

The two themes are separately designed: surfaces, borders, status tints and link colours
change together. Do not derive one by inverting the other.

### 4.3 Status

| State | Light bg/fg | Dark bg/fg |
| --- | --- | --- |
| Active / current / new | `#dcfce7` / `#166534` | `#14532d` / `#bbf7d0` |
| Conditional award | `#fef3c7` / `#92400e` | `#78350f` / `#fde68a` |
| Redemption open | `#e0f2fe` / `#075985` | `#0c4a6e` / `#bae6fd` |
| Retiring / danger | `#fee2e2` / `#b91c1c` | `#7f1d1d` / `#fecaca` |
| Beta | `#fce7f3` / `#9d174d` | `#831843` / `#fbcfe8` |
| Retired / neutral | `#e5e5e5` / `#525252` | `#404040` / `#d4d4d4` |
| Changed | `#ede9fe` / `#5b21b6` | `#4c1d95` / `#ddd6fe` |

Rules:

- Never use red for a conditional award. Conditional is amber; retiring is red.
- Beta is a distinct informational accent, not the same blue as redemption.
- Active/current green is a factual lifecycle state, not a marketing "success" badge.
- A status must never be conveyed by colour alone. Pair it with a word.

### 4.4 Type

Fonts are self-hosted via Fontsource: IBM Plex Sans Variable, IBM Plex Serif and IBM Plex
Mono. Do not add a remote font dependency.

| Role | Family | Size / line |
| --- | --- | --- |
| Home hero H1 | Plex Sans 700 | 3rem / 1.02 desktop; 2rem / 1.08 below 40rem |
| Page H1 | Plex Serif 700 | 3rem / 1.05 |
| Section H2 | Plex Serif 700 | 1.8125rem / 1.2 |
| Card H2 | Plex Serif 700 | 1.5625rem / 1.25 |
| Onboarding H2 | Plex Serif 700 | 2.25rem / 1.11 |
| Body | Plex Sans 400 | 1.0625rem / 1.625 |
| Docs body | Plex Sans 400 | 1.0625rem / 1.7 |
| UI / nav | Plex Sans 400/500 | 0.9375rem |
| Eyebrow | Plex Sans 600 | 0.75rem, 0.16em tracking, uppercase |
| Code / date / data | Plex Mono 500/600 | 0.65–0.85rem |
| Chip | Plex Sans 700 | 0.75rem, 0.02em, uppercase |

No display text above 48px. `text-wrap: balance` on headings, `pretty` on body.
Reading measure is 65–75ch, with a 49rem documentation column.

### 4.5 Space, shape, motion

- Base unit 4px. Steps: 4, 8, 12, 16, 24, 32, 40, 48, 64, 80.
- Radius: 4px (code), 6px (small fields/chips), 8px (buttons), 12px (exam/voucher
  cards), 16px (home cards, onboarding).
- Borders are 1px `--atlas-border`; rules use the same colour unless a strong divider
  is needed.
- Motion: 140–180ms ease for border/colour changes only. No scroll reveals, parallax,
  animated gradients or entrance effects. Honour `prefers-reduced-motion`.
- Focus: 2px solid accent with 2px offset, visible on every interactive element.

## 5. Layout and responsive behaviour

- Page shell: `85rem` maximum, `2rem` gutters above 58rem, `1.5rem` at 320–390px.
- Header: 72px single row; brand, centred search (320px at wide widths, 256px at
  1280), four primary links, utility icons, theme. Below 80rem the primary links move
  into the drawer; search becomes an icon; the theme control moves into the drawer
  below 22rem.
- Home: full-width editorial hero, then a compact 13-exam directory, then the 7/5
  grid at ≥58rem, stacked below. Left column: onboarding, quick links, offer board.
  Right: community, recent changes. Footer is a quiet rule and link row.
- Directory: one dense row per current exam with code, name, tier and verified
  lifecycle; tier filters carry real counts. No card wall and no tiny badge strip.
- Documentation shell: 240px Starlight sidebar, 768px article, 224px right rail at
  ≥1280px. At 1152–1279px the rail collapses to the fixed “On this page” disclosure and
  the article keeps its measure; at ≤1024px the rail is absent, the sidebar reduces to
  220px and the existing mobile TOC disclosure is used. The article is centred in the
  remaining pane.
- Catalogue: full-pane record rows at ≥1280px (badge, code/title, description,
  tier/fee/duration), with the Starlight sidebar and no right rail. Two-column cards
  below 1280px and one column at ≤672px. Search, sort, tier tabs and lifecycle filters
  remain one compact toolbar; `q`, `tier`, `lifecycle` and `sort` are reflected in the
  URL.
- Certification detail: 240px sidebar, 768px article, 224px rail at ≥1280px. The rail
  holds compact exam facts, official links, related records and the page outline. The
  hero carries badge, title, code/tier/lifecycle, description and actions; status and
  quick-fact grids follow.
- Vouchers and long guides: 768px article + 224px rail where the page has enough
  headings to justify it.
- Mobile: one column, 24px gutters, full-width primary actions, 44px touch targets,
  no horizontal overflow at 320px.
- Tables: full-width with a visible scroll container at narrow widths; never shrink text
  below 12px to make a table fit.

## 6. Components

### Masthead and brand

- 72px white/dark bar with a 1px bottom border.
- Official local AWS wordmark SVG inside a white 40px tile; no fabricated logo or blue
  letter square. The wordmark is decorative because the link text names the site.
- Search is a bordered 40px field with magnifier and `Ctrl K`; it opens Starlight's
  Pagefind modal.
- Active primary link is a neutral pill; utility icons are 36px targets.
- Bookmarks: icon + count, opens a native dialog; stored locally only.
- Mobile drawer: right-side 88vw panel, focus trap, Escape to close, dimmed backdrop.

### Home hero and announcement

- Eyebrow, compact `Latest verified` pill above the headline, 48px sans headline,
  one-sentence lede, two CTAs, compact level index.
- Announcement is a small pill, not a full-width banner. It links to the relevant
  exam/update and never states an unverified fact.
- The hero has no decorative rule below the level index. The primary CTA is solid
  AWS amber with dark text; the secondary CTA stays a restrained outline.

### Cards and boards

- Cards use 1px borders, 12–16px radius, no page-content shadows.
- Quick-access cards: icon, 1rem serif title, two-line description; whole card is a link.
- Offer board: flat rows, offer title + reward/date on the left, semantic chip on the
  right; archive link at the bottom. Do not use a 4-column card wall.
- Community: 44–48px rows, icon + label + arrow, no nested cards.
- Status list: code + short title on the left, one chip on the right, 48px rows, capped
  to the recent/active set; retired records stay in the archive.

### Exam card

- Real AWS badge at 34–44px, code as the 1rem semibold title, exam name, two-line
  description, tier/fee/duration tags, one lifecycle chip, bookmark control.
- The whole card is one link. Do not add a second chevron plus a bookmark plus a CTA row;
  the bookmark is the only overlaid control.
- Hover: border darkens and the code underlines. Keyboard focus is visible on the card.

### Voucher record

- Flat list record, not a narrow multi-column table.
- Status pill, offer title, reward, audience, key dates, native `<details>` for full
  eligibility, official source and checked date.
- Active = green; conditional = amber plus explicit "not guaranteed" copy; redemption =
  blue plus "not purchasable" copy; expired/historical = neutral.
- Long terms expand rather than forcing narrow columns.

### Home certification directory

- Default-collapsed disclosure. The heading itself is an accessible button with
  `aria-expanded`/`aria-controls` and a circular chevron; the whole heading and chevron
  toggle the panel, not only the icon.
- A first-time visitor sees the collapsed directory; the expand/collapse choice is stored
  under the versioned `awscert_directory_expanded_v1` key and restored on reload. Blocked
  or throwing storage falls back to collapsed without disabling the control.
- Collapsed state keeps the eyebrow, the `13 current AWS certifications` heading, the
  catalogue link and the expand chevron visible. The panel collapses on a grid-row
  transition with no layout jump and becomes inert while hidden.
- No-JS keeps the directory expanded and the native filters usable; the chevron is only
  revealed once the toggle is enhanced.

### Documentation shell

- 240px Starlight sidebar with 14px links and a neutral active pill; 220px at
  800–1279px; drawer below 800px.
- 768px serif-title article, breadcrumbs above, compact 16px/1.7 prose, ruled tables and
  full-border asides. No nested card for every paragraph.
- 224px right rail at ≥1280px. Certification pages add a compact fact sheet, official
  links and related records above the standard outline. From 1152–1279px the rail
  becomes the fixed, collapsible “On this page” disclosure; below that the existing
  mobile disclosure is used.
- Tables remain readable at 320px via a scroll container, with a visible affordance.

## 7. Page patterns

### Home

Hero → compact announcement → two CTAs → level index → 13-exam directory →
7/5 grid: onboarding, quick links, offer board, community, recent changes →
quiet footer. No full certification card catalogue and no KPI strip on the home page.
The home page shows at most seven current lifecycle rows and keeps retired versions
in the archive. The directory starts collapsed for first-time visitors, restores a
stored choice, and can be collapsed from its heading without losing the catalogue
link or tier counts.

### Certification Hub

H1 + short evidence note → compact search/sort toolbar → tier tabs + lifecycle filters →
tier-grouped, two-column exam cards → archive link. Search is the primary action.

### Certification detail

Breadcrumb + H1 → badge/metadata/description/actions → verified lifecycle and quick facts
→ official guide → domains → related certifications → Reddit sources → verification.
Long-form community guidance stays readable and keeps its attribution.

### Vouchers

H1 + intro → "Open now" records → redemption window records → archive link → how offers
are classified → sources. No duplicate H2s and no empty decorative gap between the
section label and the first record.

### Updates

Dated entries with category, summary and official source links. Keep the full verified
changelog; the home page shows only the recent subset.

### Community / preparation / labs / programs / archive

Docs shell, 768px measure, ruled lists and tables, compact link rows. Archive content is
visually quieter than current content and clearly dated.

## 8. Accessibility

- One H1 per page; headings descend in order.
- Body and placeholder text ≥4.5:1; large text ≥3:1; verify both themes.
- Visible 2px focus ring on every interactive element, including cards.
- No keyboard trap; drawer/dialog focus moves in and returns to the trigger.
- `aria-current`, `aria-pressed`, `aria-expanded`, `role="status"` for filter counts.
- Status is word + colour, never colour alone.
- Touch targets ≥44px; mobile drawer has a 48px close control.
- Respect `prefers-reduced-motion`; no auto-advancing carousel.
- Tables and disclosures work without JavaScript; core exam facts stay in the HTML.
- Decorative images use empty alt; official badge images carry the exam name in alt.

## 9. Content and data integrity

- Never invent names, codes, fees, dates, durations, scores, weights, languages, URLs,
  authors, comments, statuses or verification results.
- A material fact needs a source URL and last-verified date, or stays unknown/flagged.
- Do not change exam status, pricing, dates, voucher eligibility, attribution or claims
  to fit a layout.
- Counts come from existing typed data (`EXAMS`, `RETIRED_EXAMS`, `VOUCHERS`,
  `CHANGELOG`), never a hard-coded marketing number.
- Community material is paraphrased and attributed; no whole-post mirroring.
- An expired or unverified voucher is never presented as active.

## 10. Anti-patterns

Do not add:

- generic AI gradients, glows, glass or decorative blobs;
- giant decorative hero art or a full-width announcement banner;
- repeated bento grids or four-column walls of identical cards;
- nested cards for every paragraph;
- pills for ordinary metadata (tier, fee, duration are plain tags);
- emoji as navigation icons;
- unreadably small labels (below 12px for meaningful text);
- fake stats, badges, testimonials or promotional content;
- arbitrary scroll/entrance animations;
- Microsoft/Azure branding, copy, CSS or assets;
- a React/Tailwind/shadcn runtime in this Astro project;
- a new design framework, CMS, backend or database;
- layout changes that make long-form docs harder to read.

## 11. QA checklist

Before shipping a UI change:

- [ ] `DESIGN.md` read; no unapproved token or font added.
- [ ] Checked at 1440, 1280, 1024, 768, 390 and 320px.
- [ ] Checked light and dark; no horizontal overflow at 320px.
- [ ] One H1; heading order valid; focus visible; no console errors.
- [ ] Search, `?q=` handoff, tier/lifecycle filters, bookmarks and theme still work.
- [ ] Base path `/AWSCertificationsWiki` preserved; no root-relative asset leaks.
- [ ] Voucher statuses use the semantic colours; conditional is never red.
- [ ] Exam facts, dates, eligibility, sources and attribution unchanged.
- [ ] RSS, `llms.txt`, Markdown endpoints, sitemap, canonicals and redirects unaffected.
- [ ] Screenshots captured under `sources/design-screenshots/`.

## 12. Change log

- 2026-12-03: Reference-led pass. Removed the home level-card wall, replaced the
  fabricated blue brand square with the existing official AWS wordmark asset, added a
  compact level index, fixed voucher list/print CSS, corrected status semantics
  (conditional amber, retiring red, beta distinct), added the Updates route, removed
  duplicate catalogue headings, tightened certification-page rhythm and added a design
  audit/reference map.
- 2026-12-03: Final UX pass. Home hero now uses a sans headline with the latest-verified
  pill above it, a solid amber primary CTA, no divider under the level index and a
  full-width desktop composition. Added a compact 13-exam directory with real tier
  counts, compact quick links, Discord alongside Reddit/GitHub, seven-row lifecycle
  cap, compact footer, focusable scrollable tables with a visible hint, and a 72ch
  prose measure. Q2 2026 voucher is labelled `REDEMPTION — EXISTING HOLDERS ONLY`.
- 2026-12-03: Space-efficiency pass. Standardised the shell to 240/768/224px, moved
  certification quick facts, official links, related records and the outline into a
  sticky right rail, replaced the separate certificate title panel with a compact
  hero, put four quick facts on one baseline, removed the duplicate inline guide nav,
  converted the wide catalogue and tier hubs to full-pane record rows, turned Updates
  into a dated bulletin, and tightened shared page/heading/list/table spacing. Added
  stage markers to pathway overview tables and removed the prose-list width cap from
  structural component lists. All content, dates, lifecycle values, URLs and sources
  are unchanged.
- 2026-12-03: Readability pass. Raised base body text to 17px with matching nav,
  description, table, metadata, chip and sidebar sizes; increased the masthead to 72px,
  the brand tile to 40px, the search field to 40px and the primary nav to 15px, and
  raised the desktop-nav breakpoint to 80rem so the larger row still fits at 1280.
  Made the home certification directory a default-collapsed disclosure with a heading
  button and chevron, animated grid collapse, inert hidden content and a no-JS expanded
  fallback. Counts, filters, rows and links are unchanged.
- 2026-12-03: Directory persistence pass. The home directory now starts collapsed when
  no preference exists, stores the user's expand/collapse choice under
  `awscert_directory_expanded_v1`, restores it before paint, and falls back to collapsed
  when storage throws. The pre-paint state avoids an expanded flash, the toggle keeps its
  native keyboard behaviour and focus ring, and reduced-motion still removes the grid
  transition.
