# Phase 4.5 visual QA

- Repo: `repository root`
- Branch: `v2-astro-starlight`
- HEAD: `524e4c0 feat: redesign homepage and improve navigation`
- Date: 2026-12-02
- Runtime: Node `v24.23.0` (portable PATH), pnpm `10.34.9`
- Browser: Playwright Chromium (desktop viewport), light and dark themes
- Preview: built `dist/` served under `/AWSCertificationsWiki/`

## Gate results

| Command | Result |
| --- | --- |
| `pnpm install --frozen-lockfile` | Pass. Lockfile up to date. Warning: ignored build script `esbuild@0.28.2`. |
| `pnpm validate` | Pass. 13 candidate exams, 6 retired/transition records, 5 vouchers (2 active, 1 redemption-open, 2 expired/closed), 8 changelog entries, 59 evidence sources. |
| `pnpm check` | Pass. 35 files, 0 errors, 0 warnings, 0 hints. |
| `pnpm test:paths` | Pass. 11 assertions. |
| `pnpm test:bookmarks` | Pass. 71 assertions. |
| `pnpm build` | Pass. 77 pages, Pagefind index over 107 HTML files, sitemap generated. |

Build output is the artifact used for browser QA. No source, content, data, config, package, workflow or manifest files were edited.

## Link and base-path checks

`node a temporary link-check script`:

| Metric | Count |
| --- | ---: |
| HTML files scanned | 107 |
| Links checked | 5,209 |
| Broken links | 0 |
| Root-relative base leaks | 0 |
| Broken sample | none |
| Base-leak sample | none |

Additional browser check on the built site for `/`, `/certs/`, `/certs/associate/developer-associate/`, `/vouchers/`, `/vouchers/archive/`, `/guide/`, `/pathways/` and `/pathways/developer/`:

- 0 internal `href`/`src`/`srcset` paths resolving outside `/AWSCertificationsWiki/`.
- 0 same-origin HTTP responses >= 400.
- 0 broken images (`naturalWidth === 0`).
- Relative content links resolve correctly under the base path.

## Browser matrix

Preview command was attempted on port 4321. Port 4321 was already occupied by a separate process, so Astro preview served on `http://localhost:4322/AWSCertificationsWiki/`; all results below are from that built-site server.

Viewports tested: `1440x900`, `390x844`, plus an overflow sweep at `320`, `390`, `768`, `1024`, `1280`, `1440`, `1920`.

| Page | Light | Dark | Checks performed |
| --- | --- | --- | --- |
| `/` | Pass | Pass | Hero, eyebrow/headline/copy, discovery search, primary/secondary CTAs, credential-map badges, 4 stats, 5 level cards, 6 resource cards, 8 timeline entries, footer. |
| `/certs/` | Pass | Pass | 13 cards; 12 real badge `<img>` assets plus the AIB-C01 neutral fallback; search, tier, lifecycle, clear and sort. |
| `/certs/associate/developer-associate/` | Pass | Pass | Certification hero, real badge, status/lifecycle, meta (duration, questions, fee, passing score), 16 guide sections, TOC, bookmark. |
| `/vouchers/` | Pass | Pass | 2 offer cards, APCR conditional warning, 2 details disclosures, official-source links. |
| `/vouchers/archive/` | Pass | Not separately captured | Q2 2026 closed/redemption card and Q2 details disclosure. |
| `/guide/` | Pass | Pass | TOC, breadcrumbs, quick-reference table, source attribution; 1440 and 390 dark checks clean. |
| `/pathways/` | Pass | Pass | Pathway table, section hierarchy, sources; 1440 and 390 dark checks clean. |
| `/pathways/developer/` | Pass | Pass | Pathway page layout and related navigation; 1440 and 390 dark checks clean. |

### Catalogue interaction results

| Action | Result |
| --- | --- |
| Search `security` | 1 visible card: AWS Certified Security - Specialty; live region: “Showing 1 of 13 certifications”. |
| Clear filters | 13 visible cards restored; live region: “Showing all 13 certifications”. |
| Tier `Business` | 1 visible card: AWS Certified AI Business Strategist. |
| Sort `Title A–Z` | First cards: Advanced Networking, AI Business Strategist, AI Practitioner, Cloud Practitioner. |
| Sort `Tier` | Tier-grouped order, starting Business → Foundational → Associate. |

### Other interaction results

| Feature | Result |
| --- | --- |
| Homepage search | `SAA-C03` filtered the catalogue to 1 card; URL updated to `?q=SAA-C03#certifications`; catalogue search focused. Deep link `?q=Security#certifications` pre-filled and filtered on load. |
| Theme toggle | Desktop header select switched light → dark and dark → light; `data-theme` and `localStorage` updated. Mobile menu theme select also switched both ways. |
| Mobile navigation | Opens/closes with `aria-expanded` state, 10 primary links, search, bookmarks, docs, theme control, body scroll lock. No horizontal overflow while open. |
| Bookmarks | Save → “Saved” (`aria-pressed=true`); persisted across reload; drawer listed the saved page and correct base-path link; QA bookmark removed afterwards. |
| Voucher disclosures | Both `/vouchers/` details and the Q2 archive details opened and rendered full terms without overflow. |

## Console and overflow

- Console errors/page errors during isolated page loads and the interaction flow: **0**.
- The shared Playwright browser buffer contained historical 404s from other test sessions (including `/final-missing-check/`); isolated per-navigation capture for this QA run was clean.
- Horizontal overflow: **0** on all tested routes at every width from 320 to 1920.
- Specifically, the previously noted 1440px homepage overflow is **not reproduced**: `scrollWidth === clientWidth` at 1440, with 0 overflow, in both light and dark themes. Header nav, search, actions and hero columns all fit.
- At 320px, the header brand and three icon controls fit without overlap.
- No clipping or overlap found in catalogue cards, certification hero, voucher cards, mobile menu, or footer.

## Screenshots

Required viewport captures (PNG):

| File | Size |
| --- | --- |
| `sources/phase45-screenshots/desktop-light.png` | 1440x900 |
| `sources/phase45-screenshots/desktop-dark.png` | 1440x900 |
| `sources/phase45-screenshots/mobile-light.png` | 390x844 |
| `sources/phase45-screenshots/mobile-dark.png` | 390x844 |
| `sources/phase45-screenshots/catalogue-light.png` | 1440x900 |
| `sources/phase45-screenshots/certification-light.png` | 1440x900 |
| `sources/phase45-screenshots/vouchers-light.png` | 1440x900 |

Full-page evidence variants:

- `desktop-light-full.png`, `desktop-dark-full.png`
- `mobile-light-full.png`, `mobile-dark-full.png`
- `catalogue-light-full.png`, `certification-light-full.png`, `vouchers-light-full.png`

Full-page PNGs are 1425px wide on desktop and 375px wide on mobile because Chromium excludes the classic scrollbar from the captured content area; the required viewport PNGs are exactly 1440x900 and 390x844.

## Remaining visual defects / notes

No blocking visual defects were found. The 1440px homepage overflow previously noted is fixed.

Minor, non-blocking observations:

1. **Q2 2026 is only on the archive page.** `/vouchers/` shows the 2 active offers and links to the archive; the Q2 2026 “Redemption open” card, purchase-closed date (30 Jun 2026), initial-exam date (31 Dec 2026) and retake date (30 Apr 2027) are on `/vouchers/archive/`, not `/vouchers/`. If acceptance requires Q2 dates directly on `/vouchers/`, that is an information-architecture/content gap.
2. **Stale “table” wording on vouchers.** The intro says “Every offer in the table below”, but the active offers are rendered as cards. This is a copy mismatch, not a layout failure.
3. **Two `h1` elements on the homepage.** One is the 0x0 Starlight page title and one is the visible hero heading. No visual impact, but it is a semantic/accessibility redundancy worth cleaning up in a later content pass.
4. **Install warning.** pnpm reports the ignored `esbuild@0.28.2` build script. It did not affect validation, checks or the production build.

## Limitations

- Chromium emulation only; no physical iOS/Android device or Safari/Firefox pass.
- Browser QA covered representative routes and the full overflow sweep, not all 77 built pages interactively.
- External links were not fetched; the link checker validates local `dist/` targets and base paths only.
- Screenshots use a cleared bookmark store so the default “Save” state is shown.
- Preview server was run on port 4322 because port 4321 was already in use by another process.
