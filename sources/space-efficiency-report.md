# Space-efficiency refactor report

Date: 2026-12-03
Branch: `v2-astro-starlight`
Working directory: `repository root`
Commit/push/deploy: **none** (per instruction)

## Outcome

The site keeps the existing MSFTHub-inspired identity, colours, type, components and functionality. The work changed layout, spacing and information hierarchy so desktop space is used by the article, the facts and the navigation rather than by empty columns.

| Measure | Result |
| --- | ---: |
| Public content routes reviewed in a browser | **77 / 77** |
| Custom 404 | 1 |
| Legacy routes verified | **32** (home + 404 retained, 30 redirects) |
| Major template/layout changes | 27 routes |
| Minor shell/spacing changes | 42 routes |
| No page-specific change (shared shell only) | 8 routes |
| Document-level horizontal overflow at 1440 | **0** |
| Duplicate/missing H1 | **0** |
| Internal link failures in the built HTML crawl | **0** |
| Data/content removals | **0** |

The full route-by-route record is in `sources/space-efficiency-audit.md`. Final screenshots are in `sources/space-efficiency-screenshots/` (`audit-1440/`, `responsive/`, plus theme and interaction captures).

## Before/after evidence

Measured in Chromium. “Guide start” means the first community-guide section on a certification page.

| Page | Before | After | Change |
| --- | ---: | ---: | ---: |
| SAA-C03 certification page | 6,835px tall; guide starts ~2,067px; no right rail | 5,913px tall; guide starts ~1,199px; 224px rail | −922px page; −868px to guide |
| Generative AI Developer Professional | 7,019px | 6,146px | −873px |
| Certification catalogue | 2,913px; 768px column; 2-up cards | 2,099px; 1,121px rows | −814px |
| Updates | 3,059px; 784px column in 1,105px pane | 2,826px; 1,056px bulletin | −233px |
| Getting started guide | 3,654px; guide starts 315px | 3,483px; guide starts 271px | −171px |
| Home | 2,679px | 2,641px | −38px |

## Global desktop shell

- Sidebar reduced from **320px to 240px** at ≥1280px. It drops to **220px** at 800–1279px and remains the existing drawer below 800px.
- Article measure set to **768px**, centred in the available pane with equal side gaps.
- Right rail set to **224px** on desktop (requirement: 210–260px).
- At 1440px the measured composition is **240px sidebar + 96px gap + 768px article + 97px gap + 224px rail** (1,425px usable width including scrollbar).
- At 1280px: **240 + 32 + 737 + 32 + 224 = 1,265px**.
- At 1152–1279px there is not enough room for all three columns, so the desktop rail collapses and Starlight’s fixed, collapsible “On this page” disclosure becomes the TOC. The article grows back to 768px.
- At 1024px the rail is absent, the sidebar is 220px and the article is 741px; Starlight’s compact TOC disclosure is shown.
- At 768px the sidebar becomes the existing drawer and the article is 689px.
- At 390/320px the article is 311/241px with the existing mobile TOC and no document-level horizontal overflow.
- The right rail was kept as Starlight’s extension point (`PageSidebar` override) rather than adding a second navigation system.

## Certification template

Changed in `src/components/CertificationPage.astro`, `src/components/PageTitle.astro`, `src/components/SitePageSidebar.astro`, `astro.config.mjs` and `src/styles/custom.css`.

- Removed the separate Starlight H1/title panel for certificate records. The compact certificate hero now owns the single H1.
- Hero combines badge, title, code, tier, lifecycle, description, official guide, AWS page and bookmark in one block. H1 is 2rem at desktop and the hero uses one divider, not a card per item.
- Status and changes is a compact grid: lifecycle, release date when verified, retirement date when verified and last-verified date. Language-retirement qualifications remain directly beneath the grid.
- Quick facts is four facts on one baseline (duration, questions, fee, passing score) and becomes 2×2 below 40rem.
- Official guide is two compact source rows; descriptions remain but no longer consume separate cards.
- Domains use an aligned name / progress / weight grid; the progress track is 4px instead of 2px.
- The inline 12-link “On this guide” navigation was removed because it duplicated the page outline. The sticky right rail now carries:
  - exam quick facts (code, tier, status, duration, questions, fee);
  - official exam guide, AWS certification page and tier link;
  - up to three related records in the same tier;
  - the Starlight “On this page” TOC.
- On mobile the right rail is replaced by the existing collapsible Starlight TOC disclosure. No duplicate TOC is rendered.
- Community content keeps its original heading order and attribution: audience/prerequisites, community preparation, strategy, video courses, documentation, practice tests, hands-on, community advice, exam-day notes, FAQs, related certifications, Reddit sources and verification.
- All 13 current and 6 archived certificate records were inspected; all retain one H1 and their original study content.

## Other page-type changes

- **Home:** the 13-exam directory now uses the full 1,296px row width with aligned tier/lifecycle columns. Structural component lists no longer inherit the 72ch prose measure. Hero, level index, quick links, offers, community, lifecycle changes and footer remain.
- **Catalogue and tier hubs:** at ≥1280px, the card wall is replaced by full-pane record rows with badge, code/title, description and tier/fee/duration columns. Small tiers no longer leave empty card slots. Below 1280px the existing two/one-column card grid returns. The duplicate single-tier group heading was removed; filter/sort/search and URL state are unchanged.
- **Updates:** full-width dated bulletin at desktop with date/category in a left column and title, summary and sources in the reading column. No right rail needed.
- **Vouchers:** flat offer records keep key dates visible, native `<details>` for full eligibility, source links and checked dates. Only the surrounding shell/rhythm changed.
- **Pathways:** at-a-glance tables now have a stage marker and connector in the first column; numbered sequences, caveats and sources are unchanged.
- **Guides, preparation, labs, programs, community and archive:** shared 240/768/224 shell and tighter heading/paragraph/list/table/card spacing. Existing tables, callouts, source lists, comparisons and eligibility rules are preserved.
- **404:** kept the custom splash page; one H1, direct route home, no density issue.

## Spacing tokens

Added semantic values in `src/styles/custom.css` and used them in the shell and certificate template:

- `--space-section`, `--space-block`, `--space-row`, `--space-card`, `--space-page-y`, `--space-page-x`
- Existing `--space-1` … `--space-9` remain the base scale.
- Removed the old 3rem title top padding and 2.5rem heading gaps; content panels, tables, lists and cards now share a tighter rhythm.
- Body text remains 1rem / 1.7–1.75 line-height; no body font below 14px was introduced for meaningful prose.

## Responsive QA

Viewports tested: **1440, 1280, 1200, 1024, 768, 390, 320**.

- No document-level horizontal overflow at any tested width.
- Wide tables at 390/320 scroll inside their bordered container and keep the existing “Shift table horizontally” affordance; the page itself does not overflow.
- Desktop rail: visible at ≥1280; collapses to the fixed TOC disclosure at 1152–1279.
- Sidebar: 240px ≥1280; 220px 800–1279; drawer <800.
- Article widths: 768px (1440/1200), 737px (1280), 741px (1024), 689px (768), 311px (390), 241px (320).
- Mobile drawer: opens right-side, traps focus, closes on Escape/backdrop; 10 documentation links, search and theme control present.
- Mobile TOC: opens as a native `<details>` list (11 certification links), closes on link selection and scrolls to the correct heading.
- Themes: light and dark checked on home, catalogue, certificate, guide and pathway. Status colours and text contrast are preserved.

## Interaction checks

- **Pagefind search:** opened the header search, queried `solutions architect`, got 5 results including the SAA and SAP certificate pages and the solutions-architect pathway.
- **Catalogue filters:** tier filter produced 5 Associate records and `?tier=Associate`; `?tier=Professional&lifecycle=beta` correctly produced an empty state; `?q=cloud&sort=code` returned CLF-C02 and SOA-C03 with the search/sort controls populated.
- **Bookmarks:** Save on SAA-C03 set `aria-pressed=true`, count 1 and wrote `awscert_bookmarks_v1`; the count persisted across navigation; the header dialog listed the saved page; removing it returned count 0.
- **Theme:** changed via Starlight’s select, updated `documentElement.dataset.theme` and persisted in `starlight-theme`.
- **TOC anchors:** selecting `#faq` from the mobile TOC closed the disclosure, updated the hash and scrolled the FAQ under the fixed header.
- **Legacy redirect:** `/associate/cloudops/` followed its meta refresh to `/certs/associate/cloudops-engineer-associate/`.
- **Official external links:** 128 unique `aws.amazon.com`, `docs.aws.amazon.com` and `skillbuilder.aws` URLs were sampled. 127 returned 200; `https://docs.aws.amazon.com/aws-certification/` returned 403 to the automated request (AWS bot protection), so it is recorded as reachable-but-blocked rather than broken.
- **RSS, llms.txt, robots, Markdown exports, sitemap:** all returned 200 from the final preview; all 77 sitemap routes have a matching `.md` export.
- **Base path:** every `href`/`src` beginning with `/` in the 108 built HTML files includes `/AWSCertificationsWiki`; zero root-relative leaks.

## Exact verification commands

```text
pnpm validate
validate: OK — 13 candidate exams, 6 retired/transition records, 5 vouchers (2 active, 1 redemption-open, 2 expired/closed), 8 changelog entries, 59 evidence sources

pnpm check
Result (39 files): 0 errors, 0 warnings, 0 hints

pnpm test:paths
withBase tests passed (11 assertions)

pnpm test:bookmarks
bookmark tests passed (71 assertions)

pnpm build
78 page(s) built
Pagefind: 108 HTML files indexed
sitemap-index.xml and sitemap-0.xml generated
```

Additional checks against the built preview:

```text
Sitemap content routes: 77; extra endpoints: 9; failures: 0
Legacy manifest routes: 32; failures: 0
Redirect files: 30; target/base-path failures: 0
Built HTML crawl: 108 files, 75 unique internal URLs, 0 failures
Root-relative asset/link leaks: 0
```

## Files changed

- `astro.config.mjs` — registered the right-rail component override.
- `src/components/PageTitle.astro` — suppresses the duplicate certificate H1 only.
- `src/components/SitePageSidebar.astro` — new rail with the compact exam fact sheet, official links, related records and standard TOC.
- `src/components/CertificationPage.astro` — compact certificate hero, status/quick-fact grids, compact sources/domains and removed duplicate inline guide nav.
- `src/components/ExamStatusBanner.astro` — formatted lifecycle dates and tighter banner.
- `src/styles/custom.css` — shell widths, semantic spacing tokens, responsive rail behaviour, directory-row catalogue, updates bulletin, pathway stage markers, list-measure fixes and typography/table rhythm.
- `DESIGN.md` — layout section and change log aligned with the new shell; content/data rules unchanged.
- `sources/space-efficiency-audit.md` — full route inventory and 1440px review record.
- `sources/space-efficiency-screenshots/` — 1440px full-page captures for all 77 routes, responsive captures, and theme/interaction evidence.

## Remaining limitations

- The available runtime is **Node 26.13.0**, while the repository declares Node `>=24 <25`. pnpm prints an engine warning; `check`, validation, path tests, bookmark tests and the production build all pass. This is an environment mismatch, not a site failure.
- The 1152–1279px range intentionally uses a collapsible TOC disclosure instead of the 224px rail; satisfying all three columns there would force the article below its 720px target.
- Long-form guide, preparation, lab, program, community and archive pages remain long because their content is long. The refactor removed shell and rhythm waste; it did not delete explanation, caveats, comparisons, sources or attribution.
- Tables above roughly 700px of intrinsic width scroll within their container on narrow screens. This is deliberate; shrinking the text further would violate the readability requirement.
- Screenshot review is Chromium-based. Firefox/Safari-specific rendering was not separately captured.
- The built HTML contains 437 unique external URLs. All 128 AWS-owned official URLs were sampled; social, course-provider and Reddit links were not exhaustively fetched because several block automated requests and would produce false negatives. No external URL was changed.
- Nothing was committed, pushed, merged or deployed.
