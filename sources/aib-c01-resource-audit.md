# AIB-C01 resource audit: 4 December 2026

Scope: the AIB-C01 certification page, its official exam facts, preparation resources, Reddit
candidate reports, and the evidence records added to `src/data/evidence.ts`. This audit supplements
`aib-c01-resource-research-2026-12-04.md`; it does not change the verified exam facts in
`src/data/exams.ts`.

Base: `origin/main` at `8d66061` (merge of PR #1). Branch: `docs/aib-c01-complete-refresh`.
Every URL below was opened in the project browser or fetched directly on 2026-12-04. A 200 response
is recorded as reachable, not as proof of quality or exam fidelity.

## Official facts rechecked

| Fact | Verified value | Source |
| --- | --- | --- |
| Lifecycle | Beta; beta delivery began 2026-09-29; no GA date announced | AWS certification page; AWS 2026-09-01 announcement |
| Beta format | 170 minutes; 85 questions; multiple choice and multiple response | AWS certification page |
| Standard-format guide | 130 minutes; minimum scaled score 700; domains 24 / 28 / 24 / 24 | AIB-C01 exam guide |
| Fee | USD 50 beta; USD 100 standard | AWS certification page |
| Languages | English and Japanese during beta | AWS certification page |
| Audience | Business professionals; no coding or AWS implementation experience; about six months alongside AI initiatives recommended | AWS certification page; exam guide |
| Services scope | The beta page says the exam does not assess AWS services knowledge; services appear as context | AWS certification page |
| Beta rules | One attempt only; results within five business days; pass earns a three-year certification | AWS Certification Before Testing policies |
| Accommodation | ESL +30 minutes for non-native English speakers taking an exam in English; request once before registering | AWS Certification Before Testing policies |
| Early Adopter badge | Certification earned by 2027-02-15 receives an additional badge; not a GA date | AWS certification page; AWS 2026-09-01 announcement |

The page keeps the beta 170/85 format separate from the 130-minute standard-format guide. It does
not treat the 20-question Official Practice Question Set as a full Official Practice Exam.

## Official preparation resources

| Resource | Observed 2026-12-04 | Classification / caveat |
| --- | --- | --- |
| [AWS AI Business Strategist Learning Plan](https://skillbuilder.aws/learning-plan/TSP9R1XQ6P/aws-ai-business-strategist-learning-plan/BDE88AHVZN) | 200; 13 trainings listed under the outline | Official; free account sign-in required to enrol. No plan-level subscription warning was shown; item-level access can vary. |
| [AIB-C01 Exam Prep Plan](https://skillbuilder.aws/learning-plan/B8J6KKJ45C/exam-prep-plan--aws-certified-ai-business-strategist-aibc01--english/KQ8WMK8CTE) | 200; page states "Some trainings in this learning plan require a subscription" | Official; mixed free/subscription. The plan's audit trail is the direct English plan, not only the category landing page. |
| [AIB-C01 exam-prep category](https://skillbuilder.aws/category/exam-prep/ai-business-strategist-business-AIB-C01) | 200; lists the plan, 20-question set and an Official Pretest marked **Subscription** | Official; mixed access. |
| [Official Practice Question Set](https://skillbuilder.aws/learn/NN5MQE4G3M/official-practice-question-set-aws-certified-ai-business-strategist-aibc01--english/9TUSJ7NJ7N) | 200; description says 20 questions; sign-in to enrol | Official; free with a Skill Builder account. Not the full Official Practice Exam. |
| [AWS Certification exam preparation](https://aws.amazon.com/certification/certification-prep/) | 200; free 20-question sets and 2-hour exam-prep courses; subscription from USD 29/month for practice exams, labs and expanded courses | Official access guide. |
| [Skill Builder digital-training FAQ](https://skillbuilder.aws/support/faq/digital-training) | 200; distinguishes 20-question sets from same-length pretests and practice exams | Official. |
| [AWS Builder Center preparation article](https://builder.aws.com/content/3ImE9lJ2iYY80czblITDg2h3jAr/aws-certified-ai-business-strategist-who-its-for-and-how-to-prepare) | 200; published 2026-09-02; 13-module plan; 20-question set; full Official Practice Exam unavailable during beta | Official AWS Builder Center article; author byline is an AWS community author. |
| [AWS Certified AI Business Strategist](https://aws.amazon.com/certification/certified-ai-business-strategist/) | 200; beta facts, audience, languages, Early Adopter badge, "Official Practice Exam (Not available during beta)" | Official primary source. |
| [AIB-C01 exam guide](https://docs.aws.amazon.com/aws-certification/latest/ai-business-strategist-01/ai-business-strategist-01.html) | 200; 130 minutes, 700 pass mark, 24/28/24/24 domains, no coding requirement | Official primary source. |
| [AWS Certification Before Testing policies](https://aws.amazon.com/certification/policies/before-testing/) | 200; beta one-attempt rule, five-business-day results, three-year validity, ESL +30 | Official policy source. |

Documentation links checked for the page:

- [AWS Cloud Adoption Framework](https://aws.amazon.com/cloud-adoption-framework/): 200.
- [AWS Well-Architected Responsible AI Lens](https://docs.aws.amazon.com/wellarchitected/latest/responsible-ai-lens/responsible-ai-lens.html): 200.
- [AWS Well-Architected Generative AI Lens](https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/generative-ai-lens.html): 200.
- [AWS Well-Architected Machine Learning Lens](https://docs.aws.amazon.com/wellarchitected/latest/machine-learning-lens/machine-learning-lens.html): 200.

A direct `docs.aws.amazon.com/whitepapers/latest/aws-caf-for-ai/aws-caf-for-ai.html` URL redirected
to the Machine Learning Lens, so it was **not** added. The stable AWS CAF landing page is used
instead.

## Free video and course resources

| Resource | Observed 2026-12-04 | Classification / caveat |
| --- | --- | --- |
| [Core Concept Learning: AIB-C01 Exam Prep](https://coreconceptlearning.com/courses/aws-certified-ai-business-strategist-aib-c01) | 200; explicitly free; about 2.5 hours, 8 lessons, 34 topics, all four domains | Independent, free. The course page and its separate practice center are by the same provider. |
| [Maruchin Tech: free AIB-C01 video](https://www.youtube.com/watch?v=9L6sg-doHSQ) | 200; YouTube title identifies the beta AIB-C01 exam-prep course; runtime about 3h42m | Independent, free. The video description links the paid Udemy course. |

## Paid video courses

| Course | Observed 2026-12-04 | Access / caveat |
| --- | --- | --- |
| [Vladimir Raykov: AIB-C01 Training](https://www.udemy.com/course/aib-c01-aws-certified-ai-business-strategist/) | 200; updated 11/2026; 8 sections, 66 lectures, 5h07; full practice exam, quizzes, 43-page study guide; Bedrock playgrounds, knowledge/retrieval, Guardrails and evaluation demos | Paid Udemy course; price and discount vary by region. |
| [Stéphane Maarek: Ultimate AIB-C01](https://www.udemy.com/course/aws-certified-ai-business-strategist-aib/) | 200; updated 11/2026; 8 sections, 72 lectures, 3h32; CozyCo case, 4 role plays, slides, quizzes and practice exam | Paid Udemy course; price varies. |
| [Maruchin Tech: AIB Exam Prep](https://www.udemy.com/course/aws-ai-business-strategist-aib-en/) | 200; updated 9/2026; 39 lectures, 4h24; PartyRock, Bedrock Playground, Bedrock Knowledge Base and SageMaker JumpStart demos; original practice questions | Paid Udemy course; price varies. An AWS account is needed only to follow console demos. |

No price is hard-coded in the page. Udemy prices are regional and promotion-dependent.

## Free practice tests and question sets

| Resource | Observed 2026-12-04 | Classification / caveat |
| --- | --- | --- |
| [Tutorials Dojo free sampler](https://portal.tutorialsdojo.com/courses/free-aws-certified-ai-business-strategist-practice-exams-aib-c01-sampler/) | 200; Price: FREE; 20 questions in timed and review modes, plus flashcards | Independent; sampler only. |
| [Whizlabs: AIB-C01](https://www.whizlabs.com/aws-certified-ai-business-strategist/) | 200; "Free Test / 1 test"; "Practice Test / 3 tests"; four quizzes total | Independent; one free test, three in the paid offering. Check subscription/checkout terms. |
| [AIB-C01 Practice: GitHub Pages](https://zghanw.github.io/aws-ai-business-strategist/) | 200; 340 original questions, 85/domain, explanations, timed 85-question / 170-minute mock, no sign-up | Independent; repository says last reviewed 2026-09-30. Not AWS material. |
| [GitHub repository](https://github.com/zghanw/aws-ai-business-strategist) | 200; same claims; README says questions are original and AI-drafted then checked | Independent; not AWS endorsed. |
| [Effortless Math: AIB-C01 center](https://www.effortlessmath.com/aws-certified-ai-business-strategist/) | 200; free 85-question original set, domain guides, flashcards, quick review; page says not an AWS exam form or score predictor | Independent; page cites public AWS information checked 2026-10-15. |
| [Core Concept Learning: 10 free practice exams](https://coreconceptlearning.com/practice/aws-certified-ai-business-strategist-aib-c01) | 200; page title "10 Free Full-Length Tests"; 650 original questions; 65 items / 130 minutes | Independent; standard-format timer, not the 85/170 beta. The page's claim that AWS has not published a beta pass mark conflicts with the exam guide's 700; the wiki uses AWS. |
| [Exam Ascent: AIB-C01](https://examascent.com/certifications/AIB-C01) | 200; 143-question bank; 20 questions without an account; full access with a free account through 2026-12-31; timed 85-question simulation | Self-published promotion by u/Cautious-Support3430; AI-assisted drafting with author review; not AWS or moderator endorsed. |

The page states the original Reddit post's 86-question figure and the live site's 143-question bank
separately. It does not present 86 as the current count.

## Paid practice tests

| Provider | Observed 2026-12-04 | Access / caveat |
| --- | --- | --- |
| [Tutorials Dojo: AIB-C01 Practice Exams](https://portal.tutorialsdojo.com/courses/aws-certified-ai-business-strategist-aib-c01-practice-exams/) | 200; 100+ questions; randomized, timed, review and section-based modes; explanations, reference links, flashcards; one-year access; promotional USD 11.24 shown; "No Reviews Found" | Paid; price and discounts change. No user reviews were listed at retrieval. |
| [Abhishek Singh + Stéphane Maarek: 340 Practice Questions](https://www.udemy.com/course/aws-certified-ai-business-strategist-practice-exams/) | 200; 4 practice tests, 85 questions each, 340 total; updated 9/2026; explanations and AWS references | Paid Udemy course; price varies. |
| [Whizlabs: AIB-C01](https://www.whizlabs.com/aws-certified-ai-business-strategist/) | 200; four quizzes; one free test and three paid | Paid offering plus one free test; check whether checkout is an individual course or subscription. |

The Raykov, Maarek and Maruchin video courses bundle practice material; those are not separate
question-bank purchases.

## Reddit candidate reports verified

Eight first-hand pass reports are used. Comment counts are deliberately omitted because the
research did not tally reliable samples.

| Reddit ID | Date | Author | Verified takeaway |
| --- | --- | --- | --- |
| 1wtz7gu | 2026-09-30 | u/VelkiaHI | No exam-specific study or mocks; stressed logic, text interpretation and business judgement; 85 questions exhausting. |
| 1wu3e1w | 2026-09-30 | u/cchigoriwa | About a month; free Skill Builder, three mocks, AI-generated cheat sheets; shift from engineering to business value and readiness. |
| 1wwsvrp | 2026-10-03 | u/Holy_Shifter | Three days free Skill Builder plus two days notes; non-native English speaker used ESL +30; dense wording and business mindset. |
| 1x6d3n9 | 2026-10-15 | u/TraditionalAd2595 | Three days with the Maarek course and mocks; actual scenarios differed; business objectives, constraints, risks and expected outcomes. |
| 1x6fin2 | 2026-10-15 | u/Few-Engineering-4135 | About 5–7 days with Whizlabs; business use cases, value and adoption; few AWS-service-specific questions. |
| 1xhqc2i | 2026-10-28 | u/acwwat | About ten hours over three days; paid Skill Builder plan, official 20-question set and pretest, CAF-AI and Well-Architected lenses. Candidate says 180 minutes; official beta is 170, so the timing claim is not repeated. |
| 1y5dg8s | 2026-11-25 | u/thetastydurian | About three weeks; Maarek course, Maarek/Singh tests and free Skill Builder set; actual exam slightly trickier; error log. |
| 1yb1e1i | 2026-12-02 | u/vennieso | About two days of real prep; prior AIF-C01 helped; 17/20 cold on the official set; ambiguous wording and 85-question fatigue. |

Separate promotional post: `1y9e772`, 2026-11-30, u/Cautious-Support3430. The author disclosed
building Exam Ascent and writing the questions; AI-assisted drafting with author review. This is
not a pass report and not a moderator or AWS endorsement.

## Excluded or corrected resources

- **Direct CAF for AI URL:** redirected to the Machine Learning Lens; excluded.
- **Exam Ascent 86-question claim:** superseded by the live 143-question bank; both are recorded,
  but only the live count is presented as current.
- **Core Concept "beta pass mark not published" claim:** the AWS exam guide publishes 700; the
  provider claim is not repeated.
- **Tutorials Dojo "full certification available 2027-02-15" claim:** third-party wording; the
  official sources say the Early Adopter badge deadline is 2027-02-15 and do not announce GA.
- **AIB beta end date:** not published in the verified official sources; not invented.
- **Question dumps / recalled exam content:** not linked or described.
- **Unrelated SAP-C03/AIP-C01 promotional enrollments:** not added; outside the AIB-C01 scope.

## Relationship to open PR #2

PR #2 (`maintenance/dec-2026`) contains an earlier AIB-C01 update that overlaps on:

- the official 13-module learning plan;
- the official Exam Prep Plan (it uses the same direct English plan URL);
- the 20-question Official Practice Question Set;
- the "full Official Practice Exam is unavailable during beta" statement;
- the 2027-02-15 Early Adopter badge;
- `src/data/evidence.ts` and `src/data/exams.ts` AIB entries.

This refresh replaces the AIB page with a broader resource directory and adds third-party courses,
practice banks, two newer candidate reports and an ESL/beta-rules section. It does not modify PR #2.
If both PRs merge, the AIB page/evidence sections will conflict; this branch's AIB content should be
taken as the later, broader version, while PR #2's non-AIB changes remain independent.

## Limits

- Course listings were inspected, not purchased or completed. A live listing is not proof of quality.
- Reddit reports are self-reported and not a representative sample. Comments were not exhaustively
  tallied and no comment counts are claimed.
- Udemy and provider prices change by region and promotion; no price is guaranteed.
- The Exam Ascent free window ends 2026-12-31 and may change earlier.
- Playwright/browser QA covered the built page at 1440, 768, 390 and 320 CSS pixels in light and dark
  themes; see the PR/report for exact results.

## Follow-up 2026-12-04: Neal Davis practice tests and AIF/AIB/AIP comparison

- **Neal Davis / Digital Cloud Training: [AWS Certified AI Business Strategist Practice Exams AIB-C01](https://www.udemy.com/course/aws-certified-ai-business-strategist-practice-exams-aib/)**: Udemy listing checked 2026-12-04. Shows 390 questions across six 65-question practice tests, multiple-choice and multiple-response, timed tests, answer explanations and test reports; last updated December 2026. Paid; price varies by region and promotion, so the page links to the listing instead of stating a price. Because each test has 65 questions, it is a supplementary question bank, not an exact 85-question / 170-minute beta simulation. No AWS endorsement, price, rating or review count is claimed for this product.
- **AIF-C01 official positioning**: [AWS Certified AI Practitioner](https://aws.amazon.com/certification/certified-ai-practitioner/) validates foundational AI, ML and generative AI concepts and AWS AI use cases; the wiki describes it as foundational AI literacy.
- **AIB-C01 official positioning**: [AWS Certified AI Business Strategist](https://aws.amazon.com/certification/certified-ai-business-strategist/) validates business judgment for AI decisions: investments, business cases, governance and adoption from pilot to production. It does not assess AWS AI services knowledge; no coding or AWS implementation experience is required; about six months working with or alongside AI initiatives is recommended.
- **AIP-C01 official positioning**: [AIP-C01 exam guide](https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01.html) covers designing, implementing, integrating, testing, securing and operating production GenAI solutions, including RAG, vector stores, prompt engineering, agents, evaluation and troubleshooting. It recommends 2+ years of application development and 1 year of hands-on GenAI experience.
- **Distinct positioning**: the three certifications address different work. The page adds a compact comparison table and explicitly states that none is a formal prerequisite for another and that AIB-C01 is not an advanced version of AIF-C01.

## Follow-up curation: 16 December 2026

Scope: selective editorial curation of the AIB-C01 page and its supporting evidence. Official AWS exam facts in `src/data/exams.ts` were not changed; the page and `src/data/evidence.ts` were updated to match the wiki's acceptance criteria for learning and practice resources. Every URL below was opened on 2026-12-16 using direct HTTP requests, Playwright browser rendering where required (Skill Builder), or provider product pages. Listings were inspected, not purchased or completed.

### Official AWS resources re-verified

| Resource | Observed 2026-12-16 | Curation decision / caveat |
| --- | --- | --- |
| [AWS AI Business Strategist Learning Plan](https://skillbuilder.aws/learning-plan/TSP9R1XQ6P/aws-ai-business-strategist-learning-plan/BDE88AHVZN) | Skill Builder page rendered in Playwright: 13 trainings, total duration 14 hours 30 minutes, last updated 2026-08-28; "Enroll to get started... Sign up or sign in to enroll". No plan-level subscription warning displayed. | Retained as primary official learning plan. Item-level access can vary after sign-in. |
| [AWS AIB-C01 Exam Prep Plan](https://skillbuilder.aws/learning-plan/B8J6KKJ45C/exam-prep-plan--aws-certified-ai-business-strategist-aibc01--english/KQ8WMK8CTE) | Skill Builder page rendered: 14 trainings, 11 hours 20 minutes, last updated 2026-10-06; states "Some trainings in this learning plan require a subscription"; description lists domain review videos, practice assessments with more than 100 exam-style questions, hands-on labs and 65 flashcards. | Retained as official four-step plan with subscription-gated content clearly disclosed. Walkthrough questions and Meeting Simulator are also named in the AWS certification page and Builder Center article. |
| [Official Practice Question Set](https://skillbuilder.aws/learn/NN5MQE4G3M/official-practice-question-set-aws-certified-ai-business-strategist-aibc01--english/9TUSJ7NJ7N) | 20 questions, 30-minute listed duration, Access Free, last updated 2026-09-01; detailed feedback and recommended resources; repeatable with questions reordered. | Retained and featured; clearly described as a question set, not the full Official Practice Exam. |
| [Official Pretest](https://skillbuilder.aws/learn/4RWJPR43TB/official-pretest-aws-certified-ai-business-strategist-aibc01--english/) | 45 questions, 1 hour 30 minutes (90 minutes), Access Subscription Needed, last updated 2026-10-06; scaled exam-style pass/fail scoring, feedback with recommended resources, repeatable with same questions reordered. Page boilerplate says same question count/time as the certification exam, which conflicts with the 85-question/170-minute beta format. | Added to official assessments with 45 questions and 90 minutes confirmed directly from AWS and the conflict flagged on the page and in evidence notes. Subscription requirement stated; not presented as free or as an exact beta simulation. |
| [Getting Started: AWS Certified AI Business Strategist](https://www.youtube.com/watch?v=VSsweS2VkPg) | YouTube oEmbed returns title "Getting Started: AWS Certified AI Business Strategist | Amazon Web Services", author "Amazon Web Services", author URL `https://www.youtube.com/@amazonwebservices`. | Added under official AWS learning resources, not the practice-exam table. |
| [Official Practice Exam availability](https://aws.amazon.com/certification/certified-ai-business-strategist/) | Certification page still labels the exam beta and says "Official Practice Exam (Not available during beta)"; [AWS Builder Center preparation article](https://builder.aws.com/content/3ImE9lJ2iYY80czblITDg2h3jAr/aws-certified-ai-business-strategist-who-its-for-and-how-to-prepare) (published 2026-09-02) repeats that the full Official Practice Exam is unavailable during beta. | Preserved. |
| [AWS Certification exam preparation](https://aws.amazon.com/certification/certification-prep/) | Page lists Official Practice Question Sets and 2-hour Exam Prep courses as free; Official Practice Exams, labs and expanded practice material as subscription content; Individual subscription from USD 29/month. | Retained as access reference. |

### Official AWS content on partner platforms

| Resource | Observed 2026-12-16 | Classification / caveat |
| --- | --- | --- |
| [AWS AI Business Strategist Professional Certificate: Coursera](https://www.coursera.org/professional-certificates/aws-ai-business-strategist) | Offered by Amazon Web Services; instructor AWS Instructor; 13-course series; approximately 14 hours 30 minutes; beginner; page marked recently updated October 2026; free enrollment and Coursera Plus shown. | Added under "Official AWS Learning on Partner Platforms". AWS-created learning, alternative distribution, not the AWS certification itself; duplication with Skill Builder noted. No subscription prices copied. |
| [AWS AI Business Strategist, Professional Certificate: FutureLearn](https://www.futurelearn.com/professional-certificates/ai-business-strategist-professional-certificate) | Created by AWS; four courses; approximately 17 weeks at 1-3 hours per week; 7-day free trial then paid monthly subscription (regional price shown at retrieval was not copied). Course 4 is the dedicated AIB-C01 Exam Prep Plan. | Added as alternative AWS learning platform with duplication warning. No hardcoded subscription price. |
| [AIB-C01 Exam Prep Plan: FutureLearn](https://www.futurelearn.com/courses/aws-certified-ai-business-strategist-exam-prep-plan) | Four weeks at 3 hours per week; domain reviews, more than 100 exam-style questions, 65 flashcards, hands-on labs and practical activities; Course 4 of 4; content accessed through AWS alongside FutureLearn. | Added with exact current details. |

### Third-party resources retained, updated, or added

| Product | Publisher / instructor | Observed 2026-12-16 | Decision |
| --- | --- | --- | --- |
| [Tutorials Dojo: AIB-C01 Practice Exams](https://portal.tutorialsdojo.com/courses/aws-certified-ai-business-strategist-aib-c01-practice-exams/) | Tutorials Dojo (Jon Bonso) | Paid; 100+ questions; timed, review, section-based and randomized test modes; explanations, reference links, score tracking, bonus flashcards; 7 lessons; one-year access. Provider says course is being actively developed against AIB-C01 objectives. | Retained in paid practice exams. Promotional price omitted. |
| [Tutorials Dojo: AIB-C01 Video Course](https://portal.tutorialsdojo.com/courses/aws-certified-ai-business-strategist-aib-c01-video-course/) | Tutorials Dojo (Jon Bonso) | Paid; 12+ hours, 151 lessons, interactive flashcards, 1 full 65-question practice exam, one-year access. | Added to established third-party video courses. 65-question included exam described as standard-length practice, not beta simulation. |
| [Tutorials Dojo: Study Guide eBook](https://portal.tutorialsdojo.com/product/study-guide-ebook-aws-certified-ai-business-strategist/) | Tutorials Dojo | Paid independent eBook; domain coverage, exam tips, recommended reading, sample questions; download window one year with up to three updated re-downloads. | Added under study guides as paid independent guide. Price omitted. |
| [Tutorials Dojo: Free AIB-C01 Sampler](https://portal.tutorialsdojo.com/courses/free-aws-certified-ai-business-strategist-practice-exams-aib-c01-sampler/) | Tutorials Dojo (Jon Bonso) | Price FREE; 20 free questions in timed and review modes with detailed explanations and bonus flashcards. | Retained in free practice table as sampler. |
| [Whizlabs: AIB-C01 Beta](https://www.whizlabs.com/aws-certified-ai-business-strategist/) | Whizlabs | Product page exists; 4 quizzes total: Free Test 1 test and Practice Test 3 tests; beta-aligned with all four domains. Checkout terms and free allocation require sign-up interaction. | Retained as secondary paid provider with one free test noted; not presented as a fully free bank. |
| [Abhishek Singh and Stéphane Maarek: Practice Exams](https://www.udemy.com/course/aws-certified-ai-business-strategist-practice-exams/) | Abhishek Singh and Stéphane Maarek (Udemy) | 4 practice tests x 85 questions = 340 questions; explanations for correct and incorrect options with AWS references; last updated 9/2026; paid; duration not stated on listing. | Retained in paid practice exams as a separate Udemy product. |
| [Stéphane Maarek: Ultimate AIB-C01](https://www.udemy.com/course/aws-certified-ai-business-strategist-aib/) | Stéphane Maarek / DataCumulus (Udemy) | Last updated 12/2026; 8 sections, 72 lectures, 3h32m; all four domains, CozyCo case, role plays, slides, quizzes, included practice exam with explanations; paid. DataCumulus site also lists the course. | Retained in third-party video courses. |
| [Frank Kane / Sundog Education: Practice Exams](https://www.udemy.com/course/aws-certified-ai-business-strategist-practice-exams-aib-c01/) | Frank Kane / Sundog Education (Udemy) | Last updated 10/2026; 6 practice tests x 65 questions = 390 questions (3 easy mode, 3 challenge mode); detailed explanations and AWS documentation links; duration not stated; listing discloses AI use in course content. Sundog Education homepage links to this Udemy listing with a referral link; no direct purchase on Sundog site. | Added as one canonical Frank Kane practice-exam listing, with attribution and caveats. |
| [Neal Davis / Digital Cloud Training: Practice Exams](https://www.udemy.com/course/aws-certified-ai-business-strategist-practice-exams-aib/) | Neal Davis / Digital Cloud Training | Udemy listing: 6 x 65-question tests = 390 questions; last updated 11/2026 (prior audit said December 2026; corrected); created by Neal Davis; description attributes product to DCT. [DCT own portal](https://learn.digitalcloud.training/course/aws-certified-ai-business-strategist-practice-exams): 390 questions; 6 sets of 65 questions / 130 minutes / 70% pass mark; Training Mode, Knowledge Review, final 65-question simulator; Access Subscription; instructor Neal Davis. No dedicated DCT AIB-C01 video course found on own site. | Retained with corrected update date and separate Udemy and DCT-portal access routes; standard-format caveat retained. |
| [Pluralsight: AIB-C01 learning path](https://www.pluralsight.com/paths/aws-certified-ai-business-strategist-aib-c01) | Pluralsight | Path states actively in production; 3 courses totaling 5h 7m listed (Domains 1-3). Domain 4 and Exam Preparation and Strategy not yet published. Path metadata shows a "Practice Exam" label, but no published AIB-C01 practice exam course is listed in the path. | Added to third-party video courses, explicitly labelled in progress. Not listed under practice exams. |
| Pluralsight Domain 1 | Faye Ellis | 1h 46m; last updated 2026-12-09; [course page](https://www.pluralsight.com/courses/aws-certified-ai-business-strategist--aib-c01---ai-fundamentals-). | Added with direct link and details. |
| Pluralsight Domain 2 | David Blocher | 1h 26m; last updated 2026-12-07; [course page](https://www.pluralsight.com/courses/aws-certified-ai-business-strategist--aib-c01---ai-strategy-and-). | Added with direct link and details. |
| Pluralsight Domain 3 | Andru Estes | 1h 54m; last updated 2026-12-15; [course page](https://www.pluralsight.com/courses/aws-certified-ai-business-strategist--aib-c01---ai-governance-an). | Added with direct link and details. |

### Resources removed from the page

Editorial scope only; no claim that removed providers are fraudulent or definitely AI-generated.

| Removed resource | Editorial reason |
| --- | --- |
| AIB-C01 Practice on GitHub Pages (`zghanw`) | Independent question collection without an established training-provider or editorial track record; excluded under the wiki's resource policy. |
| Effortless Math: AIB-C01 Online Center | Unestablished independent question bank; excluded under the resource policy. |
| Core Concept Learning: free course and 10 free practice exams | Independent, newly listed provider without a demonstrable established certification-training history; excluded under the resource policy. |
| Exam Ascent: promotional Reddit post `1y9e772` and callout | Self-published promotional offer with author disclosure; removed from the page, the Reddit threads list, `exams.ts` evidence and `evidence.ts`; not treated as a candidate pass report or recommendation. Documented here for the record. |
| Maruchin Tech: free YouTube video and Udemy course | Individual course listings; removed as part of keeping the directory selective around official and established provider/instructor offerings. |
| Vladimir Raykov: Udemy course | Individual Udemy course not among the established instructor/brand list; removed to avoid overloading the page with individual creators and overlapping beta-era courses. |

### Providers investigated with no dedicated AIB-C01 resource found

The following were checked on 2026-12-16 via provider catalogues and targeted web searches; none had a dedicated AIB-C01 course or practice product, so none was added: KodeKloud (AI/AWS catalogue has AIF-C01 and technical AWS courses, no AIB-C01), ExamPro/freeCodeCamp (catalogue includes AIF-C01; no AIB-C01), Adrian Cantrill (technical AWS certification courses; no AIB-C01), O'Reilly (AI/cloud titles and AIF-C01/AIP-C01 training; no AIB-C01), LinkedIn Learning (no AIB-C01 course found), edX (no dedicated AIB-C01 course found), MeasureUp (catalogue lists AIF-C01 and other AWS exams, not AIB-C01), Skillsoft (no AIB-C01-specific course found), DataCamp (generic AI business courses such as AI Business Fundamentals and AI Strategy, not AIB-C01-specific), QA (no AIB-C01-specific public course found; enterprise training not needed for standard candidate list), Cloud Academy / A Cloud Guru (no AIB-C01 course found). Provider reputation alone was not treated as sufficient.

### Evidence and limitations

- `src/data/evidence.ts`: updated AIB official resource records (accessed 2026-12-16), added Official Pretest, AWS introductory video, Coursera, FutureLearn, Tutorials Dojo video course and eBook, Digital Cloud Training own portal, Frank Kane / Sundog Education and Pluralsight records; removed excluded-resource records and the Exam Ascent promotional Reddit source; corrected Neal Davis Udemy last-updated date to 11/2026 and source type from `exam-provider` to `other`.
- `src/data/exams.ts`: removed `1y9e772` from `redditSourceIds` and exam evidence; removed the third-party Neal Davis prep record from official exam evidence. Official exam facts (lifecycle, duration, question count, fee, passing score, domains, URLs, release date) were not changed.
- Limitations: provider product pages were inspected only; courses and practice banks were not purchased or completed, and question quality was not independently audited. Some provider pages change prices, discounts, content and access terms frequently; no prices or review counts are reproduced. Reddit reports remain self-reported and anecdotal. The Skill Builder pretest page's conflicting boilerplate about matching the certification question count/time is recorded rather than resolved.

## Final reorganisation pass: 16 December 2026

Scope: reorganised the AIB-C01 MDX page into the standard certification-page structure while preserving the shared `CertificationPage.astro` architecture and official facts in `src/data/exams.ts`. No exam facts, lifecycle values, dates, fees, durations, question counts or domain weights were changed. The page was rechecked against the 2026-12-16 observations above and the following live pages were opened again on 2026-12-16.

### Verification findings that affect the page

- **Official AWS:** the certification page still labels AIB-C01 beta and states "Official Practice Exam (Not available during beta)". Skill Builder still lists the Learning Plan (13 trainings, 14h 30m, updated 2026-08-28) and the Exam Prep Plan (14 trainings, 11h 20m, updated 2026-10-06, some trainings require a subscription). The Official Practice Question Set is Free, 20 questions, 30 minutes, updated 2026-09-01. The Official Pretest is Subscription Needed, 45 questions, 90 minutes, updated 2026-10-06; its boilerplate claim to match the certification question count/time conflicts with the 85-question/170-minute beta format. YouTube oEmbed confirms the introductory video is "Getting Started: AWS Certified AI Business Strategist" by Amazon Web Services. Official exam guide, technologies/concepts page, CAF, Responsible AI Lens, Generative AI Lens and Machine Learning Lens URLs all returned 200.
- **Builder Center article:** [AWS Certified AI Business Strategist: Who It's For and How to Prepare](https://builder.aws.com/content/3ImE9lJ2iYY80czblITDg2h3jAr/aws-certified-ai-business-strategist-who-its-for-and-how-to-prepare) is authored by community author Tobias Gonzalez, published 2026-09-02; it is community-authored and carries an opinions-are-the-author's disclaimer.
- **Coursera:** [AWS AI Business Strategist Professional Certificate](https://www.coursera.org/professional-certificates/aws-ai-business-strategist) is offered by Amazon Web Services with instructor AWS Instructor; 13-course series; page FAQ lists 14 hours 30 minutes and the page also displays 4 weeks at 10 hours a week; beginner level; recently updated October 2026; free enrollment and Coursera Plus shown. Classified as official AWS learning on a partner platform, not an independent provider or the certification itself.
- **FutureLearn:** [Professional Certificate](https://www.futurelearn.com/professional-certificates/ai-business-strategist-professional-certificate) is created by AWS, four courses, approximately 17 weeks at 1-3 hours per week, introductory; 7-day free trial then monthly subscription (regional price displayed at retrieval was not copied). Course 4 is the [AIB-C01 Exam Prep Plan](https://www.futurelearn.com/courses/aws-certified-ai-business-strategist-exam-prep-plan): 4 weeks at 3 hours per week, domain reviews, practice assessments with more than 100 exam-style questions, 65 flashcards, hands-on labs and practical activities; included in the Professional Certificate and accessed through AWS alongside FutureLearn.
- **Tutorials Dojo:** Practice Exams listing shows 100+ questions, 7 lessons, 4 topics, 13 quizzes, timed/review/section-based/randomized modes, explanations, reference links, score tracking, bonus flashcards and unlimited access for 1 year; provider says it is actively developed. The provider page also claims full certification availability on 2027-02-15, which is a provider statement, not an AWS-published GA date; AWS publishes only an Early Adopter badge deadline for that date. Video Course shows 12+ hours, 151 lessons, interactive flashcards, one 65-question practice exam and unlimited access for 1 year (Jon Bonso). Free Sampler is Price FREE, 20 questions in timed and review modes with explanations and flashcards. Study Guide eBook is paid, independent, one-year download link with up to three updated re-downloads. DataCumulus also lists the Maarek course on its own catalogue page.
- **Udemy and practice providers:** [Abhishek Singh and Stéphane Maarek Practice Exams](https://www.udemy.com/course/aws-certified-ai-business-strategist-practice-exams/) show 4 tests x 85 questions = 340, explanations with official AWS references, last updated 9/2026, duration not stated. [Frank Kane / Sundog Education Practice Exams](https://www.udemy.com/course/aws-certified-ai-business-strategist-practice-exams-aib-c01/) show 6 tests x 65 questions = 390 (3 easy, 3 challenge), detailed explanations and AWS documentation links, last updated 10/2026, AI-use disclosure; duration not stated; Sundog Education homepage links to the Udemy listing with a referral code, not a direct sale. [Neal Davis / Digital Cloud Training Practice Exams on Udemy](https://www.udemy.com/course/aws-certified-ai-business-strategist-practice-exams-aib/) show 6 x 65 = 390 questions, last updated 11/2026, multiple choice/response, detailed explanations, test reports, AI-use disclosure; [DCT's own portal](https://learn.digitalcloud.training/course/aws-certified-ai-business-strategist-practice-exams) lists Subscription access, 390 questions, Exam Mode 6 x 65 questions / 130 minutes / 70% pass mark, Training Mode, Knowledge Review and a final 65-question simulator. No dedicated DCT AIB-C01 video course found. [Whizlabs](https://www.whizlabs.com/aws-certified-ai-business-strategist/) lists 4 quizzes (Free Test 1 + Practice Test 3); checkout type and free allocation remain to be confirmed at sign-up. [Pluralsight](https://www.pluralsight.com/paths/aws-certified-ai-business-strategist-aib-c01) path remains in production with 3 of 4 domain courses published (5h 7m total); individual pages show Faye Ellis 1h 46m updated 2026-12-09, David Blocher 1h 26m updated 2026-12-07 and Andru Estes 1h 54m updated 2026-12-15. The path's generic "Practice Exam" label has no published AIB-C01 practice-exam course behind it.
- **Excluded and unsupported resources:** removed-resource list and investigated-provider list above remain the basis; no removed or unverified provider appears on the reorganised page. No prices, temporary discounts, review counts, learner counts, review ratings or unverified durations are reproduced.

### Page and evidence changes in this pass

- `src/content/docs/certs/business/ai-business-strategist.mdx`: rebuilt in the standard order: Who should take this certification?; Preparation strategy; Official AWS learning resources; Official AWS Learning on Partner Platforms; Vetted Courses and Study Guides; Practice tests (Free question sets, Paid practice exams); Hands-on practice; Study Strategy and Exam Tips; What's next?; Community experiences. The duplicated standalone exam-format section, separate study-guide/documentation section, duplicated final-preparation guidance, exam-day notes section and FAQ were consolidated into the relevant sections or removed where the auto-generated overview, quick facts, official guide and domains already answer them. Candidate reports are attributed by author and linked to their Reddit threads.
- `src/data/evidence.ts`: refreshed access dates for the AWS AIB-C01 announcement and Before Testing policies, and recorded the exam guide's question types/no-penalty-for-guessing rule; added Coursera's 4-week/10-hour display alongside its 14h30 FAQ total, Tutorials Dojo Practice Exams detail (7 lessons, 4 topics, 13 quizzes) and its provider GA-date claim with the AWS distinction; added Neal Davis Udemy AI-use disclosure.
- `src/data/exams.ts` was not edited in this pass. All 33 pre-existing modified files outside the three touched by this pass were preserved.
