# SOA-C03 resource curation audit - 16 December 2026

Scope: the AWS Certified CloudOps Engineer - Associate (SOA-C03) page, its resource records in
`src/data/certification-resources.ts`, provider metadata in `src/data/resource-providers.ts`,
evidence in `src/data/evidence.ts`, preparation copy in `src/data/certification-content.ts` and
minimal backward-compatible shared support. Official exam facts in `src/data/exams.ts` were not
changed.

Method: the AWS certification page, exam guide, revision page and live Skill Builder pages were
opened in Playwright on 2026-12-16. Provider product pages were opened in Playwright except Udemy,
which was read through the direct page fetcher (Playwright is blocked). Listings and public
outlines were inspected only; no course, eBook, lab or exam was purchased, enrolled in or
completed. Promotional prices, ratings and review counts are not copied to cards.

## Official facts rechecked

| Item | Verified observation | Source |
| --- | --- | --- |
| Exam facts | SOA-C03; 130 minutes; 65 questions; multiple choice and multiple response; passing score 720; USD 150; about one year deploying, managing and operating AWS workloads. | [Official page](https://aws.amazon.com/certification/certified-cloudops-engineer-associate/) and [exam guide](https://docs.aws.amazon.com/aws-certification/latest/sysops-administrator-associate-03/sysops-administrator-associate-03.html) |
| Exam format | No practical or exam-lab section exists. 50 scored and 15 unscored questions; no penalty for guessing. | Official page and exam guide |
| Domain weights | Monitoring, Logging, Analysis, Remediation, and Performance Optimization 22%; Reliability and Business Continuity 22%; Deployment, Provisioning, and Automation 22%; Security and Compliance 16%; Networking and Content Delivery 18%. | Exam guide |
| Guide revisions | Versions 1.0 (2025-09-30), 1.1 (2026-06-01) and 1.2 (2026-10-29). Guide includes CloudFormation/AWS CDK, containers, multi-account and multi-Region scope, CloudWatch/CloudTrail/Config/EventBridge. | [Revisions page](https://docs.aws.amazon.com/aws-certification/latest/sysops-administrator-associate-03/soa-03-revisions.html) |
| Candidate background | About one year of AWS operations experience; guide recommends scripting, an operating system, containerization/orchestration basics and CI/CD/Git familiarity. | Official page and exam guide |

The page treats recommended experience as recommendations, not formal eligibility prerequisites,
and does not suggest first passing another Associate exam.

## Official AWS Start Here (curated, 4 cards)

Explicit `featuredOfficial: true` membership keeps the Official AWS tab to these four cards.

| Card | Verified observation | URL |
| --- | --- | --- |
| Exam Prep Plan: AWS Certified CloudOps Engineer - Associate (SOA-C03) | 19h 40m, 4 steps, 20 trainings, last updated 2026-01-09; 135+ exam-style questions and 60 flashcards; some trainings require a subscription; sign-in required. The old community caveat was removed. Categorised as Official AWS only (no duplicate Courses card). | https://skillbuilder.aws/learning-plan/S427S3T7B5/exam-prep-plan-aws-certified-cloudops-engineer--associate-soac03--english/D46WYPBKRS |
| Official Practice Question Set | 20 questions, 40 minutes, Access Free, last updated 2026-07-18; detailed feedback; explicitly not the full-length assessments. | https://skillbuilder.aws/learn/P9D6ZEQPZD/official-practice-question-set-aws-certified--cloudops-engineer--associate-soac03--english/GSPTRV2VHG |
| Official Pretest | 65 questions, 130-minute limit, Access Subscription Needed, last updated 2026-07-22; scaled scoring and answer feedback. | https://skillbuilder.aws/learn/MSQ77TVTZK/official-pretest-aws-certified--cloudops-engineer--associate-soac03--english/9UZZ6GYDKF |
| Official Practice Exam: AWS Certified CloudOps Engineer - Associate (SOA-C03) | 65 questions, 130-minute limit, Access Subscription Needed, last updated 2026-08-19; scaled scoring, answer feedback and recommended resources. Direct URL verified in browser. | https://skillbuilder.aws/learn/8Y614Q46CP/official-practice-exam-aws-certified--cloudops-engineer--associate-soac03--english/FWBYJ55585 |

Preparation category verified: https://skillbuilder.aws/category/exam-prep/cloudops-engineer-associate-SOA-C03

## Official AWS outside Start Here

| Resource | Tab(s) | Verified observation | URL |
| --- | --- | --- | --- |
| AWS CloudOps Engineer Learning Plan (includes labs) | Courses, Hands-on | 85h 10m, 37 trainings, Advanced, last updated 2025-08-27; page states some trainings require a subscription; sign in to enroll. Separate from the 19h 40m four-step Exam Prep Plan; labelled optional extended role development. | https://skillbuilder.aws/learning-plan/BZJS8KQ916/aws-cloudops-engineer-learning-plan-includes-labs/8ZFKBMAMFH |
| Domain 1 Practice: AWS SimuLearn | Hands-on | 1 hour, Access Subscription Needed, last updated 2025-09-06; CloudWatch agent, metric filters, alarms, SNS and EventBridge. | https://skillbuilder.aws/learn/JD3Z1RC4EG/domain-1-practice-aws-simulearn--aws-certified-cloudops-engineer--associate-soac03--english/5PYAEDPUHA |
| Domain 2 Practice: AWS SimuLearn | Hands-on | 1 hour, Access Subscription Needed, last updated 2025-09-06; ALB, Auto Scaling, CloudFront and web-app deployment. | https://skillbuilder.aws/learn/UU3KVH4K66/domain-2-practice-aws-simulearn--aws-certified-cloudops-engineer--associate-soac03--english/4HFWE691JH |
| Domain 4 Practice: AWS SimuLearn | Hands-on | 1 hour, Access Subscription Needed, last updated 2025-10-14; KMS keys, S3 encryption, AWS Config and Systems Manager remediation. | https://skillbuilder.aws/learn/HZQE5KZA4Q/domain-4-practice-aws-simulearn--aws-certified-cloudops-engineer--associate-soac03--english/47U1CSG5TF |
| Domain 5 Practice: AWS SimuLearn | Hands-on | 1 hour, Access Subscription Needed, last updated 2025-09-06; VPC networking, routing, EC2 and Transit Gateway. | https://skillbuilder.aws/learn/3UFP4GBABD/domain-5-practice-aws-simulearn--aws-certified-cloudops-engineer--associate-soac03--english/P7Q58HDWW8 |
| Collecting and Analyzing Logs with Amazon CloudWatch Logs Insights | Hands-on | AWS Builder Lab, 1h 30m, Intermediate, Access Subscription Needed, last updated 2024-06-05. | https://skillbuilder.aws/learn/UKDQEXHW73/collecting-and-analyzing-logs-with-amazon-cloudwatch-logs-insights/CWM44FRTBU |
| Deploying and Managing Infrastructure as Code | Hands-on | AWS Builder Lab, 1 hour, Advanced, Access Subscription Needed, last updated 2025-08-23; CloudFormation, tagging, drift detection. | https://skillbuilder.aws/learn/1YPZSDD36E/deploying-and-managing-infrastructure-as-code/HP5FC2TS8K |
| VPC Logging and Troubleshooting | Hands-on | AWS Builder Lab, 2 hours, Intermediate, Access Subscription Needed, last updated 2025-08-23; VPC Flow Logs, CloudWatch and Reachability Analyzer. | https://skillbuilder.aws/learn/Q1P2AS81XZ/vpc-logging-and-troubleshooting/4QEJ7FMTKS |

No Domain 3 SimuLearn item appears in the Exam Prep Plan outline, so none was added.

## Courses

| Card | Status | Verified observation | URL |
| --- | --- | --- | --- |
| AWS CloudOps Engineer Associate (SOA-C03) Certification Course - Pass the Exam! | Updated | Channel freeCodeCamp.org; upload date 2025-09-29; lengthSeconds 240624; description credits Andrew Brown / ExamPro. Old community caveat removed; treated as free supplementary course, not automatically ranked above paid courses. | https://www.youtube.com/watch?v=5JTBS09e7ew |
| AWS Certified CloudOps Engineer Associate SOA-C03 Video Course | Added | Instructor Jon Bonso; 13.8+ hours video, 179 lessons, 1,000+ downloadable slides, one full 65-question practice exam, 10+ PlayCloud hands-on labs, 17 quizzes, interactive flashcards, one-year unlimited access; updated SOA-C03. Paid direct. Practice exam and PlayCloud labs are bundled features, not duplicated cards. | https://portal.tutorialsdojo.com/courses/aws-certified-cloudops-engineer-associate-video-course/ |
| Digital Cloud Training - AWS Certified CloudOps Engineer Associate SOA-C03 Video Course | Added after outline audit | Actual portal outline covers all five SOA-C03 domains plus cost/performance and exam scenarios; portal says 14 hours while landing page says 12 hours, so card omits hours. Free account previews selected lessons; full library requires subscription. | https://learn.digitalcloud.training/course/aws-certified-cloudops-engineer-associate-video-course |
| AWS Certified CloudOps Engineer - Associate (SOA-C03) | Added | 5 domain courses (Dec 2025-Apr 2026), 4 labs (Mar-Jun 2026), 16h 32m, practice exam. Access via business or individual plans; optional, not required for exam. | https://www.pluralsight.com/paths/aws-certified-cloudops-engineer-associate-soa-c03 |
| AWS CloudOps Engineer Learning Plan (includes labs) | Added optional | See Official AWS outside Start Here table. | https://skillbuilder.aws/learning-plan/BZJS8KQ916/aws-cloudops-engineer-learning-plan-includes-labs/8ZFKBMAMFH |
| AWS Certified CloudOps Engineer Associate SOA-C03 Study Guide eBook | Added | 270+ pages; exam overview, tips, recommended reading, concise service explanations and comparisons of similar services; download link expires one year after purchase with up to three updated re-downloads. Study guide/eBook, not a video course. | https://portal.tutorialsdojo.com/product/tutorials-dojo-study-guide-ebook-aws-certified-cloudops-engineer-associate/ |

## Practice tests

| Card | Status | Verified observation | URL |
| --- | --- | --- | --- |
| Official Practice Question Set | Retained | 20 questions, free; see Start Here table. | https://skillbuilder.aws/learn/P9D6ZEQPZD/official-practice-question-set-aws-certified--cloudops-engineer--associate-soac03--english/GSPTRV2VHG |
| Official Pretest | Retained | 65 questions, 130 minutes, subscription; see Start Here table. | https://skillbuilder.aws/learn/MSQ77TVTZK/official-pretest-aws-certified--cloudops-engineer--associate-soac03--english/9UZZ6GYDKF |
| Official Practice Exam | Added | 65 questions, 130 minutes, subscription; see Start Here table. | https://skillbuilder.aws/learn/8Y614Q46CP/official-practice-exam-aws-certified--cloudops-engineer--associate-soac03--english/FWBYJ55585 |
| AWS Certified CloudOps Engineer Associate SOA-C03 Practice Exams 2026 | Updated | Product page and linked curriculum: 6 timed sets, 6 review sets, 5 section-based tests, 1 randomized test, 18 quizzes, interactive flashcards, explanations and references, one-year access. Overview says 330 questions while 65-question sets are listed; card omits total count. Old caveat removed. | https://portal.tutorialsdojo.com/product/aws-certified-cloudops-engineer-associate-practice-exams/ |
| Practice Exams: AWS Certified CloudOps Engineer Associate (SOA-C03) | Added | 390 questions across six 65-question tests with detailed explanations; authors Stephane Maarek and Abhishek Singh; last updated 11/2026; separate product from Maarek video course. Description says four tests while included content lists six; card follows six listed tests. | https://www.udemy.com/course/practice-exams-aws-certified-cloudops-engineer/ |
| Digital Cloud Training - SOA-C03 Practice Exams | Replaced old Udemy SysOps listing | Direct portal description: 4 exam-mode sets (65 questions, 130 minutes, provider pass mark 72%), training mode, knowledge review by topic, 65-question randomized final simulator. Curriculum lists Exam 1-5 while description says four sets, and page shows 260 questions; card avoids disputed totals. Free account offers sample questions; full access requires subscription. No lab/180-minute claims repeated. | https://learn.digitalcloud.training/course/aws-certified-cloudops-engineer-associate-practice-exams |
| Cert Prep: Certified CloudOps Engineer - Associate for AWS (SOA-C03) | Replaced old QA learning-path entry | Timed assessment up to 2h 10m with domain-level feedback; QA required scores (overall 72%, domain bars 35%/NR) are provider thresholds, not AWS passing score. Optional subscription assessment. | https://platform.qa.com/exam/landing/43943/ |

## Removed from SOA-C03

| Removed resource | Reason |
| --- | --- |
| Exam Prep: CloudOps Engineer (generic category card) | Duplicate generic Skill Builder category; replaced by direct canonical four-step plan. |
| CloudOps Engineer curriculum overview | Short introduction, not a course or exam-prep resource; removed from Official AWS and Courses. |
| AWS exam update and operations certification rename | Transition-era announcement card; existing lifecycle/source context is sufficient. |
| AWS CLI user guide | Generic documentation card; CLI familiarity retained in Preparation section. |
| AWS Skill Builder labs catalogue | Generic platform catalogue; removed from SOA page only; shared generic records remain for other exams. |
| AWS Builder Center Sandbox | Generic platform/setup link; removed from SOA page only. |
| AWS Free Tier | Generic account/billing facility; removed from SOA page only. |
| Tutorials Dojo AWS cheat sheets | Generic cheat-sheet catalogue; replaced by verified dedicated SOA-C03 Study Guide eBook. |
| Digital Cloud Training CloudOps cheat sheets | Generic catalogue/legacy notes; removed; not retained as current SOA-C03 study material. |
| Neal Davis SysOps practice exams on Udemy | Old SysOps-branded listing; replaced by direct SOA-C03 DCT practice-exam portal. |
| ExamPro CloudOps practice exams | Held out pending verification (see below). |

## Held pending verification / availability

| Candidate | Status | Observation |
| --- | --- | --- |
| Stephane Maarek video course | Pending Verification | Supplied URL https://www.udemy.com/course/aws-certified-cloudops-engineer-associate/ resolves on 2026-12-16 to "[Espanol] AWS Certified CloudOps Engineer Associate (2027)" by Joan Amengual, not Stephane Maarek; 22h 19m; learning outcomes still reference SysOps skills. Do not publish under Maarek's name. |
| KodeKloud | Pending Availability | https://kodekloud.com/courses/aws-certified-sysops-administrator-associate visible page shows Subscribe Now and a curriculum, but hidden page HTML still contains "Fill this form to get a notification when course is released." Ordinary learner enrolment/release status not independently confirmed; kept out of published list. |
| ExamPro | Pending Verification | https://www.exampro.co/soa-c03 shows AWS CloudOps Engineer Associate (SOA-C03), 3 practice exams, free practice exam/free videos, paid course/subscription routes and SOA-C03 outline. Public page does not display a last-update date or product-specific answer-explanation details, and the free practice exam was not entered. Held out until all required verification fields can be confirmed. |
| AWS Cloud Quest | Not added | Cloud Quest roles verified include Cloud Practitioner, Solutions Architect, Serverless Developer, Machine Learning, Security, Data Analytics, Networking and Generative AI; no CloudOps-specific role was identified, so no vague generic recommendation was added. |
| AWS Jam | Not added | AWS Jam Journeys were retired effective 2026-06-30; no current accessible relevant AWS Jam Event was identified. No retired journey card was created. |

## Misinformation and provider discrepancies identified

- Digital Cloud Training landing page: claims SOA-C03 has 50 multiple choice questions plus 3 exam labs, a 180-minute exam, and "six domains" while listing five. AWS official format is 65 multiple-choice or multiple-response questions in 130 minutes with no lab section. These claims were not reproduced anywhere on the wiki; the landing page is recorded as evidence and the card links the direct verified course pages.
- Digital Cloud Training landing page says 12 hours on-demand video; direct course portal says 14 hours. Card omits the duration.
- Digital Cloud Training practice-exam description says four exam-mode sets; curriculum lists Exam 1-5 and page shows 260 questions. Card omits disputed set/question totals.
- Udemy Maarek/Singh practice-exam description says four 65-question exams; included content lists six tests (390 questions). Card describes six tests, matching the included list.
- Tutorials Dojo practice-exam product overview says 330 questions; curriculum lists 6 timed + 6 review + 5 section + 1 randomized sets and 18 quizzes. Card omits a total question count.
- QA uses its own required score thresholds; these are not equated with AWS's official scaled passing score of 720.

## Tab counts (computed from registry)

- Official AWS: 4
- Courses: 6
- Practice Tests: 7
- Hands-on: 8
- Unique SOA-C03 resource records: 21
- Page-level review date rendered from `verifiedAt`: 16 Dec 2026
