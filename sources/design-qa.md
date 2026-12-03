# Final visual and functional QA

Date: 2026-12-03. Runtime: Node 24.23.0 (portable) + pnpm 10.34.9.
Site under test: production build at `http://localhost:4322/AWSCertificationsWiki/`.

## Gates run

```text
pnpm install --frozen-lockfile
  Lockfile is up to date, resolution step is skipped
  Already up to date
  Done in 1.5s using pnpm v10.34.9

pnpm validate
  validate: OK — 13 candidate exams, 6 retired/transition records, 5 vouchers
  (2 active, 1 redemption-open, 2 expired/closed), 8 changelog entries,
  59 evidence sources

pnpm check
  Result (36 files):
  - 0 errors
  - 0 warnings
  - 0 hints

pnpm test:paths
  withBase tests passed (11 assertions)

pnpm test:bookmarks
  bookmark tests passed (71 assertions)

pnpm build
  78 page(s) built in 17.98s
  Pagefind indexed 108 HTML files
  sitemap-index.xml created
  Complete!
```

The prebuild step reports 30 generated legacy redirect pages. The manifest records
**32 legacy public routes = 30 redirect pages + `/` + `/404.html`**. This is the
preserved 32-route inventory, not 32 redirect pages; no route was removed.

## HTTP and output checks

| Check | Result |
| --- | --- |
| 30 legacy redirect pages | 30/30 HTTP 200, each contains the base-prefixed target |
| Retained routes `/` and `/404.html` | 200 |
| Home, catalogue, certification, vouchers, active vouchers, updates, community, pathways, preparation, labs, programs, archive | 200 |
| `rss.xml` | 200, 8 items, self link correct |
| `llms.txt` | 200, includes Updates, certification catalogue, vouchers and archive |
| `sitemap-0.xml` | 77 URLs, all under `/AWSCertificationsWiki/`, includes `/updates/` |
| Markdown endpoints | `/index.md`, `/certs.md`, `/vouchers.md`, `/updates.md`, `/certs/associate/developer-associate.md` all 200 `text/markdown` |
| Canonical home | `https://awscertifications.github.io/AWSCertificationsWiki/` |
| Canonical updates | `https://awscertifications.github.io/AWSCertificationsWiki/updates/` |
| Root-relative `href`/`src` leaks | 0 on home, catalogue, certification, vouchers, updates, community, pathways, preparation |
| 404 page | `404.html` returns 200 with `Page not found`; the static host returns 404 for unknown paths and serves that document |
| Badge assets | official local badge files present under `public/badges/`; logo at `public/aws-logo.svg` |

## Browser flows (production preview)

- **Search:** opened Pagefind with the header control; query `solutions architect`
  returned **35 results** with base-prefixed links and highlighted terms.
- **`?q=` handoff:** `/certs/?q=developer&tier=Associate&lifecycle=current` pre-fills the
  search, applies the tier/lifecycle filters, shows 1 of 13 records and keeps the query
  string in sync.
- **Filters:** clicking Business updates `?tier=Business`; clear resets the query string,
  input, active filters and count to `Showing all 13 certifications`.
- **Sort:** `?sort=code` is applied and written to the URL.
- **No-results state:** query `zzzz` shows `No certifications match these filters.` and
  reveals the empty-state element.
- **Bookmarks:** Save on DVA-C03 changes to `Saved`, writes one localStorage entry,
  updates the header count to 1, and remains Saved after a full reload.
- **Theme:** switching the native theme select updates `data-theme`, persists
  `starlight-theme=light`, and changes the page surface.
- **Mobile drawer at 390px:** opens with `aria-expanded=true`, focuses the close control,
  makes `.main-frame` inert, closes with Escape, sets `aria-expanded=false`, restores the
  toggle focus and removes inert.
- **Voucher disclosure:** the native `<details>` opens and exposes the full eligibility
  and terms text.
- **Breadcrumbs:** DVA-C03 renders Home / Certifications / Associate certifications /
  AWS Certified Developer - Associate, one H1, one BreadcrumbList JSON-LD block and a
  base-prefixed canonical.
- **Redirects:** `/faq/` and the other 29 legacy paths contain the correct meta refresh
  target; no redirect loops.

## Lighthouse (production preview)

| Surface | Accessibility | Best Practices | SEO | Agentic Browsing |
| --- | --- | --- | --- | --- |
| Home, 1440 light | 100 | 100 | 100 | 100 |
| Home, 390 light | 100 | 100 | 100 | 100 |
| Home, 1440 dark | 100 | 100 | 100 | 100 |
| Vouchers, 1440 light | 100 | 100 | 100 | 100 |

All reports: 0 failed audits. The dev-only Astro toolbar “Learn more” link was the only
SEO failure in earlier dev previews; it is not present in the production build.

## Responsive/overflow checks

Document `scrollWidth` never exceeded `innerWidth` at 1440, 1280, 1024, 768, 390 or 320
on home, catalogue, certification, vouchers, updates, community, pathways or preparation.
The 15px difference observed in automation is the Windows scrollbar.

- Catalogue tier tabs wrap to a second row below 44rem instead of hiding options in a
  horizontal scroller.
- Pathway tables use a local `.table-container` scroll at 320/390 while the document
  remains at viewport width.
- No page required horizontal document scroll.

## Screenshots

- `reference-desktop.png`, `reference-mobile.png` — live MSFTHub.
- `aws-before-desktop.png`, `aws-before-mobile.png` — pre-pass AWS.
- `aws-after-desktop-light.png`, `aws-after-desktop-dark.png`,
  `aws-after-mobile-light.png`, `aws-after-mobile-dark.png` — final AWS.
- `final-{page}-{theme}-{width}.png` — 76 current images for home, catalogue,
  certification, vouchers, community, updates, pathway and preparation.
- `final-*-full-*.png` — full-page home, catalogue, certification, vouchers and updates.
- `fidelity-after-menu-*`, `fidelity-after-search-*`, `fidelity-after-bookmarks-*`,
  `fidelity-after-home-dark-toggle-1280.png` — interaction evidence.

The OpenCode browser-debug overlay is visible in some raw captures but is not page
content; it is ignored in the comparison.

## Remaining limitations

- shadcn MCP needs an OpenCode restart before its tools load; no React/shadcn runtime was
  added to the Astro project.
- Designer MCP is disabled after a Windows symlink-permission test failure (build passes).
- Stitch MCP is credential-pending (`STITCH_API_KEY` absent).
- Figma MCP is deferred because OpenCode is not in the supported client catalogue.
- The Updates Markdown endpoint now includes the full verified changelog rows and source
  links (`/updates.md`, 6.2 KB), in addition to the HTML page and RSS.
- The home hero is slightly taller than MSFTHub's because it includes the required CTAs
  and compact level index.
