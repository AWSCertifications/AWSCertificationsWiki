# DVA-C03 resource curation audit - 16 December 2026

Scope: the AWS Certified Developer - Associate (DVA-C03) page, its resource records in
`src/data/certification-resources.ts`, provider reuse, evidence in `src/data/evidence.ts`,
preparation guidance in `src/data/certification-content.ts` and minimal backward-compatible
shared/test support. Official exam facts remain in `src/data/exams.ts`; only the DVA-C03
page review date and source list were refreshed.

Method: on 2026-12-16 the AWS certification page, DVA-C03 exam guide, DVA-C02 to DVA-C03
comparison, domain pages and live Skill Builder pages were opened in Playwright. Tutorials
Dojo, Digital Cloud Training and the official Serverless Applications Lens were opened in
browser or read through direct page fetches. Udemy listings were read through the direct page
fetcher after automated browser access was unavailable. Listings and public outlines were
inspected only; no course, practice bank, lab or exam was purchased, enrolled in or completed.
Promotional prices, ratings, learner counts and review counts are not copied to cards.

## Official facts rechecked

| Item | Verified observation | Source |
| --- | --- | --- |
| Exam facts | DVA-C03; 130 minutes; 65 questions; multiple choice or multiple response; passing score 720; USD 150; Associate; English, Japanese, Korean, Portuguese (Brazil), Simplified Chinese and Spanish (Latin America). | [Official page](https://aws.amazon.com/certification/certified-developer-associate/) and [exam guide](https://docs.aws.amazon.com/aws-certification/latest/developer-associate-03/developer-associate-03.html) |
| Scored content | 50 scored questions and 15 unscored questions; unanswered questions are scored incorrect with no guessing penalty. | Exam guide |
| Domains and weights | Development with AWS Services 30%; Security 26%; Testing and Deployment 22%; Troubleshooting and Optimization 22%. | Exam guide and [comparison](https://docs.aws.amazon.com/aws-certification/latest/developer-associate-03/dva-03-comparison.html) |
| Lifecycle | DVA-C02 last day 2026-11-30; DVA-C03 in use beginning 2026-12-01; registration opened 2026-10-27. | Comparison page and official page |
| Candidate profile | 1 or more years of hands-on experience developing and maintaining AWS applications recommended; general IT knowledge includes application development tools and AI-assisted development workflows. | Exam guide |
| Out of scope | Architecture design, designing CI/CD pipelines, administering IAM users/groups or servers, foundation model selection, prompt engineering and RAG design, AI safety frameworks and guardrails, AI governance, ETL pipelines and AWS networking infrastructure. | Exam guide |
| DVA-C03 additions | New Task 2.3 with five AI service security skills; AI-assisted code generation, review and security scanning; integration of managed AWS AI services; presigned URLs; container image build and orchestration; AI-assisted testing and CI/CD support; AI-assisted error analysis and optimization. | [Comparison page](https://docs.aws.amazon.com/aws-certification/latest/developer-associate-03/dva-03-comparison.html) |

The preparation copy distinguishes recommended experience from formal eligibility requirements
and keeps prompt engineering, RAG design and AI governance out of scope rather than presenting
DVA-C03 as an AI engineering certification.

## Official AWS Start Here (curated, 5 cards)

Explicit `featuredOfficial: true` membership keeps the Official AWS tab to these five cards.

| Card | Verified observation | URL |
| --- | --- | --- |
| Exam Prep Plan: AWS Certified Developer - Associate (DVA-C03) | Learning plan, 16h 30m, 16 trainings, last updated 2026-10-30; 4 steps; practice assessments with more than 125 exam-style questions; domain review videos, hands-on labs and 100 flashcards; page states some trainings require a subscription and sign-in is required to enroll. Retained in Official AWS only, not duplicated in Courses. | https://skillbuilder.aws/learning-plan/BWGJFP1FQQ/exam-prep-plan-aws-certified-developer--associate-dvac03--english/RU4YN92QSK |
| Official Practice Question Set: AWS Certified Developer - Associate (DVA-C03) | 20 AWS-authored questions, listed duration 1 hour, Access Free, last updated 2026-10-24; detailed feedback for answer choices and recommended resources; repeatable with the same questions in a new order. Appears in Official AWS and Practice Tests. | https://skillbuilder.aws/learn/4WRYWST71V/official-practice-question-set-aws-certified-developerassociate-dvac03--english/2KZERPHP4Y |
| Official Practice Exam: AWS Certified Developer - Associate (DVA-C03) | 65 questions, 130-minute time limit, listing duration 2h 10m, Access Subscription Needed; scaled scoring, pass/fail indication and answer feedback with recommended resources; repeatable in a new order. Appears in Official AWS and Practice Tests. | https://skillbuilder.aws/learn/M4DPUE6UFT/official-practice-exam-aws-certified-developerassociate-dvac03--english/AFA7H6BRDK |
| AWS Developer Learning Plan | Learning plan, 22h 15m, 18 trainings, Intermediate, last updated 2026-04-16; page states some trainings require a subscription and sign-in is required to enroll. Six phases using an evolving online-store API; separate from the four-step Exam Prep Plan. Appears in Official AWS and Courses. The live page shows April 2026 as the last update, not November 2026. | https://skillbuilder.aws/learning-plan/8ZTS6X8W2U/aws-developer-learning-plan/SRZMS3NVWC |
| AWS Well-Architected Serverless Applications Lens | Official AWS Well-Architected reference, publication date 2022-07-14. Listed once in Official AWS as optional technical reference; not repeated in Hands-on or Courses. | https://docs.aws.amazon.com/wellarchitected/latest/serverless-applications-lens/welcome.html |

Preparation hub verified: https://skillbuilder.aws/category/exam-prep/developer-associate-DVA-C03

### Official Pretest check

The DVA-C03 preparation hub and the 16-item Exam Prep Plan outline list only the Official
Practice Question Set and the Official Practice Exam as official assessments. Step 4 shows the
Official Practice Exam and Exam Prep Summary; no separate DVA-C03 Official Pretest product is
listed. Independent search results on 2026-12-16 also found no DVA-C03 Official Pretest. No
pretest card was created and no DVA-C02 pretest was reused.

## Courses

| Card | Status | Verified observation | URL |
| --- | --- | --- | --- |
| Ultimate AWS Certified Developer Associate 2027 (DVA-C03) | Added | Supplied Udemy slug resolves to the current DVA-C03 product; instructor Stephane Maarek; last updated 12/2026; 36 sections, 431 lectures, 29h 44m total length; one included full practice exam; 700+ downloadable slides (description also says 800+ slides); hands-on AWS development labs; Amazon Bedrock, Guardrails and AgentCore; Kiro AI-assisted development. First lecture description still references preparing for DVA-C02. | https://www.udemy.com/course/aws-certified-developer-associate-dva-c01/ |
| AWS Certified Developer Associate DVA-C03 Study Path | Added | Free Tutorials Dojo guide covering exam domains and weights, DVA-C02 to DVA-C03 changes, AI-assisted coding, AI service integration, AI security, testing and deployment changes and troubleshooting/optimisation. Classified as supplementary documentation, not a video course. | https://tutorialsdojo.com/aws-certified-developer-associate-dva-c03-study-path/ |
| AWS Developer Learning Plan | Added | See curated Official AWS table; appears in Official AWS and Courses. | https://skillbuilder.aws/learning-plan/8ZTS6X8W2U/aws-developer-learning-plan/SRZMS3NVWC |

## Practice Tests

| Card | Status | Verified observation | URL |
| --- | --- | --- | --- |
| Official Practice Question Set | Added | 20 questions, free; see curated Official AWS table. | https://skillbuilder.aws/learn/4WRYWST71V/official-practice-question-set-aws-certified-developerassociate-dvac03--english/2KZERPHP4Y |
| Official Practice Exam | Added | 65 questions, 130-minute limit, subscription; see curated Official AWS table. | https://skillbuilder.aws/learn/M4DPUE6UFT/official-practice-exam-aws-certified-developerassociate-dvac03--english/AFA7H6BRDK |
| AWS Certified Developer Associate DVA-C03 Practice Exams | Added | Tutorials Dojo course page states the reviewer has been fully updated to DVA-C03 and lists 1 randomized test, 6 timed sets, 6 review sets, 4 section-based domain tests and 17 quizzes; interactive DVA-C03 flashcards, detailed explanations, reference links, cheat sheets, PlayCloud labs and unlimited access for one year. No total unique-question count is confirmed on the current page and modes may reuse the same bank, so no total questions are claimed. The linked WooCommerce product page still carries legacy DVA-C02 wording; the card links the updated DVA-C03 course page. | https://portal.tutorialsdojo.com/courses/aws-certified-developer-associate-practice-exams/ |
| Practice Exams: AWS Certified Developer Associate DVA-C03 | Added | Supplied Udemy slug resolves to the current DVA-C03 product; created by Stephane Maarek and Abhishek Singh; last updated 12/2026; 6 practice tests of 65 questions each, 390 original questions; detailed explanations, AWS documentation screenshots and links. Learning outcomes explicitly include Amazon Bedrock APIs, Guardrails, AgentCore agents, Kiro and protecting AI inputs, outputs and logs. Separate product from the video course. | https://www.udemy.com/course/aws-certified-developer-associate-practice-tests-dva-c01/ |

## Hands-on

| Card | Status | Verified observation | URL |
| --- | --- | --- | --- |
| AWS SimuLearn: DVA-C03 Domain Practice | Added as one grouped card | All four Domain 1 to Domain 4 SimuLearn activity pages exist (HTTP 200) with matching DVA-C03 titles: Domain 1 Development with AWS Services, Domain 2 Security, Domain 3 Testing and Deployment and Domain 4 Troubleshooting and Optimization. Each is listed as a 1-hour subscription activity; pages state Access Subscription Needed and include a scenario-based guided lab in a live AWS Management Console environment. The card links the official preparation hub because it groups four separate activities. | https://skillbuilder.aws/category/exam-prep/developer-associate-DVA-C03 |
| AWS Cloud Quest: Serverless Developer | Added | AWS Cloud Quest role, 24 hours, 24 hands-on assignments, Intermediate, Access Subscription Needed, last updated 2024-06-05; sign-in and subscription required. Covers serverless application design, NoSQL databases, secure APIs, messaging, infrastructure automation and CI/CD; services include Lambda, AWS SAM, EventBridge, Step Functions, IAM, API Gateway, DynamoDB, CodePipeline, CloudFormation, CloudWatch and X-Ray. Not a DVA-C03 exam simulator and not exclusive to DVA-C03. | https://skillbuilder.aws/learn/5EHN168DQA/aws-cloud-quest-serverless-developer/EHKXGX5TZQ |

Tutorials Dojo PlayCloud labs and Maarek hands-on lectures remain bundled in their course
descriptions; no duplicate Hands-on cards were created.

## Removed from DVA-C03

| Removed resource | Reason |
| --- | --- |
| Exam Prep: Developer Associate (generic Skill Builder category card) | Duplicated the direct DVA-C03 Exam Prep Plan; removed from the DVA registry. |
| DVA-C03 Exam Prep Plan in Courses | Duplicate of the Official AWS card; now Official AWS only via explicit category membership. |
| AWS Skill Builder labs catalogue | Generic platform catalogue, not DVA-C03-specific; removed from DVA only. Shared generic records remain for other certifications. |
| AWS Builder Center Sandbox | Generic environment/setup link, not DVA-C03-specific; removed from DVA only. Shared generic records remain elsewhere. |
| AWS Free Tier | Generic account and billing facility, not exam preparation; removed from DVA only. Shared generic records remain elsewhere. |

## Held back / pending verification

| Candidate | Observation on 2026-12-16 | Decision |
| --- | --- | --- |
| Digital Cloud Training video course | Landing page now promotes a 15-hour course, 110 quiz questions, guided hands-on exercises, subscription plans and claims coverage of the latest DVA-C03 exam topics including the Domain 2 AI service security task. The linked portal course page (https://learn.digitalcloud.training/course/aws-certified-developer-associate-video-course/) shows 15 hours and Subscription access but exposes no course outline confirming refreshed DVA-C03 lessons or AI-assisted development coverage. A separate Udemy listing (https://www.udemy.com/course/aws-certified-developer-associate-exam-training/) is titled DVA-C03, updated 12/2026, 17h 11m, 15 sections, 195 lectures, 1 practice test and 110+ quiz questions, but its outcomes do not detail AI-assisted development or AI-service security coverage. | Kept pending verification; not published. Coverage of the new DVA-C03 AI skills and actual course contents were not confirmed. |
| Digital Cloud Training practice exams | Portal (https://learn.digitalcloud.training/course/aws-certified-developer-associate-practice-exams/) lists 390 questions, Subscription access, 6 exam-mode sets of 65 questions with 130-minute limit and provider 72% pass mark, training mode, knowledge review and a 65-question randomized final simulator. The landing page claims latest DVA-C03 blueprint coverage, but the practice portal has no explicit DVA-C03 or AI question-bank migration statement. Free practice-question page shows DVA-C03 facts in a table but does not establish current question-bank coverage. | Kept pending verification; not published. |
| Tutorials Dojo video course | Page title and catalog label say DVA-C03 and the outline adds Section 22 on Amazon Bedrock Application Integration and AgentCore Security, but actual course content still lists Section 22: Other DVA-C02 Related AWS Services, Exam Tips and Strategies (DVA-C02), Exam Taking Strategies (DVA-C02), Sample DVA-C02 Exam Questions Walkthrough, Final Remarks and Tips for DVA-C02 exam, DVA-C02 Full Practice Test and DVA-C02 Flash Cards. | Kept pending verification; not published as fully current DVA-C03 material. |
| Tutorials Dojo free sampler | Live page still describes the DVA-C01 exam and lists DVA-C02 flash cards; states 30 questions, 15 in Timed Mode and 15 in Review Mode, Price FREE. It does not show DVA-C03 alignment. | Withheld; not published and no question count used on cards. |
| Tutorials Dojo study guide eBook | Not part of the requested target collection and not verified for this pass. | Not added. |
| Pluralsight learning path | Current path https://www.pluralsight.com/paths/aws-certified-developer-associate-dva-c01 is still titled DVA-C02, lists 11 courses and 5 labs totalling 34h 11m with courses dated June 2024, and states Pluralsight has begun working on successor DVA-C03. Supplied non-code path /paths/aws-certified-developer-associate returns 404. | Pending until a dedicated DVA-C03 path exists; old DVA-C02 path not republished. |
| KodeKloud course | https://kodekloud.com/courses/aws-certified-developer-associate: instructor Sanjeev Thiyagarajan, 22 lessons and 32 hours of video; outline covers older fundamentals, serverless, security, monitoring and CI/CD topics including CodeGuru and CodeWhisperer, with no explicit DVA-C03 AI-assisted development or AI-service security coverage (Bedrock, AgentCore, Kiro, guardrails). | Pending provider confirmation of current DVA-C03 coverage; not published. |
| ExamPro | Active developer product https://www.exampro.co/dva-c02 is titled DVA-C02 with 81.8 hours of video, 743 lectures, 190 follow-alongs, 566 flashcards and 3 practice exams; /dva-c03 returned an error redirect and no dedicated DVA-C03 product was found. | Pending dedicated DVA-C03 product; DVA-C02 product not republished. |
| Official Pretest | DVA-C03 preparation hub and plan outline list no separate Official Pretest. | Not created; no invented assessment and no DVA-C02 reuse. |

## Discrepancies recorded from live pages

- Digital Cloud Training landing page claims DVA-C03 coverage, while the portal course page
  exposes no curriculum and the practice portal has no explicit DVA-C03 migration statement.
  The landing page's provider pass marks are not AWS passing scores and were not copied to cards.
- Digital Cloud Training landing page says 15 hours while its Udemy listing says 17h 11m total
  length. Neither duration is used because the product is pending.
- Tutorials Dojo practice-exam WooCommerce product page still contains DVA-C02 wording, while
  its linked course page and outline explicitly state DVA-C03 alignment and list DVA-C03 flash
  cards. The card links the updated course page and claims no total unique-question count.
- Tutorials Dojo study path says 65 questions comprise 50 scored and 10 unscored questions, and
  says registration opened 2026-12-01. Both conflict with AWS: the guide has 15 unscored
  questions and registration opened 2026-10-27. No incorrect figures were copied into site data.
- Tutorials Dojo video course combines new Bedrock and AgentCore sections with retained
  DVA-C02 section titles, exam walkthrough, full practice test and flash cards.
- The AWS Developer Learning Plan page shows last updated 2026-04-16; the supplied brief's
  November 2026 date was not reproduced.
- DVA-C03 Free Sampler pages still reference DVA-C01/DVA-C02 and are held.
- The Official Practice Exam page showed a 2h 10m listing duration with a 130-minute time limit
  in its description; cards use the official 130-minute limit wording.

## Computed counts (from registry memberships)

| Tab | Visible cards |
| --- | --- |
| Official AWS | 5 |
| Courses | 3 |
| Practice Tests | 4 |
| Hands-on | 2 |

There are 11 distinct DVA-C03 resource records. Three cards appear in two tabs each (Official
Practice Question Set, Official Practice Exam and AWS Developer Learning Plan), so the tab
counts sum to 14 placements. Counts are computed from category membership in the shared data
module and are not hardcoded in the page.

## Classification, evidence and verification changes

- `src/data/certification-resources.ts`: replaced the two DVA-C03 records with 11 curated
  records using explicit `featuredOfficial` membership for the five-card Official AWS Start
  Here collection; excluded DVA-C03 from the shared generic Hands-on records while retaining
  those records for other certifications; added explicit multi-category membership for the
  Practice Question Set, Practice Exam, Developer Learning Plan and Exam Prep Plan.
- `src/data/evidence.ts`: refreshed the DVA-C03 official page, exam guide and Exam Prep Plan
  sources to 2026-12-16; added the DVA-C02 to DVA-C03 comparison source; added evidence records
  for every published DVA-C03 resource and for each held candidate.
- `src/data/certification-content.ts`: updated best-for and recommended-background copy (with an
  explicit note that recommendations are not formal eligibility requirements), replaced the
  preparation sequence with the nine-step DVA-C03 order, refreshed exam tips, added four-domain
  details and DVA-C02 to DVA-C03 version changes covering Task 2.3 and AI-assisted development,
  opted out of shared generic hands-on links, and raised the preparation-step validation limit
  from 8 to 9 for backward-compatible support.
- `src/data/exams.ts`: DVA-C03 `lastVerified` set to 2026-12-16 and the comparison source added
  to the page source list. Exam facts, lifecycle, weights, dates, fee and passing score were
  unchanged.
- `scripts/test-certification.ts`: updated expected visible categories, added DVA-C03 tab
  membership, direct URL, removed-resource, pending-resource, boilerplate, em-dash, review-date
  and preparation-guidance guards.
- `src/data/resource-providers.ts` and shared certification components/CSS were not changed;
  the Practice Tests tab is restored through the existing shared tab component and explicit
  resource records.
- `sources/dva-c03-resource-audit.md`: this audit record.

## Limits

- Listings and outlines were inspected, not purchased, enrolled in or completed. Live listing
  availability and access terms can change.
- No AWS endorsement, price, rating, learner count or review count is asserted for third-party
  providers.
- Udemy blocked automated Playwright navigation; listing content and structured data were read
  through the direct page fetcher instead.
- Skill Builder pages were read without signing in; access labels shown publicly are recorded,
  and item-level variation after sign-in remains possible.
- Pending providers can be reconsidered once their actual current DVA-C03 course contents,
  question-bank coverage and access terms are confirmed.
