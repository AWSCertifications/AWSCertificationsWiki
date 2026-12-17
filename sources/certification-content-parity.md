# Certification content parity audit

Reference date: **2026-12-03**. Branch: `v2-astro-starlight`. Scope: the 12 legacy certification guides under `_legacy_docs/` compared with the current Astro pages under `src/content/docs/certs/` and the shared preparation, hands-on and archive pages.

> **Phase 3 update (2026-12-03):** this file began as a read-only audit. The
> [Phase 3 migration outcome](#phase-3-migration-outcome-2026-12-03) section at the end records what
> was actually migrated, removed or left unresolved. The per-guide counts and missing/partial lists
> above remain the **pre-migration baseline**; they are not the current page state.

This started as a read-only audit. The original run did not edit any certification page, exam record, legacy file, extraction file or manifest.

## Method

- Read all 12 legacy guides in full, including sections below the headings.
- Read all 13 current certification pages and all six retired/transition pages, plus `CertificationPage.astro` to distinguish page content from template-rendered facts.
- Read `AGENTS.md`, `DESIGN.md`, `migration-manifest.json`, `src/data/exams.ts`, `src/data/evidence.ts`, both source manifests, the official verification ledger and the 12 relevant Reddit extractions.
- Treat the page as the unit of parity. A section that moved to a shared page (`/labs/`, `/prepare/`, `/pathways/`) counts as migrated only when the content is actually present there.
- Do not count a URL as current because it returns HTTP 200. Skill Builder deep links that redirect to a search page with `showRedirectNotFoundBanner=true` are recorded as broken.

Status vocabulary:

| Status | Meaning |
| --- | --- |
| **Complete** | The content area exists in V2 with equivalent substance and correct version context. |
| **Partially migrated** | Some of the legacy substance is present; named resources, questions or caveats are missing. |
| **Missing** | No equivalent exists in V2. |
| **Superseded** | The legacy area belongs to a replaced exam version and V2 deliberately serves the successor instead. |
| **Historical** | The legacy area is retained as a dated record, usually on an archive page, and is not current guidance. |
| **Not applicable** | The legacy guide had no such area, or the area cannot exist for that exam. |

## Parity summary

| Guide | Legacy exam/version | V2 destination | Complete | Partial | Missing | Superseded | Historical | N/A |
| --- | --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| AI Practitioner | AIF-C01 | `/certs/foundational/ai-practitioner/` | 10 | 4 | 1 | 0 | 0 | 2 |
| Cloud Practitioner | CLF-C02 | `/certs/foundational/cloud-practitioner/` | 6 | 7 | 1 | 0 | 0 | 3 |
| Solutions Architect Associate | SAA-C03 | `/certs/associate/solutions-architect-associate/` | 12 | 3 | 1 | 0 | 0 | 1 |
| Developer Associate | DVA-C02 | `/certs/associate/developer-associate/` + `/certs/archive/developer-associate-dva-c02/` | 3 | 1 | 2 | 1 | 7 | 3 |
| Data Engineer Associate | DEA-C01 | `/certs/associate/data-engineer-associate/` | 11 | 3 | 1 | 0 | 0 | 2 |
| Machine Learning Engineer Associate | MLA-C01 | `/certs/associate/machine-learning-engineer-associate/` + `/certs/archive/machine-learning-engineer-associate-mla-c01/` | 3 | 6 | 2 | 1 | 4 | 1 |
| CloudOps Engineer Associate | SOA-C02 | `/certs/associate/cloudops-engineer-associate/` + `/certs/archive/cloudops-engineer-associate-soa-c02/` | 7 | 3 | 1 | 1 | 4 | 1 |
| Solutions Architect Professional | SAP-C02 | `/certs/professional/solutions-architect-professional/` + `/certs/archive/solutions-architect-professional-sap-c02/` | 6 | 4 | 0 | 1 | 4 | 2 |
| DevOps Engineer Professional | DOP-C02 | `/certs/professional/devops-engineer-professional/` | 9 | 5 | 1 | 0 | 0 | 2 |
| Generative AI Developer Professional | AIP-C01 | `/certs/professional/generative-ai-developer-professional/` | 13 | 3 | 0 | 0 | 0 | 1 |
| Security Specialty | SCS-C02 | `/certs/specialty/security-specialty/` + `/certs/archive/security-specialty-scs-c02/` | 6 | 5 | 0 | 1 | 3 | 2 |
| Advanced Networking Specialty | ANS-C01 | `/certs/specialty/advanced-networking-specialty/` | 9 | 5 | 2 | 0 | 0 | 1 |
| **12-guide total** | | | **95** | **49** | **12** | **5** | **22** | **21** |
| AI Business Strategist (no legacy) | AIB-C01 | `/certs/business/ai-business-strategist/` | 7 | 1 | 1 | 0 | 0 | 8 |

The 12 legacy guides therefore have **61 missing or partial content areas** (12 missing, 49 partial). The most common gap is not exam facts but the long tail of named resources: FAQ breadth, exam-day tips, the second and third practice provider, community pass reports, and books.

---

## 1. AI Practitioner (AIF-C01)

Legacy: `_legacy_docs/foundational/ai-practitioner.md` (last updated 2026-04-15). V2: `/certs/foundational/ai-practitioner/`.

| Content area | Legacy source | V2 destination | Status |
| --- | --- | --- | --- |
| Exam introduction | Header facts and "Exam Details": AIF-C01, 120 min, $100, 700, 65 Q, official page and PDF guide | `#overview`, `#status`, `#quick-facts`, `#official-guide`, `#domains` | Complete |
| Who should take it | "Who Should Take AIF?": beginners, students, ML practitioners, cloud professionals | `#audience-and-prerequisites` | Complete |
| Recommended study path | Seven-step path: guide, one course, one practice set, Cloud Quest, Card Clash, vouchers | `#community-preparation`, `#strategy` | Complete |
| Free video courses | Andrew Brown/freeCodeCamp (~15 h); Skill Builder exam-prep plan free tier | `#video-courses` | Complete |
| Paid video courses | Maarek, Frank Kane, QA, Skill Builder plan | `#video-courses` | Complete |
| Additional reading | Seven Skill Builder plans, WAF Generative AI, microcredentials, Credly, SimuLearn, Builder sandbox | `#documentation`, `/prepare/microcredentials/`, `/prepare/digital-badges/` | Partially migrated |
| Official exam preparation | Official guide plus Skill Builder exam-prep plan | `#official-guide`, `#video-courses` | Complete |
| Free practice exams | Official 20-question set; ExamPro free exam | `#practice-tests`, `#documentation` | Complete |
| Paid practice exams | Official practice exam, TutorialsDojo, Maarek | `#practice-tests` | Partially migrated |
| Recommended books | None recommended | N/A | Not applicable |
| Hands-on resources | Free Tier, Builder Center Sandbox, Skill Builder Labs, Cloud Quest, Card Clash | `#hands-on-practice`; `/labs/free-tier/`, `/labs/builder-center-sandbox/`, `/labs/aws-skill-builder/` | Partially migrated |
| Services to practice | Bedrock, SageMaker, Lambda, Transcribe, Polly, Rekognition | `#hands-on-practice` | Complete |
| Projects | No named project | N/A | Not applicable |
| Community experiences | "Community Advice"; extraction records a two-week pass and a conflicting "hard for foundational" report | `#community-advice`, `#reddit-sources` | Complete |
| Exam tips | Four generic exam-day tips | N/A | Missing |
| FAQs | Seven questions: materials, hands-on, vouchers, dumps, free-only, CLF first, renewal, question count, format | `#faq` | Partially migrated |
| Related certifications | Nine related pages including CLF, MLA, AIP, pathways, vouchers | `#related`; global nav for vouchers/pathways | Complete |

### Missing and partial items

- **Additional reading: optional Skill Builder courses.** "Amazon Bedrock - Getting Started", "Building Generative AI Applications using Amazon Bedrock" and "AI Language Service Learning Plan" are absent. Proposed destination: `#documentation`. The WAF link was correctly changed to the Generative AI Lens; the legacy `generative-ai-on-aws` URL is 404. Add the courses only after checking current Skill Builder listings by name.
- **Paid practice exams: Maarek set.** The legacy table lists a Maarek practice-exam option separately from the course. V2 folds it into the DataCumulus course entry. Proposed destination: `#practice-tests`; add only if a Maarek AIF-specific practice product is verified.
- **Hands-on resources: platform links.** The cert page lists services but does not link the shared free-tier, sandbox or Skill Builder labs pages. Proposed destination: `#hands-on-practice`; add three short links to `/labs/free-tier/`, `/labs/builder-center-sandbox/` and `/labs/aws-skill-builder/`.
- **Exam tips: no equivalent.** Proposed destination: `#strategy` or a new `#exam-tips` heading. Either migrate the four generic tips or state that V2 deliberately omits generic exam-day advice.
- **FAQs: question count, question formats and renewal.** V2 answers AI experience, CLF-first, results timing and beta pricing. The legacy questions on 65 questions, new question types and CLF renewal are absent. Proposed destination: `#faq`; add only with verified current facts.

Note: the legacy 120-minute duration conflicts with the verified 90-minute AIF-C01 record. V2's value is correct; this is an accuracy correction, not a parity gap.

---

## 2. Cloud Practitioner (CLF-C02)

Legacy: `_legacy_docs/foundational/cloud-practitioner.md` (last updated 2025-11-13). V2: `/certs/foundational/cloud-practitioner/`.

| Content area | Legacy source | V2 destination | Status |
| --- | --- | --- | --- |
| Exam introduction | Header facts and "Exam Details": CLF-C02, 90 min, $100, 700, 65 Q, official page and guide | `#overview`, `#status`, `#quick-facts`, `#official-guide`, `#domains` | Complete |
| Who should take it | "Who Should Take CLF?": beginners, students, experienced IT, cloud professionals | `#audience-and-prerequisites` | Complete |
| Recommended study path | tl;dr and three-part path: one course, CAF/WAF, one practice set | `#community-preparation`, `#strategy` | Complete |
| Free video courses | Skill Builder Essentials; Andrew Brown 2024 | `#video-courses` | Complete |
| Paid video courses | Maarek, Neal Davis, Andrew Brown/ExamPro | `#video-courses` | Partially migrated |
| Additional reading | CAF and WAF courses, TutorialsDojo and Digital Cloud cheat sheets, community notes | `#documentation` | Partially migrated |
| Official exam preparation | Skill Builder Exam Prep Standard Course and official practice exam | `#official-guide`, `#practice-tests` | Partially migrated |
| Free practice exams | Official 20-question set; ExamPro free exam | `#practice-tests`, `#documentation` | Partially migrated |
| Paid practice exams | Official exam, TutorialsDojo, Maarek, Neal Davis, ExamPro, Whizlabs | `#practice-tests` | Partially migrated |
| Recommended books | None recommended | N/A | Not applicable |
| Hands-on resources | Free Tier, Builder sandbox, Skill Builder Labs, Cloud Quest, third-party sandboxes | `#hands-on-practice`; `/labs/*` | Partially migrated |
| Services to practice | No separate services list; hands-on is generic | N/A | Not applicable |
| Projects | No named project | N/A | Not applicable |
| Community experiences | "Community Advice"; extraction records self-reported scores and study times | `#community-advice`, `#reddit-sources` | Complete |
| Exam tips | Four generic exam-day tips | N/A | Missing |
| FAQs | Nine questions on materials, hands-on, vouchers, dumps, free-only, skipping CLF, new-to-IT, worth, coding | `#faq` | Partially migrated |
| Related certifications | Eight related pages | `#related`; global nav | Complete |

### Missing and partial items

- **Paid video courses: ExamPro/Andrew Brown paid material.** V2 lists Andrew Brown's free course but not the ExamPro paid option. Proposed destination: `#video-courses`; add if the current ExamPro Cloud Practitioner catalogue is verified.
- **Additional reading: community notes.** The popular `u/cgreciano` Notion notes and Christian Graciano's site are absent. Proposed destination: `#documentation`; add with a "supplement, not sole source" caveat if the personal links remain stable.
- **Official exam preparation: Exam Prep Standard Course.** The legacy 4.5-hour course is absent; the current Skill Builder Essentials link is present but broken (see resource audit). Proposed destination: `#official-guide` or `#documentation`; replace the broken deep link with the current category page, not an invented course URL.
- **Free practice exams: ExamPro free exam.** V2 does not list ExamPro at all. Proposed destination: `#practice-tests`; add only with current access terms.
- **Paid practice exams: Maarek and ExamPro.** V2 lists official, TutorialsDojo, Neal Davis and Whizlabs; Maarek's practice product and ExamPro's three-exam bundle are missing. Proposed destination: `#practice-tests`.
- **Hands-on resources: platform links and third-party sandboxes.** Cloud Quest, Free Tier, Builder sandbox and Skill Builder labs exist in `/labs/`, but the cert page does not link them. KodeKloud, Whizlabs and A Cloud Guru sandboxes are not represented. Proposed destination: `#hands-on-practice` plus `/labs/projects/`; note the "A Cloud Guru not recommended" caveat if added.
- **Exam tips: no equivalent.** Proposed destination: `#strategy` or `#exam-tips`.
- **FAQs: breadth.** V2 answers hands-on, skipping CLF, AIF renewal and dumps. The "all this material", vouchers, free-only, new-to-IT, worth-it and coding questions are absent. Proposed destination: `#faq`.

Critical link finding: the current CLF page itself carries five Skill Builder deep links that now redirect to a search page with a not-found banner (Essentials, CAF, WAF Foundations, official practice exam, Cloud Quest). See `sources/certification-resource-audit.md`.

---

## 3. Solutions Architect Associate (SAA-C03)

Legacy: `_legacy_docs/associate/solutions-architect.md` (last updated 2025-06-07). V2: `/certs/associate/solutions-architect-associate/`.

| Content area | Legacy source | V2 destination | Status |
| --- | --- | --- | --- |
| Exam introduction | Header facts and "Exam Details": SAA-C03, 130 min, $150, 720, 65 Q | `#overview`, `#status`, `#quick-facts`, `#official-guide`, `#domains` | Complete |
| Who should take it | Audience implied by tl;dr and FAQ; one year hands-on recommended | `#audience-and-prerequisites` | Complete |
| Recommended study path | tl;dr: one course, whitepapers, one practice set | `#community-preparation`, `#strategy` | Complete |
| Free video courses | Skill Builder exam-prep plan; Andrew Brown ~50 h | `#video-courses` | Partially migrated |
| Paid video courses | Maarek, Neal Davis, QA, Cantrill | `#video-courses` | Complete |
| Additional reading | WAF, Reliability/Cost whitepapers, TutorialsDojo and Digital Cloud cheat sheets | `#documentation` | Complete |
| Official exam preparation | Skill Builder exam-prep links; official practice exams | `#official-guide`, `#practice-tests` | Complete |
| Free practice exams | Official 20-question set; ExamPro free exam | `#practice-tests` | Complete |
| Paid practice exams | Official, TutorialsDojo, Maarek, Neal Davis, ExamPro, Whizlabs, QA | `#practice-tests` | Partially migrated |
| Recommended books | Books exist but video is recommended; no title endorsed | N/A | Not applicable |
| Hands-on resources | Free Tier, Builder sandbox, Builder Labs, Skill Builder Labs, Cloud Resume, KodeKloud | `#hands-on-practice`, `/labs/*` | Complete |
| Services to practice | VPC design, EC2 Auto Scaling, S3 lifecycle, RDS; hybrid storage | `#hands-on-practice` | Complete |
| Projects | Cloud Resume Challenge | `#hands-on-practice`; `/labs/projects/` | Complete |
| Community experiences | "Community Advice"; extraction records course-style disagreements and TutorialsDojo feedback | `#community-advice`, `#reddit-sources` | Complete |
| Exam tips | Four generic exam-day tips | N/A | Missing |
| FAQs | Ten questions on materials, hands-on, vouchers, dumps, free-only, skipping CLF, new-to-IT, coding, AI assistants, TutorialsDojo channel, scores, skipping topics | `#faq` | Partially migrated |
| Related certifications | Ten related pages | `#related`; global nav | Complete |

### Missing and partial items

- **Free video courses: Skill Builder.** The legacy free Skill Builder exam-prep search is absent; V2 lists only Andrew Brown as free. Proposed destination: `#video-courses`; add a stable Skill Builder category link if verified.
- **Paid practice exams: Maarek, Neal Davis and QA.** V2 lists official, TutorialsDojo, Whizlabs and ExamPro. The Maarek practice set, Neal Davis practice set and QA end-of-path exam are absent. Proposed destination: `#practice-tests`.
- **Exam tips: no equivalent.** Proposed destination: `#strategy` or `#exam-tips`.
- **FAQs: breadth.** V2 answers coding, skipping CLF, TutorialsDojo channel and guide currency. It omits "do I need all this material", hands-on, vouchers, dumps, free-only, new-to-IT, AI assistants, scores and topic-skipping. Proposed destination: `#faq`.

---

## 4. Developer Associate (DVA-C02 → DVA-C03)

Legacy: `_legacy_docs/associate/developer.md` (DVA-C02, last updated 2025-07-24). V2: current `/certs/associate/developer-associate/` (DVA-C03) and archive `/certs/archive/developer-associate-dva-c02/`.

| Content area | Legacy source | V2 destination | Status |
| --- | --- | --- | --- |
| Exam introduction | DVA-C02 facts: 130 min, $150, 720, 65 Q | Current `#overview`/`#quick-facts`; archive `#status`/`#quick-facts` | Historical |
| Who should take it | Implied audience and FAQ on coding/prerequisites | Current `#audience-and-prerequisites`; archive `#audience-and-prerequisites` | Historical |
| Recommended study path | tl;dr: one course, whitepapers, one practice set | Archive `#community-preparation` | Historical |
| Free video courses | Skill Builder developer and exam-prep plans; Andrew Brown | Archive `#video-courses` (Andrew only) | Historical |
| Paid video courses | Maarek, Neal Davis, QA, Cantrill | Archive `#video-courses` (Cantrill, Maarek, Neal, QA) | Historical |
| Additional reading | No exam reading list; only generic microcredential, badge, SimuLearn and sandbox links | Current `#documentation` (V2 adds service-doc background) | Not applicable |
| Official exam preparation | Skill Builder developer and DVA-C02 exam-prep plans | Current `#official-guide`; archive says plans may redirect | Superseded |
| Free practice exams | Official 20-question set; ExamPro free exam | N/A | Missing |
| Paid practice exams | TutorialsDojo, Maarek, Neal Davis, ExamPro, Whizlabs, QA | Archive `#practice-tests` (TutorialsDojo, Neal, Whizlabs) | Historical |
| Recommended books | Books exist but video is recommended; no title endorsed | N/A | Not applicable |
| Hands-on resources | Free Tier, Builder sandbox, Builder Labs, Skill Builder Labs, KodeKloud, Whizlabs | Current and archive `#hands-on-practice`; `/labs/*` | Complete |
| Services to practice | Lambda, API Gateway, DynamoDB, CodePipeline/Build/Deploy, S3 | Current and archive `#hands-on-practice` | Complete |
| Projects | No named project | N/A | Not applicable |
| Community experiences | "Community Advice"; extraction records scenario topics and an unconfirmed AI/Bedrock report | Archive `#community-advice`, `#reddit-sources` | Historical |
| Exam tips | Four generic exam-day tips | N/A | Missing |
| FAQs | Ten questions incl. coding, SAA-vs-DVA order, TutorialsDojo, AI assistants | Current and archive `#faq` | Partially migrated |
| Related certifications | Nine related pages | Current and archive `#related` | Complete |

### Missing and partial items

- **Free practice exams: official 20-question set and ExamPro.** Neither is preserved on the current or archive page. Proposed destination: current `#practice-tests`; state that no current-version free set is verified, and keep the old links only as historical if desired.
- **Paid practice exams: Maarek, ExamPro and QA.** The archive keeps TutorialsDojo, Neal Davis and Whizlabs but drops three legacy providers. Proposed destination: archive `#practice-tests`; restore as explicitly outdated if the historical record is meant to be complete.
- **Exam tips: no equivalent.** Proposed destination: `#strategy` or `#exam-tips`.
- **FAQs: breadth.** V2 answers whether a community guide exists, DVA-C02 reuse, archive location and old practice accuracy. It omits the legacy questions on materials, hands-on, vouchers, dumps, free-only, skipping CLF, new-to-IT, coding, AI assistants, TutorialsDojo and SAA-first. Proposed destination: current `#faq`, with version labels.

Transition note: the DVA-C02 archive correctly records the last delivery date (2026-11-30) and keeps the historical exam guide. It withholds fee and total question count because no verified historical statement was captured; that is consistent with the evidence policy.

---

## 5. Data Engineer Associate (DEA-C01)

Legacy: `_legacy_docs/associate/data-engineer.md` (last updated 2026-01-13). V2: `/certs/associate/data-engineer-associate/`.

| Content area | Legacy source | V2 destination | Status |
| --- | --- | --- | --- |
| Exam introduction | DEA-C01, 130 min, $150, 720, 65 Q, domains, validity | `#overview`, `#status`, `#quick-facts`, `#official-guide`, `#domains` | Complete |
| Who should take it | "Target Candidate": 2–3 years data engineering, 1–2 years AWS; no strict requirement | `#audience-and-prerequisites` | Complete |
| Recommended study path | Seven-step summary: guide, course, Skill Builder prep, practice, feedback | `#community-preparation`, `#strategy` | Complete |
| Free video courses | Skill Builder analytics parts 1/2; Andrew Brown general AWS; exam-prep standard | `#video-courses` | Complete |
| Paid video courses | Maarek/Frank Kane, QA, Skill Builder enhanced | `#video-courses` | Complete |
| Additional reading | No exam-specific reading list; only generic microcredential, badge and sandbox links | `#documentation` (V2 adds the Analytics Lens as new background) | Not applicable |
| Official exam preparation | Skill Builder standard/enhanced courses; official pretest | `#official-guide`, `#video-courses`, `#practice-tests` | Complete |
| Free practice exams | Official 20-question set; TutorialsDojo sampler | `#practice-tests` | Complete |
| Paid practice exams | Official pretest, TutorialsDojo, Neal Davis, Maarek, Thomas Hass, Paweł Krakowiak | `#practice-tests` | Partially migrated |
| Recommended books | None recommended | N/A | Not applicable |
| Hands-on resources | Free Tier, Builder sandbox, Skill Builder Labs, Builder Labs, KodeKloud, Cloud Academy, A Cloud Guru | `#hands-on-practice`; `/labs/*` | Complete |
| Services to practice | Glue, Athena, EMR, Redshift, Kinesis, Lake Formation | `#hands-on-practice` | Complete |
| Projects | No named project; build ETL/data-lake pipelines | `#strategy`, `#hands-on-practice` | Complete |
| Community experiences | "Exam Feedback" with seven pass-report links; beta/GA difficulty reports | `#community-advice`, `#reddit-sources` | Partially migrated |
| Exam tips | Four generic exam-day tips | N/A | Missing |
| FAQs | Six questions on SAA prerequisite, first cert, preparation time, DAS, 50% voucher, coding | `#faq` | Partially migrated |
| Related certifications | Nine related pages | `#related` | Complete |

### Missing and partial items

- **Paid practice exams: Thomas Hass and Paweł Krakowiak.** V2 names them as community-contributed but does not link them. Proposed destination: `#practice-tests`; keep as unendorsed names or add links after checking current editions.
- **Community experiences: pass-report links.** The legacy "Exam Feedback" section listed seven external reports (Reddit and Medium). V2 keeps the main thread and paraphrased advice but drops the reports. Proposed destination: `#community-advice` or `#reddit-sources`; if the policy is to avoid external pass-report lists, state that deliberately.
- **Exam tips: no equivalent.** Proposed destination: `#strategy` or `#exam-tips`.
- **FAQs: breadth.** V2 answers SAA prerequisite, first-cert advice, coding and DAS. It omits preparation time, the 50% voucher and the "how long" question. Proposed destination: `#faq`.

Critical link finding: the current DEA page carries five Skill Builder deep links that now redirect to a search page with a not-found banner (analytics parts 1/2, exam-prep standard, official 20-question set, official pretest). This is the largest block of dead links on a current page.

---

## 6. Machine Learning Engineer Associate (MLA-C01 → MLA-C02)

Legacy: `_legacy_docs/associate/machine-learning.md` (MLA-C01, last updated 2025-10-25). V2: current `/certs/associate/machine-learning-engineer-associate/` (MLA-C02 beta) and archive `/certs/archive/machine-learning-engineer-associate-mla-c01/`.

| Content area | Legacy source | V2 destination | Status |
| --- | --- | --- | --- |
| Exam introduction | MLA-C01 facts: 130 min, $150, 720, 65 Q; MLA-C02 dates | Current `#overview`/`#status`/`#quick-facts`; archive `#status` | Historical |
| Who should take it | Implied audience; FAQ on prior AWS experience and AIF | Current `#audience-and-prerequisites`; archive `#audience-and-prerequisites` | Partially migrated |
| Recommended study path | tl;dr and summary: guide, course, Skill Builder, practice | Archive `#community-preparation` | Historical |
| Free video courses | Skill Builder learning and exam-prep plans | Archive `#video-courses` (plans mentioned) | Historical |
| Paid video courses | Maarek, QA, Skill Builder paid tier | Archive `#video-courses` (Maarek, QA, Skill Builder) | Historical |
| Additional reading | ML Lens; `u/cgreciano` Notion notes; ML microcredential; new question types | Current `#documentation` (ML Lens only) | Partially migrated |
| Official exam preparation | MLA-C01 official guide; Skill Builder plans | Current `#official-guide` (MLA-C02); archive says old guide is gone | Superseded |
| Free practice exams | Official 20-question set; TutorialsDojo sampler | Archive `#practice-tests` (sampler only) | Partially migrated |
| Paid practice exams | Official pretest, Maarek, TutorialsDojo full | Archive `#practice-tests` (TutorialsDojo, Maarek) | Partially migrated |
| Recommended books | Sybex guide (Amazon and O'Reilly) | N/A | Missing |
| Hands-on resources | Free Tier, Builder sandbox, Skill Builder Labs, Builder Labs, ML microcredential | `#hands-on-practice`; `/labs/*` | Complete |
| Services to practice | SageMaker, Bedrock, Lambda, Comprehend/Rekognition/Transcribe | Current and archive `#hands-on-practice` | Complete |
| Projects | No named project | N/A | Not applicable |
| Community experiences | "Posts from the Community" (four links); extraction records TutorialsDojo quality conflict and study reports | Current `#community-advice`; archive `#reddit-sources` | Partially migrated |
| Exam tips | Four generic exam-day tips | N/A | Missing |
| FAQs | Eight questions incl. beta status, vouchers, results, MLA-vs-MLS, renewal, beta failure, prior AWS, 50% benefit | Current and archive `#faq` | Partially migrated |
| Related certifications | Fourteen related pages | Current and archive `#related` | Complete |

### Missing and partial items

- **Who should take it: prior AWS and AIF advice.** The archive page describes the page's audience but not the legacy FAQ guidance for candidates new to AWS or AI. Proposed destination: archive `#audience-and-prerequisites`; keep it clearly labelled as MLA-C01-era advice.
- **Additional reading: community notes and microcredential.** The `u/cgreciano` MLA-C01 notes and the ML microcredential link are absent. Proposed destination: archive `#documentation`; add as outdated supplements, not current MLA-C02 material.
- **Free and paid practice exams: official sets.** The archive keeps the TutorialsDojo sampler/full set and Maarek, but not the official 20-question set or official pretest. Proposed destination: archive `#practice-tests`; add only with historical labels.
- **Recommended books: Sybex and O'Reilly.** The only actual book recommendation in the 12 legacy guides is missing. The Amazon short link is now 404; the O'Reilly page still resolves. Proposed destination: archive `#documentation` or a new "Books" subsection; cite the ISBN/publisher, not the dead short link, and label it MLA-C01.
- **Community experiences: pass-report links.** The four legacy links are absent; V2 paraphrases one TutorialsDojo quality conflict. Proposed destination: archive `#community-advice`; either restore the links as historical or state the deliberate omission.
- **Exam tips: no equivalent.** Proposed destination: `#strategy` or `#exam-tips`.
- **FAQs: breadth.** V2 answers community-guide existence, MLA-C01 reuse, AIF first and archive location. It omits beta status, vouchers, results, MLA-vs-MLS, renewal, beta failure, prior AWS and the 50% benefit. Proposed destination: current `#faq`; keep version labels.

Transition note: MLA-C01 English delivery ended 2026-09-28 and the exam retires in all languages on 2027-01-14, when MLA-C02 reaches GA. The archive page correctly avoids restating dates that belong in the verified data block.

---

## 7. CloudOps Engineer Associate (SOA-C02 → SOA-C03)

Legacy: `_legacy_docs/associate/cloudops.md` (SOA-C02/SOA-C03, last updated 2025-06-23). V2: current `/certs/associate/cloudops-engineer-associate/` (SOA-C03) and archive `/certs/archive/cloudops-engineer-associate-soa-c02/`.

| Content area | Legacy source | V2 destination | Status |
| --- | --- | --- | --- |
| Exam introduction | SOA-C02/C03 facts: 130 min, $150, 720, 65 Q; rename warning | Current and archive `#status`/`#quick-facts` | Historical |
| Who should take it | Implied audience; FAQ on new-to-IT and skipping CLF | Current and archive `#audience-and-prerequisites` | Partially migrated |
| Recommended study path | tl;dr: one course, CLI/scripting, one practice set | Archive `#community-preparation` | Historical |
| Free video courses | Skill Builder exam prep; Andrew Brown | Current `#video-courses` (Andrew, Skill Builder overview); archive lists as outdated | Historical |
| Paid video courses | Maarek, Neal Davis, QA, Cantrill | Current `#video-courses`; archive lists as outdated | Historical |
| Additional reading | CLI guide, TutorialsDojo and Digital Cloud cheat sheets | `#documentation` | Complete |
| Official exam preparation | SOA-C02 official guide; Skill Builder exam prep | Current `#official-guide` (SOA-C03); archive says old guide is gone | Superseded |
| Free practice exams | Official 20-question set; ExamPro free exam | Current `#practice-tests` (official set) | Complete |
| Paid practice exams | Official exam, TutorialsDojo, Maarek, Neal, ExamPro, Whizlabs, QA | Current `#practice-tests` (official, TutorialsDojo, Neal, ExamPro) | Partially migrated |
| Recommended books | FAQ says books are not recommended | N/A | Not applicable |
| Hands-on resources | Free Tier, Builder sandbox, Builder Labs, Skill Builder Labs, CLI, KodeKloud, Whizlabs, Cloud Academy | `#hands-on-practice`; `/labs/*` | Complete |
| Services to practice | CloudFormation, Systems Manager, CloudWatch, EventBridge, Config, Auto Scaling | `#hands-on-practice` | Complete |
| Projects | No named project; build automated operations workflows | `#strategy` | Complete |
| Community experiences | "Community Advice"; extraction records later pass reports and provider refresh | `#community-advice`, `#reddit-sources` | Complete |
| Exam tips | Four generic exam-day tips | N/A | Missing |
| FAQs | Fourteen questions incl. labs, coding, renewal, books, TutorialsDojo, scores, topic skipping | `#faq` | Partially migrated |
| Related certifications | Nine related pages | `#related` | Complete |

### Missing and partial items

- **Who should take it: new-to-IT and skipping CLF.** The current audience section covers associate-level expectations, not the legacy FAQ guidance. Proposed destination: current `#faq` or `#audience-and-prerequisites`.
- **Paid practice exams: Maarek, Whizlabs and QA.** V2 lists official, TutorialsDojo, Neal Davis and ExamPro but drops three legacy options. Proposed destination: `#practice-tests`.
- **Exam tips: no equivalent.** Proposed destination: `#strategy` or `#exam-tips`.
- **FAQs: breadth.** V2 answers rename, labs, SOA-C02 reuse and CLF renewal. It omits materials, hands-on, vouchers, free-only, skipping CLF, new-to-IT, coding, AI assistants, books, TutorialsDojo channel, practice difficulty, scores, topic skipping and DevOps renewal. Proposed destination: `#faq`.

Transition note: the legacy guide mixes SOA-C02 and SOA-C03. The archive page correctly states that the SOA-C02 guide is no longer published (404) and does not substitute the SOA-C03 guide as the same scope.

---

## 8. Solutions Architect Professional (SAP-C02 → SAP-C03)

Legacy: `_legacy_docs/professional/solutions-architect-pro.md` (SAP-C02, last updated 2026-04-18). V2: current `/certs/professional/solutions-architect-professional/` (SAP-C03) and archive `/certs/archive/solutions-architect-professional-sap-c02/`.

| Content area | Legacy source | V2 destination | Status |
| --- | --- | --- | --- |
| Exam introduction | SAP-C02 facts: 180 min, $300, 750, 75 Q | Current and archive `#status`/`#quick-facts` | Historical |
| Who should take it | tl;dr and FAQ: associate knowledge first; not for IT beginners | Current and archive `#audience-and-prerequisites` | Partially migrated |
| Recommended study path | tl;dr: associate knowledge, one course, whitepapers, practice, test centre | Archive `#community-preparation` | Historical |
| Free video courses | Skill Builder free exam prep; Andrew Brown ~70 h | Archive `#video-courses` (Andrew only) | Historical |
| Paid video courses | Maarek, Neal Davis, QA, Skill Builder Enhanced, Cantrill | Archive `#video-courses` (Andrew, Cantrill, Maarek, Neal, QA, ExamPro) | Historical |
| Additional reading | WAF, whitepapers, Migration Hub, networking blog | `#documentation` | Complete |
| Official exam preparation | SAP-C02 guide; Skill Builder free/enhanced exam prep | Current `#official-guide` (SAP-C03); archive historical guide | Superseded |
| Free practice exams | Legacy says none worth it at this level | N/A | Not applicable |
| Paid practice exams | Official, TutorialsDojo, Maarek, Neal Davis, QA | Archive `#practice-tests` (TutorialsDojo, Neal) | Partially migrated |
| Recommended books | FAQ says books go out of date; video recommended | N/A | Not applicable |
| Hands-on resources | Free Tier, Builder sandbox, Skill Builder Labs, KodeKloud, Cloud Academy | `#hands-on-practice`; `/labs/*` | Complete |
| Services to practice | Organizations/SCPs, VPN/Direct Connect/Transit Gateway, Migration Hub/DMS/MGN, DR | `#hands-on-practice` | Complete |
| Projects | Multi-account, hybrid networking, migration and DR scenarios | `#hands-on-practice`, `#strategy` | Complete |
| Community experiences | "Community Advice"; extraction records mostly thanks and one unverified pass report | `#community-advice`, `#reddit-sources` | Complete |
| Exam tips | Four generic tips plus test-centre and ESL advice | `#strategy`, `#community-advice` | Partially migrated |
| FAQs | Fourteen questions incl. home-vs-centre, ESL, skipping SAA, new-to-IT, worth, coding, books, scores, renewal | Current and archive `#faq` | Partially migrated |
| Related certifications | Eight related pages | `#related` | Complete |

### Missing and partial items

- **Who should take it: beginner and background guidance.** V2 describes the professional audience but not the legacy "not for IT beginners" and "you must learn the associate curriculum" answers. Proposed destination: current `#audience-and-prerequisites` or `#faq`.
- **Paid practice exams: official, Maarek and QA.** The archive keeps TutorialsDojo and Neal Davis but drops three legacy options. Proposed destination: archive `#practice-tests`; restore as outdated if the historical record should be complete.
- **Exam tips: test-centre and ESL detail.** V2 keeps the test-centre and language-accommodation advice but not the four generic tips. Proposed destination: `#strategy`; add a short exam-day list if that is desired.
- **FAQs: breadth.** V2 answers community-guide existence, SAP-C02 reuse, archive location and labs. It omits home-vs-centre, ESL, skipping SAA, new-to-IT, worth, coding, AI assistants, books, TutorialsDojo, practice difficulty, scores, topic skipping and renewal. Proposed destination: current and archive `#faq`.

Transition note: SAP-C02 was last available on 2026-11-16; SAP-C03 GA began 2026-11-17. The archive correctly keeps the still-published SAP-C02 guide and marks old courses outdated.

---

## 9. DevOps Engineer Professional (DOP-C02)

Legacy: `_legacy_docs/professional/devops-engineer-pro.md` (last updated 2025-03-20). V2: `/certs/professional/devops-engineer-professional/`.

| Content area | Legacy source | V2 destination | Status |
| --- | --- | --- | --- |
| Exam introduction | DOP-C02, 180 min, $300, 750, 75 Q | `#overview`, `#status`, `#quick-facts`, `#official-guide`, `#domains` | Complete |
| Who should take it | tl;dr: DVA and SOA knowledge first; not for IT beginners | `#audience-and-prerequisites` | Complete |
| Recommended study path | tl;dr: associate first, one course, whitepapers, practice, test centre | `#community-preparation`, `#strategy` | Complete |
| Free video courses | Skill Builder exam-prep course | N/A | Missing |
| Paid video courses | Maarek, QA, ExamPro, Cantrill | `#video-courses` | Complete |
| Additional reading | Developer tools, monitoring, security services, WAF whitepapers | `#documentation` | Partially migrated |
| Official exam preparation | DOP-C02 guide; Skill Builder exam prep; official practice exam | `#official-guide` | Partially migrated |
| Free practice exams | Legacy says none worth it | N/A | Not applicable |
| Paid practice exams | Official, TutorialsDojo, Maarek, Neal Davis, QA | `#practice-tests` (TutorialsDojo, Neal) | Partially migrated |
| Recommended books | FAQ says books go out of date; video recommended | N/A | Not applicable |
| Hands-on resources | Free Tier, Builder sandbox, Skill Builder Labs, KodeKloud, Cloud Academy | `#hands-on-practice`; `/labs/*` | Complete |
| Services to practice | Multi-stage CI/CD, CloudFormation, Systems Manager, X-Ray, security automation | `#hands-on-practice` | Complete |
| Projects | End-to-end pipeline project | `#strategy`, `#hands-on-practice` | Complete |
| Community experiences | "Community Advice"; extraction records dump spam and a TD channel question | `#community-advice`, `#reddit-sources` | Complete |
| Exam tips | Four generic tips plus test-centre and ESL advice | `#strategy`, `#community-advice` | Partially migrated |
| FAQs | Fourteen questions incl. home-vs-centre, ESL, skipping DVA/SOA, new-to-IT, worth, coding, books, scores, renewal | `#faq` | Partially migrated |
| Related certifications | Seven related pages | `#related` | Complete |

### Missing and partial items

- **Free video courses: Skill Builder.** The legacy free exam-prep course is not represented. Proposed destination: `#video-courses`; add the current DOP-C02 Skill Builder category if verified.
- **Additional reading: service documentation links.** V2 names CodePipeline, CodeBuild, CodeDeploy, CloudFormation, CloudWatch, CloudTrail, Config, Systems Manager, IAM, KMS and Secrets Manager but does not link the service pages. Proposed destination: `#documentation`; add grouped links if the page is meant to be a resource index.
- **Official exam preparation: official practice exam.** The thread's own official practice-exam link points to a SAP-C02 exam, and V2 correctly warns against it. V2 does not supply a verified DOP-C02 replacement. Proposed destination: `#practice-tests`; leave as "not verified" rather than inventing a URL.
- **Paid practice exams: official, Maarek and QA.** V2 keeps TutorialsDojo and Neal Davis but drops three legacy options. Proposed destination: `#practice-tests`.
- **Exam tips: test-centre and ESL detail.** V2 keeps the long-exam/test-centre advice. The four generic tips are absent. Proposed destination: `#strategy`.
- **FAQs: breadth.** V2 answers DVA/SOA prerequisite, the wrong official link, dumps and guide currency. It omits materials, hands-on, vouchers, home-vs-centre, ESL, new-to-IT, worth, coding, AI assistants, books, TutorialsDojo, practice difficulty, scores, topic skipping and renewal. Proposed destination: `#faq`.

Transition note: the legacy guide is internally unfinished ("Additional Material" placeholder) and its official practice-exam link is wrong. V2 documents both defects rather than reproducing them.

---

## 10. Generative AI Developer Professional (AIP-C01)

Legacy: `_legacy_docs/professional/genai-developer-pro.md` (last updated 2026-04-03). V2: `/certs/professional/generative-ai-developer-professional/`.

| Content area | Legacy source | V2 destination | Status |
| --- | --- | --- | --- |
| Exam introduction | AIP-C01, 180 min, $300, 750, 75 Q, delivery | `#overview`, `#status`, `#quick-facts`, `#official-guide`, `#domains` | Complete |
| Who should take it | Professional audience; AIF not required | `#audience-and-prerequisites` | Complete |
| Recommended study path | tl;dr: guide, one course, one practice set, GenAI architecture reading | `#community-preparation`, `#strategy` | Complete |
| Free video courses | Five Skill Builder domain reviews; no full free course | `#documentation` (reviews moved), `#video-courses` note | Complete |
| Paid video courses | Frank Kane/Maarek, TutorialsDojo, Skill Builder AIP plan | `#video-courses` | Complete |
| Additional reading | WAF Generative AI; Agentic AI microcredential | `#documentation` (domain reviews and architecture overview only) | Partially migrated |
| Official exam preparation | Official guide; Skill Builder AIP learning plan | `#official-guide`, `#video-courses` | Complete |
| Free practice exams | Official 20-question set; TutorialsDojo 30-question sampler | `#practice-tests` | Complete |
| Paid practice exams | Official, Frank Kane, Maarek/Abhishek, TutorialsDojo, ExamPro | `#practice-tests` | Complete |
| Recommended books | None recommended | N/A | Not applicable |
| Hands-on resources | Free Tier, Builder sandbox, Skill Builder Labs, KodeKloud | `#hands-on-practice`; `/labs/*` | Complete |
| Services to practice | Bedrock, Agents, Knowledge Bases, prompt engineering, SageMaker, Lambda | `#hands-on-practice` | Complete |
| Projects | Build RAG, agents and guardrails | `#strategy`, `#hands-on-practice` | Complete |
| Community experiences | "Community Advice"; extraction records voucher/price conflicts and a negative study account | `#community-advice`, `#reddit-sources` | Complete |
| Exam tips | Four generic tips plus test-centre/micro-break and ESL advice | `#strategy`, `#community-advice` | Partially migrated |
| FAQs | Ten questions incl. beta status, AIF first, renewal scope, 50% benefit, hands-on, change speed, ESL, scores, topic skipping, vouchers | `#faq` | Partially migrated |
| Related certifications | Eleven related pages | `#related` | Complete |

### Missing and partial items

- **Additional reading: WAF Generative AI and Agentic AI microcredential.** The legacy WAF link is 404; V2 does not include a replacement WAF reading link. The Agentic AI microcredential is mentioned in the hands-on section but not linked as reading. Proposed destination: `#documentation`; use the current Generative AI Lens (already used on the AIF page) and link the microcredential only if verified.
- **Exam tips: test-centre and ESL detail.** V2 keeps test-centre and language-accommodation advice in `#community-advice`; the four generic tips are absent. Proposed destination: `#strategy`.
- **FAQs: breadth.** V2 answers AIF-first, free courses, change speed and beta code. It omits renewal scope, 50% benefit, hands-on, ESL, scores and topic skipping. Proposed destination: `#faq`.

Note: the legacy exam-guide URL (`docs.aws.amazon.com/aip-exam-guide/latest/index.html`) is 404 and has been superseded by the `ai-professional-01` guide now used by V2. Do not restore the old URL.

---

## 11. Security Specialty (SCS-C02 → SCS-C03)

Legacy: `_legacy_docs/specialty/security.md` (SCS-C02, last updated 2025-03-20). V2: current `/certs/specialty/security-specialty/` (SCS-C03) and archive `/certs/archive/security-specialty-scs-c02/`.

| Content area | Legacy source | V2 destination | Status |
| --- | --- | --- | --- |
| Exam introduction | SCS-C02 facts: 170 min, $300, 750, 65 Q | Current and archive `#status`/`#quick-facts` | Historical |
| Who should take it | SAA-level knowledge or deep hands-on experience; not a first cert | Current and archive `#audience-and-prerequisites` | Partially migrated |
| Recommended study path | tl;dr: one course, whitepapers/re:Invent, one practice set | Archive `#community-preparation` | Historical |
| Free video courses | Skill Builder exam prep; Cybr playlist from comments | Current `#video-courses` (Cybr free) | Partially migrated |
| Paid video courses | Maarek, Neal Davis, QA, Skill Builder Enhanced, ExamPro, Cantrill | Current `#video-courses`; archive lists as outdated | Historical |
| Additional reading | Security Fundamentals, Security blog, Ramp-Up Guide, IAM Deep Dive, IAM Policy Ninja | `#documentation` | Complete |
| Official exam preparation | SCS-C02 guide; Skill Builder exam prep | Current `#official-guide` (SCS-C03); archive says old guide is gone | Superseded |
| Free practice exams | Legacy says none worth it | N/A | Not applicable |
| Paid practice exams | Official, TutorialsDojo, Maarek, Neal, Whizlabs, QA | Current `#practice-tests` (TutorialsDojo, Neal, Whizlabs) | Partially migrated |
| Recommended books | Sybex exists but video is recommended | N/A | Not applicable |
| Hands-on resources | Free Tier, Builder sandbox, Builder Labs, Skill Builder Labs, KodeKloud, Whizlabs, Cloud Academy | `#hands-on-practice`; `/labs/*` | Complete |
| Services to practice | IAM, KMS, GuardDuty, Security Hub, Inspector, Config, WAF, CloudTrail | `#hands-on-practice` | Complete |
| Projects | Build a small security lab: IAM boundary, KMS store, GuardDuty/EventBridge, Config rule | `#strategy` | Complete |
| Community experiences | "Community Advice"; extraction records one 844 pass and a domain-restructuring analysis | `#community-advice`, `#reddit-sources` | Complete |
| Exam tips | Four generic tips; language accommodation in V2 | `#community-advice` | Partially migrated |
| FAQs | Ten questions incl. first cert, course reuse, TutorialsDojo currency, associate discount, books, dumps, scores, topic skipping | `#faq` | Partially migrated |
| Related certifications | Seven related pages | `#related` | Complete |

### Missing and partial items

- **Who should take it: SAA-level prerequisite.** V2 says associate-level knowledge or deep hands-on experience, but does not preserve the legacy "not a first certification" answer. Proposed destination: current `#audience-and-prerequisites` or `#faq`.
- **Free video courses: Skill Builder.** The legacy free exam-prep course is absent; V2 lists Cybr (free) from a single commenter. Proposed destination: `#video-courses`; add a verified Skill Builder SCS-C03 category link.
- **Paid practice exams: official, Maarek and QA.** V2 lists TutorialsDojo, Neal Davis and Whizlabs; the official practice exam, Maarek set and QA path are absent. Proposed destination: `#practice-tests`.
- **Exam tips: generic list.** V2 keeps language-accommodation advice but not the four generic tips. Proposed destination: `#strategy`.
- **FAQs: breadth.** V2 answers first-cert, course reuse, TutorialsDojo currency and associate discount. It omits books, dumps, scores and topic skipping. Proposed destination: `#faq`.

Transition note: SCS-C02 was last available on 2025-12-01. The archive correctly records that the old guide is 404 and that domain restructuring plus GenAI security content makes old material only partly reusable. It avoids claiming a full overhaul or a simple rename.

---

## 12. Advanced Networking Specialty (ANS-C01)

Legacy: `_legacy_docs/specialty/advanced-networking.md` (last updated 2026-06-18). V2: `/certs/specialty/advanced-networking-specialty/`.

| Content area | Legacy source | V2 destination | Status |
| --- | --- | --- | --- |
| Exam introduction | ANS-C01, 170 min, $300, 750, 65 Q; retirement warning | `#overview`, `#status`, `#quick-facts`, `#official-guide`, `#domains` | Complete |
| Who should take it | Networking depth required; not a first cert | `#audience-and-prerequisites` | Complete |
| Recommended study path | tl;dr: course, three whitepapers, practice | `#community-preparation`, `#strategy` | Complete |
| Free video courses | Skill Builder free exam prep | N/A | Missing |
| Paid video courses | Maarek, Neal Davis, QA, Cantrill | `#video-courses` | Complete |
| Additional reading | Three whitepapers; Networking Core badge; re:Invent 2024 VPC session | `#documentation` | Partially migrated |
| Official exam preparation | ANS-C01 guide; Skill Builder exam-prep plan | `#official-guide` | Partially migrated |
| Free practice exams | Official 20-question set | `#practice-tests` | Complete |
| Paid practice exams | TutorialsDojo, Maarek, Neal Davis | `#practice-tests` (TutorialsDojo, Neal) | Partially migrated |
| Recommended books | FAQ says books are largely out of date; Sybex exists | N/A | Not applicable |
| Hands-on resources | Free Tier, Builder sandbox, Builder Labs, Skill Builder Labs, KodeKloud, Cloud Academy | `#hands-on-practice`; `/labs/*` | Complete |
| Services to practice | VPC, Transit Gateway, Route 53, Direct Connect, Network Firewall, ELB | `#hands-on-practice` | Complete |
| Projects | No named project; advanced network scenarios | `#hands-on-practice`, `#strategy` | Partially migrated |
| Community experiences | "Community Advice"; extraction records Cloud WAN under-coverage and CBT Nuggets caveat | `#community-advice`, `#reddit-sources` | Complete |
| Exam tips | Four generic exam-day tips | N/A | Missing |
| FAQs | Ten questions incl. materials, hands-on, vouchers, dumps, free-only, first cert, books, TutorialsDojo, scores, topic skipping | `#faq` | Partially migrated |
| Related certifications | Seven related pages | `#related` | Complete |

### Missing and partial items

- **Free video courses: Skill Builder.** The legacy free exam-prep link is absent. Proposed destination: `#video-courses`; add a verified Skill Builder ANS-C01 category link.
- **Additional reading: whitepaper link rot.** V2 keeps the Multi-VPC and VPC Connectivity papers but the High Performance Computing whitepaper URL is 404. It also mentions the Networking Core badge and re:Invent session without links. Proposed destination: `#documentation`; remove or replace the HPC link only with a verified URL, and link the badge path if current.
- **Official exam preparation: Skill Builder plan.** V2 links the official guide but not the legacy exam-prep plan. Proposed destination: `#official-guide`; add only if the plan still exists.
- **Paid practice exams: Maarek.** V2 lists TutorialsDojo and Neal Davis but not Maarek's practice set. Proposed destination: `#practice-tests`.
- **Projects: no explicit project.** V2 lists practice areas but not a build. Proposed destination: `#hands-on-practice`; add a small multi-VPC/Transit Gateway project outline derived from the services list.
- **Exam tips: no equivalent.** Proposed destination: `#strategy` or `#exam-tips`.
- **FAQs: breadth.** V2 answers availability, first-cert, whitepapers and free-only. It omits materials, hands-on, vouchers, dumps, books, TutorialsDojo, scores and topic skipping. Proposed destination: `#faq`.

Critical lifecycle note: the legacy guide says the last exam day is **2026-08-25**. The verified AWS page and ledger say **2026-12-31**. V2 uses 2026-12-31 correctly. Do not reintroduce the legacy date.

---

## 13. AI Business Strategist (AIB-C01, no legacy guide)

There is no legacy certification guide for AIB-C01. This assessment uses only the verified official record in `src/data/exams.ts` / `sources/official-verification-ledger.json` and the current page. No legacy course list, pass report or study schedule has been invented.

| Content area | Verified/official basis | V2 destination | Status |
| --- | --- | --- | --- |
| Exam introduction | Beta since 2026-09-29; 170 min, 85 Q, $50 beta; standard guide 130 min, score 700; four domains | `#overview`, `#status`, `#quick-facts`, `#official-guide`, `#domains` | Complete |
| Who should take it | Business audience: strategy, governance, responsible AI, adoption | `#audience-and-prerequisites` | Complete |
| Recommended study path | Domain-weighted study and official-guide-first path | `#community-preparation`, `#strategy` | Complete |
| Free video courses | None verified | `#video-courses` (explicitly none) | Not applicable |
| Paid video courses | None verified | `#video-courses` (explicitly none) | Not applicable |
| Additional reading | No separate official reading list recorded | `#documentation` | Not applicable |
| Official exam preparation | Official certification page and exam guide | `#official-guide` | Complete |
| Free practice exams | None verified | `#practice-tests` (explicitly none) | Not applicable |
| Paid practice exams | None verified | `#practice-tests` (explicitly none) | Not applicable |
| Recommended books | None verified | N/A | Not applicable |
| Hands-on resources | Business exercises mapped to the four domains | `#hands-on-practice` | Complete |
| Services to practice | No console services; business-tier exam | N/A | Not applicable |
| Projects | Four-domain applied exercise, no named project | `#hands-on-practice` | Partially migrated |
| Community experiences | No community thread recorded; page says so | `#community-preparation`, `#reddit-sources` | Not applicable |
| Exam tips | No exam-day tips; beta logistics note only | N/A | Missing |
| FAQs | Four questions: technical?, community guide?, GA date?, practice tests? | `#faq` | Complete |
| Related certifications | AIF-C01 and AIP-C01 | `#related` | Complete |

### Missing and partial items

- **Projects: no named exercise.** The page offers a four-domain study technique but not a concrete deliverable. Proposed destination: `#hands-on-practice`; add a one-page AI initiative brief template only if the maintainer wants a project.
- **Exam tips: no equivalent.** Proposed destination: `#strategy` or `#exam-tips`; do not invent beta exam-day claims.

Deliberate absences: no free/paid course, no practice test and no community experience is presented because none is verified. That is the correct treatment for a new beta exam; do not fill these gaps by analogy with AIF or AIP.

---

## Cross-cutting findings

1. **The current pages are strong on verified exam facts and weak on resource-directory completeness.** All 13 current pages render code, lifecycle, fee, duration, score, domains and official links from typed data. The missing/partial cells cluster in the long tail.
2. **Two current pages carry dead Skill Builder deep links.** CLF-C02 has five; DEA-C01 has five. They return HTTP 200 after redirecting to a search page with `showRedirectNotFoundBanner=true`. This is the highest-priority parity defect because it affects live pages, not archives.
3. **The 13 retired/transition records are deliberately selective.** DVA-C02, SAP-C02, SOA-C02, SCS-C02 and MLA-C01 preserve lifecycle and community context, but often withhold historical fee, duration and question count because no verified statement was captured. That is consistent with `AGENTS.md`, but it means the archive is not a complete reproduction of the legacy page.
4. **Community experiences are paraphrased, not mirrored.** This is correct under the content rules, but DEA and MLA lose specific pass-report links that the legacy pages treated as study aids. The maintainer should decide whether a short "selected pass reports" list is acceptable or whether the current paraphrase is the intended replacement.
5. **Exam tips are the single most common missing area (11 of 12 legacy guides).** The tips are generic (sleep, read carefully, eliminate, flag). Omitting them is defensible, but it should be a stated editorial decision rather than an accidental gap.
6. **FAQ breadth is the second most common partial area (all 12).** V2 keeps 3–4 high-value questions per page; legacy pages often had 10–14. Some legacy answers are outdated (renewal rules, voucher claims, score targets) and should not be restored without verification.
7. **Books are almost entirely absent by design.** The only real legacy book recommendation is the MLA-C01 Sybex guide. Its Amazon short link is 404; the O'Reilly page still resolves. This is the one book gap worth a deliberate decision.
8. **Hands-on content moved to `/labs/`, but certification pages do not link it.** Free Tier, Builder Center Sandbox, Skill Builder Labs and projects are well covered in the shared section. Adding one "Practise" link row per certification page would close most of the partial hands-on cells without duplicating content.
9. **Official facts and community recommendations remain separate.** No page reviewed blends a community claim into the verified facts block. The remaining risk is the reverse: a third-party link that resolves but whose course edition targets the previous exam version. The resource audit labels every such case.
10. **AIB-C01 is handled honestly.** The page does not borrow AIF or AIP material. Its empty course/practice/community areas are explicit, not hidden.

## Limits

- Link checks were HTTP-level on 2026-12-03 from this environment. Udemy, Medium and two `d1.awsstatic.com` PDFs returned 403 to automated requests; those are recorded as blocked/unchecked, not broken. A browser check may reach them.
- A 200 response is not treated as proof of current coverage. Third-party courses and practice banks are labelled `usable-with-caveat` or `outdated` based on their stated exam version and the extraction notes, not on the status code.
- No replacement URL has been invented for a broken link. Where a current official page already exists in V2, the recommendation points to that page or to a name-based search, not to a guessed deep link.
- Per-guide counts are counts of the 17 content areas, not counts of individual sentences or links. A single area can contain several missing resources.

---

## Phase 3 migration outcome (2026-12-03)

This section records the actual edits. The parity tables above are the baseline audit; this table is
the post-migration position. No exam record, evidence file, route, base path, legacy document,
extraction or manifest was changed.

| Guide | Migrated into the page | Removed or replaced | Still unresolved / deliberately omitted |
| --- | --- | --- | --- |
| AIF-C01 | Two optional Skill Builder courses (Bedrock Getting Started, AI Language Service plan); shared `/labs/*` links; exam-day notes; question-count/format FAQ. | The soft-404 "Building Generative AI Applications using Amazon Bedrock" link was not restored; a plain search instruction replaces it. | A verified AIF-specific Maarek practice product was not found; plan free/paid split still varies. |
| CLF-C02 | Five dead links replaced by two Skill Builder search links, one immersive-learning link, and plain search guidance for the CAF/WAF courses; ExamPro and Maarek practice options; u/cgreciano notes; shared `/labs/*` links; exam-day notes; four FAQ additions. | Removed the five `explore.skillbuilder.aws` deep links (Essentials, CAF intro, WAF Foundations, official practice exam, Cloud Quest). | No stable Skill Builder deep link or valid CLF exam-prep category exists; search by name is the durable fallback. The category URL named in the resource audit now returns a not-found page. |
| SAA-C03 | Skill Builder SAA-C03 exam-prep category; Maarek practice guidance and QA practice-inclusive path; shared `/labs/*` links; exam-day notes; six FAQ additions. | No dead link needed removal. | Third-party course editions and the Maarek practice edition remain unverified. |
| DVA-C03 / DVA-C02 | Current page: exam-day notes and shared `/labs/*` links. Archive: explicit note that the DVA-C02-era free practice links are not reproduced. | No dead deep link on the current page. | No current-version community thread, verified course or verified practice bank; all DVA-C02 material remains historical. |
| DEA-C01 | Five dead links replaced by one Skill Builder search link and the verified DEA-C01 exam-prep category; pass-report policy note; shared `/labs/*` links; exam-day notes; preparation-time and 50%-benefit FAQ. | Removed all five `explore.skillbuilder.aws` deep links (analytics parts 1/2, standard course, official question set, pretest). | Thomas Hass and Pawel Krakowiak links remain unendorsed names without URLs; the seven 2024 pass reports were deliberately not mirrored. |
| MLA-C02 / MLA-C01 | Current page: exam-day notes, shared `/labs/*` links, beta/GA and renewal FAQ. Archive: Sybex O'Reilly listing with ISBN, u/cgreciano notes, microcredential link, normalised TutorialsDojo MLA-C02 URL, four attributed historical pass reports, prior-AWS/AIF advice, three FAQ additions. | Removed the 404 Amazon short link; the MLA-C01 TutorialsDojo URL now carries its MLA-C02 destination and an explicit label. | Sybex edition not re-verified; beta-failure, renewal and 50%-benefit answers remain community claims for MLA-C01. |
| SOA-C03 / SOA-C02 | Current page: Maarek practice portal, Whizlabs (old branding), QA practice-inclusive path, shared `/labs/*` links, exam-day notes, three FAQ additions. | No dead link on the current page. | Whizlabs still carries SysOps branding; archive remains unchanged and retains pending historical facts. |
| SAP-C03 / SAP-C02 | Current page: AWS Transform label, shared `/labs/*` links, exam-day notes, four FAQ additions. Archive: AWS Transform label in reading and practice prose. | Replaced the Migration Hub label while keeping the redirect target `aws.amazon.com/transform/`. | No verified current-version course or practice set; archive facts remain evidence-limited. |
| DOP-C02 | Skill Builder DOP-C02 exam-prep category; grouped official service links; Maarek practice portal and QA practice-inclusive path; shared `/labs/*` links; exam-day notes; five FAQ additions. | No dead link on the current page. | The legacy official practice-exam link is still wrong; no verified DOP-C02 replacement was found. |
| AIP-C01 | Well-Architected Generative AI Lens; shared `/labs/*` links; exam-day notes; renewal, 50%-benefit, hands-on and practice-score FAQ. | The legacy `generative-ai-on-aws` Well-Architected path remains excluded because it is a 404. | Renewal scope and 50%-benefit claims remain community-sourced; Agentic AI microcredential access terms vary. |
| SCS-C03 / SCS-C02 | Skill Builder SCS-C03 exam-prep category; Maarek practice portal; QA practice-inclusive path; category-based official practice guidance; shared `/labs/*` links; exam-day notes; four FAQ additions. | The vague "free 20-question set may exist" wording was replaced with a category link and an explicit availability caveat. | Official question-set availability and TutorialsDojo SCS-C03 currency were not re-verified; archive remains unchanged. |
| ANS-C01 | Skill Builder ANS-C01 exam-prep category; Maarek practice portal; multi-VPC/Transit Gateway project outline; shared `/labs/*` links; exam-day notes; four FAQ additions. | Removed the 404 High Performance Computing whitepaper link; no replacement was invented. | Networking Core badge and re:Invent session still have no captured stable URLs. Verified retirement remains 2026-12-31. |
| AIB-C01 | One-page AI initiative brief exercise; beta-format exam-day note. | No fabricated course, practice test, pass report or community consensus was added. | No verified course, practice set, community thread or GA date; all remain explicitly absent. |

### Cross-cutting outcome

- **Dead links:** 0 live `explore.skillbuilder.aws` deep links remain in current certification pages,
  down from 10 (CLF 5, DEA 5). One CLF sentence mentions the hostname in prose to explain the removal.
- **Verified replacements:** 12 new or changed external destinations were checked on 2026-12-03 and
  returned HTTP 200: eight Skill Builder category/search URLs, the immersive-learning page,
  TutorialsDojo MLA-C02, ExamPro and the `aws.amazon.com/transform/` target. The O'Reilly book page
  returned 403 to the automated request, consistent with the resource audit's browser-reachability
  note; it was not recorded as broken.
- **Labs discoverability:** all 13 current certification pages now either link the shared `/labs/`
  pages or, for AIB-C01, deliberately do not because the exam has no console-based lab.
- **Version separation:** DVA-C02, SAP-C02, SOA-C02, SCS-C02 and MLA-C01 remain on archive pages.
  No archive page was promoted to current guidance.
- **Editorial policy stated:** generic exam-day tips are no longer an accidental gap. Each current
  page has an `Exam-day notes` section that either gives exam-specific logistics or states the
  deliberate omission.
- **Still no consensus inflation:** new FAQ answers that come from the legacy community guide say so;
  unverified renewal, voucher, retake and beta claims remain labelled as community claims.


## AIB-C01 resource update: 2026-12-04

This dated supplement supersedes the AIB-C01 resource absence statements in the 2026-12-03 Phase 3 migration outcome above. The earlier audit was accurate for its retrieval date; new AIB-C01-specific courses, tests and Reddit pass reports were found and checked on 2026-12-04.

| Content area | New AIB-C01 content | Status |
| --- | --- | --- |
| Free video preparation | AWS Skill Builder Learning Plan and Exam Prep Plan; Core Concept Learning free video course; Maruchin Tech free YouTube video | Added |
| Paid video preparation | Vladimir Raykov, Stéphane Maarek and Maruchin Tech AIB-C01 Udemy courses | Added; beta-edition warning |
| Free official question set | AWS 20-question Official Practice Question Set | Added; not a full practice exam |
| Paid official preparation | AWS subscription content / Official Pretest guidance; AWS Builder Center and the AWS certification page say the full official AIB-C01 Practice Exam is unavailable during beta | Added with product distinctions |
| Free third-party questions | Tutorials Dojo sampler, Whizlabs free quiz, independent GitHub set, Effortless Math center, Core Concept Learning's ten free sets, disclosed Exam Ascent offer | Added; all explicitly unofficial |
| Paid third-party questions | Tutorials Dojo, Abhishek Singh + Stéphane Maarek, Whizlabs | Added |
| Hands-on practice | Optional AWS Skill Builder activities/Meeting Simulator; console demos in Maruchin and Raykov courses; business-case exercises | Added; page states labs are not an exam requirement |
| Community experiences | Eight attributed first-hand pass reports from Sep–Dec 2026; one separate practice-resource promotional post | Added; no claim of representative consensus |
| Beta rules and accommodation | 170 minutes / 85 questions / USD 50 beta; one attempt; five-business-day results; three-year validity; English/Japanese; ESL +30; Early Adopter badge by 2027-02-15 | Added with official policy links |

The page keeps official exam facts distinct from provider claims. Prices remain dynamic and are not hard-coded. The Exam Ascent offer is time-limited (advertised through 2026-12-31) and self-published by its author; it is labelled as such. The AIB-specific full Official Practice Exam is not described as available during beta. No question dumps or recalled live questions are linked.

Research dossier: `sources/aib-c01-resource-research-2026-12-04.md`. Verification log: `sources/aib-c01-resource-audit.md`.

The initial baseline above remains preserved for historical traceability; this addendum is the current resource status as of 2026-12-04.
