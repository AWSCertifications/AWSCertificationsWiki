# AIB-C01 resource audit — 4 December 2026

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

- [AWS Cloud Adoption Framework](https://aws.amazon.com/cloud-adoption-framework/) — 200.
- [AWS Well-Architected Responsible AI Lens](https://docs.aws.amazon.com/wellarchitected/latest/responsible-ai-lens/responsible-ai-lens.html) — 200.
- [AWS Well-Architected Generative AI Lens](https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/generative-ai-lens.html) — 200.
- [AWS Well-Architected Machine Learning Lens](https://docs.aws.amazon.com/wellarchitected/latest/machine-learning-lens/machine-learning-lens.html) — 200.

A direct `docs.aws.amazon.com/whitepapers/latest/aws-caf-for-ai/aws-caf-for-ai.html` URL redirected
to the Machine Learning Lens, so it was **not** added. The stable AWS CAF landing page is used
instead.

## Free video and course resources

| Resource | Observed 2026-12-04 | Classification / caveat |
| --- | --- | --- |
| [Core Concept Learning — AIB-C01 Exam Prep](https://coreconceptlearning.com/courses/aws-certified-ai-business-strategist-aib-c01) | 200; explicitly free; about 2.5 hours, 8 lessons, 34 topics, all four domains | Independent, free. The course page and its separate practice center are by the same provider. |
| [Maruchin Tech — free AIB-C01 video](https://www.youtube.com/watch?v=9L6sg-doHSQ) | 200; YouTube title identifies the beta AIB-C01 exam-prep course; runtime about 3h42m | Independent, free. The video description links the paid Udemy course. |

## Paid video courses

| Course | Observed 2026-12-04 | Access / caveat |
| --- | --- | --- |
| [Vladimir Raykov — AIB-C01 Training](https://www.udemy.com/course/aib-c01-aws-certified-ai-business-strategist/) | 200; updated 11/2026; 8 sections, 66 lectures, 5h07; full practice exam, quizzes, 43-page study guide; Bedrock playgrounds, knowledge/retrieval, Guardrails and evaluation demos | Paid Udemy course; price and discount vary by region. |
| [Stéphane Maarek — Ultimate AIB-C01](https://www.udemy.com/course/aws-certified-ai-business-strategist-aib/) | 200; updated 11/2026; 8 sections, 72 lectures, 3h32; CozyCo case, 4 role plays, slides, quizzes and practice exam | Paid Udemy course; price varies. |
| [Maruchin Tech — AIB Exam Prep](https://www.udemy.com/course/aws-ai-business-strategist-aib-en/) | 200; updated 9/2026; 39 lectures, 4h24; PartyRock, Bedrock Playground, Bedrock Knowledge Base and SageMaker JumpStart demos; original practice questions | Paid Udemy course; price varies. An AWS account is needed only to follow console demos. |

No price is hard-coded in the page. Udemy prices are regional and promotion-dependent.

## Free practice tests and question sets

| Resource | Observed 2026-12-04 | Classification / caveat |
| --- | --- | --- |
| [Tutorials Dojo free sampler](https://portal.tutorialsdojo.com/courses/free-aws-certified-ai-business-strategist-practice-exams-aib-c01-sampler/) | 200; Price: FREE; 20 questions in timed and review modes, plus flashcards | Independent; sampler only. |
| [Whizlabs — AIB-C01](https://www.whizlabs.com/aws-certified-ai-business-strategist/) | 200; "Free Test / 1 test"; "Practice Test / 3 tests"; four quizzes total | Independent; one free test, three in the paid offering. Check subscription/checkout terms. |
| [AIB-C01 Practice — GitHub Pages](https://zghanw.github.io/aws-ai-business-strategist/) | 200; 340 original questions, 85/domain, explanations, timed 85-question / 170-minute mock, no sign-up | Independent; repository says last reviewed 2026-09-30. Not AWS material. |
| [GitHub repository](https://github.com/zghanw/aws-ai-business-strategist) | 200; same claims; README says questions are original and AI-drafted then checked | Independent; not AWS endorsed. |
| [Effortless Math — AIB-C01 center](https://www.effortlessmath.com/aws-certified-ai-business-strategist/) | 200; free 85-question original set, domain guides, flashcards, quick review; page says not an AWS exam form or score predictor | Independent; page cites public AWS information checked 2026-10-15. |
| [Core Concept Learning — 10 free practice exams](https://coreconceptlearning.com/practice/aws-certified-ai-business-strategist-aib-c01) | 200; page title "10 Free Full-Length Tests"; 650 original questions; 65 items / 130 minutes | Independent; standard-format timer, not the 85/170 beta. The page's claim that AWS has not published a beta pass mark conflicts with the exam guide's 700; the wiki uses AWS. |
| [Exam Ascent — AIB-C01](https://examascent.com/certifications/AIB-C01) | 200; 143-question bank; 20 questions without an account; full access with a free account through 2026-12-31; timed 85-question simulation | Self-published promotion by u/Cautious-Support3430; AI-assisted drafting with author review; not AWS or moderator endorsed. |

The page states the original Reddit post's 86-question figure and the live site's 143-question bank
separately. It does not present 86 as the current count.

## Paid practice tests

| Provider | Observed 2026-12-04 | Access / caveat |
| --- | --- | --- |
| [Tutorials Dojo — AIB-C01 Practice Exams](https://portal.tutorialsdojo.com/courses/aws-certified-ai-business-strategist-aib-c01-practice-exams/) | 200; 100+ questions; randomized, timed, review and section-based modes; explanations, reference links, flashcards; one-year access; promotional USD 11.24 shown; "No Reviews Found" | Paid; price and discounts change. No user reviews were listed at retrieval. |
| [Abhishek Singh + Stéphane Maarek — 340 Practice Questions](https://www.udemy.com/course/aws-certified-ai-business-strategist-practice-exams/) | 200; 4 practice tests, 85 questions each, 340 total; updated 9/2026; explanations and AWS references | Paid Udemy course; price varies. |
| [Whizlabs — AIB-C01](https://www.whizlabs.com/aws-certified-ai-business-strategist/) | 200; four quizzes; one free test and three paid | Paid offering plus one free test; check whether checkout is an individual course or subscription. |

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

- **Neal Davis / Digital Cloud Training — [AWS Certified AI Business Strategist Practice Exams AIB-C01](https://www.udemy.com/course/aws-certified-ai-business-strategist-practice-exams-aib/)**: Udemy listing checked 2026-12-04. Shows 390 questions across six 65-question practice tests, multiple-choice and multiple-response, timed tests, answer explanations and test reports; last updated December 2026. Paid; price varies by region and promotion, so the page links to the listing instead of stating a price. Because each test has 65 questions, it is a supplementary question bank, not an exact 85-question / 170-minute beta simulation. No AWS endorsement, price, rating or review count is claimed for this product.
- **AIF-C01 official positioning**: [AWS Certified AI Practitioner](https://aws.amazon.com/certification/certified-ai-practitioner/) validates foundational AI, ML and generative AI concepts and AWS AI use cases; the wiki describes it as foundational AI literacy.
- **AIB-C01 official positioning**: [AWS Certified AI Business Strategist](https://aws.amazon.com/certification/certified-ai-business-strategist/) validates business judgment for AI decisions: investments, business cases, governance and adoption from pilot to production. It does not assess AWS AI services knowledge; no coding or AWS implementation experience is required; about six months working with or alongside AI initiatives is recommended.
- **AIP-C01 official positioning**: [AIP-C01 exam guide](https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01.html) covers designing, implementing, integrating, testing, securing and operating production GenAI solutions, including RAG, vector stores, prompt engineering, agents, evaluation and troubleshooting. It recommends 2+ years of application development and 1 year of hands-on GenAI experience.
- **Distinct positioning**: the three certifications address different work. The page adds a compact comparison table and explicitly states that none is a formal prerequisite for another and that AIB-C01 is not an advanced version of AIF-C01.
