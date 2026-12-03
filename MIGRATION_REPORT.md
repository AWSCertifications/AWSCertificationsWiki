# Migration Report — AWSCertificationsWiki v2

Last updated: 2026-12-02 (Phase 3)

This report tracks the migration from the legacy MkDocs Material site to the Astro/Starlight certification hub. It is updated at every phase. Phase 1 covered audit, source inventory, legacy preservation and scaffold. Phase 3 adds the public content build, canonical routes, legacy redirects, the source coverage matrix and the replacement FAQ draft. No deployment, Reddit change or Phase 4 work was performed.

## Phase 1 status

- Branch: `v2-astro-starlight`
- Baseline commit: `1fbf58d` (pristine MkDocs snapshot before migration)
- Astro: 7.4.14, Starlight: 0.43.2, Node target: 24, package manager: pnpm 10.34.9
- Legacy MkDocs content preserved in `_legacy_docs/` (32 Markdown pages plus assets)
- Legacy MkDocs configuration preserved as `_legacy_mkdocs.yml`
- Source and migration manifests created
- No Reddit post or comment was modified

## Source coverage (Phase 1 baseline)

| Source | Count | Status at Phase 1 |
| --- | --- | --- |
| Parent FAQ (`1nf3cab`) | 1 | Body read for link order; comments not reviewed |
| Linked discussions | 25 | Metadata verified; bodies and comments not reviewed |
| Threads mapped to target pages | 25/25 | Provisional targets recorded |

At the end of Phase 1, all 25 thread records were `not-started` for content retrieval. Phase 2A subsequently completed body review and sampled comment review for all 26 sources; the Phase 3 coverage table below records the result.

The parent FAQ uses 16 top-level items. Top-level item 13 literally reads "leaving blank"; it sits between item 12 (practice exam scores) and item 14 (projects and hands-on). The Advanced Networking discussion is nested at item 5.2, not at the blank. `blankFaqItems` records `"13"`.

## Legacy route coverage

- Legacy Markdown pages: 32
- Manifest routes: 32
- Routes preserved 1:1: 32
- Routes requiring redirects at Phase 1: 0
- Unresolved routes: 0

The Phase 3 build preserves these routes as redirect stubs where the canonical route moved; the old URLs still resolve. See Legacy route status below.

The `/404.html` route uses a custom `src/pages/404.astro`. Starlight's injected 404 route is disabled with `disable404Route: true`, which removes the previous docs-entry lookup warning while preserving the static 404 output.

## Audit findings

### Navigation and configuration

- `_legacy_mkdocs.yml` defines the `Programs & Initiatives` navigation group twice.
- `_legacy_mkdocs.yml` defines `extra_css` twice.
- `builder-center-sandbox.md` appears in two legacy navigation groups.
- These defects are recorded for the Phase 3 information architecture; they are not part of the Phase 1 scaffold.

### Stale content

- `_legacy_docs/vouchers-discounts.md` is dated 14 June 2026 but still presents offers as active whose deadlines have passed: AI Get Certified registration closed 15 August 2026; AIF2CLOUD deadlines were 30 September and 30 November 2026; the Professional/Specialty 50% offer was valid until at least 30 June 2026. Reference date: 2 December 2026.
- The page must not be republished as-is. Voucher content was rebuilt from verified official terms in Phase 3; see `sources/voucher-verification-report.md` and `sources/migration-coverage.md`.

### Exam-code drift

- Developer guide still uses `DVA-C02`.
- Solutions Architect Professional guide still uses `SAP-C02`.
- Security guide and certification pathways reference `SCS-C02`.
- CloudOps guide mixes `SOA-C02` and `SOA-C03`.
- Machine Learning guide covers `MLA-C01` with `MLA-C02` transition dates.
- At Phase 1, no `AIB-C01` page existed; the Phase 3 catalogue now includes it.
- At Phase 1, no archive, updates/changelog or explicit exam-dumps policy page existed. Archive and exam-integrity pages now exist; changelog entries are surfaced on the home page, but there is no standalone `/updates/` route.

All exam lifecycle facts were verified against AWS sources in Phase 2C on 2026-12-02; see `sources/exam-verification-report.md` and `src/data/exams.ts`.

### Links and placeholders

- Phase 1 legacy-docs link audit: 310 internal links checked; one reported match (`404.md -> ?q=`) is a search-query false positive. No broken internal Markdown links found.
- No `TODO`, `TBD`, `FIXME`, lorem ipsum or placeholder text found in the legacy docs.

## Verification evidence (Phase 1)

| Command | Result |
| --- | --- |
| `pnpm install --frozen-lockfile` | Passed; lockfile up to date |
| `pnpm check` | 0 errors, 0 warnings, 0 hints (6 files) |
| `pnpm test:paths` | Passed, 11 assertions |
| `pnpm build` | Passed; static output, 2 pages, sitemap and Pagefind generated |

Build output includes `/AWSCertificationsWiki/` in canonical URLs, sitemap links, stylesheet paths, scripts and edit links. Generated files include `dist/index.html`, `dist/404.html`, `dist/sitemap-index.xml`, `dist/sitemap-0.xml` and Pagefind search assets.

Known build warning: none. The earlier `[content] Entry docs → 404 was not found.` warning was eliminated by the custom 404 page and `disable404Route: true`.

## Phase 3 status

Reference date: 2026-12-02. Branch: `v2-astro-starlight`.

- 76 MDX public pages across ten content areas; the build emitted 77 pages including the custom 404.
- 13 current exam pages and six retired/transition archive pages built.
- 47 unique source destination routes checked in `src/content/docs/` and again in `dist/`; 47/47 exist.
- 32 legacy routes accounted for: 30 static redirect stubs plus `/` and `/404.html`.
- 26/26 Reddit sources mapped; 0 orphaned.
- Replacement FAQ draft created at `REPLACEMENT_FAQ_POST.md`; unpublished and not posted.
- Phase 4 not started.

## Phase 3 source coverage

| Source | Count | Status |
| --- | --- | --- |
| Parent FAQ (`1nf3cab`) | 1 | Mapped to `/`, `/guide/` and `/guide/getting-started/`; item 13 left blank |
| Linked discussions | 25 | 25/25 mapped to final routes or an explicit archive page |
| **Total** | **26** | **26/26 mapped; 0 orphaned** |
| Complete body retrieval | 18/26 | Body reviewed in full; comments still sampled, not exhaustively read |
| Partial comment coverage | 8/26 | Body reviewed; the comment sample is incomplete |

The full per-source matrix, destinations and archive decisions are in `sources/migration-coverage.md`.

### Partial comment coverage (8 sources)

| Reddit ID | Comments sampled | Limitation |
| --- | --- | --- |
| `1q0vu4p` | 30/117 | Later eligibility corrections and post-November-2026 offers may be missing |
| `1db1vhf` | 23/55 | Later DVA-C03 scope and provider-update reports may be missing |
| `1iqaqck` | 7/10 | Nested replies, including retirement and provider discussion, were not captured |
| `1l1pmnr` | 19/56 | Later result-timing reports and corrections may be missing |
| `1it2onf` | 26/63 | Later link fixes and 2026 currency checks may be missing |
| `199nbun` | 19/40 | Later free/paid tier changes and AWS Educate corrections may be missing |
| `1t9buyp` | 10/15 | The badge ranking is truncated after the Security entry |
| `1kx9s2q` | 6/16 | Post-August-2025 ETC reward status is not covered |

`retrievalStatus: complete` means the body was reviewed in full. It does not mean every comment was read, and it is not a publication approval.

## Phase 3 content areas

| Area | Pages | Examples |
| --- | --- | --- |
| Home | 1 | `/` |
| Certifications | 26 | `/certs/`, five tier hubs, 13 current exams, archive index and six retired versions |
| Exam guide | 7 | `/guide/` plus getting started, exam experience, benefits, rescheduling, retakes and accommodations |
| Learning pathways | 9 | `/pathways/` plus eight role pathways |
| Vouchers | 5 | `/vouchers/`, active, archive, eligibility and Exam Pass Benefit |
| Preparation | 8 | `/prepare/` plus study strategy, free learning, practice exams, scores, badges, microcredentials and TutorialsDojo |
| Hands-on | 5 | `/labs/`, projects, Skill Builder, free tier and Builder Center sandbox |
| Programs | 7 | `/programs/` plus community builder, cloud institute, students, women, military and rewards |
| Community | 4 | `/community/`, rules, contributing and resources |
| Archive | 4 | `/archive/` plus retired certifications, expired vouchers and discontinued programmes |

The build also contains the custom 404 and the 30 generated redirect pages.

## Legacy route status

- The legacy inventory has 32 public routes.
- 30 content routes now resolve through static redirect stubs under `public/`, generated by `scripts/generate-redirects.mjs` during `prebuild`.
- Every stub carries a canonical URL, a meta refresh, a visible link and `noindex`.
- `/` and `/404.html` remain native routes, so all 32 legacy routes are accounted for.
- All 30 redirect targets resolve to a built Phase 3 page under the `/AWSCertificationsWiki/` base path.
- 47/47 final source destinations exist in `src/content/docs/` and in `dist/`.
- 3,746 internal `href`/`src` references in `dist/` were checked under the base path; 0 were broken.

No legacy content file was deleted or rewritten in place. The MkDocs snapshot remains under `_legacy_docs/`, and the original configuration remains `_legacy_mkdocs.yml`.

## Unresolved facts and conflicts

- **ANS-C01 retirement date:** the source thread says the last test date was 2026-08-25; the AWS-verified value is 2026-12-31. The wiki uses the verified date and records the conflict. No separate ANS archive page exists because the exam is still in its final delivery window.
- **Old exam versions:** the DVA-C02, SAP-C02, SOA-C02, SCS-C02 and MLA-C01 threads predate the current exam versions. Their material is archived or labelled outdated. No current-version community thread exists for DVA-C03, SAP-C03 or MLA-C02.
- **No AIB-C01 thread:** the 13th current exam page has no matching Reddit source, so no community guide was invented. AIB-C01 is beta; AWS has not announced a GA date, so the record stays beta.
- **Voucher offers:** the 2026 voucher thread contains no offer that is confirmed active at the reference date. Expired AIF2CLOUD and Q1/Q2 2026 campaigns are archive material. The 25% + retake and Pearson VUE 20% offers remain expired and unverified. Active offers come only from the verified voucher data.
- **Microcredential count:** the Reddit post says five; the April 2026 AWS blog listed four. No primary page enumerating five was retrieved, so the count is not asserted and the official catalogue is linked instead.
- **Third-party resources:** course editions, regional prices, AWS Educate free-tier status, badge counts and ETC successor status remain unverified. They are labelled as community-reported or historical.
- **Comment coverage:** eight threads have partial comment coverage. A later correction in those trees could contradict a preserved claim.
- **Permalinks:** all 25 discussion URLs are retained from the 2026-12-02 extraction manifest. They were not re-fetched during this documentation pass.
- **FAQ item 13:** the original is literally blank. The replacement draft preserves the blank and does not invent a topic.

## Phase 3 verification evidence

| Command or check | Result |
| --- | --- |
| `pnpm validate` | Passed: 13 candidate exams, 6 retired/transition records, 5 vouchers, 8 changelog entries, 59 evidence sources |
| `pnpm check` | Passed: 0 errors, 0 warnings, 0 hints (27 files) |
| `pnpm test:paths` | Passed: 11 assertions |
| `pnpm test:bookmarks` | Passed: 71 assertions |
| `pnpm build` | Passed: 30 redirect pages generated, 77 pages built, Pagefind and sitemap created |
| Built route audit | 13/13 current exam pages, 6/6 retired archive pages, 47/47 matrix destinations |
| Internal link audit | 3,746 refs checked in `dist/`; 0 broken |
| Base-path check | `/AWSCertificationsWiki/` present in built HTML |

The local run used Node v26.13.0, which emitted an unsupported-engine warning against the required Node 24 range. The warning did not stop validate, check, tests or build.

## Manual review / blockers

- The repository arrived as a ZIP export with no `.git` history. A local git repository was initialized and the pristine snapshot committed before branching. No remote was configured.
- `.github/workflows/deploy.yml` is still the legacy MkDocs Pages workflow. It will not build the Astro site until adapted in Phase 4. It was intentionally left untouched in Phase 3 to avoid an unverified deployment change.
- Phase 2A completed body review and sampled comment review for all 26 sources. Eight threads remain partial at the comment level; see the table above.
- Official exam and voucher facts were verified in Phase 2C on 2026-12-02. Third-party courses, regional prices, badge counts and community-reported offers remain unverified.

## Phase 4

Phase 4 not started. No deployment, push, merge, publication or Reddit change was performed. Phase 4 requires separate maintainer authorization.
