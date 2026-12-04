# Certification content migration report

Reference date: **2026-12-03**. Branch: `v2-astro-starlight`. This report now covers the **executed
Phase 3 migration**, not only the read-only parity audit. The baseline audit remains in
`sources/certification-content-parity.md` and `sources/certification-resource-audit.md`.

**Historical note (updated 2026-12-04):** the statement below describes the original Phase 3 audit
state on 2026-12-03, before the release. The v2 work was later committed on the release branch,
merged via **PR #1**, and deployed. No commit, push, merge, publish or deploy occurred *during that
audit itself*. This report is preserved as the migration record, not as a statement about the
current repository state.

No exam record, evidence record, voucher record, route, base path, legacy document, Reddit
extraction or manifest was edited during the audit. Exam metadata was not changed at that time.
Uncommitted work in the repository was left in place.

## Before and after

| Measure | Before migration | After migration |
| --- | ---: | ---: |
| Current certification pages | 13 | 13 |
| Retired/transition pages | 6 | 6 |
| Live `explore.skillbuilder.aws` deep links on current pages | 10 (CLF 5, DEA 5) | 0 |
| Current pages with a shared `/labs/*` row | 0 | 12 (AIB-C01 deliberately has none) |
| Current pages with `Exam-day notes` | 0 | 13 |
| Current-page FAQ answers added | 0 | 41 |
| Archive FAQ answers added | 0 | 3 |
| Broken links still presented as current resources | 10 | 0 |
| Exam data/evidence/route changes | 0 | 0 |

The 13 current pages and six retired/transition pages all exist:

- Current: AIB-C01, CLF-C02, AIF-C01, SAA-C03, DVA-C03, SOA-C03, DEA-C01, MLA-C02, SAP-C03, DOP-C02,
  AIP-C01, SCS-C03, ANS-C01.
- Retired/transition: DVA-C02, SAP-C02, SOA-C02, SCS-C02, MLA-C01, MLS-C01.

## Pages changed

| Page | Change summary |
| --- | --- |
| `certs/foundational/cloud-practitioner.mdx` | Replaced five dead Skill Builder links; added ExamPro, Maarek practice guidance, u/cgreciano notes, shared labs links, exam-day notes and four FAQ answers. |
| `certs/foundational/ai-practitioner.mdx` | Added two optional Skill Builder courses, labs links, exam-day notes and two FAQ answers; explicitly excluded the soft-404 Bedrock course. |
| `certs/associate/solutions-architect-associate.mdx` | Added the SAA-C03 Skill Builder category, Maarek practice guidance and QA practice-inclusive path, labs links, exam-day notes and six FAQ answers. |
| `certs/associate/developer-associate.mdx` | Added labs links and exam-day notes; kept the version-transition warning and did not borrow DVA-C02 material as current. |
| `certs/associate/data-engineer-associate.mdx` | Replaced five dead Skill Builder links; added a pass-report policy note, labs links, exam-day notes and two FAQ answers. |
| `certs/associate/machine-learning-engineer-associate.mdx` | Added labs links, exam-day notes and beta/GA/renewal FAQ answers. |
| `certs/associate/cloudops-engineer-associate.mdx` | Added Maarek practice guidance, Whizlabs and a QA practice-inclusive path, labs links, exam-day notes and three FAQ answers. |
| `certs/professional/solutions-architect-professional.mdx` | Normalised Migration Hub to AWS Transform, added labs links, exam-day notes and four FAQ answers. |
| `certs/professional/devops-engineer-professional.mdx` | Added the DOP-C02 Skill Builder category, grouped service links, Maarek practice guidance and a QA practice-inclusive path, labs links, exam-day notes and five FAQ answers. |
| `certs/professional/generative-ai-developer-professional.mdx` | Added the Generative AI Lens, labs links, exam-day notes and four FAQ answers; excluded the 404 legacy WAF path. |
| `certs/specialty/security-specialty.mdx` | Added the SCS-C03 Skill Builder category, Maarek practice guidance and a QA practice-inclusive path, category-based official practice guidance, labs links, exam-day notes and four FAQ answers. |
| `certs/specialty/advanced-networking-specialty.mdx` | Added the ANS-C01 Skill Builder category, Maarek practice guidance, a multi-VPC/Transit Gateway project, labs links, exam-day notes and four FAQ answers; removed the 404 HPC whitepaper link. |
| `certs/business/ai-business-strategist.mdx` | Added a one-page AI initiative brief exercise and a verified beta-format exam-day note; added no invented course, practice test or community claim. |
| `certs/archive/developer-associate-dva-c02.mdx` | Added an explicit note that the DVA-C02-era free practice links are historical and not reproduced. |
| `certs/archive/machine-learning-engineer-associate-mla-c01.mdx` | Added the Sybex O'Reilly/ISBN record, u/cgreciano notes, microcredential link, normalised TutorialsDojo MLA-C02 link, four attributed pass reports, prior-AWS/AIF advice and three FAQ answers. |
| `certs/archive/solutions-architect-professional-sap-c02.mdx` | Normalised Migration Hub to AWS Transform in reading and practice prose. |

Unchanged archive pages: SOA-C02, SCS-C02 and MLS-C01. Their existing historical wording and
evidence-pending fields were retained.

## Executed work by priority

### P0 — live-page link failures

All 10 dead `explore.skillbuilder.aws` deep links on CLF-C02 and DEA-C01 were removed. No numeric
course ID was guessed.

- CLF-C02: Essentials and the official practice exam now use labelled Skill Builder search links;
  the CAF and WAF course deep links were removed while their official reading links and guidance
  remain; Cloud Quest now points to the official immersive-learning page.
- DEA-C01: analytics Parts 1/2 now use one labelled Skill Builder search link; the standard course,
  official question set and pretest now point to the verified DEA-C01 exam-prep category.

A new finding: the baseline audit's CLF category URL
(`skillbuilder.aws/category/exam-prep/cloud-practitioner`) now renders **Page not found**, and the
`-CLF-C02` variant also did not render a category page. The migration therefore used search links
for CLF rather than restoring a broken category.

### P1 — free-path parity and the book/pass-report decisions

- **DOP-C02:** added the verified Skill Builder DOP-C02 exam-prep category as the free/mixed option.
- **ANS-C01:** added the verified Skill Builder ANS-C01 exam-prep category as the free/mixed option.
- **SAA-C03:** added the verified Skill Builder SAA-C03 exam-prep category.
- **SCS-C03:** added the verified Skill Builder SCS-C03 exam-prep category.
- **MLA-C01 book:** added the Sybex guide on O'Reilly with ISBN `9781394319954`, labelled MLA-C01 and
  outdated for MLA-C02. The 404 Amazon short link was not restored.
- **DEA pass reports:** the seven 2024 links were deliberately not mirrored. The page states they
  predate the January 2026 exam-guide update and are individual anecdotes; the migration report
  records the decision here.
- **MLA pass reports:** four MLA-C01-era Reddit reports were restored on the archive page as
  attributed historical anecdotes, not current MLA-C02 guidance.

### P2 — FAQ, exam-day, reading and paid-practice gaps

- Added 41 FAQ answers to current pages and three to the MLA-C01 archive. Answers either use verified
  exam facts or explicitly label the legacy community claim; unverified voucher, renewal, retake and
  beta claims were not promoted to fact.
- Added `Exam-day notes` to all 13 current pages. Generic tips (sleep, read carefully) are not
  reproduced as certification guidance; each section gives exam-specific logistics or states the
  deliberate omission.
- Added optional AIF reading, community CLF notes, the AIP Generative AI Lens, DOP service links and
  the MLA-C01 book/notes.
- Added paid-practice guidance where the legacy guide named a provider and a stable entry point
  existed: CLF (ExamPro, Maarek), SAA (Maarek, QA), DEA (kept existing providers), SOA (Maarek,
  Whizlabs, QA), DOP (Maarek, QA), AIP (kept existing providers), SCS (Maarek, QA), ANS (Maarek).
  Repeating a course portal as a separate practice link was avoided; the practice note points back to
  the course entry point when no distinct product URL was verified.
- Provider names without a usable stable URL (Thomas Hass, Paweł Krakowiak) remain unendorsed names,
  not invented links.

### P3 — labs discoverability and redirects

- Added a shared `/labs/` row to 12 current certification pages: Free Tier, Builder Center Sandbox,
  Skill Builder labs and project ideas. AIB-C01 intentionally has no console-lab row.
- Normalised the verified Migration Hub redirect to AWS Transform on the current and archived SAP
  pages, including prose.
- Normalised the TutorialsDojo MLA-C01 URL, which now redirects to MLA-C02, and labelled it as the
  MLA-C02 set on the MLA-C01 archive.
- Builder Labs and Digital Cloud SysOps links were already normalised on the pages that use them; no
  replacement was invented.

## Link verification evidence

- **Internal links:** a build-output check over 108 HTML files found **0** broken local links,
  including base-prefixed routes and relative archive links.
- **External checks on 2026-12-03:** 12 new or changed destinations returned HTTP 200: eight Skill
  Builder category/search URLs, the immersive-learning page, TutorialsDojo MLA-C02, ExamPro and
  `aws.amazon.com/transform/`.
- **O'Reilly:** returned 403 to the automated request, consistent with the baseline audit's
  browser-reachability note; not recorded as broken.
- **Udemy/Medium:** remain bot-blocked (403) and were not reclassified as broken.
- **Skill Builder:** the category pages rendered the expected exam title in a browser session for
  SAA-C03, DEA-C01, DOP-C02, SCS-C03 and ANS-C01. The search links rendered results, not the
  not-found banner.

## Verification commands and exact results

All commands were run from the repository root under **Node v24.23.0** and pnpm 10.34.9.

| Command | Result |
| --- | --- |
| `pnpm validate` | `validate: OK — 13 candidate exams, 6 retired/transition records, 5 vouchers (2 active, 1 redemption-open, 2 expired/closed), 8 changelog entries, 59 evidence sources` |
| `pnpm check` | `Result (38 files): - 0 errors - 0 warnings - 0 hints` |
| `pnpm test:paths` | `withBase tests passed (11 assertions)` |
| `pnpm test:bookmarks` | `bookmark tests passed (71 assertions)` |
| `pnpm build` | `78 page(s) built`, 108 HTML files, Pagefind index complete |
| Build-output internal-link check | `checked 108 html files`; `all local links resolve`; `bad count 0` |

## Retained, removed and unresolved

### Retained

- ANS-C01 last exam date remains **2026-12-31**. The legacy 2026-08-25 claim was not reintroduced.
- DVA-C02, SAP-C02, SOA-C02, SCS-C02 and MLA-C01 remain historical/transition pages, clearly
  separate from current codes.
- Existing official/community separation, source dates, attribution and partial-comment caveats were
  preserved.
- Existing components and data were used; no new design or data model was introduced.

### Removed or not restored

- The 10 dead Skill Builder deep links.
- The ANS High Performance Computing whitepaper 404.
- The MLA Amazon short link 404.
- The AIP `generative-ai-on-aws` 404.
- The soft-404 AIF Bedrock course link.
- The CLF Skill Builder category path that now returns not-found.
- Generic exam-day tips as standalone advice; the pages state the omission instead.

### Unresolved

1. No stable Skill Builder deep links exist for the CLF Essentials, CAF, WAF Foundations, official
   practice exam or Cloud Quest items; search by name is the fallback.
2. The DOP-C02 official practice exam remains unverified; the legacy link still points to SAP-C02.
3. The SCS-C03 official question set and the ANS Networking Core badge / re:Invent session have no
   captured stable URL.
4. Thomas Hass and Paweł Krakowiak practice sets remain names without links.
5. Third-party edition coverage for DVA-C03, SAP-C03, SCS-C03 and MLA-C02 is not verified; the pages
   keep the outdated/unknown labels.
6. O'Reilly and Udemy remain blocked to automated checks; a browser check is still required for the
   book's current access terms.
7. Archive historical fees, durations and question counts remain pending where no verified statement
   was captured.
8. At migration time, AIB-C01 had no verified third-party course, practice test, community thread or
   GA date. The 2026-12-04 maintenance review added AWS's official learning plan, Exam Prep Plan and
   Practice Question Set; third-party coverage and a GA date remain unverified.
9. The AIF-specific Maarek practice product was not verified and was not added.
10. The migration did not add a new link-check gate for `showRedirectNotFoundBanner=true`; that
    tooling improvement remains recommended.

## Files changed

- 13 current certification MDX pages under `src/content/docs/certs/`.
- 3 archive MDX pages: DVA-C02, MLA-C01, SAP-C02.
- `sources/certification-content-parity.md`, `sources/certification-resource-audit.md` and this
  report, updated with the executed outcome and before/after evidence.

No commit, push, merge or deploy was performed during the Phase 3 audit. The release was later
merged via PR #1 and deployed; see the historical note at the top of this report.
