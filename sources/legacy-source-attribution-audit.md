# Legacy source attribution audit

- Review date: 2026-12-04
- Branch: `docs/aib-c01-resource-follow-up`
- Scope: public MDX under `src/content/docs/`
- Purpose: remove bare repository paths from public pages, give material claims a clickable source, and label legacy material as historical.

## Method

All 77 public MDX files were searched. Pages with a match were inspected; pages with a bare path or unsupported provenance claim were edited. The five AIB-C01 follow-up files already modified in the working tree were not touched.

Search patterns:

- `_legacy_docs/`
- `Legacy page:`
- `Legacy wiki page:`
- `migration input`
- `legacy snapshot`
- `reviewed on 2026-12-02`
- Backticked internal paths: `` `src/...` ``, `` `sources/...` ``, `` `_legacy_docs/...` ``, `` `package.json` ``, `` `.node-version` ``, `` `AGENTS.md` ``, `` `CONTRIBUTING.md` ``
- Source and verification prose containing `legacy`, `migration`, `src/data`, `sources/`, `migration-manifest` or a repository filename
- `Last reviewed: 2026-12-02` in the pages changed by this audit

## Counts

- Legacy path occurrences found: **23** across 15 pages.
  - 15 explicit `_legacy_docs/FILENAME.md` path occurrences across 13 pages.
  - 1 legacy archive-directory mention in the contributor guide.
  - 7 prose references to a legacy page without a path, across 2 pages (`programs/index.mdx` and `vouchers/archive.mdx`).
- Other bare internal paths found: **21 occurrences of 14 distinct paths** across 6 pages (`src/data`, `sources/`, `src/content/docs`, `src/components`, `package.json`, `.node-version`, `AGENTS.md`, `CONTRIBUTING.md`).
- Pages changed: **17**.
- Unique legacy files linked: **9**.
- Legacy references left as bare paths: **0**.
- All nine GitHub legacy links were checked by HTTP HEAD on 2026-12-04 and returned 200.

The direct GitHub links contain `_legacy_docs/` in the URL. That is expected and is not a bare path shown as citation text.

## Page inventory

| Page | Finding | Disposition |
| --- | --- | --- |
| `community/rules.mdx` | `_legacy_docs/subreddit-rules.md`; old agreement section 2.1b presented as current | Linked the archived rules as a historical snapshot. Added live subreddit and rules links, the current AWS agreement sections (1.6, 1.7, 2.2(g), 2.4, 2.5) and the exam-security blog. Kept moderator, AWS, Reddit and wiki standards distinct. Removed 2.1b as a current reference. |
| `community/index.mdx` | `_legacy_docs/subreddit-rules.md`; `_legacy_docs/contributor-guide.md` | Replaced both with descriptive GitHub links. Added live subreddit/rules and the contributor guide. Stated that live rules and moderator decisions control. |
| `community/contributing.mdx` | `_legacy_docs/`, `sources/`, `src/content/docs/`, `src/data/`, `src/components/`, `src/data/exams.ts`, `src/data/vouchers.ts`, `AGENTS.md`, `CONTRIBUTING.md`, `package.json`, `.node-version` | Converted every path to a clickable GitHub link or removed the path from prose. Added a concise public-page source rule. Corrected the stale branch name. |
| `community/resources.mdx` | `sources/reddit-extractions/` | Replaced with a GitHub tree link and retained the Reddit attribution and coverage caveat. |
| `programs/rewards.mdx` | `_legacy_docs/etc-rewards.md` | Linked the archived ETC and Cloud Institute pages as historical references. Kept the Reddit ETC thread with author, dates and permalink. Labelled points, vouchers and credits historical, not current AWS policy. |
| `programs/women.mdx` | `_legacy_docs/programs-similar-skills-to-jobs.md` | Linked the archive. Confirmed current re/Start and rekindle facts against official pages. Labelled the 20-week women's track and Brazil Women in Cloud route as historical/unconfirmed. Added the current WoW link and noted the audience difference between the WoW and rekindle pages. |
| `programs/students.mdx` | `_legacy_docs/programs-similar-skills-to-jobs.md`; `sources/official-resource-audit.md`; `sources/voucher-verification-report.md` | Linked the legacy page and removed the two internal audit paths. Replaced legacy claims with current official AWS Educate, AWS Academy, Scholars and Skills to Jobs links. Narrowed the country list, corrected the Academy student-discount claim and replaced unverified Scholars numbers with the official 2026 figures. |
| `programs/military.mdx` | `_legacy_docs/programs-similar-skills-to-jobs.md`; `sources/official-resource-audit.md` | Linked the legacy page and removed the internal audit path. Verified apprenticeship, re/Start, Educate and Amazon support programs against official pages. Narrowed apprenticeship eligibility to veterans and spouses and labelled the legacy USD 50 Educate credit claim historical. |
| `programs/cloud-institute.mdx` | `_legacy_docs/aws-cloud-institute.md` | Linked the archive as historical. Labelled the closure date and Q2 2026 cohort as legacy-recorded. Recorded that the former AWS page returned 404 on 2026-12-04. Removed the unsupported "official pages linked above" line. |
| `programs/community-builder.mdx` | `_legacy_docs/aws-community-builder.md` | Linked the archive as historical. Recorded the official waitlist state on 2026-12-04 and retained the 2027-window caveat. |
| `programs/index.mdx` | Prose references to legacy pages without a path | Replaced the table and sources prose with four descriptive GitHub legacy links. |
| `archive/expired-vouchers.mdx` | `_legacy_docs/vouchers-discounts.md`; `src/data/vouchers.ts` | Linked the voucher dataset and the dated 2026-06-14 legacy snapshot. Stated that the legacy page alone cannot decide expiry. Kept the Reddit ETC thread with author, dates and permalink. |
| `archive/discontinued-programs.mdx` | `_legacy_docs/aws-cloud-institute.md`; `_legacy_docs/etc-rewards.md` | Linked both archives. Labelled the Cloud Institute closure as legacy-recorded and noted the 404. Retained the ETC timeline as historical/community-reported. |
| `archive/retired-certifications.mdx` | `src/data/exams.ts` | Replaced with a GitHub link to the exam dataset. |
| `labs/free-tier.mdx` | `_legacy_docs/free-learning.md` | Linked the archive as historical. Replaced the old "12 months" planning assumption with the current Free plan terms from `aws.amazon.com/free/` and kept AWS Budgets. |
| `labs/builder-center-sandbox.mdx` | `_legacy_docs/builder-center-sandbox.md` | Linked the archive as historical. Replaced the legacy limits table with the current official announcement: 8 hours, one sandbox per week resetting Sunday, no personal account or credit card, automatic cleanup, 15-minute readiness. Removed unsupported legacy restrictions. |
| `vouchers/archive.mdx` | Prose reference to the legacy voucher page without a path | Added the archived voucher link, labelled it a 2026-06-14 historical snapshot, and kept the official terms as the authority. |

Pages with a legacy mention but no bare path and no change:

| Page | Finding |
| --- | --- |
| `archive/index.mdx` | `Last reviewed: 2026-12-02`; no legacy path or claim. |
| `certs/**/*.mdx` (14 pages) | Prose references to "the legacy guide" as community context. No repository path was exposed. Claims were already labelled compatibility, historical or unverified in context. Not changed by this audit. |
| `labs/aws-skill-builder.mdx` | "legacy-link problem" heading; no repository path or unsupported legacy claim. |
| `prepare/free-learning.mdx` | Generic reference to a legacy Skill Builder link redirect; no repository path. |
| `prepare/practice-exams.mdx`, `prepare/study-strategy.mdx`, `prepare/tutorials-dojo.mdx`, `pathways/developer.mdx`, `pathways/devops.mdx`, `pathways/security.mdx` | "migrated" or "research note" wording about provider coverage; no repository path and no legacy-source claim requiring a link. |

## Legacy files

| Legacy file | Pages | Disposition |
| --- | --- | --- |
| `_legacy_docs/subreddit-rules.md` | `community/rules`, `community/index` | Linked as a historical snapshot. General rules retained; dump rule retained; old section 2.1b replaced with current agreement sections. |
| `_legacy_docs/contributor-guide.md` | `community/index`, `community/contributing` | Linked as historical. Community-maintained framing retained; old workflow replaced by the current contributor guide. |
| `_legacy_docs/programs-similar-skills-to-jobs.md` | `programs/women`, `programs/students`, `programs/military`, `programs/index` | Linked as historical. Descriptions retained with date/uncertainty labels; country list, 20-week format, military route and USD 50 credit claim narrowed or labelled historical. |
| `_legacy_docs/aws-community-builder.md` | `programs/community-builder`, `programs/index` | Linked as historical. Categories, benefits and 2026 timeline retained as historical; current status checked against the official page. |
| `_legacy_docs/aws-cloud-institute.md` | `programs/cloud-institute`, `archive/discontinued-programs`, `programs/rewards`, `programs/index` | Linked as historical. Closure, costs and grants retained as historical; no live official page found. |
| `_legacy_docs/etc-rewards.md` | `programs/rewards`, `archive/discontinued-programs`, `programs/index` | Linked as historical. ETC timeline and points quote retained as historical/community-reported; current availability unverified. |
| `_legacy_docs/vouchers-discounts.md` | `archive/expired-vouchers`, `vouchers/archive` | Linked as a 2026-06-14 historical snapshot. The 50%-off and 12-month claims are retained only as contradicted legacy claims. |
| `_legacy_docs/free-learning.md` | `labs/free-tier` | Linked as historical. The 12-month summary is retained only as a historical statement; current terms come from AWS. |
| `_legacy_docs/builder-center-sandbox.md` | `labs/builder-center-sandbox` | Linked as historical. Legacy limits replaced by the official July 2026 announcement. |

## Claims retained, narrowed, made historical or removed

| Page | Claim | Result |
| --- | --- | --- |
| Community rules | Agreement "Section 2.1b" | Removed as current. The live agreement now uses 2.1 for validity; confidentiality is 1.6 and the testing prohibition is 2.2(g). |
| Community rules | "Immediate permanent ban" | Retained as a moderator rule, explicitly not an AWS penalty. |
| Community rules | Dump and voucher-resale prohibitions | Retained and linked to current agreement sections 1.6, 1.7, 2.2(g), 2.4 and 2.5. |
| Community rules | Eight general subreddit rules | Retained; checked against the live rules page on 2026-12-04. |
| Community index | Legacy community rules and contributor framing | Retained as linked historical context. |
| Contributing | Old MkDocs workflow | Replaced by the current Astro workflow and current repository links. |
| Rewards | ETC points, vouchers and credits | Retained as historical/community-reported; not current AWS policy. |
| Women | 20-week women's re/Start track | Labelled historical; not stated on the current official re/Start page. |
| Women | Women in Cloud, Brazil | Labelled historical; the current Skills to Jobs page reviewed lists Germany, Spain and the United States, not Brazil. |
| Women | Amazon rekindle format | Updated to the current official description for Amazon India. |
| Women | Amazon WoW | Added the current official link; noted that the WoW and rekindle pages describe different audiences. |
| Students | AWS Academy "100% discount for students" | Narrowed. The current page lists 100% exam discounts for educators, and a 12-month Skill Builder subscription and ETC access for students. |
| Students | AWS AI & ML Scholars numbers and dates | Replaced with official 2026 figures: 100,000 learners, 4,500 funded Nanodegree places, applications closed. No 2027 cycle stated. |
| Students | Skills to Jobs country list | Narrowed to the official list reviewed (Germany, Spain, United States); the wider legacy list is labelled historical. |
| Military | Apprenticeship eligibility | Narrowed to veterans and spouses; "transitioning service members" labelled historical. |
| Military | Apprenticeship outcome | Narrowed from "full-time roles at Amazon" to preparation for careers at Amazon, subject to open roles. |
| Military | Completion and placement figures | Replaced the undated legacy figures with Amazon's published 1,000+ apprentices and 90% instructor-led completion rate, labelled as Amazon's figures. |
| Military | USD 50 AWS Educate credit | Retained as a historical claim; not found on the current AWS Educate page. |
| Military | Amazon support programs | Updated to the current Amazon military careers descriptions. |
| Cloud Institute | Closure date and final cohort | Labelled legacy-recorded; live AWS page returned 404. |
| Cloud Institute | Official pages "linked above" | Removed; no official Cloud Institute page was linked or live. |
| Community Builders | 2026 application timeline | Retained as historical; official page now shows a waitlist and no 2027 window. |
| Free tier | "12 months" allowance | Removed as a current planning assumption. Replaced with the current Free plan: USD 100 + up to USD 100 credits, six months, then account closure unless upgraded. |
| Builder Center Sandbox | 8-hour session, weekly cap, no account/credit card, automatic cleanup | Replaced the legacy "not verified" framing with the official July 2026 announcement. |
| Builder Center Sandbox | "Internet access and installed tools may be limited" | Removed; not supported by the official announcement. |
| Expired vouchers | Legacy page as a current offer list | Relabelled a dated 2026-06-14 historical snapshot. |
| Vouchers archive | Legacy "50% off" and "12 months validity" | Retained only as contradicted historical claims, with the official terms controlling. |

## Live checks performed on 2026-12-04

- `https://aws.amazon.com/certification/certification-agreement/` — agreement last updated 2026-07-17; sections 1.6, 1.7, 2.1, 2.2(g), 2.4 and 2.5 read.
- `https://aws.amazon.com/blogs/training-and-certification/protecting-aws-certification-value-through-security-measures/` — AWS Exam Security, 25 June 2025.
- `https://www.reddit.com/r/AWSCertifications/` — subreddit reachable.
- `https://www.reddit.com/r/AWSCertifications/about/rules/` — redirected to a moderator view that did not render the rule list. `https://old.reddit.com/r/AWSCertifications/about/rules/` rendered the live rules; the eight general topics and the dump rule were read.
- `https://aws.amazon.com/training/restart/` and `https://aws.amazon.com/training/restart/how-to-apply/`.
- `https://aws.amazon.com/education/awseducate/`.
- `https://aws.amazon.com/training/awsacademy/`.
- `https://aws.amazon.com/about-aws/our-impact/scholars/`.
- `https://aws.amazon.com/government-education/skills-to-jobs-tech-alliance/` and the United States page.
- `https://atoz.amazon/en-us/jobs/teams/amazon-web-services/technical-apprenticeships`.
- `https://atoz.amazon/en-us/jobs/career-programs/military`.
- `https://atoz.amazon/en-us/jobs/career-programs/rekindle`.
- `https://atoz.amazon/en-us/jobs/career-programs/university/women-of-the-world`.
- `https://builder.aws.com/community/community-builders` — waitlist visible; FAQ answers were collapsed and not read.
- `https://aws.amazon.com/free/` and `https://aws.amazon.com/aws-cost-management/aws-budgets/`.
- `https://aws.amazon.com/about-aws/whats-new/2026/07/aws-builder-center-sandbox/` and `https://builder.aws.com/workshops`.
- `https://aws.amazon.com/builder-center/` — returned 404.
- `https://aws.amazon.com/cloud-institute/` — returned 404.
- All nine GitHub `_legacy_docs` links and the linked GitHub repository files/directories — HTTP HEAD returned 200.

## Unavailable or unverified

- AWS Cloud Institute has no live official page. The 2026-06-30 closure, Q2 2026 final cohort, tuition bands and grant amounts remain legacy-recorded and are not independently confirmed.
- AWS Community Builders' FAQ answers were not expanded. The 2027 application window remains unverified; the official page showed a waitlist.
- The normal Reddit rules URL rendered a moderator view without the rule list. The rules were read through old.reddit; no rule text was changed.
- The Reddit ETC thread was not re-fetched for this audit. The author, dates, permalink and comment coverage come from the existing 2026-12-02 extraction.
- 2027 program cycles for Community Builders, AWS AI & ML Scholars, re/Start cohorts and other programs are not announced on the pages reviewed.
- The women's 20-week re/Start format and the military-specific re/Start route remain historical and were not confirmed by a current AWS page.
- ETC points, vouchers and credits remain historical. Current availability is unverified.
- The 25% and Pearson VUE voucher rows in the expired-vouchers archive remain unverified, as recorded on that page.

## Verification

Run with Node.js 24.23.0 and pnpm 10.34.9:

| Command | Result |
| --- | --- |
| `pnpm validate` | `validate: OK — 13 candidate exams, 6 retired/transition records, 5 vouchers (2 active, 1 redemption-open, 2 expired/closed), 8 changelog entries, 103 evidence sources` |
| `pnpm check` | 39 files checked, 0 errors, 0 warnings, 0 hints |
| `pnpm test:paths` | `withBase tests passed (11 assertions)` |
| `pnpm test:bookmarks` | `bookmark tests passed (71 assertions)` |
| `pnpm build` | 78 pages built, 108 HTML files indexed, 30 legacy redirect pages generated |

Built-output scan:

- 108 built HTML files scanned with tags stripped.
- Search terms: `_legacy_docs/`, `Legacy page:`, `Legacy wiki page:`, `migration input`, `legacy snapshot`, `src/data/`, `sources/`, `package.json`, `.node-version`.
- Result: **0 text hits**. Direct GitHub URLs in `href` attributes are not counted as displayed paths.

Browser QA against the local preview build:

- 17 changed pages × 1440, 390 and 320 px × light and dark = **102 combinations**.
- 0 horizontal-overflow violations at page level; wide tables scroll inside their own container.
- 0 broken images, 0 empty or `#` links, 0 missing same-page anchors.
- 0 bare-path strings in rendered text.
- Rule pages show the live subreddit rules and the AWS Certification Program Agreement links.
- Every `_legacy_docs/*.md` link has an archived/historical label.
- No changed page lacks an external source link.
- Visual spot checks were taken for `community/rules`, `programs/index`, `labs/builder-center-sandbox`, `labs/free-tier`, `programs/students`, `archive/expired-vouchers` and `community/contributing` at desktop and mobile widths in light and dark modes. The full 17-page matrix was checked programmatically in both themes.
