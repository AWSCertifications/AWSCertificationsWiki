# AWS Certifications Wiki

An independent, community-maintained reference for AWS certifications, built for
[r/AWSCertifications](https://www.reddit.com/r/AWSCertifications/). The site turns
the subreddit's scattered FAQ, exam threads and study recommendations into a
searchable, source-linked wiki while keeping official AWS facts separate from
community experience.

- **Production site (deployed from `main`):** <https://awscertifications.github.io/AWSCertificationsWiki/>
- **Repository:** <https://github.com/AWSCertifications/AWSCertificationsWiki>
- **Issues and corrections:** <https://github.com/AWSCertifications/AWSCertificationsWiki/issues>
- **Community:** [r/AWSCertifications](https://www.reddit.com/r/AWSCertifications/)
- **Discord:** [AWS Cloud Community on Discord](https://discord.com/servers/amazon-web-services-aws-cloud-423842546947457024)
  — community-run and unofficial, not endorsed by AWS

> **Independence disclaimer:** AWS Certifications Wiki is not affiliated with,
> endorsed by or sponsored by Amazon Web Services. AWS and all related marks are
> trademarks of Amazon.com, Inc. or its affiliates. Always confirm exam,
> voucher and booking details on the linked official AWS or Pearson VUE page.

## Goals

- Give candidates one place to check the **current** exam code, lifecycle,
  fee, format, domains and official links for AWS certifications.
- Preserve the useful community material from the subreddit without presenting
  it as official AWS guidance.
- Publish only vouchers and discounts whose terms and dates can be verified,
  and keep expired offers clearly archived.
- Make every material claim traceable to a source and a verification date.
- Keep the legacy wiki's routes and historical material reachable during and
  after the migration.

## What v2 includes

The v2 Astro build contains **77 public pages** across the site's main sections,
plus a custom 404 page. At the v2 release, the data layer contained 13 current
exam records, 6 retired or transition exam records, 5 voucher records and 8
verified changelog entries, backed by 59 evidence sources.

| Section | Main routes | What is there |
| --- | --- | --- |
| Home | `/` | Verification coverage, certification directory, voucher board, quick links and recent verified changes |
| Certifications | `/certs/`, `/certs/business/`, `/certs/foundational/`, `/certs/associate/`, `/certs/professional/`, `/certs/specialty/` | Current exams by tier, with lifecycle, fees, domains and official links where verified |
| Retired exams | `/certs/archive/` | Dated records for retired or transition exam versions |
| Updates | `/updates/` | Verified changelog, also available as RSS |
| Exam guide | `/guide/`, `/guide/getting-started/`, `/guide/exam-experience/`, `/guide/exam-rescheduling/`, `/guide/exam-retakes/`, `/guide/exam-accommodations/`, `/guide/exam-benefits/` | Choosing, booking, sitting, rescheduling and retaking an exam |
| Pathways | `/pathways/` | Certification recommendations for cloud, data, developer, DevOps, ML, networking, security and solutions-architecture roles |
| Vouchers | `/vouchers/`, `/vouchers/active/`, `/vouchers/eligibility/`, `/vouchers/exam-pass-benefit/`, `/vouchers/archive/` | Verified offers, eligibility routes, the 50% Exam Pass Benefit and closed campaigns |
| Preparation | `/prepare/`, `/prepare/study-strategy/`, `/prepare/free-learning/`, `/prepare/practice-exams/`, `/prepare/practice-exam-scores/`, `/prepare/microcredentials/`, `/prepare/digital-badges/`, `/prepare/tutorials-dojo/` | Study planning, free resources, practice-test guidance and score interpretation |
| Hands-on | `/labs/`, `/labs/projects/`, `/labs/builder-center-sandbox/`, `/labs/free-tier/`, `/labs/aws-skill-builder/` | Projects, labs and sandboxes with cost and billing caveats |
| Programs | `/programs/` and six program pages | AWS training, community, student, military, women's and rewards programs |
| Community | `/community/`, `/community/rules/`, `/community/contributing/`, `/community/resources/` | Subreddit context, rules, contribution guidance and attributed resources |
| Archive | `/archive/`, `/archive/retired-certifications/`, `/archive/expired-vouchers/`, `/archive/discontinued-programs/` | Historical records kept for context, not current advice |

### Features

- **Catalogue search, filters and sorting.** Search by exam name or code, filter
  by tier and verified lifecycle, sort by tier, title or code, and share the
  resulting URL. Filter state is kept in the query string.
- **Collapsible home directory.** The certification directory expands on demand,
  filters by tier, and remembers the expanded/collapsed choice in local storage.
  The server-rendered list remains available without JavaScript.
- **Verified lifecycle and evidence.** Lifecycle, fee, duration, score, official
  page and official guide are tracked as separate facts with their own evidence.
- **Certification badge artwork.** Official AWS badge images are shown where a
  badge exists; exams without one get a neutral code tile rather than invented
  artwork.
- **Local bookmarks.** Pages can be saved and removed from a drawer in the
  header. Bookmarks live in the browser only and are never sent to a server.
- **Light, dark and automatic themes.** Starlight's theme selector is available
  in the header on desktop and mobile.
- **RSS.** `/rss.xml` publishes the verified changelog with absolute,
  base-prefixed links.
- **`llms.txt`.** `/llms.txt` describes the site structure and canonical URLs
  for language-model and agent consumers.
- **Markdown endpoints.** Every public documentation page has a plain-Markdown
  version. Examples:
  - `/certs/associate/developer-associate.md`
  - `/certs/associate/dva-c03.md` (exam-code alias)
  - `/certs/professional/sap-c03.md`
  - `/pathways.md`
  - `/prepare/study-strategy.md`
  - `/index.md`
- **Sitemap, robots and SEO metadata.** Astro's sitemap integration writes
  `/sitemap-index.xml` and `/sitemap-0.xml`; `/robots.txt` points to the sitemap;
  pages include canonical, Open Graph and Twitter metadata, with breadcrumb
  structured data on nested pages.
- **Legacy route preservation.** All 32 legacy routes are accounted for: 30 are
  static, `noindex` redirect stubs and the home and 404 routes are retained.
- **Contribution templates.** Structured GitHub issue forms cover incorrect
  certification facts, broken links, exam-prep resource suggestions routed to
  Council review, vouchers and general documentation improvements. The
  pull-request template carries the evidence, validation and resource-governance
  checklist.
- **Accessibility and responsive behaviour.** Keyboard-accessible controls,
  visible focus styles, reduced-motion handling, a mobile menu, and layouts that
  avoid horizontal overflow at narrow widths.

## Stack

- [Astro 7](https://astro.build/) with static output
- [Starlight](https://starlight.astro.build/) for documentation, routing and the
  built-in Pagefind search index
- [TypeScript](https://www.typescriptlang.org/) with Astro's strict config
- [pnpm](https://pnpm.io/) 10, pinned through `packageManager`
- [@astrojs/rss](https://docs.astro.build/en/recipes/rss/) for the changelog feed
- [Pagefind](https://pagefind.app/) search assets generated by Starlight
- GitHub Actions and GitHub Pages for build, validation and deployment
- No client-side framework. Interactive features are small vanilla-JavaScript
  islands in Astro components.

## Requirements

- **Node.js 24** (`.node-version`; `package.json` enforces `>=24 <25`)
- **pnpm 10.34.9** (pinned in `package.json`)
- Git

## Local development

```bash
git clone https://github.com/AWSCertifications/AWSCertificationsWiki.git
cd AWSCertificationsWiki
corepack enable
pnpm install --frozen-lockfile
pnpm dev
```

Open <http://localhost:4321/AWSCertificationsWiki/>. The production base path is
`/AWSCertificationsWiki`, so local URLs include it too.

`pnpm install` without `--frozen-lockfile` is fine for local experimentation, but
pull requests and CI use the frozen lockfile.

## Commands

| Command | Purpose |
| --- | --- |
| `pnpm install --frozen-lockfile` | Install exactly the locked dependency versions. |
| `pnpm dev` | Start the Astro development server with hot reload. |
| `pnpm validate` | Validate catalogue IDs, enums, evidence references, verified facts and voucher rules. |
| `pnpm check` | Run Astro and TypeScript diagnostics. |
| `pnpm test:paths` | Test the `withBase()` helper against base-path edge cases. |
| `pnpm test:bookmarks` | Test bookmark storage, URL safety and the drawer contract. |
| `pnpm build` | Generate legacy redirects, then build the static site into `dist/`. |
| `pnpm preview` | Serve the production build locally, including the base path. |

Run the full release gate before opening a pull request:

```bash
pnpm install --frozen-lockfile
pnpm validate
pnpm check
pnpm test:paths
pnpm test:bookmarks
pnpm build
```

The catalogue validator also has a fixture self-test:

```bash
pnpm exec tsx scripts/validate-catalog.ts --self-test
```

`pnpm build` runs `scripts/generate-redirects.mjs` first. That script regenerates
the legacy redirect stubs under `public/` from `migration-manifest.json`. Edit
the manifest, not the generated HTML.

## Architecture

```text
.github/
  workflows/deploy.yml          # Build, validate and deploy dist/ to Pages from main
  workflows/link-check.yml      # Weekly Lychee external-link check
  ISSUE_TEMPLATE/               # Structured correction, resource and voucher forms
  PULL_REQUEST_TEMPLATE.md      # Evidence and validation checklist
astro.config.mjs                # Site URL, base path, Starlight sidebar and components
src/
  components/                   # Exam cards, grids, status banners, voucher table,
                                # bookmark button/drawer, header, breadcrumbs
  content/docs/                 # Public MDX pages:
                                #   archive/, certs/, community/, guide/, labs/,
                                #   pathways/, prepare/, programs/, vouchers/
  data/
    evidence.ts                 # EvidenceSource registry and VerifiedFact helpers
    exams.ts                    # Current and retired exam metadata
    vouchers.ts                 # Voucher records and expiry buckets
    changelog.ts                # Verified changelog entries
    community.ts                # Canonical Reddit, Discord and GitHub links
  lib/
    paths.ts                    # withBase() for the GitHub Pages base path
    exam-links.ts               # Current/retired exam route helpers
    bookmarks.ts                # Browser-only bookmark storage
    markdown-export.ts          # Markdown endpoints and llms.txt rendering
    exam-badges.ts              # Exam-code to badge-artwork mapping
  pages/
    404.astro                   # Custom not-found page
    [...slug].md.ts             # Plain-Markdown endpoints for every page
    rss.xml.ts                  # Verified changelog feed
    llms.txt.ts                 # llms.txt endpoint
    robots.txt.ts               # Crawl rules and sitemap location
  styles/custom.css             # AWS amber/slate design tokens and layout
public/
  badges/                       # Official AWS certification badge artwork
  favicon.svg, aws-logo.svg
  <legacy-route>/index.html     # Generated redirect stubs (do not edit by hand)
scripts/
  validate-catalog.ts           # Data validation and fixture self-test
  test-paths.ts                 # Base-path tests
  test-bookmarks.ts             # Bookmark contract tests
  generate-redirects.mjs        # Legacy redirect generator
sources/
  official-verification-ledger.json
  reddit-source-manifest.json
  reddit-extractions/           # Paraphrased research notes; raw JSON is not committed
  *.md                          # Audits, verification reports and QA records
  release-evidence/             # Curated v2 release screenshots
_legacy_docs/                   # Preserved MkDocs content
_legacy_mkdocs.yml              # Preserved MkDocs configuration
overrides/                      # Preserved MkDocs theme overrides
requirements.txt                # Legacy MkDocs toolchain only
migration-manifest.json         # Legacy routes, targets and redirect decisions
```

The legacy MkDocs files are kept for audit and rollback reference. The active
site is the Astro/Starlight build; the legacy toolchain is not used by CI.

## Data and evidence policy

Every material fact is represented by a `VerifiedFact<T>`:

```ts
type VerificationStatus = 'verified' | 'pending' | 'conflicted' | 'historical';

interface VerifiedFact<T> {
  value: T | null;
  status: VerificationStatus;
  evidence: EvidenceSource[];
  notes?: string;
}
```

The public site exposes a value only when its status is `verified`. Pending,
conflicted and historical fields stay `null` rather than falling back to a guess.

### Source types

- **Official** — AWS certification pages, AWS exam guides, AWS blogs and named
  exam-provider pages such as Pearson VUE. These support exam codes, lifecycle,
  fees, durations, domains, dates and voucher terms.
- **Community** — r/AWSCertifications threads and replies. These are attributed
  to their authors and linked to the original discussion. A community claim is
  not official verification.
- **Firsthand** — an individual's exam experience or result report. It is kept
  as attributed community context, sampled rather than generalized, and is never
  used to establish an official rule.
- **Third-party** — courses, practice tests, books and other providers. These
  may be recommended with a compatibility label
  (`verified-for-current-exam`, `potentially-reusable-not-verified`, `outdated`
  or `unknown`), but they do not establish official exam facts.
- **Historical** — retired exam versions, expired vouchers and closed programs.
  These are clearly dated and are not presented as current guidance.

When sources disagree, the record stays `conflicted`, both claims and both
sources are kept, and no value is published until an authoritative source
resolves it.

Hard rules:

1. **No URL, no claim.** A verified fact needs a real `http(s)` source.
2. **Verification is per field.** One verified field does not verify a whole exam.
3. **Unknown stays `null`.** Never substitute a default, an estimate or an old value.
4. **Conflicts stay visible.** Do not pick a side without evidence.
5. **Official and community sources stay separate.**
6. **Expired or unverified vouchers are never shown as active.**
7. **Reddit posts and comments are never edited by this project.**

The source registry lives in `src/data/evidence.ts`. The research ledger,
per-source manifests and audit reports are in `sources/`.

## Contributing

The wiki has two contributor categories. **General contributors** may submit
vouchers and benefits with official evidence, correct official certification
facts with AWS evidence, propose changelog entries, fix bugs, broken links,
accessibility, UI or ordinary documentation, and suggest study resources. They
may not add, edit, remove or approve course, practice-test, book, tutorial, lab
or study-resource listings.

**Council of Testers members** maintain those listings directly and verify exam
and version coverage, domain relevance, provider attribution, free/paid/account
access, pricing caveats, dump or misleading claims, and compatibility warnings.
Official AWS facts remain governed by official AWS, Pearson VUE or
issuing-provider sources.

A resource suggestion is not publication. The path is: suggestion issue ->
active Council review -> Council-prepared update -> second, different,
unconflicted Council review -> maintainer merge. No self-approval. Council
membership is administered exclusively by r/AWSCertifications moderators through
subreddit modmail; there is no GitHub application, roster or team, and
membership grants no repository write or merge rights. The maintainer retains
final merge and publication authority. Ownership, employment, teaching, sales,
affiliate, sponsorship and other material interests must be disclosed, and
conflicted people recuse. No self-promotion in listings, proxy additions,
rankings, AWS-endorsement claims or pass guarantees. The full policy is in the
[public contribution guide](https://awscertifications.github.io/AWSCertificationsWiki/community/contributing/).

1. Open an issue with the matching form in `.github/ISSUE_TEMPLATE/`:
   incorrect certification, broken link, exam-prep resource, voucher or
   promotion, or documentation improvement.
2. Fork the repository and create a short-lived branch from `main`.
3. Make the smallest change that addresses the issue. Keep factual changes
   separate from wording or layout changes.
4. For factual changes, add the source URL and the date it was checked. Official
   AWS or exam-provider sources are required for exam facts and voucher terms.
5. Run the full command gate above. `pnpm validate` is mandatory for data changes.
6. Open a pull request and complete `.github/PULL_REQUEST_TEMPLATE.md`. Include
   screenshots for visual changes.
7. A maintainer reviews the sources and merges to `main`. Merging is the only
   path to production.

Do not add secrets, personal data, voucher codes, confidential exam content or
raw Reddit JSON. Do not edit Reddit posts or comments. Do not delete or rewrite
`_legacy_docs/`, `_legacy_mkdocs.yml`, `sources/`, migration manifests or audit
reports without maintainer approval.

The public contribution guide is included in the deployed site at
`/community/contributing/`, with its source in
[`src/content/docs/community/contributing.mdx`](src/content/docs/community/contributing.mdx).

## Deployment

GitHub Pages deploys through `.github/workflows/deploy.yml`; there is no
competing deploy workflow.

1. A push to `main`, or a manual run on `main`, starts the build job.
2. The job uses Node 24 and pnpm from `packageManager`, installs with
   `--frozen-lockfile`, then runs `pnpm validate`, `pnpm check`, `pnpm test:paths`,
   `pnpm test:bookmarks` and `pnpm build`.
3. The build uploads `dist/` with `actions/upload-pages-artifact`.
4. A separate deploy job with `pages: write` and `id-token: write` deploys the
   artifact through the `github-pages` environment.

Only `refs/heads/main` can build or deploy. Pull requests never deploy. The
repository must have **Settings → Pages → Build and deployment → Source:
GitHub Actions** selected; the workflow does not change repository settings.

Deployment status is visible in the repository's Actions tab. A green build is
not the same as a completed deployment: confirm the Pages deploy job and then
open the production URL.

`.github/workflows/link-check.yml` runs every Monday at 06:00 UTC and on manual
dispatch. It uses [Lychee](https://github.com/lycheeverse/lychee) with
`.lychee.toml`; `.lycheeignore` excludes only hosts that block automated clients
(Reddit and a few bot-protected course and badge sites) plus one exact AWS
documentation root URL that returns 403 to automated clients. A failure writes
the report to the job summary and opens or updates an issue titled
`Scheduled link check found broken links`.

## Project status and limitations

- Data verification is ongoing. A page may show an unknown field, a pending note
  or no official link because that field has not been verified — not because a
  value was guessed.
- The Reddit corpus is 26 mapped sources (the parent FAQ plus 25 linked
  discussions). Bodies were reviewed in full for 18 sources; comments were
  sampled, not exhaustively read, and the per-page notes record the coverage.
- Vouchers expire and program terms change. The active offers page is a snapshot
  of the last build; check the linked official terms before paying.
- The legacy MkDocs site is preserved for history and route continuity, not as a
  second production source.
- The project does not publish exam dumps, voucher codes, pass-rate claims or
  invented social proof.

## License and attribution

The repository is released under the [MIT License](LICENSE).

AWS certification names, badge artwork and related marks belong to Amazon Web
Services and are used for identification only. Reddit material is paraphrased
and attributed to its authors and original threads; it remains subject to
Reddit's terms. Third-party courses and practice tests are referenced for
community context and are not endorsed by this project.
