# MSFTHub → AWS component map

Reference inspected live: <https://msfthub.com/> at 1440, 1280, 1024, 768, 390 and
320px, light and dark. The reference is an information-architecture and interaction
model only; no Microsoft branding, assets, copy or code is used.

| Reference pattern | Observed treatment | AWS equivalent | File |
| --- | --- | --- | --- |
| Masthead | 64px bar, 1360px inner row, 14px nav, 288×36 search | same geometry; Home / Updates / Certification Hub / Community | `SiteHeader.astro`, `custom.css` |
| Brand | 32px white tile + compact wordmark | 34px white tile + existing official `aws-logo.svg`; no fabricated mark | `SiteHeader.astro`, `public/aws-logo.svg` |
| Utility row | Discord, Reddit, GitHub, mail, bookmark, theme | Reddit, GitHub, bookmarks, theme; search and drawer | `SiteHeader.astro` |
| Mobile drawer | right-side sheet, focus trap, theme/community utilities | 88vw right drawer, 44–48px rows, Escape/backdrop close | `SiteHeader.astro`, `custom.css` |
| Hero | 768px column, 14px eyebrow, 48px serif H1, 32px rule | same, one-sentence lede, two CTAs, compact level index | `HomePage.astro` |
| Announcement | compact reference near hero | `Latest verified` pill linking to the changed exam | `HomePage.astro` |
| 12-column home | 16px gap, 7/5 split | 749/531 split at 1440; stacked below 58rem | `HomePage.astro` |
| Dark onboarding | 749×371, 32px padding, 36px serif H2, three step tiles | 749×365, 32px padding, same three-step route | `HomePage.astro` |
| Quick access | three 239×167 cards, 20px padding | Hands-on, vouchers, latest updates | `HomePage.astro` |
| Offer board | 749px card, compressed rows, right status chips | flat offer rows with active/conditional/redemption chips and archive link | `HomePage.astro`, `VoucherTable.astro` |
| Community | 531px card, icon + label + arrow rows | Reddit, GitHub, contribution guide, rules | `HomePage.astro` |
| Recent status | 531px card, code + chip rows | current New/Beta/Changed/Retiring subset + archive link | `HomePage.astro` |
| Home footer | compact link row | independence note + Exams / Vouchers / Archive / RSS / Contributing | `HomePage.astro` |
| Catalogue shell | 320px sidebar, 768px content, 48px H1 | same, with search/sort/filter toolbar | `certs/index.mdx`, `ExamHubGrid.astro` |
| Area tabs | blue underline | All tiers / Business / Foundational / Associate / Professional / Specialty | `ExamHubGrid.astro` |
| Exam cards | 2-up, 376×~172, 12px radius, real badge | same; code title, name, 2-line description, tier/fee/duration, lifecycle chip, bookmark | `ExamCard.astro` |
| Lifecycle chips | 10px uppercase, semantic colours | New green, beta pink, changed violet, retiring red, retired neutral | `ExamCard.astro`, `HomePage.astro` |
| Certification page | breadcrumb, 48px H1, 768px content, no outline | same; verified lifecycle/facts before community guide | `CertificationPage.astro` |
| Voucher page | H1, 768px content, grouped offers, right outline | same; flat records, key dates, native `<details>`, source | `VoucherTable.astro`, `vouchers/index.mdx` |
| Updates/news | dated index | `/updates/` with all 8 verified changelog entries and source links | `UpdatesLog.astro`, `updates.mdx` |
| Docs | 320px sidebar, 48px serif H1, 16px/28px prose, ruled tables | same; 49rem measure, right outline only on long guides | `custom.css`, Starlight |
| Light canvas | `#e5e5e5` shell / white cards | `#f3f4f6` shell / white cards / `#f6f6f6` docs | `custom.css` |
| Dark canvas | `#262626` page / `#1f1f1f` cards / `#171717` onboarding | `#262626` page / `#1f1f1f` cards / `#1b2430` onboarding | `custom.css` |
| Type | IBM Plex Serif + IBM Plex Sans; 48px H1, 16px body | same, self-hosted via Fontsource; IBM Plex Mono for codes/dates | `custom.css`, `package.json` |

## Preserved behaviour

- Search: Pagefind modal, `?q=` handoff and catalogue search/filter/sort.
- Bookmarks: localStorage add/remove/persist, header count, native dialog.
- Navigation: breadcrumbs + BreadcrumbList JSON-LD, active nav, mobile drawer.
- Outputs: 30 legacy redirect pages + `/` + `/404.html` (32 legacy routes), RSS,
  `llms.txt`, Markdown endpoints, sitemap, canonicals.
- Base path `/AWSCertificationsWiki` through `withBase`; no root-relative leaks.
- Theme: Starlight light/dark/auto, persisted; no-JS fallback preserved.
- Accessibility: one H1, visible focus, `aria-pressed` filters, live count, focus-managed
  drawer/dialog, reduced-motion support.

## Intentional AWS differences

- 13 current + 6 archived AWS records instead of Microsoft's larger catalogue.
- Verified AWS lifecycle, fee, duration, score, domains and source dates are foregrounded.
- Voucher records carry explicit eligibility and deadlines; conditional awards are
  distinct from active offers and never red.
- The homepage is a compact community hub, not a Microsoft product marketing page.
- No Microsoft trademarks, logos, images, copy, CSS or component code are reproduced.
