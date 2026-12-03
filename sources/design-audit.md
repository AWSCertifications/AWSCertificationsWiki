# Design audit — MSFTHub fidelity pass

Date: 2026-12-03. Reference: <https://msfthub.com/>. Local site:
`http://localhost:4321/AWSCertificationsWiki/` (Astro dev; production build verified
separately).

The persistent brief is `DESIGN.md`. The pattern-to-AWS map is
`sources/design-reference-map.md`. Tooling is recorded in
`sources/design-tooling-audit.md` and `sources/design-tooling-inventory.md`.

## 1. Method

- Read `AGENTS.md`, the design prompt, the typed data and every component that renders
  the home, catalogue, certification, voucher, updates and documentation shells.
- Inspected MSFTHub live at 1440, 1280, 1024, 768, 390 and 320px in light and dark.
  Measured the header, hero, 7/5 grid, cards, type, colour, radius, spacing and
  responsive navigation with browser DOM/computed styles.
- Captured baseline, reference and post-change screenshots under
  `sources/design-screenshots/`.
- Ran the real site, not just the build: DOM measurements, overflow checks, console
  messages, keyboard/focus checks, search, filters, bookmarks, theme toggle and the
  mobile drawer.
- Re-checked the production preview after `pnpm build` and re-ran the visual checks.

## 2. Reference measurements

| Element | MSFTHub at 1440 | AWS implementation |
| --- | --- | --- |
| Masthead | 64px; inset 1360px row; 14px nav | 64px; 1360px row; 14px nav |
| Brand | 32px tile + compact wordmark | 34px white tile with existing official AWS wordmark SVG |
| Search | 288×36; 8px radius | 288×36; 8px radius |
| Home container | 85rem max; 32px gutters; 1296px content | 85rem; 32px gutters; 1296px content |
| Hero H1 | Plex Serif 48px/48px; 768px column | Plex Serif 48px/48px; 768px column |
| Home hero block | 768px wide; 32px rule | 768px wide; 32px rule |
| Home grid | 12 cols; 16px gap; 749/531 split | 12 cols; 16px gap; 749/531 split |
| Onboarding | 749×371; 32px padding; 16px radius; `#171717` dark card | 749×365; 32px padding; 16px radius; `#232f3e`/`#1b2430` |
| Quick card | 239×167; 20px padding; 16px radius | 239×168; 20px padding; 16px radius |
| Community | 531×338; 24px padding; 48px rows | 531×352; 24px padding; 44–48px rows |
| Status card | 531px; 24px padding; 48px rows | 531px; 24px padding; 48px rows |
| Catalogue measure | 768px inside 320px sidebar | 768px inside 320px sidebar |
| Exam card | 2-up; ~376×172; 12px radius | 2-up; ~376×172; 12px radius |
| Docs H1 | 48px serif | 48px serif |
| Docs body | 16px/28px | 16px/28px |
| Docs H2 | 28px serif | 28px serif |
| Right outline | 200–215px on guide pages | 215px on guide/voucher pages |
| Light canvas | home `#e5e5e5`, docs `#f6f6f6`, cards white | home/body `#f3f4f6`, docs `#f6f6f6`, cards `#ffffff` |
| Dark canvas | `#262626` page, `#1f1f1f` cards, `#171717` onboarding | `#262626` page, `#1f1f1f` cards, `#1b2430` onboarding |

MSFTHub overflows horizontally at 320 and 390px in its hero cards. The AWS
implementation does not copy that defect; every audited page has `scrollWidth <=
innerWidth` (the 15px difference is the Windows scrollbar).

## 3. Baseline defects found

1. Fabricated blue `AWS` letter square in the masthead instead of the existing official
   AWS wordmark asset.
2. A five-card certification-level wall between the hero and the onboarding block. At
   1440px it moved the reference 7/5 grid from y≈433 to y≈713 and duplicated the
   catalogue's job.
3. Soft shadows and a hover translate on home cards that the reference does not use.
4. `VoucherTable.astro` had an unclosed `@media print {` at the top of its style block.
   Screen rendering therefore used an older two-column card block, while the intended
   flat offer-record rules were applied only in print. The visible result was a duplicate
   "VOUCHERS & BENEFITS" eyebrow, a large empty gap and cards instead of an offer board.
5. Homepage lifecycle chips used redemption blue for `BETA` and conditional amber for
   `RETIRING`; beta was not distinct and retiring was not red.
6. Catalogue and tier pages repeated the title as H1 + H2 + component H2.
7. Exam cards had a full-card link, a bookmark control and an extra chevron.
8. Certification pages had ~80px of dead space between the action row and the first
   fact section.
9. `Updates` in the masthead was an anchor to `/#changes`; the typed `CHANGELOG` had no
   full dated route.
10. The OpenCode browser-debug overlay appears in captured screenshots. It is not page
    content and is excluded from visual comparison.

## 4. Implemented changes

### Masthead and brand

- Replaced the fabricated blue square with `public/aws-logo.svg`, copied from the
  preserved official legacy asset. The mark sits in a 34px white tile and is decorative
  because the link text names the site (`src/components/SiteHeader.astro`,
  `src/styles/custom.css`).
- Added the real `Updates` route to desktop and drawer navigation; `Updates` now has an
  active state instead of being an anchor.
- Kept the 64px row, 288px search, four primary links, utility cluster, bookmarks and
  theme control.

### Homepage

- Removed the five-card level wall and its 280px of CSS.
- Added a compact one-line level index under the hero CTAs:
  `Business 1 · Foundational 2 · Associate 5 · Professional 3 · Specialty 2`.
  It links to the existing tier routes and uses existing counts.
- Tightened the hero top padding (56px → 48px), removed card shadows and the hover
  translate. The reference 7/5 grid now starts at y=485 with the hero content included,
  rather than y=713.
- Changed quick access "Latest updates" and the status-card "All updates" link to the new
  `/updates/` route.
- Kept the reference sequence: hero → onboarding → quick access → offer board →
  community → recent status changes → quiet footer.

### Status semantics

- `BETA` uses the distinct pink token (`--chip-beta-*`).
- `RETIRING` uses the red warning token (`--chip-warning-*`).
- `CONDITIONAL` uses amber (`--voucher-conditional-*`).
- `REDEMPTION` uses blue (`--voucher-redemption-*`).
- `ACTIVE`, `NEW` and `CURRENT` use green; `CHANGED` uses violet; `RETIRED` is neutral.
- Status is always word + colour, never colour alone.

### Catalogue

- Removed the duplicate `heading` props from every `ExamHubGrid` instance. The catalogue
  now has H1 `Certifications`, an H2 `Current certifications`, and tier H3s only.
- Removed the extra chevron from `ExamCard`; the whole card remains one link and the
  bookmark remains the only overlaid control. Hover underlines the code/title.
- Preserved the search field, sort, tier tabs, lifecycle filters, count live region,
  bookmark action, real badges, verified facts and archive link.
- Added URL state for `q`, `tier`, `lifecycle` and `sort` (replaceState, no history
  spam), so `?q=developer&tier=Associate` opens the same filtered view. Tier tabs wrap to
  a second row below 44rem instead of hiding options in a horizontal scroller.

### Certification detail

- Reduced the page gap and hero bottom padding so "Status and changes" follows the action
  row at a normal editorial rhythm instead of ~80px of empty space.
- Replaced the one-sided status rule with a full-border tinted lifecycle notice.
- Kept the 768px reading measure, badge, code/tier/current line, dark official-guide
  action, AWS-page link, bookmark, verified date, source link and no right outline.

### Vouchers

- Removed the stray `@media print {` wrapper so the intended flat offer-record CSS applies
  on screen. Active and conditional offers now render as readable two-column records
  with key dates and expandable terms.
- Removed the duplicate eyebrow and reduced the masthead/gap.
- Conditional warning now uses amber with a full border; `RETIRING` is not used here.
- Changed "table below" to "list below" in the page intro.
- Removed the row-level one-sided colour bar; status is a pill + word.
- Kept all voucher data, dates, eligibility, sources and disclosure text unchanged.

### Updates

- Added `src/content/docs/updates.mdx`, `src/components/UpdatesLog.astro` and the sidebar
  entry. It renders all 8 verified changelog entries with date, category, summary and
  official source links. `tableOfContents: false` avoids an empty outline on a page whose
  entries are component-rendered.
- The homepage still shows only the recent 7-row status subset and links to the full log.

### Documentation shell

- Kept the 320px sidebar, 768px measure, 48px serif H1, 16px/28px prose, ruled tables and
  neutral active pill.
- The new Updates route uses the same Starlight shell and Markdown endpoint generation.

## 5. Current measurements and checks

At 1440px (light or dark; only colour tokens change):

- Header row 1360px inside 1440; 64px high; brand tile 34px; search 288×36.
- Hero H1 48px/48px, 768px wide; hero block 341px including the level index.
- 7/5 grid 1296px wide; left 749px, right 531px; 16px gap.
- Onboarding 749×365; quick card 239×168; community 531×352; status 531×606.
- Catalogue content measure 768px; exam card 374×~172.
- No document-level horizontal overflow at 1440, 1280, 1024, 768, 390 or 320.
- Catalogue tabs and pathway tables use intentional local horizontal scroll at 390/320
  while the document remains at viewport width.

## 6. Browser, console and accessibility findings

- Console: no uncaught page errors on home, catalogue, certification, vouchers, updates,
  community, pathway or preparation pages. The only recurring 404 observed was
  `/favicon.ico` from the browser's default probe; the site serves `/favicon.svg` via the
  head and this does not affect layout.
- Production Lighthouse (not the dev toolbar build): home desktop light 100/100/100/100,
  home mobile light 100/100/100/100, home desktop dark 100/100/100/100, vouchers desktop
  light 100/100/100/100 for accessibility, best practices, SEO and agentic browsing; 0
  failed audits in every run.
- One H1 per page; the home splash title is removed and the hero H1 carries `_top`.
- Focus rings are visible on header links, card links, filters, bookmarks, voucher
  disclosures and the drawer close control.
- Mobile drawer: opens at 390px, traps focus, closes with Escape/backdrop, returns focus
  to the toggle, and locks the page behind it.
- Search: Pagefind modal opens from the header and mobile drawer; `?q=` handoff and
  catalogue search/filter/sort remain intact.
- Bookmarks: add/remove/persist through localStorage; header count and dialog update.
- Theme: light/dark switch persists; both themes were screenshot-checked.
- Dark status chips: active green, conditional amber, redemption blue, retiring red,
  beta pink, retired neutral.
- Vercel Web Interface Guidelines review applied: visible focus retained, image
  dimensions on the logo and badges, no `transition: all`, the catalogue input has
  `name="q"`/`autocomplete="off"`, the search button's accessible name is fixed across
  desktop/mobile, and the brand link name now comes from its visible text.

## 7. Impeccable critique (degraded, single context)

This ran in a delegated subagent with no separate Assessment A/B agent tool, so it is
recorded as `DEGRADED: single-context (delegated run)`. The detector was still run:

```text
impeccable detect --json <changed UI files>
→ []  (no findings)
```

The critique itself:

- **Specificity:** strong. The masthead, 7/5 home grid, level index, offer board and
  lifecycle rows read as a certification directory, not a generic AI SaaS page.
- **Strengths:** (1) the hero-to-onboarding-to-offer sequence matches the reference and
  keeps the catalogue reachable; (2) lifecycle and voucher states are explicitly worded
  and semantically coloured; (3) long-form pages preserve a 768px reading column and
  source attribution.
- **Heuristic scores:** visibility 4, match to real world 4, user control 4, consistency
  4, error prevention 4, recognition 4, flexibility 4, aesthetic/minimalism 4, error
  recovery 3, help/documentation 4. Next points: a dedicated “no results” recovery link
  on the catalogue (error recovery) and a clearer “what changed” summary on the Updates
  hero.
- **P2 finding:** on the vouchers page the page-level H2 `Active offers` and the component
  H3 `Open now` sit close together. They are semantically different (section vs offer
  group), but the hierarchy could be flattened later by making the group heading the
  section heading when only one group is rendered.
- **P3 finding:** the compact level index wraps to three lines at 320px. It remains
  legible and does not overflow; no change was made because shortening the labels would
  lose the tier names.
- **P3 finding:** the `Latest verified` pill truncates only at very narrow widths; it
  wraps instead, which is preferable to a tooltip.

## 8. Research recommendations applied

UI/UX Pro Max returned a “Marketplace / Directory” pattern with search as the primary
action, flat surfaces, no shadows and visible focus. The implementation adopted the
search-first catalogue, flat bordered cards, the compact offer rows and the 4.5:1/focus/
reduced-motion checks. Its suggested Inter typeface and green palette were rejected
because the observed MSFTHub reference and `DESIGN.md` specify IBM Plex Serif/Sans and
AWS-neutral surfaces; the brief and reference take priority.

The 21st.dev search returned compact sidebar/banner/status patterns; only the
announcement-pill and right-aligned status-chip ideas were adapted into Astro. No React
component was copied. shadcn was configured as a pattern reference only and no shadcn or
Tailwind runtime was added.

## 9. Remaining differences and limitations

- The AWS site has 13 current records and 6 archived versions, so the home offer/status
  boards are shorter than MSFTHub's 16-row catalogue.
- AWS offer records carry explicit eligibility, dates and official sources; they cannot
  be reduced to a single discount pill without losing verified facts.
- The certification page foregrounds verified lifecycle and sources before community
  preparation; MSFTHub foregrounds resource cards. This is an intentional product
  difference, not a visual defect.
- The reference's photographic/solid banner is replaced by a compact announcement pill,
  as required by the prompt's anti-banner rule.
- The OpenCode browser-debug overlay is present in raw screenshots but is not part of the
  page; the final comparison ignores it and it does not ship.
- Figma MCP is deferred because OpenCode is not in Figma's supported client catalogue.
- Designer MCP is disabled after a Windows-only symlink test failure; its build succeeds.
- Stitch is credential-pending (`STITCH_API_KEY` absent).
- shadcn MCP is configured but requires an OpenCode restart; no React or shadcn runtime
  was added to the Astro project.

## 10. Screenshot map

- Reference: `reference-desktop.png`, `reference-mobile.png`, plus
  `fidelity-ref-*` and `ref-msfthub-*` at 1440–320 in both themes.
- Before: `aws-before-desktop.png`, `aws-before-mobile.png`, plus
  `refine-home-before-*` and `fidelity-before-*`.
- After: `aws-after-desktop-light.png`, `aws-after-desktop-dark.png`,
  `aws-after-mobile-light.png`, `aws-after-mobile-dark.png`, plus `final-*` for home,
  catalogue, certification, vouchers, community, updates, pathway and preparation at
  1440, 1280, 1024, 768, 390 and 320.
- Interaction evidence: `fidelity-after-menu-*`, `fidelity-after-search-*`,
  `fidelity-after-bookmarks-*`, `fidelity-after-home-dark-toggle-1280.png`.
