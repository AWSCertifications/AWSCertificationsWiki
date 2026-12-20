# Site-Wide Audit and Remediation - 2026-12-18

Internal research and audit record. Not a published wiki page.

- Repository: `AWSCertifications/AWSCertificationsWiki`
- Local worktree: `AWSCertificationsWiki-aib-followup`
- Branch: `docs/aib-c01-resource-follow-up`
- Baseline commit: `a6c9085` (`docs: improve certification resources and contribution governance`)
- Audit date: 2026-12-18
- Scope: active content pages, current and retired certification records, resource catalogue, providers, vouchers, programmes, guides, community/editorial policy, search, SEO, deployment, accessibility and validation.
- Changes made during this audit remain local and unstaged.

## Method and limits

1. Recalculated counts and page lists from the checkout rather than trusting prior audit notes.
2. Inspected `src/data/`, `src/components/`, `src/pages/`, `src/styles/`, `src/content/docs/`, `scripts/`, `astro.config.mjs` and `package.json`.
3. Rechecked high-impact facts against official AWS, Pearson VUE and AWS Builder Center pages on 2026-12-18. Earlier prior-task checks (2026-12-02 to 2026-12-17) remain recorded in the evidence registry where pages were not re-fetched today.
4. Verified generated SEO output after a production build, checked all unique resource URLs for reachability, and tested the production preview across 13 routes, 6 viewport widths and both themes.
5. Limitations: Reddit/subreddit rules were not independently re-fetched during this audit, so their existing 2026-12-04 check date is retained. Third-party course pages behind anti-bot blocks (33 URLs) could not be verified automatically. This audit did not perform a full manual syllabus review of every third-party course; resource compatibility statements remain those recorded in the registry and evidence notes, with existing flags preserved.
6. `origin/main` was four merge commits ahead of the feature branch, but `git diff HEAD..origin/main` and `git diff origin/main...HEAD` were empty. Main contained merges of earlier feature-branch work, with no tree difference relevant to this audit. No rebase or merge was performed.

## A. Executive summary

| Metric | Count |
| --- | ---: |
| Content pages inspected | 70 |
| Current certification records | 13 |
| Retired or transition certification records | 6 |
| Certification resources | 243 |
| Unique resource URLs | 228 |
| Resource providers | 19 |
| Evidence records | 351 |
| Vouchers/programme offers tracked in `vouchers.ts` | 5 |
| Changelog entries | 14 |
| Verified issues fixed in this audit | 4 |
| Pre-existing source conflicts retained | 1 (Student Rewards voucher scope) |
| Deferred or owner-decision items | 1 (confirm Student Rewards scope with AWS wording) |
| Resource URLs unverified due to bot blocks | 33 (31 Udemy, 2 FutureLearn; HTTP 403, no 404/5xx) |

Verified issues fixed:

1. AIB-C01 beta page displayed a standard-format passing score of 700 as if it were the beta threshold.
2. SOA-C03 lifecycle note omitted the Simplified Chinese and Korean version retirements after 2026-11-19.
3. Exam fee pages lacked the AWS India/INR Pearson Mindhub voucher-store-only clarification.
4. Pearson/AWS accommodation guidance still described the RARS transition window instead of the now-live direct AWS Certification account request route.

## B. Finding register

| ID | Severity | File | Page | Exact problem | Verified evidence | Correction | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| F-01 | P0 | `src/data/exams.ts`, `src/data/certification-content.ts`, `src/content/docs/prepare/practice-exam-scores.mdx` | AIB-C01, Practice exam scores | Passing score rendered as verified 700/1000 on a beta exam; AWS beta page publishes no beta passing score. 700 is from the standard-format (130-minute) guide. | AWS AIB-C01 page checked 2026-12-18: beta 170 minutes, 85 questions, $50, English/Japanese, Early Adopter badge by 2027-02-15, no passing score published. | AIB passing score set to pending with explanatory note; profile lifecycle notice and score page distinguish standard-format 700 from unpublished beta threshold. | Fixed |
| F-02 | P1 | `src/data/exams.ts` | SOA-C03 | Lifecycle note omitted language version retirements. | AWS SOA-C03 page checked 2026-12-18: Simplified Chinese and Korean retired after 2026-11-19; exam remains current. | Lifecycle note updated; lastVerified set to 2026-12-18. | Fixed |
| F-03 | P1 | `src/components/IndiaPricingNote.astro`, `src/content/docs/guide/getting-started.mdx`, `src/content/docs/vouchers/index.mdx`, `src/content/docs/vouchers/exam-pass-benefit.mdx` | Getting started, Vouchers, Exam Pass Benefit | No India/INR clarification on fee tables. | AWS Before Testing checked 2026-12-18: local-currency table includes INR but INR accepted on Pearson Mindhub voucher store only for exam voucher purchases; taxes/FX/provider confirmation caveats. | Added reusable compact note to the three fee-page locations. USD remains primary table. | Fixed |
| F-04 | P1 | `src/content/docs/guide/getting-started.mdx`, `src/content/docs/guide/exam-accommodations.mdx` | Getting started, Exam accommodations | Described RARS retirement/new portal date window as future. | Pearson AWS page checked 2026-12-18: "Now live: request accommodations directly from your AWS Certification account... Select 'Request Accommodations.'" Transition notice no longer present. | Updated process wording to live direct request route; retained confirmation/support caveat; last verified 2026-12-18. | Fixed |
| F-05 | P1 (source conflict) | `src/content/docs/vouchers/eligibility.mdx`, `src/content/docs/programs/students.mdx`, `src/content/docs/programs/rewards.mdx` | Voucher eligibility, Students, Rewards | AWS Student Rewards FAQ says voucher is redeemable toward Cloud Practitioner in some answers and Cloud Practitioner or AI Practitioner in another; launch/programme calls it Foundational. | AWS Builder Center Student Rewards FAQ checked 2026-12-18: contradiction still present. | Already documented as unresolved conflict on public pages; no policy invented. Retain owner/AWS confirmation item. | Deferred |
| F-06 | Info | Resource catalogue | 243 resource records | Automated link check cannot verify anti-bot protected provider URLs. | Python Range GET check checked 228 unique URLs: 195 HTTP 2xx/3xx, 33 HTTP 403 (31 Udemy, 2 FutureLearn), 0 404/5xx/DNS/timeouts. | No URL guessed or changed; retain existing verified provider records and report limitation. | Deferred limitation |

No verified factual defect was found in the rechecked claims for ANS-C01 retirement, re:Invent 2026 voucher terms, APCR programme dates/conditions as described, AWS Academy eligibility, Exam Pass Benefit five-business-day availability (confirmed in AWS FAQ), General policies 14-day appeal, or Aadhaar/ID exception wording.

## C. Certification audit (all 19 current and retired records)

Official page and guide URLs are stored in `src/data/exams.ts` and linked on each rendered certification page. Domain weights all sum to 100%. Retired records leave historical fields blank where AWS no longer publishes or the value was not re-verified; that is intentional.

| Code | Lifecycle | Fee USD | Minutes | Questions (scored/unscored) | Passing score | Domains (%) | Language/transition notes | Last verified | Finding |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| AIB-C01 | Beta | 50 beta / 100 standard | 170 | 85 beta | Pending; standard guide 700 not beta threshold | 24/28/24/24 | English and Japanese beta; Early Adopter badge by 2027-02-15 | 2026-12-16 | F-01 fixed |
| CLF-C02 | Current | 100 | 90 | 65 (50/15) | 700 | 24/30/34/12 | Italian and German retire after 2026-12-31 | 2026-12-16 | None found |
| AIF-C01 | Current | 100 | 90 | 65 (50/15) | 700 | 20/24/28/14/14 | Italian and German retired after 2026-10-15 | 2026-12-04 | None found |
| SAA-C03 | Current | 150 | 130 | 65 | 720 | 30/26/24/20 | Italian retires after 2026-12-31 | 2026-12-17 | None found |
| DVA-C03 | Current | 150 | 130 | 65 | 720 | 30/26/22/22 | Current version; DVA-C02 retired 2026-11-30 | 2026-12-16 | None found |
| SOA-C03 | Current | 150 | 130 | 65 (50 scored) | 720 | 22/22/22/16/18 | Simplified Chinese and Korean retired after 2026-11-19 | 2026-12-18 | F-02 fixed |
| DEA-C01 | Current | 150 | 130 | 65 | 720 | 34/26/22/18 | Current | 2026-12-02 | None found |
| MLA-C02 | Beta | 75 beta / 150 standard | 170 | 85 beta | Pending; beta threshold not published | 28/24/24/24 | English beta; GA 2027-01-14; MLA-C01 remaining languages retire 2027-01-14 | 2026-12-17 | None found |
| SAP-C03 | Current | 300 | 180 | 75 (65/10) | 750 | 25/25/15/15/20 | GA 2026-11-17; SAP-C02 retired 2026-11-16 | 2026-12-17 | None found |
| DOP-C02 | Current | 300 | 180 | 75 | 750 | 22/17/15/15/14/17 | Korean retires after 2026-12-31 | 2026-12-17 | None found |
| AIP-C01 | Current | 300 | 180 | 75 | 750 | 31/26/20/12/11 | Current | 2026-12-17 | None found |
| SCS-C03 | Current | 300 | 170 | 65 (50 scored) | 750 | 16/14/18/20/18/14 | Simplified Chinese, Spanish (LatAm), Portuguese (Brazil) retire after 2026-12-31 | 2026-12-02 | None found |
| ANS-C01 | Retiring | 300 | 170 | 65 | 750 | 30/26/20/24 | Last exam delivery 2026-12-31; no replacement named; prior certs remain valid 3 years | 2026-12-16 | None found |
| DVA-C02 | Retired | Not listed | 130 | Historical | 720 | Historical | Superseded by DVA-C03 | 2026-12-02 | None found |
| SAP-C02 | Retired | Not listed | Historical | Historical | 750 | Historical | Superseded by SAP-C03 | 2026-12-02 | None found |
| SOA-C02 | Retired | Not listed | Historical | Historical | Pending | Historical | Superseded by SOA-C03 (also renamed CloudOps Engineer) | 2026-12-02 | None found |
| SCS-C02 | Retired | Not listed | Historical | Historical | Pending | Historical | Superseded by SCS-C03 | 2026-12-02 | None found |
| MLA-C01 | Retiring | Not listed | Historical | Historical | Pending | Historical | English ended 2026-09-28; remaining languages retire 2027-01-14 | 2026-12-02 | None found |
| MLS-C01 | Retired | Not listed | Historical | Historical | 750 | Historical | Historical Machine Learning Specialty | 2026-12-02 | None found |

## D. Resource audit

- Records inspected: 243 across 19 declared providers; 228 unique URLs (all HTTPS).
- By exam: AIB-C01 27, SAA-C03 25, AIP-C01 24, CLF-C02 22, AIF-C01 21, DEA-C01 21, SOA-C03 21, MLA-C02 18, DOP-C02 17, SCS-C03 14, ANS-C01 13, DVA-C03 11, SAP-C03 9.
- By type: practice-test 73, course 58, hands-on 41, documentation 38, learning-plan 18, workshop 8, other 7.
- By access label: Free 75, Subscription 60, Freemium 39, Paid Udemy 32, Paid Direct 29, legacy Paid 7, Included with course 1.
- Official AWS 136 records, third-party 107, featured official 55.
- Existing flags preserved: access-conditions-vary 50, subscription-required 56, beta-format-mismatch 9, partial-coverage 1, sampler 6, limited-availability 5, ai-use-disclosed 4.
- Provider counts: AWS 132, Tutorials Dojo 36, Digital Cloud Training 16, Abhishek Singh/Stephane Maarek 10, Pluralsight 8, Andrew Brown/ExamPro 6, QA 6, KodeKloud 5, Stephane Maarek 5, Coursera 3, Frank Kane/Sundog 3, Stephane Maarek/DataCumulus 3, Stephane Maarek/Frank Kane 3, FutureLearn 2, Adrian Cantrill 1, Cybr 1, freeCodeCamp/ExamPro 1, Learn Cantrill 1, Whizlabs 1.
- URL integrity: 0 HTTP-only URLs, 0 missing evidence IDs, 0 affiliate/referral/tracking/shortener parameters. Only 6 query URLs: five YouTube `v=` IDs and one YouTube playlist `list=` parameter, all functional.
- Reachability check: 195 of 228 unique URLs returned 2xx/3xx; 33 returned HTTP 403 anti-bot responses (31 Udemy, 2 FutureLearn); 0 404/5xx/timeouts observed. The 33 blocked destinations remain unverified by automated check and no URL was changed without evidence.
- Removed resources: 0 during this audit. Added resources: 0 during this audit. No provider, access badge or description was altered without verified evidence.
- Existing prior-task checks already enforce category consistency, removed-resource expectations, beta-format restrictions and boilerplate limits through `scripts/test-certification.ts`; those tests pass.

## E. Voucher and programme audit

| Offer/programme | Status | Eligibility | Region | Key dates | Evidence and finding |
| --- | --- | --- | --- | --- | --- |
| APCR 2026 | Active, supply-dependent, conditional | AWS Partner employees/participants meeting self-paced and live-session requirements | Excludes Argentina, Brazil, France, Germany, Italy, Mexico, Quebec, Russia, Spain, Cuba, Iran, North Korea, Syria, Crimea | Programme ends 2026-12-31 5:00 PM PDT; initial distributions 2026-12-18 and 2026-12-21; voucher use within 30 days of receipt | Existing 2026 terms and FAQ conflict (>50%/>1 vs at least 50%/at least one) retained with stricter terms used; award amount conditional/no guarantee; checked 2026-12-06/16. |
| Q2 2026 Professional/Specialty free retake | Redemption-open for existing holders | Purchased voucher before 2026-06-30 16:00 UTC; failed first attempt; one same-version retake; 14-day retake wait | As per campaign terms | Initial exam by 2026-12-31; retake by 2027-04-30 | Official bulk voucher terms checked 2026-12-16; not open to new purchases. |
| AWS re:Invent 2026 in-person voucher | Redemption-open for eligible attendees | In-person registrants only, one voucher per attendee; virtual excluded; no combining | Event attendees | Event ended 2026-12-04; appointment before 2027-01-31; expires 2027-01-31 11:59 PM PDT | Official FAQ checked 2026-12-18/16; matches data. |
| AIF2CLOUD 2026 | Expired | Closed campaign | As terms | Passed dates | Historical archive only. |
| CEE AI Get Certified 2026 | Closed to new registrations; redemption-only | Registered eligible participants completing learning and pretest; first 5,000 eligible | Central and Eastern Europe | Registration closed 2026-08-25; voucher use by 2027-01-30 | Checked 2026-12-16; not beta, not combinable. |
| Exam Pass Benefit | Standing benefit | Pass a qualifying AWS exam | Global per account | 50% voucher appears in Benefits; FAQ says within five business days; account expiry controls | AWS Benefits/FAQ checked 2026-12-18; repo five-day wording confirmed. India note added to fee section. |
| Student Rewards | Ongoing with FAQ conflict | Verified students 18+, SheerID; badge milestones 7/14/21; one voucher | Exclusions list in eligibility page | Voucher claim validity up to 6 months; student verification 11 months; badge changes 2026-12-11 | Builder Center FAQ checked 2026-12-18; Cloud Practitioner vs Cloud Practitioner or AI Practitioner contradiction remains; F-05 deferred. |
| AWS Academy | Institution-controlled | Member institution students/educators; no universal public code | Institution dependent | Per institution | AWS Academy FAQ checked 2026-12-18; 50% student voucher requested by institution, 100% educator vouchers; matches repo. |
| Pearson VUE Global Retake 2026 | Opt-in closed; redemption window 2027-01-04 to 2027-04-07 | Existing opt-in participants with failed first attempt; exclusions ANS, MLA, SAP, DVA, beta | Pearson programme | First attempt window closed 2026-11-17 | Existing terms; not active for new users. |
| Emerging Talent Community / AWS Educate Job Board | Retired | Historical | Global | Retired 2026-12-09 | Repo already records retirement and no transfer of points/rewards. |

INR/India pricing clarification: added to Getting started, Vouchers index and Exam Pass Benefit. INR is accepted on the Pearson Mindhub voucher store only for exam voucher purchases, not all appointment checkouts; taxes and exchange rates may change; confirm final booking with the provider.

## F. Guide and policy audit

- Getting started: corrected accommodation portal wording to the live direct AWS Certification account request path (checked 2026-12-18), retained ID/name, booking, fee and refund/reschedule guidance, added India INR note, last verified 2026-12-18.
- Exam accommodations: corrected Pearson/AWS route wording to live direct request process, removed obsolete RARS deadline presentation while retaining caution against legacy screenshots, checked 2026-12-18, last verified 2026-12-18.
- Exam experience, rescheduling, retakes, exam benefits: existing policy claims checked against previously recorded official sources; no unverified edits made. During Testing Aadhaar physical PVC-only exception and General policies 14-day appeal wording align with official pages checked 2026-12-18.
- Practice exam scores: AIB-C01 and MLA-C02 beta passing thresholds clarified as unpublished; standard-format AIB 700 distinguished; checked 2026-12-18.
- Community rules and editorial governance: preserved independence, Council workflow, disclosure and public proposal rules. Subreddit rules were not independently re-fetched; existing 2026-12-04 verification date retained rather than artificially bumped.
- No exam fact was changed solely from a search snippet or unsupported source.

## G. SEO and deployment audit

- Live site fetched 2026-12-18: `https://awscertifications.github.io/AWSCertificationsWiki/` returned HTTP 200 (74,866 bytes), rendered current Starlight/Pagefind homepage with current exam codes such as DVA-C03 and without old SOA-C02/SAP-C02 strings. Canonical and og:url use `https://awscertifications.github.io/AWSCertificationsWiki/`. The earlier cached pre-Starlight MkDocs homepage claim was not reproducible.
- GitHub Actions deploy workflow history via public API: latest run #19 success on `main` commit `5a2a45f` (updated 2026-12-18T05:38:27Z); preceding runs #18 and #17 also succeeded. No deployment, workflow or repository settings were modified.
- Generated sitemap after build: `dist/sitemap-0.xml` contains 70 canonical content URLs, all under `https://awscertifications.github.io/AWSCertificationsWiki/`, no noncanonical/http/404/dev URLs, trailing-slash consistent. `sitemap-index.xml` references canonical sitemap. `robots.txt` allows crawling and points to canonical sitemap.
- Production output: 102 HTML files including redirects and generated pages; canonical and og:url verified on home and SAA-C03 certification page.
- Search/Pagefind: 56/56 queries passed against production build with base `/AWSCertificationsWiki/`. Current and retired exam codes, titles, aliases, provider names and policy terms are tested. Historical archive pages remain searchable and are not blanket-excluded.
- India pricing note is excluded from Pagefind with `data-pagefind-ignore` to avoid diluting voucher index ranking; it remains visibly rendered. No disclosure or certification content was removed from indexing.

## H. UI and accessibility audit

Production preview under Node 24 was tested at 13 routes, all 6 required widths and both light and dark themes: 13 x 6 x 2 = 156 checks.

Routes: `/`, SAA-C03 certification page, SAP-C02 archive page, `/vouchers/`, `/vouchers/exam-pass-benefit/`, `/vouchers/eligibility/`, `/guide/getting-started/`, `/guide/exam-accommodations/`, `/prepare/practice-exams/`, `/labs/`, `/community/resources/`, `/community/contributing/`, `/updates/`.

Widths tested: 1440px, 1280px, 1024px, 768px, 390px, 320px. Themes tested: light and dark. Result: 0 horizontal overflow; document scrollWidth did not exceed viewport width at any check.

- Resource disclosure `.resource-disclosure` rendered exactly once on relevant resource/community collection pages (certification resource tabs/detail, practice exams, labs, community resources, contributing) and 0 times on unrelated pages checked (home, archive, vouchers, guides, updates).
- India pricing note `.india-pricing-note` rendered exactly once on `/vouchers/`, `/vouchers/exam-pass-benefit/` and `/guide/getting-started/`, and 0 times elsewhere checked.
- Search modal: Control+K opened the dialog and Escape closed it at mobile width; 56/56 search queries passed separately.
- Exam accommodations and getting-started pages rendered updated direct accommodation wording and 18 December 2026 verification content.
- Preview server stopped and port 4322 confirmed closed. No full automated axe/WCAG audit was run; this was targeted responsive and interaction QA plus existing validation.

## I. Test results

Run under repository-supported Node 24 (`v24.24.0`) and pnpm `10.34.9`.

| Command | Result |
| --- | --- |
| `git diff --check` | Exit 0 |
| `pnpm validate` | Passed: 13 candidate exams, 6 retired/transition, 5 vouchers, 14 changelog entries, 351 evidence sources, 19 providers, 243 resources, 19 profiles; `test:certification` passed (243 resources, 19 pages, guards) |
| `pnpm check` | Passed: 60 files, 0 errors, 0 warnings, 0 hints |
| `pnpm test:paths` | Passed: 11 assertions |
| `pnpm test:bookmarks` | Passed: 71 assertions |
| `pnpm build` | Passed: 71 pages, 102 HTML files, Pagefind index built |
| `pnpm test:search` | Passed: 56/56 queries with base `/AWSCertificationsWiki/` |
| PyYAML/template link check (prior governance state) | 11 issue forms + config valid, 7 PR templates, template refs resolve |

Additional checks: live site HTTP 200 and canonical verified; sitemap and robots parsed; 228 resource URLs checked with 195 reachable and 33 HTTP 403 anti-bot blocks; preview 156 route/width/theme checks with no overflow.

## J. Files changed

| File | Reason |
| --- | --- |
| `src/components/IndiaPricingNote.astro` | New reusable India/INR pricing clarification with scoped styles and `data-pagefind-ignore` for ranking stability. |
| `src/data/exams.ts` | AIB-C01 beta passing score marked pending with explanation; SOA-C03 language-retirement lifecycle note updated and last verified date 2026-12-18. |
| `src/data/certification-content.ts` | AIB-C01 lifecycle notice clarifies beta passing threshold and Early Adopter badge deadline. |
| `src/content/docs/prepare/practice-exam-scores.mdx` | Distinguishes AIB-C01 standard-format 700 and unpublished AIB-C01/MLA-C02 beta thresholds; source notes and review date updated. |
| `src/content/docs/guide/getting-started.mdx` | Added India INR pricing note; updated Pearson/AWS accommodation route wording; source/date updated. |
| `src/content/docs/guide/exam-accommodations.mdx` | Replaced obsolete RARS transition notice with live direct AWS Certification account request route; source/date updated. |
| `src/content/docs/vouchers/index.mdx` | Added India INR pricing note; retained original title/intro after search test verification. |
| `src/content/docs/vouchers/exam-pass-benefit.mdx` | Added India INR pricing note alongside tier pricing. |
| `sources/site-wide-audit-remediation-2026-12-18.md` | This internal audit report (not a public content page). |

No existing feature work was reverted. All changes are local and unstaged.

## K. Unresolved issues

1. AWS Student Rewards FAQ still conflicts internally about whether the voucher covers Cloud Practitioner only or Cloud Practitioner or AI Practitioner. Public pages already disclose the conflict; confirm with AWS before narrowing the statement.
2. 33 third-party resource URLs returned HTTP 403 anti-bot responses during automated reachability checks (31 Udemy, 2 FutureLearn). No 404/5xx was observed, but these pages remain unverified by automated access; manual browser review or provider data confirmation is needed before changing links.
3. Subreddit rules and moderator notices were not independently fetched during this audit because automated access was not available/used; the page retains its earlier 2026-12-04 check date and does not claim a fresh verification.
4. This audit did not manually inspect the full current syllabus of all 243 resource destinations. Existing flags (beta-format-mismatch, partial-coverage, subscription-required, access-conditions-vary, etc.) and evidence notes remain authoritative; provider course pages should be rechecked when their terms or exam versions change.
5. Homepage and deployment were verified as current live state; no Search Console access or re-indexing action was attempted or claimed.
6. `origin/main` has four merge commits ahead of the branch with no tree diff; branch integration/rebase is left to the repository owner and was not performed.

## L. Final Git status

Captured after corrections and validation:

```text
Branch: docs/aib-c01-resource-follow-up
HEAD: a6c9085 (baseline, no commit made)
Tracked modified:
 M src/content/docs/guide/exam-accommodations.mdx
 M src/content/docs/guide/getting-started.mdx
 M src/content/docs/prepare/practice-exam-scores.mdx
 M src/content/docs/vouchers/exam-pass-benefit.mdx
 M src/content/docs/vouchers/index.mdx
 M src/data/certification-content.ts
 M src/data/exams.ts
Untracked:
?? sources/site-wide-audit-remediation-2026-12-18.md
?? src/components/IndiaPricingNote.astro
```

`git diff --stat` (tracked files): 7 files changed, 35 insertions(+), 24 deletions(-). All audit changes are local and unstaged. No commit, stage, push, PR, merge, deploy, publication, re-indexing or GitHub settings/labels changes were performed.

## Correction notice (2026-12-19)

This is a historical research record. Later verification confirmed that AWS does not publish separate beta passing scores for AIB-C01 or MLA-C02; any earlier statement treating 700 or 720 as a verified beta threshold is unverified and must not be used. The standard-format guide minimum is not a published beta threshold. See the current `src/data/exams.ts` and `sources/site-wide-audit-remediation-2026-12-18.md` remediation record.
