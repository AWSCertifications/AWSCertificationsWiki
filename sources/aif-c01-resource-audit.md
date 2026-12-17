# AIF-C01 resource curation audit: 16 December 2026

Scope: the AWS Certified AI Practitioner (AIF-C01) page, its resource records in
`src/data/certification-resources.ts`, provider metadata in `src/data/resource-providers.ts`,
evidence in `src/data/evidence.ts` and backward-compatible shared component support. Official exam
facts in `src/data/exams.ts` were not changed.

Method: AWS certification pages, exam guide pages and live Skill Builder pages were opened in
Playwright on 2026-12-16. Provider product pages were opened directly; Udemy pages returned 403 to
Playwright/automated clients and were read through the direct page fetcher, which returned the
complete listing and structured data. Listings were inspected only; no course, eBook, lab or exam
was purchased, enrolled in or completed. Prices, promotions, ratings and learner counts are not
reproduced on cards.

## Official guide and exam facts rechecked

| Item | Verified observation | Source |
| --- | --- | --- |
| Guide version | Version 1.2 published 2026-10-29; change history also lists 1.0 (2026-03-26) and 1.1 (2026-04-30). | [AIF-C01 revisions](https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/aif-01-revisions.html) |
| Version 1.2 changes | Removes six services from the out-of-scope list: Amazon Elastic Transcoder, AWS Elemental MediaStore, AWS IoT 1-Click, AWS IoT Analytics, AWS IoT Events and Amazon Nimble Studio. The revision page records no new objectives for 1.2. | [AIF-C01 revisions](https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/aif-01-revisions.html) |
| Domains and weights | 20 / 24 / 28 / 14 / 14, unchanged. | [AIF-C01 guide](https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01.html) |
| Question formats | The live guide's response-types section lists multiple choice and multiple response only. It does **not** list ordering, matching or case studies at retrieval. The card copy therefore claims no additional official format; provider-advertised formats are not repeated as official AWS formats. | [AIF-C01 guide](https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01.html) |
| Exam facts | 90 minutes, 65 questions (50 scored, 15 unscored), USD 100, passing score 700, Foundational; Italian and German versions retired after 2026-10-15 while the exam remains current. | [Official page](https://aws.amazon.com/certification/certified-ai-practitioner/) and exam guide |

## Official AWS: curated Start Here collection

The four cards below are the only members of the Official AWS tab. Membership uses an explicit
`featuredOfficial: true` flag; it is not inferred from `providerId === 'aws'`.

| Card | Live observation | URL |
| --- | --- | --- |
| AIF-C01 Exam Prep Plan | 22h 50m, 19 trainings/activities, last updated 2025-06-24; page states some trainings require a subscription; sign-in required. | https://skillbuilder.aws/learning-plan/3NRN71QZR2/exam-prep-plan-aws-certified-ai-practitioner-aifc01--english/FBV4STG94B |
| Official Practice Question Set | 20 questions, 1h 30m, Access Free, last updated 2026-07-18; detailed feedback; explicitly not the full-length pretest or practice exam. | https://skillbuilder.aws/learn/4URFGY63KV/official-practice-question-set-aws-certified-ai-practitioner--aifc01--english/FVG43Y1PAX |
| Official Pretest | 65 questions, 90-minute limit, Access Subscription Needed, last updated 2026-07-18; scaled score and per-domain feedback. | https://skillbuilder.aws/learn/W84113F8EE/official-pretest-aws-certified-ai-practitioner--aifc01--english/XWVNE9Z36F |
| Official Practice Exam | 65 questions, 90 minutes, Access Subscription Needed, last updated 2026-07-17; scaled scoring and pass/fail feedback. | https://skillbuilder.aws/learn/PWGBM4E8ZM/official-practice-exam-aws-certified-ai-practitioner-aifc01--english/B1MF12M4GE |

## Official AWS resources outside Start Here

These carry the Official AWS badge in their relevant tabs but are not in the Official AWS tab.

| Resource | Tab(s) | Verified observation | URL |
| --- | --- | --- | --- |
| AWS Artificial Intelligence Practitioner Learning Plan | Courses | 8 hours, 8 trainings, last updated 2025-04-30; no subscription warning shown; sign-in required. | https://skillbuilder.aws/learning-plan/G8ENMJ5QBE/aws-artificial-intelligence-practitioner-learning-plan/SU2A1EJM1A |
| Foundations of Prompt Engineering | Courses | 4 hours, Access Free, last updated 2026-09-02. | https://skillbuilder.aws/learn/VF6H4SZ1BU/foundations-of-prompt-engineering/7U8XFUVXDT |
| Amazon Bedrock Getting Started | Courses | 1 hour, Access Free, last updated 2026-08-05. | https://skillbuilder.aws/learn/63KTRM86DQ/amazon-bedrock-getting-started/SC2Y3HMAUE |
| AWS Cloud Quest: Generative AI Practitioner | Hands-on | 10 hours, Access Free, last updated 2025-07-11; 10 free hands-on assignments. | https://skillbuilder.aws/learn/5YB3FCEE1H/aws-cloud-quest-generative-ai-practitioner/26A81MG83V |
| AWS SimuLearn: AI Practitioner | Hands-on | 10 hours, 10 trainings, last updated 2025-05-13; no subscription warning shown; sign-in required. | https://skillbuilder.aws/learning-plan/3HCD821CNZ/aws-simulearn-ai-practitioner/BFKGA5VM8H |
| AWS Escape Room: Exam Prep for AWS Certified AI Practitioner (AIF-C01) | Hands-on | Access Subscription Needed, 6-hour overview; free account access is a demo sample and full game requires a subscription. Description says the full game is 2 to 3 hours, conflicting with the 6-hour overview, so no duration is claimed on the card. | https://skillbuilder.aws/learn/NBGV3739VA/aws-escape-room-exam-prep-for-aws-certified-ai-practitioner-aifc01/NA3HJ1B3NS |

## Removed from AIF-C01

| Removed resource | Reason |
| --- | --- |
| AWS Card Clash: Architecture Design Game | General architecture game, not targeted AIF-C01 preparation; AIF record removed. |
| Generative AI Learning Plan for Developers | Developer-building scope beyond foundational AIF-C01; AIF record removed. |
| AI Language Service Learning Plan | Overly specialised language-services plan; AIF record removed. |
| AWS Free Tier | Account/billing facility, not an exam-preparation activity; removed from AIF only; shared records remain for other exams. |
| AWS Skill Builder labs (generic catalogue) | Generic lab catalogue rather than targeted AIF-C01 activities; removed from AIF only; shared records remain elsewhere. |
| AWS Builder Center Sandbox | Environment/setup resource, not dedicated AIF-C01 study; removed from AIF only; shared records remain elsewhere. |
| Well-Architected Generative AI Lens | Not exam-specific preparation; removed from the AIF registry. The current shared page has no optional further-reading section, so no replacement section was created. |
| ExamPro AIF-C01 practice exam | Held out pending verification (see below). |
| Stéphane Maarek DataCumulus portal entry | Replaced by the current direct Udemy course listing; the old generic portal link is no longer used for AIF-C01. |

The shared preparation component had rendered generic Skill Builder labs, Builder Center Sandbox,
Free Tier and Projects links for every profile. AIF-C01 now sets `showSharedHandsOnLinks: false`;
other certification profiles keep the default behaviour.

## Courses retained, updated and added

| Card | Status | Verified observation | URL |
| --- | --- | --- | --- |
| [NEW] Ultimate AWS Certified AI Practitioner AIF-C01 2027 | Updated/replaced old Maarek portal entry | Last updated 12/2026; 14 sections, 147 lectures, 10h 1m; practice exam with explanations; 200+ downloadable PDF slides; paid Udemy. | https://www.udemy.com/course/aws-ai-practitioner-certified/ |
| AWS Certified AI Practitioner AIF-C01 & Practice Exam Specialization | Added alternative | Instructor Stéphane Maarek; 5-course series; page estimates 4 weeks at 10 hours/week; free enrollment/Coursera Plus shown; overlaps Udemy course. | https://www.coursera.org/specializations/aws-certified-ai-practitioner-aif-c01-practice-exam |
| Mastering AWS Certified AI Practitioner AIF-C01 - Hands On! | Retained, retitled | Last updated 9/2026; 11 sections, 126 lectures, 11h 26m; full 65-question and 20-question warm-up tests; optional hands-on activities need an AWS account and service fees. Listing says it targets exam guide v1.1. | https://www.udemy.com/course/aws-certified-ai-practitioner-aif-c01-hands-on-in-depth/ |
| AWS Certified AI Practitioner AIF-C01 Video Course 2026 | Added | Paid; 9+ hours video, 500+ slides, 1 full 65-question exam, 10+ PlayCloud labs, flashcards; no product reviews found. Listing displays 142 lessons (brief said 93; omitted from card). Separate product from Tutorials Dojo practice-exam bank. | https://portal.tutorialsdojo.com/courses/aws-certified-ai-practitioner-aif-c01-video-course-2026/ |
| Study Guide eBook – AWS Certified AI Practitioner AIF-C01 | Added as supplementary only | 300+ pages of cheat sheets, study guides and tips; paid direct; one-year download link with up to three re-downloads. No public edition/update date against current guide was found, so card states edition currency is unverified. | https://portal.tutorialsdojo.com/product/study-guide-ebook-aws-certified-ai-practitioner-aif-c01/ |
| AWS Certified AI Practitioner (AIF-C01) Path | Added with caveat | 6 courses, 6h 43m, includes practice exam; page says access is available with business plans; check module currency against current guide. | https://www.pluralsight.com/paths/aws-certified-ai-practitioner-aif-c01 |
| AWS Certified AI Practitioner (AIF-C01) – Full Course to PASS the Certification Exam | Retained as 2024 free supplement | YouTube title confirmed by page and oEmbed; freeCodeCamp.org; 14:58:48 runtime; published 2024; not guaranteed current-guide coverage. | https://www.youtube.com/watch?v=WZeZZ8_W-M4 |

## Practice tests

| Card | Status | Verified observation | URL |
| --- | --- | --- | --- |
| Official Practice Question Set | Retained | 20 questions, free; see Start Here table. | https://skillbuilder.aws/learn/4URFGY63KV/official-practice-question-set-aws-certified-ai-practitioner--aifc01--english/FVG43Y1PAX |
| FREE AWS Certified AI Practitioner Practice Exams AIF-C01 – Sampler | Added | Price FREE; 20 free questions in timed and review modes with detailed answers, tips and bonus flashcards; 4 lessons/2 topics; placed directly after Official Practice Question Set in Practice Tests. | https://portal.tutorialsdojo.com/courses/free-aws-certified-ai-practitioner-practice-exams-aif-c01-sampler/ |
| Official Pretest | Retained | 65 questions, 90 minutes, subscription. | https://skillbuilder.aws/learn/W84113F8EE/official-pretest-aws-certified-ai-practitioner--aifc01--english/XWVNE9Z36F |
| Official Practice Exam | Retained | 65 questions, 90 minutes, subscription. | https://skillbuilder.aws/learn/PWGBM4E8ZM/official-practice-exam-aws-certified-ai-practitioner-aifc01--english/B1MF12M4GE |
| AWS Certified AI Practitioner Practice Exams AIF-C01 2026 | Updated | Paid; 5 timed, 5 review, 5 section-based and 1 randomized test; flashcards, explanations and references. Provider also advertises matching, ordering and case-study question types; these are vendor formats and are not presented as official AWS formats. | https://portal.tutorialsdojo.com/courses/aws-certified-ai-practitioner-practice-exams/ |
| [Practice Exams] AWS Certified AI Practitioner - AIF-C01 | Added | 390 questions across six 65-question tests; last updated 11/2026; detailed explanations; co-authored by Stéphane Maarek and Abhishek Singh; separate from video course. | https://www.udemy.com/course/practice-exams-aws-certified-ai-practitioner/ |
| AWS Certified AI Practitioner Practice Exams AIF-C01 | Added | Created by Neal Davis; last updated 11/2026 (brief said December 2026); 390 questions across six 65-question tests; detailed explanations, timed mode and test reports; new listing with no ratings and AI-use disclosure. | https://www.udemy.com/course/aws-certified-ai-practitioner-practice-exams-aif/ |

## Hands-on

| Card | Status | Verified observation | URL |
| --- | --- | --- | --- |
| AWS Cloud Quest: Generative AI Practitioner | Retained | Free, 10 hours, 10 free hands-on assignments. | https://skillbuilder.aws/learn/5YB3FCEE1H/aws-cloud-quest-generative-ai-practitioner/26A81MG83V |
| AWS SimuLearn: AI Practitioner | Added | 10-hour, 10-training scenario-based learning plan; sign-in required; no subscription label shown. | https://skillbuilder.aws/learning-plan/3HCD821CNZ/aws-simulearn-ai-practitioner/BFKGA5VM8H |
| AWS Escape Room: Exam Prep for AWS Certified AI Practitioner (AIF-C01) | Added | Subscription needed; free account is demo-only; no duration claim because listing conflicts. | https://skillbuilder.aws/learn/NBGV3739VA/aws-escape-room-exam-prep-for-aws-certified-ai-practitioner-aifc01/NA3HJ1B3NS |

Tutorials Dojo PlayCloud labs are mentioned in the video-course card only; no duplicate Hands-on card
was created because public access is not separately confirmed.

## Held back / pending verification

| Candidate | Observed 2026-12-16 | Decision |
| --- | --- | --- |
| KodeKloud: AWS Certified AI Practitioner | Public page now shows 7 lessons, 54 topics, instructor names and enroll/subscribe links; it does not display the 54-lesson or 8h 20m figures from the brief. No account enrollment or access terms were confirmed. | Not added; kept pending until enrolment and access are directly confirmed. The card list and provider table do not mention KodeKloud. |
| ExamPro: AWS Certified AI Practitioner (AIF-C01) | https://www.exampro.co/aif-c01 is an active course landing page listing a subscription, 1-year access, 14.8 hours of video and 3 practice exams, plus a free preview. It does not establish a standalone practice-exam bank or verify question explanations. | Removed from live Practice Tests; record remains pending verification. Do not treat it as endorsed by AWS or equivalent to the free freeCodeCamp video. |
| Digital Cloud Training video course | https://digitalcloud.training/aws-certified-ai-practitioner/ promotes video training and says 14 hours in search excerpts, but no discrete exact AIF-C01 video-course product page with current access terms was located from the public page. The verified Neal Davis practice-exam listing is separate. | Not added; no invented URL, title or duration. |
| Tutorials Dojo Study Guide eBook | Public page gives page count, contents and download policy but no edition/update date against AIF-C01 guide v1.2. | Added only as clearly marked supplementary material; remove if current-edition verification is required. |

## Discrepancies recorded from live pages

- The AIF-C01 guide's current response-types section lists only multiple choice and multiple response,
  not ordering/matching. No new official format claim was added.
- Tutorials Dojo video course live page showed **142 Lessons**, not 93; the lesson count is omitted
  from the card. The page explicitly showed **"No Reviews Found!"**.
- Neal Davis Udemy practice exams showed **Last updated 11/2026**, not December 2026.
- Maarek/Abhishek Singh practice exams page description says "four full-length" tests while the
  listing shows **six** 65-question tests; the card reports six.
- Escape Room product overview says **6 hours**, while its description says the full game is a
  2 to 3-hour experience; no duration is shown on the card.
- KodeKloud's live page shows enroll/subscribe links rather than a notification form; enrolment and
  access still were not confirmed, so it remains out of the live list.
- The live Skill Builder Escape Room page title includes "with Free Demo"; the card uses the
  product name without the demo suffix and states the demo limitation in the note.

## Computed counts

| Tab | Visible cards |
| --- | --- |
| Official AWS | 4 |
| Courses | 11 |
| Practice Tests | 7 |
| Hands-on | 3 |

There are 21 distinct AIF-C01 resource records. Four cards appear in two tabs (the four Start Here
resources), so the tab counts sum to 25 card placements. Ten AIF-C01 records are AWS-provided; six of
those are outside the curated Official AWS collection. No counts are hardcoded in the page.

## Component and evidence changes

- `src/data/certification-resources.ts`: added explicit `featuredOfficial` support with curated
  Official AWS membership, 21 curated AIF-C01 records, AIF-only exclusion from the three shared
  generic Hands-on records, and validation guards. Title limit raised from 80 to 100 to preserve the
  exact 84-character freeCodeCamp video title.
- `src/data/resource-providers.ts`: added an approved `Stéphane Maarek` instructor provider for the
  direct Udemy listing; existing DataCumulus provider retained for other pages.
- `src/data/evidence.ts`: refreshed AIF-C01 official guide/page records and added the guide-revisions
  source plus product/evidence records for every active AIF-C01 resource.
- `src/data/certification-content.ts`: added AIF-C01 guide version 1.2 revision notes and updated the
  optional hands-on copy; opted AIF-C01 out of shared generic hands-on links.
- `src/components/certification/CertificationPreparation.astro`: added backward-compatible
  `showSharedHandsOnLinks` rendering guard; all other profiles retain shared links.
- `src/components/CertificationPage.astro` wrapper and MDX page were preserved; no redesign.
- `sources/official-verification-ledger.json`: refreshed AIF-C01 official page/guide entries and
  added the revision-history source record.
- `scripts/test-certification.ts`: updated guards for curated Official AWS membership and exact
  AIF-C01 tab membership/counts while preserving all other certification checks.

## Limits

- Listings were inspected, not purchased or completed. Live listing availability can change.
- No AWS endorsement, price, rating, learner count or review count is asserted for providers.
- Udemy blocks automated Playwright navigation with 403/Cloudflare; page content and JSON-LD were
  read through the direct fetcher instead.
- Live Skill Builder session pages were read without signing in; access conditions shown on public
  pages are recorded, and item-level variation after sign-in remains possible.
