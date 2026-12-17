# Content Taxonomy: AWSCertificationsWiki v2

Last updated: 2026-12-02 (Phase 2A)

This taxonomy defines where each community source and content type belongs in the rebuilt site. It is a planning document: no exam page or unverified fact is published in Phase 2A.

## Design rules

- Keep the existing public routes wherever practical. All 32 legacy routes are preserved in `migration-manifest.json`.
- Prefer flat, predictable certification routes (`/foundational/...`, `/associate/...`, `/professional/...`, `/specialty/...`) over deep menu hierarchies.
- A page may cite multiple Reddit threads, but every claim must retain its own source link and date.
- Do not merge official AWS facts and community opinions into one undifferentiated block. Use labels: `official`, `community-reported`, `third-party`, `unverified`, `historical`.
- New top-level hubs may be added in Phase 3, but they must link to preserved legacy routes rather than replacing them.

## Top-level areas

| Area | Primary route(s) | Purpose |
| --- | --- | --- |
| Home | `/` | Search-first entry, "new here?" path, catalogue preview, verified offers, recent changes |
| Certifications | `/foundational/...`, `/associate/...`, `/professional/...`, `/specialty/...`; future `/certifications/` hub | Exam catalogue and individual guides |
| Learning Paths | `/certification-pathways/`; future `/learning-paths/` | Beginner journey and role-based roadmaps |
| Vouchers & Benefits | `/vouchers-discounts/`, `/exam-benefits/` | Verified offers, exam-pass benefit, eligibility and expiry |
| Resources | `/free-learning/`, `/tutorialsdojo/`, `/practice-exam-scores/`, `/exam-results/`; certification resource sections | Courses, practice tests, readiness and result guidance |
| Hands-on | `/projects-hands-on/`, `/builder-center-sandbox/` | Projects, labs, sandbox and practical environments |
| Microcredentials & Badges | `/microcredentials/`, `/digital-badges/` | AWS badges, free learning credentials and hands-on validation |
| Programs | `/aws-community-builder/`, `/aws-cloud-institute/`, `/programs-similar-skills-to-jobs/`, `/etc-rewards/` | Community, student, career and historical reward programs |
| Community | `/subreddit-rules/`, `/contributor-guide/`, `/faq/` | Rules, contribution workflow, attribution policy and FAQ |
| Updates | future `/updates/` | Verified lifecycle, program and content-freshness changes |
| Archive | future `/archive/` | Retired exam versions, expired vouchers and discontinued programs |

## Certification pages

Every current, beta or retiring exam page follows the same outline:

1. Title, code, tier and lifecycle status.
2. Community source backlink and author attribution.
3. Exam overview and "what changed" for a new version.
4. Official metadata with last-verified date and exam guide.
5. Domains and weights from the official guide.
6. Community preparation plan.
7. Video courses, free first.
8. Official documentation and study material.
9. Practice exams, official first.
10. Hands-on labs and projects.
11. Community advice and exam tips.
12. FAQ and related certifications.

Resource compatibility labels:

- `verified-for-current-exam`
- `potentially-reusable-not-verified`
- `outdated`
- `unknown`

Retired exam versions do not get standalone live guides in Phase 2A. They belong in an archive/transition section with verified dates and a link to the replacement once official confirmation exists.

## Source-to-section matrix

| Inventory | Reddit ID | Source category | Primary destination | Secondary destination |
| --- | --- | --- | --- | --- |
| 1 | `1q0vu4p` | vouchers | `/vouchers-discounts/` | `/updates/` |
| 2 | `1d1xg1p` | certification-resources | `/foundational/cloud-practitioner/` | N/A |
| 3 | `1eazhs2` | certification-resources | `/foundational/ai-practitioner/` | N/A |
| 4 | `1d5kkuw` | certification-resources | `/associate/solutions-architect/` | N/A |
| 5 | `1db1vhf` | certification-resources | `/associate/developer/` | `/archive/` for DVA-C02 notes |
| 6 | `195sbcj` | certification-resources | `/associate/data-engineer/` | N/A |
| 7 | `1fn0hrw` | certification-resources | `/associate/machine-learning/` | `/archive/` for MLA-C01 notes |
| 8 | `1ncudf1` | certification-resources | `/associate/cloudops/` | `/archive/` for SOA-C02 notes |
| 9 | `1go5tv9` | certification-resources | `/professional/solutions-architect-pro/` | `/archive/` for SAP-C02 notes |
| 10 | `1hpk48l` | certification-resources | `/professional/devops-engineer-pro/` | N/A |
| 11 | `1ovzn53` | certification-resources | `/professional/genai-developer-pro/` | N/A |
| 12 | `1pahzk0` | certification-resources | `/specialty/security/` | `/archive/` for SCS-C02 notes |
| 13 | `1iqaqck` | certification-resources | `/specialty/advanced-networking/` | `/archive/` if retirement confirmed |
| 14 | `1l1pmnr` | exam-logistics | `/exam-results/` | `/faq/` |
| 15 | `1it2onf` | learning-path | `/certification-pathways/` | `/free-learning/` |
| 16 | `199nbun` | free-learning | `/free-learning/` | `/digital-badges/` |
| 17 | `1d1o522` | free-learning | `/free-learning/` | `/digital-badges/` |
| 18 | `1t9buyp` | digital-badges | `/digital-badges/` | `/microcredentials/` |
| 19 | `1kx9s2q` | community-program | `/etc-rewards/` | `/archive/` if discontinued |
| 20 | `1l1t7a4` | resource-comparison | `/tutorialsdojo/` | certification pages |
| 21 | `1hliosn` | exam-benefit | `/exam-benefits/` | `/vouchers-discounts/` |
| 22 | `15n62c8` | practice-readiness | `/practice-exam-scores/` | `/faq/` |
| 23 | `1ogjkqf` | hands-on | `/projects-hands-on/` | `/builder-center-sandbox/` |
| 24 | `1u5rc9m` | microcredentials | `/microcredentials/` | `/digital-badges/` |
| 25 | `1prmdv5` | community-policy | `/vouchers-discounts/` | `/subreddit-rules/` |
| Parent | `1nf3cab` | parent-index | `/` | `/updates/` |

No source is orphaned. Archive decisions are explicit where a legacy exam version or historical program may need separate treatment.

## Page content contracts

### Certification resource section

- Official exam page and guide links first.
- Community course recommendations grouped free then paid.
- Practice tests grouped official then third-party.
- Every third-party item carries a compatibility label and a "last checked" date.
- Author attribution and the original Reddit thread appear near the top, not buried at the bottom.

### Voucher and benefit pages

- Active offers only when exact eligibility, region, code and expiry are verified.
- Expired offers move to an archive list with the original expiry date.
- Community reports and official terms are visually distinct.
- The 50% exam-pass benefit is separate from promotional vouchers.
- No resale/transfer policy is linked to both the voucher page and community rules.

### Learning-path pages

- Beginner path explains AWS fundamentals, certification tiers and realistic sequencing.
- Role paths link to certification guides and free resources.
- Community advice is paraphrased and attributed; no invented salary or pass-rate claims.

### Updates and archive

- Updates contain verified lifecycle or program changes only.
- Archive keeps retired codes, expired promotions and discontinued programs clearly dated.
- Historical content remains useful but is never presented as current.

## Frontmatter and provenance

Every migrated content page should carry, at minimum:

- `title`, `description`
- `lastVerified` (official facts) and `communitySourceReviewed` (community content)
- source Reddit IDs and URLs
- `verificationStatus`: `official`, `community-reported`, `mixed`, `unverified`, `historical`

Extraction records live in `sources/reddit-extractions/` and are not public pages.

## Deferred to later phases

- Final exam metadata and lifecycle values (Phase 2B).
- Voucher verification and expiry automation (Phase 2B/3).
- Public page creation and route redirects (Phase 3).
- RSS, Markdown endpoints and contributor automation (Phase 4).
