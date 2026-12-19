# Exam verification report

Reference date: 2026-12-02

> **Maintenance review (2026-12-04):** the AIF-C01 Italian/German language note and the
> ANS-C01 2026-11-26 exam-guide revision were rechecked. Official recertification,
> microcredential, AIB-C01 preparation-resource, DVA-C03/SAP-C03 exam-prep and Cloud Quest
> sources were added. Facts not listed in the maintenance review keep the 2026-12-02
> verification state.

Scope: the 13 candidate records in `src/data/exams.ts` and the six retired or transition records tracked separately. Verification used AWS certification pages, official AWS exam guides in AWS Documentation, AWS Training and Certification announcements, AWS policy pages and Pearson VUE. No fact was inferred from the legacy MkDocs pages, the Reddit threads or the previous candidate catalogue.

## Method and evidence rules

- A fact is `verified` only when an AWS-owned or Pearson VUE source with a real URL states it directly.
- A page returning HTTP 200 is not evidence of currency. Each page was read for the specific fact.
- Community threads are linked as context only. They never verify an official fact.
- If a field had no primary evidence, it remains `pending` with a null public value.
- If a value conflicted and the conflict could not be explained, it would remain `conflicted` with a null public value. No candidate field is currently `conflicted`.
- Retrieval dates below are 2026-12-02 unless a maintenance-review entry states 2026-12-04 or the source records an earlier publication date.

## Coverage summary

| Measure | Result |
| --- | --- |
| Candidate records | 13 |
| Core public fields verified (lifecycle, duration, question count, fee, passing score, official page, official guide, domains) | 13 of 13 |
| Release date verified | 7 of 13: AIB-C01, CLF-C02, DVA-C03, MLA-C02, SAP-C03, SCS-C03, SOA-C03 |
| Retirement date verified among candidates | 1 of 13: ANS-C01 |
| Retired/transition records with verified lifecycle and retirement date | 6 of 6 |
| Retired/transition records with a live historical guide URL | 3 of 6: DVA-C02, SAP-C02, MLS-C01 |
| Retired/transition records with a verified passing score | 3 of 6: DVA-C02, SAP-C02, MLS-C01 |

The six candidate records without a verified release date are AIF-C01, SAA-C03, DEA-C01, DOP-C02, AIP-C01 and ANS-C01. No primary AWS page retrieved for this phase stated a first-delivery date for those versions, so the field remains pending rather than guessed.

## Candidate records

### AIB-C01: AWS Certified AI Business Strategist

| Field | Verified value | Evidence |
| --- | --- | --- |
| Tier | Business | AWS certification page |
| Lifecycle | `beta` | AWS page labels the exam "(beta exam)"; AWS blog says beta delivery began 2026-09-29 |
| Duration | 170 minutes | AWS beta page |
| Questions | 85 | AWS beta page |
| Fee | USD 50 beta; standard USD 100 | AWS beta page |
| Passing score | 700 | AIB-C01 exam guide |
| Official page | https://aws.amazon.com/certification/certified-ai-business-strategist/ | AWS |
| Official guide | https://docs.aws.amazon.com/aws-certification/latest/ai-business-strategist-01/ai-business-strategist-01.html | AWS Documentation |
| Release date | 2026-09-29 (beta delivery) | AWS blog, 2026-09-01 |
| Domains | 24 / 28 / 24 / 24 | AIB-C01 exam guide |

Evidence:

- AWS certification page: https://aws.amazon.com/certification/certified-ai-business-strategist/ (accessed 2026-12-02). States "beta exam", 170 minutes, 85 questions, USD 50 beta pricing and USD 100 standard pricing, English and Japanese.
- AIB-C01 exam guide: https://docs.aws.amazon.com/aws-certification/latest/ai-business-strategist-01/ai-business-strategist-01.html (accessed 2026-12-02). States 130 minutes, minimum passing score 700, and domains 24/28/24/24.
- AWS blog: https://aws.amazon.com/blogs/training-and-certification/introducing-aws-certified-ai-business-strategist-built-for-the-people-who-scale-ai (published 2026-09-01; accessed 2026-12-02). States beta registration opened 2026-09-01, delivery began 2026-09-29, English and Japanese for beta, additional languages at GA, and an early-adopter badge for certifications earned by 2027-02-15.

**Official preparation resources (rechecked 2026-12-04):** the 2026-09-01 AWS blog also describes 13 digital modules mapped to the four exam domains, an official exam-prep plan, an Official Practice Question Set and walk-through questions. The live Skill Builder pages checked on 2026-12-04 are:

- Learning plan (13 modules): https://skillbuilder.aws/learning-plan/TSP9R1XQ6P/aws-ai-business-strategist-learning-plan/BDE88AHVZN
- Exam Prep Plan: https://skillbuilder.aws/learning-plan/B8J6KKJ45C/exam-prep-plan--aws-certified-ai-business-strategist-aibc01--english/KQ8WMK8CTE
- 20-question Practice Question Set: https://skillbuilder.aws/learn/NN5MQE4G3M/official-practice-question-set-aws-certified-ai-business-strategist-aibc01--english/9TUSJ7NJ7N
- Exam-prep category: https://skillbuilder.aws/category/exam-prep/ai-business-strategist-business-AIB-C01

The Exam Prep Plan labels some trainings as subscription content. The full Official Practice Exam is not available during beta. The Early Adopter badge deadline remains 2027-02-15; no GA date is inferred.

### CLF-C02: AWS Certified Cloud Practitioner

| Field | Verified value | Evidence |
| --- | --- | --- |
| Tier | Foundational | AWS page |
| Lifecycle | `current` | AWS page |
| Duration | 90 minutes | AWS page |
| Questions | 65 presented; 50 scored | AWS page and CLF-C02 guide |
| Fee | USD 100 | AWS page |
| Passing score | 700 | CLF-C02 guide |
| Official page | https://aws.amazon.com/certification/certified-cloud-practitioner/ | AWS |
| Official guide | https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02.html | AWS Documentation |
| Release date | 2023-09-19 | AWS blog, 2023-06-20 |
| Domains | 24 / 30 / 34 / 12 | CLF-C02 guide |

Notes: the AWS page says the Italian and German exam versions retire after 2026-12-31. That is a language-version retirement, not an exam retirement. The exam remains current in the other listed languages.

### AIF-C01: AWS Certified AI Practitioner

| Field | Verified value | Evidence |
| --- | --- | --- |
| Tier | Foundational | AWS page |
| Lifecycle | `current` | AWS page |
| Duration | 90 minutes | AWS page |
| Questions | 65 presented; 50 scored | AWS page and AIF-C01 guide |
| Fee | USD 100 | AWS page |
| Passing score | 700 | AIF-C01 guide |
| Official page | https://aws.amazon.com/certification/certified-ai-practitioner/ | AWS |
| Official guide | https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01.html | AWS Documentation |
| Release date | Pending | No primary first-delivery statement retrieved |
| Domains | 20 / 24 / 28 / 14 / 14 | AIF-C01 guide |

Notes: the page says the Italian and German versions retire after 2026-10-15. That date passed before the 2026-12-04 maintenance review; the language versions are now retired, while the exam remains current in the other listed languages. The Reddit thread's beta-era price and voucher discussion is historical and is not used.

### SAA-C03: AWS Certified Solutions Architect - Associate

| Field | Verified value | Evidence |
| --- | --- | --- |
| Tier | Associate | AWS page |
| Lifecycle | `current` | AWS page |
| Duration | 130 minutes | AWS page |
| Questions | 65 presented; 50 scored | AWS page and SAA-C03 guide |
| Fee | USD 150 | AWS page |
| Passing score | 720 | SAA-C03 guide |
| Official page | https://aws.amazon.com/certification/certified-solutions-architect-associate/ | AWS |
| Official guide | https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03.html | AWS Documentation |
| Release date | Pending | No primary first-delivery statement retrieved |
| Domains | 30 / 26 / 24 / 20 | SAA-C03 guide |

Notes: the page says the Italian version retires after 2026-12-31. The exam remains current in the other languages.

### DVA-C03: AWS Certified Developer - Associate

| Field | Verified value | Evidence |
| --- | --- | --- |
| Tier | Associate | AWS page |
| Lifecycle | `current` | AWS page and September 2026 announcement |
| Duration | 130 minutes | AWS page |
| Questions | 65 presented; 50 scored | AWS page and DVA-C03 guide |
| Fee | USD 150 | AWS page |
| Passing score | 720 | DVA-C03 guide |
| Official page | https://aws.amazon.com/certification/certified-developer-associate/ | AWS |
| Official guide | https://docs.aws.amazon.com/aws-certification/latest/developer-associate-03/developer-associate-03.html | AWS Documentation |
| Release date | 2026-12-01 (GA delivery) | September 2026 announcement |
| Domains | 30 / 26 / 22 / 22 | DVA-C03 guide |

Transition evidence:

- https://aws.amazon.com/blogs/training-and-certification/september-2026-new-offerings/ (2026-09-01): DVA-C03 GA delivery begins 2026-12-01; DVA-C02 last day 2026-11-30.
- https://aws.amazon.com/blogs/training-and-certification/register-now-updated-developer-associate-and-solutions-architect-professional-exams/ (2026-10-27): repeats the DVA-C02 last day as 2026-11-30.

### SOA-C03: AWS Certified CloudOps Engineer - Associate

| Field | Verified value | Evidence |
| --- | --- | --- |
| Tier | Associate | AWS page |
| Lifecycle | `current` | AWS page |
| Duration | 130 minutes | AWS page |
| Questions | 65 presented; 50 scored | AWS page and SOA-C03 guide |
| Fee | USD 150 | AWS page |
| Passing score | 720 | SOA-C03 guide |
| Official page | https://aws.amazon.com/certification/certified-cloudops-engineer-associate/ | AWS |
| Official guide | https://docs.aws.amazon.com/aws-certification/latest/sysops-administrator-associate-03/sysops-administrator-associate-03.html | AWS Documentation |
| Release date | 2025-09-30 | SOA-C03 comparison page |
| Domains | 22 / 22 / 22 / 16 / 18 | SOA-C03 guide |

Notes: the comparison page states SOA-C02 was in use until 2025-09-29 and SOA-C03 was in use beginning 2025-09-30. The page explicitly says the certification was formerly AWS Certified SysOps Administrator - Associate. The page also says the Simplified Chinese and Korean versions retire after 2026-11-19; that date has passed relative to the reference date, and the exam remains current in English and Japanese.

### DEA-C01: AWS Certified Data Engineer - Associate

| Field | Verified value | Evidence |
| --- | --- | --- |
| Tier | Associate | AWS page |
| Lifecycle | `current` | AWS page |
| Duration | 130 minutes | AWS page |
| Questions | 65 presented; 50 scored | AWS page and DEA-C01 guide |
| Fee | USD 150 | AWS page |
| Passing score | 720 | DEA-C01 guide |
| Official page | https://aws.amazon.com/certification/certified-data-engineer-associate/ | AWS |
| Official guide | https://docs.aws.amazon.com/aws-certification/latest/data-engineer-associate-01/data-engineer-associate-01.html | AWS Documentation |
| Release date | Pending | No primary first-delivery statement retrieved |
| Domains | 34 / 26 / 22 / 18 | DEA-C01 guide |

### MLA-C02: AWS Certified Machine Learning Engineer - Associate

| Field | Verified value | Evidence |
| --- | --- | --- |
| Tier | Associate | AWS page |
| Lifecycle | `beta` | AWS page comparison table and September 2026 announcement |
| Duration | 170 minutes (beta) | AWS page |
| Questions | 85 (beta) | AWS page |
| Fee | USD 75 beta; standard USD 150 | AWS page |
| Passing score | 720 | MLA-C02 guide |
| Official page | https://aws.amazon.com/certification/certified-machine-learning-engineer-associate/ | AWS |
| Official guide | https://docs.aws.amazon.com/aws-certification/latest/machine-learning-engineer-associate-02/machine-learning-engineer-associate-02.html | AWS Documentation |
| Release date | 2026-09-29 (beta delivery) | September 2026 announcement |
| Domains | 28 / 24 / 24 / 24 | MLA-C02 guide |

Transition evidence:

- https://aws.amazon.com/blogs/training-and-certification/september-2026-new-offerings/ (2026-09-01): beta registration opened 2026-09-01; MLA-C01 English last day 2026-09-28; beta delivery began 2026-09-29; MLA-C02 GA delivery begins 2027-01-14; MLA-C01 retires in all languages on 2027-01-14.
- AWS page comparison table: MLA-C02 beta is 170 minutes, 85 questions, USD 75; MLA-C01 current is 130 minutes, 65 questions, USD 150.

### SAP-C03: AWS Certified Solutions Architect - Professional

| Field | Verified value | Evidence |
| --- | --- | --- |
| Tier | Professional | AWS page |
| Lifecycle | `current` | AWS page and September 2026 announcement |
| Duration | 180 minutes | AWS page |
| Questions | 75 presented; 65 scored | AWS page and SAP-C03 guide |
| Fee | USD 300 | AWS page |
| Passing score | 750 | SAP-C03 guide |
| Official page | https://aws.amazon.com/certification/certified-solutions-architect-professional/ | AWS |
| Official guide | https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-professional-03/solutions-architect-professional-03.html | AWS Documentation |
| Release date | 2026-11-17 (GA delivery) | September 2026 announcement |
| Domains | 25 / 25 / 15 / 15 / 20 | SAP-C03 guide |

Transition evidence:

- https://aws.amazon.com/blogs/training-and-certification/september-2026-new-offerings/ (2026-09-01): registration opens 2026-10-27; SAP-C02 last day 2026-11-16; SAP-C03 GA delivery begins 2026-11-17.
- https://aws.amazon.com/blogs/training-and-certification/register-now-updated-developer-associate-and-solutions-architect-professional-exams/ (2026-10-27): repeats the SAP-C02 last day as 2026-11-16.

### DOP-C02: AWS Certified DevOps Engineer - Professional

| Field | Verified value | Evidence |
| --- | --- | --- |
| Tier | Professional | AWS page |
| Lifecycle | `current` | AWS page |
| Duration | 180 minutes | AWS page |
| Questions | 75 presented; 65 scored | AWS page and DOP-C02 guide |
| Fee | USD 300 | AWS page |
| Passing score | 750 | DOP-C02 guide |
| Official page | https://aws.amazon.com/certification/certified-devops-engineer-professional/ | AWS |
| Official guide | https://docs.aws.amazon.com/aws-certification/latest/devops-engineer-professional-02/devops-engineer-professional-02.html | AWS Documentation |
| Release date | Pending | No primary first-delivery statement retrieved |
| Domains | 22 / 17 / 15 / 15 / 14 / 17 | DOP-C02 guide |

Notes: the page says the Korean version retires after 2026-12-31. The exam remains current in the other languages.

### AIP-C01: AWS Certified Generative AI Developer - Professional

| Field | Verified value | Evidence |
| --- | --- | --- |
| Tier | Professional | AWS page |
| Lifecycle | `current` | AWS page and October 2025 announcement |
| Duration | 180 minutes | AWS page |
| Questions | 75 presented; 65 scored | AWS page and AIP-C01 guide |
| Fee | USD 300 | AWS page |
| Passing score | 750 | AIP-C01 guide |
| Official page | https://aws.amazon.com/certification/certified-generative-ai-developer-professional/ | AWS |
| Official guide | https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01.html | AWS Documentation |
| Release date | Pending | Standard registration opened 2026-03-17; no separate first-delivery date retrieved |
| Domains | 31 / 26 / 20 / 12 / 11 | AIP-C01 guide |

Notes: the beta exam was 205 minutes and 85 questions, per the November 2025 AWS announcement. The standard exam is 180 minutes and 75 questions. The beta ended 2026-03-31. The Reddit thread's "AP1-C01" is not an AWS code; AWS uses AIP-C01 only.

### SCS-C03: AWS Certified Security - Specialty

| Field | Verified value | Evidence |
| --- | --- | --- |
| Tier | Specialty | AWS page |
| Lifecycle | `current` | AWS page and October 2025 announcement |
| Duration | 170 minutes | AWS page |
| Questions | 65 presented; 50 scored | AWS page and SCS-C03 guide |
| Fee | USD 300 | AWS page |
| Passing score | 750 | SCS-C03 guide |
| Official page | https://aws.amazon.com/certification/certified-security-specialty/ | AWS |
| Official guide | https://docs.aws.amazon.com/aws-certification/latest/security-specialty-03/security-specialty-03.html | AWS Documentation |
| Release date | 2025-12-02 | SCS-C03 guide appendix and October 2025 announcement |
| Domains | 16 / 14 / 18 / 20 / 18 / 14 | SCS-C03 guide |

Notes: the page says the Simplified Chinese, Spanish (Latin America) and Portuguese (Brazil) versions retire after 2026-12-31. The exam remains current in English, Japanese and Korean.

### ANS-C01: AWS Certified Advanced Networking - Specialty

| Field | Verified value | Evidence |
| --- | --- | --- |
| Tier | Specialty | AWS page |
| Lifecycle | `retiring` | AWS page |
| Duration | 170 minutes | AWS page |
| Questions | 65 presented; 50 scored | AWS page and ANS-C01 guide |
| Fee | USD 300 | AWS page |
| Passing score | 750 | ANS-C01 guide |
| Official page | https://aws.amazon.com/certification/certified-advanced-networking-specialty/ | AWS |
| Official guide | https://docs.aws.amazon.com/aws-certification/latest/advanced-networking-specialty-01/advanced-networking-specialty-01.html | AWS Documentation |
| Release date | Pending | No primary first-delivery statement retrieved |
| Retirement date | 2026-12-31 | AWS page |
| Domains | 30 / 26 / 20 / 24 | ANS-C01 guide |

Notes: the AWS page states the exam is being retired, the last day to take it is 2026-12-31, existing certifications remain active for the standard three-year period, and no new certifications will be issued after retirement. The page names no replacement certification and points learners to AWS Skill Builder networking training. The Reddit claim of "2026-08-25" as the last test day is wrong; the official last day is 2026-12-31.

**2026-11-26 guide revision (rechecked 2026-12-04):** exam guide version 1.1 was published on 2026-11-26. The revision removes Amazon CloudSearch, AWS Data Pipeline, Amazon QLDB, AWS RoboMaker and Amazon Sumerian from the out-of-scope list. Those services do not appear in the current in-scope list, and AWS published no replacement domain weights. The revision is a service-list change, not a domain-weight change, and it does not make the five services guaranteed exam topics.

- Revisions: https://docs.aws.amazon.com/aws-certification/latest/advanced-networking-specialty-01/ans-01-revisions.html
- Out-of-scope services: https://docs.aws.amazon.com/aws-certification/latest/advanced-networking-specialty-01/ans-01-out-of-scope-services.html
- In-scope services: https://docs.aws.amazon.com/aws-certification/latest/advanced-networking-specialty-01/ans-01-in-scope-services.html

## Retired and transition records

| Code | Title | Lifecycle | Retirement date | Replacement evidence |
| --- | --- | --- | --- | --- |
| DVA-C02 | AWS Certified Developer - Associate | retired | 2026-11-30 | DVA-C03 GA 2026-12-01 |
| SAP-C02 | AWS Certified Solutions Architect - Professional | retired | 2026-11-16 | SAP-C03 GA 2026-11-17 |
| SOA-C02 | AWS Certified SysOps Administrator - Associate | retired | 2025-09-29 | SOA-C03 renamed CloudOps Engineer; current |
| SCS-C02 | AWS Certified Security - Specialty | retired | 2025-12-01 | SCS-C03 current since 2025-12-02 |
| MLA-C01 | AWS Certified Machine Learning Engineer - Associate | retiring | 2027-01-14 | MLA-C02 beta; GA 2027-01-14 |
| MLS-C01 | AWS Certified Machine Learning - Specialty | retired | 2026-03-31 | No single replacement named; AWS points to its AI/ML portfolio |

Evidence:

- DVA-C02: last day 2026-11-30: https://aws.amazon.com/blogs/training-and-certification/september-2026-new-offerings/ and https://aws.amazon.com/blogs/training-and-certification/register-now-updated-developer-associate-and-solutions-architect-professional-exams/
- SAP-C02: last day 2026-11-16: same two announcements.
- SOA-C02: last day 2025-09-29: https://aws.amazon.com/blogs/training-and-certification/exam-update-and-new-name-for-operations-certification/
- SCS-C02: last day 2025-12-01: https://aws.amazon.com/blogs/training-and-certification/big-news-aws-expands-ai-certification-portfolio-and-updates-security-certification
- MLA-C01: English last day 2026-09-28; all-language retirement 2027-01-14: https://aws.amazon.com/blogs/training-and-certification/september-2026-new-offerings/
- MLS-C01: last day 2026-03-31: https://aws.amazon.com/certification/certified-machine-learning-specialty/ and the October 2025 announcement.

Historical guide availability:

- DVA-C02 guide still live: https://docs.aws.amazon.com/aws-certification/latest/developer-associate-02/developer-associate-02.html (130 minutes, 50 scored questions, passing score 720).
- SAP-C02 guide still live: https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-professional-02/solutions-architect-professional-02.html (65 scored questions, passing score 750).
- MLS-C01 guide still live: https://docs.aws.amazon.com/aws-certification/latest/machine-learning-specialty-01/machine-learning-specialty-01.html (50 scored questions, passing score 750).
- SOA-C02, SCS-C02 and MLA-C01 guide URLs return HTTP 404. Their retirement dates are still verified by AWS announcements, but their historical guides are not published at the old paths.

## Transition investigations

### DVA-C02 to DVA-C03

- DVA-C02 last day: 2026-11-30. DVA-C03 GA: 2026-12-01.
- Both dates are stated in the 2026-09-01 AWS announcement and repeated in the 2026-10-27 announcement.
- DVA-C03 is current on the reference date. DVA-C02 is retired.
- Separate evidence is recorded for the old guide (still live) and the new guide.

### SAP-C02 to SAP-C03

- SAP-C02 last day: 2026-11-16. SAP-C03 GA: 2026-11-17.
- Registration for SAP-C03 opened 2026-10-27.
- SAP-C03 is current on the reference date. SAP-C02 is retired.

### SOA-C02 to SOA-C03

- SOA-C02 last day: 2025-09-29.
- SOA-C03 is the renamed CloudOps Engineer - Associate exam and is current.
- The name change is not retroactive: holders of the SysOps Administrator certification keep that badge until its expiry.
- AWS blog: https://aws.amazon.com/blogs/training-and-certification/exam-update-and-new-name-for-operations-certification/

### SCS-C02 to SCS-C03

- SCS-C02 last day: 2025-12-01.
- SCS-C03 is current. The guide appendix states the exam was in use beginning 2025-12-02.
- AWS blog: https://aws.amazon.com/blogs/training-and-certification/big-news-aws-expands-ai-certification-portfolio-and-updates-security-certification

### MLA-C01 to MLA-C02

- MLA-C01 English last day: 2026-09-28.
- MLA-C02 beta began: 2026-09-29, English only, 170 minutes, 85 questions, USD 75.
- MLA-C02 GA: 2027-01-14, all languages.
- MLA-C01 remains available in Japanese, Korean and Simplified Chinese during the beta and retires in all languages on 2027-01-14.
- The record therefore uses `beta` for MLA-C02 and `retiring` for MLA-C01.

### AIO-C00 to AIP-C01

No AWS page, exam guide, announcement or Pearson VUE page retrieved for this phase uses the code `AIO-C00`. The official Generative AI Developer - Professional code is `AIP-C01`, and its beta and standard guides use that code. The Reddit thread's `AP1-C01` is also not an AWS code.

Conclusion: `AIO-C00` is not recorded as an exam or as a predecessor. No transition from AIO-C00 is published. The only verified AIP-C01 transition is beta to standard, with beta registration on 2025-11-18, beta delivery ending 2026-03-31, and standard registration open on 2026-03-17.

### AIB-C01 beta to GA

- Beta registration opened 2026-09-01.
- Beta delivery began 2026-09-29.
- Beta is available in English and Japanese.
- AWS has not announced a GA date. The only forward-looking date is the early-adopter badge deadline of 2027-02-15.
- The record stays `beta`; no GA or retirement date is inferred.

### ANS-C01 lifecycle

- The AWS page says the exam is being retired.
- Last day: 2026-12-31.
- Existing certifications remain active for three years.
- New certifications will not be issued after retirement.
- No replacement certification is named. AWS points to Skill Builder networking training.
- The Reddit claim of a 2026-08-25 last day is contradicted by the official page.

## AIB-C01 duration conflict: 130 vs 170

The two values come from different exam formats, not from a single contradictory statement:

| Source | Value | What it describes |
| --- | --- | --- |
| AWS AIB-C01 certification page | 170 minutes, 85 questions, USD 50 | The current beta exam, explicitly labelled "(beta exam)" |
| AIB-C01 exam guide | 130 minutes | The guide's standard-format duration; the guide also states 700 passing and the four domain weights |
| AWS Before Testing policy | Beta exams contain more total questions and more scored questions than the standard version; beta exams are discounted and time-limited | Explains why the beta is longer and cheaper |

Resolution: the current record is the beta exam, so the public duration is 170 minutes and the public question count is 85. The 130-minute guide value is recorded as the standard-format value and is not published as the beta duration. AWS has not published a standard-format question count or a GA date. This is a format difference, not an unresolved contradiction.

If AWS later confirms a different standard-format duration, the exam guide remains the controlling source for that format and the beta value should be replaced at GA.

## Unresolved by exam

| Code | Unresolved field | Why it remains unresolved |
| --- | --- | --- |
| AIF-C01 | Release date | No primary AWS first-delivery statement was retrieved. |
| SAA-C03 | Release date | No primary AWS first-delivery statement was retrieved. |
| DEA-C01 | Release date | No primary AWS first-delivery statement was retrieved. |
| DOP-C02 | Release date | No primary AWS first-delivery statement was retrieved. |
| AIP-C01 | Release date | Standard registration opened 2026-03-17, but no separate first-delivery date was retrieved. |
| ANS-C01 | Release date | No primary AWS first-delivery statement was retrieved. |
| DVA-C02 | Question count, fee, release date | The historical guide states 50 scored questions but not the total; no historical fee or release statement was retrieved. |
| SAP-C02 | Duration, question count, fee, release date | The historical guide does not state duration, total questions or fee in the retrieved text. |
| SOA-C02 | Duration, questions, fee, passing score, guide URL | The former guide URL is 404 and no archived official page was used. |
| SCS-C02 | Duration, questions, fee, passing score, guide URL | The former guide URL is 404 and no archived official page was used. |
| MLA-C01 | Duration, questions, fee, passing score, guide URL | The former guide URL is 404 and no archived official page was used. |
| MLS-C01 | Duration, questions, fee, release date | The historical guide does not state duration, total questions or fee in the retrieved text. |

No unresolved field is public. The data model returns null for every pending fact.

## Source list

All accessed 2026-12-02 except the maintenance-review sources below, which were accessed 2026-12-04.

- AWS Certification exam guides index: https://docs.aws.amazon.com/aws-certification/latest/examguides/
- AWS Certified AI Business Strategist: https://aws.amazon.com/certification/certified-ai-business-strategist/
- AIB-C01 guide: https://docs.aws.amazon.com/aws-certification/latest/ai-business-strategist-01/ai-business-strategist-01.html
- AWS Certified Cloud Practitioner: https://aws.amazon.com/certification/certified-cloud-practitioner/
- CLF-C02 guide: https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02.html
- AWS Certified AI Practitioner: https://aws.amazon.com/certification/certified-ai-practitioner/
- AIF-C01 guide: https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01.html
- AWS Certified Solutions Architect - Associate: https://aws.amazon.com/certification/certified-solutions-architect-associate/
- SAA-C03 guide: https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03.html
- AWS Certified Developer - Associate: https://aws.amazon.com/certification/certified-developer-associate/
- DVA-C03 guide: https://docs.aws.amazon.com/aws-certification/latest/developer-associate-03/developer-associate-03.html
- AWS Certified CloudOps Engineer - Associate: https://aws.amazon.com/certification/certified-cloudops-engineer-associate/
- SOA-C03 guide: https://docs.aws.amazon.com/aws-certification/latest/sysops-administrator-associate-03/sysops-administrator-associate-03.html
- SOA-C02/SOA-C03 comparison: https://docs.aws.amazon.com/aws-certification/latest/sysops-administrator-associate-03/sysops-administrator-associate-03-comparison.html
- AWS Certified Data Engineer - Associate: https://aws.amazon.com/certification/certified-data-engineer-associate/
- DEA-C01 guide: https://docs.aws.amazon.com/aws-certification/latest/data-engineer-associate-01/data-engineer-associate-01.html
- AWS Certified Machine Learning Engineer - Associate: https://aws.amazon.com/certification/certified-machine-learning-engineer-associate/
- MLA-C02 guide: https://docs.aws.amazon.com/aws-certification/latest/machine-learning-engineer-associate-02/machine-learning-engineer-associate-02.html
- AWS Certified Solutions Architect - Professional: https://aws.amazon.com/certification/certified-solutions-architect-professional/
- SAP-C03 guide: https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-professional-03/solutions-architect-professional-03.html
- AWS Certified DevOps Engineer - Professional: https://aws.amazon.com/certification/certified-devops-engineer-professional/
- DOP-C02 guide: https://docs.aws.amazon.com/aws-certification/latest/devops-engineer-professional-02/devops-engineer-professional-02.html
- AWS Certified Generative AI Developer - Professional: https://aws.amazon.com/certification/certified-generative-ai-developer-professional/
- AIP-C01 guide: https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01.html
- AWS Certified Security - Specialty: https://aws.amazon.com/certification/certified-security-specialty/
- SCS-C03 guide: https://docs.aws.amazon.com/aws-certification/latest/security-specialty-03/security-specialty-03.html
- AWS Certified Advanced Networking - Specialty: https://aws.amazon.com/certification/certified-advanced-networking-specialty/
- ANS-C01 guide: https://docs.aws.amazon.com/aws-certification/latest/advanced-networking-specialty-01/advanced-networking-specialty-01.html
- AWS Certified Machine Learning - Specialty: https://aws.amazon.com/certification/certified-machine-learning-specialty/
- MLS-C01 guide: https://docs.aws.amazon.com/aws-certification/latest/machine-learning-specialty-01/machine-learning-specialty-01.html
- DVA-C02 guide: https://docs.aws.amazon.com/aws-certification/latest/developer-associate-02/developer-associate-02.html
- SAP-C02 guide: https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-professional-02/solutions-architect-professional-02.html
- AWS Certification FAQs: https://aws.amazon.com/certification/faqs/
- AWS Before Testing policies: https://aws.amazon.com/certification/policies/before-testing/
- AWS September 2026 certification updates: https://aws.amazon.com/blogs/training-and-certification/september-2026-new-offerings/
- AWS October 2026 DVA/SAP registration announcement: https://aws.amazon.com/blogs/training-and-certification/register-now-updated-developer-associate-and-solutions-architect-professional-exams/
- AWS cloud operations rename announcement: https://aws.amazon.com/blogs/training-and-certification/exam-update-and-new-name-for-operations-certification/
- AWS AI/security portfolio announcement: https://aws.amazon.com/blogs/training-and-certification/big-news-aws-expands-ai-certification-portfolio-and-updates-security-certification
- AWS AI Business Strategist announcement: https://aws.amazon.com/blogs/training-and-certification/introducing-aws-certified-ai-business-strategist-built-for-the-people-who-scale-ai
- AWS CLF-C02 announcement: https://aws.amazon.com/blogs/training-and-certification/coming-soon-updates-to-aws-certified-cloud-practitioner-exam

Maintenance review, accessed 2026-12-04:

- AWS Recertification: https://aws.amazon.com/certification/recertification/
- Skill Builder maintenance: https://skillbuilder.aws/certification/recertification
- Cloud Quest recertification: https://skillbuilder.aws/learn/WWVDFJCJVB/aws-cloud-quest-recertify-cloud-practitioner/8CK11R6JYW
- Cloud Quest refresh blog, 2026-08-11: https://aws.amazon.com/blogs/training-and-certification/introducing-the-new-aws-cloud-quest-ai-powered-practice-hands-on-building-and-a-path-to-official-aws-badges/
- AWS immersive learning: https://aws.amazon.com/training/digital/immersive-learning/
- Microcredentials catalogue: https://skillbuilder.aws/certification/microcredentials
- Microcredentials free announcement, 2026-04-23: https://aws.amazon.com/blogs/training-and-certification/microcredentials-from-aws-are-now-free-heres-why-that-matters/
- May 2026 training update, 2026-05-28: https://aws.amazon.com/blogs/training-and-certification/may-2026-new-offerings
- Data analytics microcredentials, 2026-07-30: https://aws.amazon.com/blogs/training-and-certification/prove-your-data-analytics-skills-three-new-microcredentials-now-available/
- Agentic AI microcredentials, 2026-09-29: https://aws.amazon.com/blogs/training-and-certification/prove-your-agentic-ai-skills-two-new-microcredentials-now-available/
- AIB-C01 learning plan: https://skillbuilder.aws/learning-plan/TSP9R1XQ6P/aws-ai-business-strategist-learning-plan/BDE88AHVZN
- AIB-C01 exam-prep plan: https://skillbuilder.aws/learning-plan/B8J6KKJ45C/exam-prep-plan--aws-certified-ai-business-strategist-aibc01--english/KQ8WMK8CTE
- AIB-C01 practice question set: https://skillbuilder.aws/learn/NN5MQE4G3M/official-practice-question-set-aws-certified-ai-business-strategist-aibc01--english/9TUSJ7NJ7N
- DVA-C03 exam-prep plan: https://skillbuilder.aws/learning-plan/BWGJFP1FQQ/exam-prep-plan-aws-certified-developer--associate-dvac03--english/RU4YN92QSK
- SAP-C03 exam-prep plan: https://skillbuilder.aws/learning-plan/M4WVZHZ8SK/exam-prep-plan-aws-certified-solutions-architect--professional-sapc03--english/43P6VNDHGM
- ANS-C01 revisions: https://docs.aws.amazon.com/aws-certification/latest/advanced-networking-specialty-01/ans-01-revisions.html
- ANS-C01 out-of-scope services: https://docs.aws.amazon.com/aws-certification/latest/advanced-networking-specialty-01/ans-01-out-of-scope-services.html
- ANS-C01 in-scope services: https://docs.aws.amazon.com/aws-certification/latest/advanced-networking-specialty-01/ans-01-in-scope-services.html

## Correction notice (2026-12-19)

This is a historical research record. Later verification confirmed that AWS does not publish separate beta passing scores for AIB-C01 or MLA-C02; any earlier statement treating 700 or 720 as a verified beta threshold is unverified and must not be used. The standard-format guide minimum is not a published beta threshold. See the current `src/data/exams.ts` and `sources/site-wide-audit-remediation-2026-12-19.md` remediation record.
