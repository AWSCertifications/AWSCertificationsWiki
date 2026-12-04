# Certification resource audit

Reference date: **2026-12-03**. Branch: `v2-astro-starlight`. Scope: every external resource link in the 12 legacy certification guides under `_legacy_docs/`.

> **Phase 3 update (2026-12-03):** this file began as a read-only audit. See
> [Post-migration link changes](#post-migration-link-changes-2026-12-03) at the end for the links
> that were actually added, replaced or removed. The tables above remain the baseline inventory.
>
> **Maintenance review (2026-12-04):** the final section records the new official recertification,
> microcredential, exam-prep and ANS-C01 destinations checked in a browser. The legacy inventory is
> unchanged.

This started as a read-only audit. The original run did not edit any certification page, exam record, legacy file, extraction file or manifest.

## What was checked

- 12 legacy guides parsed in full: **358 link instances**.
- **181 unique real URLs** after de-duplication. One additional string was a malformed Markdown artifact (`[url](url)`) and is excluded.
- Each URL was checked with HTTP HEAD, falling back to GET, following redirects, with a desktop browser user-agent. 403 responses were retried with GET.
- Udemy, Medium and two `d1.awsstatic.com` PDFs return 403 to automated requests. They are recorded as **unchecked/blocked**, not broken.
- A 200 response is **not** treated as evidence that the resource is current. Skill Builder deep links that redirect to a search page with `showRedirectNotFoundBanner=true` are recorded as **broken (soft 404)**.
- The audit does not invent replacement URLs. Recommendations point to the current official page already used in V2 or to a name-based Skill Builder search.

## Summary

| Measure | Count |
| --- | ---: |
| Legacy guides | 12 |
| Link instances | 358 |
| Unique real URLs | 181 |
| Reachable direct (200) | 127 |
| Redirects (200 → another URL) | 18 |
| Broken (404, soft 404 or login wall) | 17 |
| Unchecked (403 bot/WAF block) | 19 |
| Compatibility: current | 40 |
| Compatibility: usable-with-caveat | 69 |
| Compatibility: outdated | 64 |
| Compatibility: superseded | 2 |
| Compatibility: unverified | 6 |

The 17 broken URLs include **10 that are still linked from current certification pages**: five on CLF-C02 and five on DEA-C01. That is the priority fix list.

## Compatibility definitions

| Value | Meaning |
| --- | --- |
| `current` | The URL is an official AWS page, guide or policy that still describes the current exam/programme, or a general AWS reference that is version-neutral. Reachability was confirmed, but no third-party resource is marked current on reachability alone. |
| `usable-with-caveat` | The destination resolves and the topic is relevant, but the edition, free/paid split, exam-version coverage or provider quality has not been verified. |
| `outdated` | The resource targets a retired or previous exam version, a replaced guide, or a static edition that the provider has not confirmed for the current version. |
| `superseded` | The URL now resolves to a different version or replacement resource, so it is misleading without a version label. |
| `unverified` | Community-contributed, promotional or blocked content whose quality, accuracy or availability could not be established. |

## Master resource table

One row per unique URL. The "Guides" column lists every legacy guide that used it. This accounts for all 358 link instances without repeating shared links such as Free Tier or DataCumulus. Row numbers follow the raw inventory; the excluded malformed artifact was #27, so the sequence jumps from 26 to 28.

| # | Label in legacy guide | URL | Type | Cost | Target exam/version | URL status | Compatibility | Recommendation | Guides |
| ---: | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | AWS AI Practitioner | [aws.amazon.com/certification/certified-ai-practitioner/](https://aws.amazon.com/certification/certified-ai-practitioner/) | Official AWS exam page | Free | AIF-C01 | Reachable (200) | current | Keep. | AIF |
| 2 | AIF-C01 Exam Guide (PDF) | [d1.awsstatic.com/training-and-certification/docs-ai-practitioner/AWS-C…](https://d1.awsstatic.com/training-and-certification/docs-ai-practitioner/AWS-Certified-AI-Practitioner_Exam-Guide.pdf) | Official AWS exam guide | Free | AIF-C01 | Reachable (200) | usable-with-caveat | Keep; prefer the live docs guide if the PDF edition lags. | AIF |
| 3 | Cloud Quest: Generative AI | [skillbuilder.aws/learn/5YB3FCEE1H/aws-cloud-quest-generative-ai-practi…](https://skillbuilder.aws/learn/5YB3FCEE1H/aws-cloud-quest-generative-ai-practitioner/26A81MG83V) | Hands-on platform | Free (tier varies) | AIF-C01 | Reachable (200) | usable-with-caveat | Keep as optional; verify the current access tier. | AIF |
| 4 | Card Clash: Generative AI Game | [skillbuilder.aws/learn/7V665TRGMY/aws-card-clash--an-architecture-desi…](https://skillbuilder.aws/learn/7V665TRGMY/aws-card-clash--an-architecture-design-game/7RJQ9341Z8) | Hands-on platform | Free | AIF-C01 | Reachable (200) | usable-with-caveat | Keep as optional. | AIF |
| 5 | Watch on YouTube | [youtu.be/WZeZZ8_W-M4](https://youtu.be/WZeZZ8_W-M4) | Video course | Free | AIF-C01 | Redirect (200) | usable-with-caveat | Keep; course edition not re-verified. | AIF |
| 6 | ExamPro | [www.exampro.co/aif-c01](https://www.exampro.co/aif-c01) | Practice exam | Free + paid | AIF-C01 | Reachable (200) | usable-with-caveat | Keep. | AIF |
| 7 | courses.datacumulus.com | [courses.datacumulus.com/](https://courses.datacumulus.com/) | Video course portal | Paid | Multiple | Reachable (200) | usable-with-caveat | Keep the portal; the specific course edition is unverified. | AIF, CLF, SAA, DVA, DEA, MLA, SOA, SAP, DOP, SCS, ANS |
| 8 | Udemy Course | [www.udemy.com/course/aws-certified-ai-practitioner-aif-c01-hands-on-in…](https://www.udemy.com/course/aws-certified-ai-practitioner-aif-c01-hands-on-in-depth) | Video course | Paid | AIF-C01 | Unchecked (403) | usable-with-caveat | Keep; 403 to automated checks, opens in a browser. | AIF |
| 9 | QA AIF Course | [platform.qa.com/learning-paths/aws-certified-ai-practitioner-aif-c01-c…](https://platform.qa.com/learning-paths/aws-certified-ai-practitioner-aif-c01-certification-preparation-14841/) | Video course | Cost not stated | AIF-C01 | Reachable (200) | usable-with-caveat | Keep; verify access terms. | AIF |
| 10 | Access the learning plan | [skillbuilder.aws/learning-plan/3NRN71QZR2/exam-prep-plan-aws-certified…](https://skillbuilder.aws/learning-plan/3NRN71QZR2/exam-prep-plan-aws-certified-ai-practitioner-aifc01--english/FBV4STG94B) | Official AWS training | Free + paid | AIF-C01 | Reachable (200) | usable-with-caveat | Keep; verify the free/paid split. | AIF |
| 11 | AWS Official 20-question set | [skillbuilder.aws/learn/4URFGY63KV/official-practice-question-set-aws-c…](https://skillbuilder.aws/learn/4URFGY63KV/official-practice-question-set-aws-certified-ai-practitioner--aifc01--english/FVG43Y1PAX) | Practice exam | Free | AIF-C01 | Reachable (200) | usable-with-caveat | Keep. | AIF |
| 12 | Skill Builder | [skillbuilder.aws/learn/PWGBM4E8ZM/official-practice-exam-aws-certified…](https://skillbuilder.aws/learn/PWGBM4E8ZM/official-practice-exam-aws-certified-ai-practitioner-aifc01--english/B1MF12M4GE) | Practice exam | Paid | AIF-C01 | Reachable (200) | usable-with-caveat | Keep. | AIF |
| 13 | portal.tutorialsdojo.com | [portal.tutorialsdojo.com/courses/aws-certified-ai-practitioner-practic…](https://portal.tutorialsdojo.com/courses/aws-certified-ai-practitioner-practice-exams-aif-c01-2024/) | Practice exam | Paid | AIF-C01 | Redirect (200) | usable-with-caveat | Keep; redirects to the current AIF listing. | AIF |
| 14 | AWS Free Tier | [aws.amazon.com/free/](https://aws.amazon.com/free/) | Hands-on platform | Free tier | Multiple | Reachable (200) | current | Keep. | AIF, CLF, SAA, DVA, DEA, MLA, SOA, SAP, DOP, AIP, SCS, ANS |
| 15 | Skill Builder Labs | [skillbuilder.aws/labs](https://skillbuilder.aws/labs) | Hands-on platform | Free + paid | Multiple | Reachable (200) | current | Keep. | AIF, CLF, SAA, DVA, DEA, MLA, SOA, SAP, DOP, AIP, SCS, ANS |
| 16 | Generative AI Learning Plan for Developers | [skillbuilder.aws/learning-plan/5C9XQBTXBB/generative-ai-learning-plan-…](https://skillbuilder.aws/learning-plan/5C9XQBTXBB/generative-ai-learning-plan-for-developers-includes-labs/EGATKJP13J) | Official AWS training | Free | AIF-C01 | Reachable (200) | usable-with-caveat | Keep as optional. | AIF |
| 17 | Amazon Bedrock — Getting Started | [skillbuilder.aws/learn/63KTRM86DQ/amazon-bedrock-getting-started/SC2Y3…](https://skillbuilder.aws/learn/63KTRM86DQ/amazon-bedrock-getting-started/SC2Y3HMAUE) | Official AWS training | Free | AIF-C01 | Reachable (200) | usable-with-caveat | Keep as optional. | AIF |
| 18 | Building Generative AI Applications using Amazon Bedrock | [explore.skillbuilder.aws/learn/course/external/view/elearning/17904/bu…](https://explore.skillbuilder.aws/learn/course/external/view/elearning/17904/building-generative-ai-applications-using-amazon-bedrock-aws-digital-training) | Official AWS training | Free | AIF-C01 | Broken (soft 404) | outdated | Soft 404. Do not republish; search Skill Builder by course name. | AIF |
| 19 | AI Language Service Learning Plan | [skillbuilder.aws/learning-plan/TKSBCYM1TR/ai-language-service-learning…](https://skillbuilder.aws/learning-plan/TKSBCYM1TR/ai-language-service-learning-plan/X4RNM6NX73) | Official AWS training | Free | AIF-C01 | Reachable (200) | usable-with-caveat | Keep as optional. | AIF |
| 20 | Foundations of Prompt Engineering | [skillbuilder.aws/learn/VF6H4SZ1BU/foundations-of-prompt-engineering/7U…](https://skillbuilder.aws/learn/VF6H4SZ1BU/foundations-of-prompt-engineering/7U8XFUVXDT) | Official AWS training | Free | AIF-C01 | Reachable (200) | usable-with-caveat | Keep. | AIF |
| 21 | AWS Well-Architected — Generative AI on AWS | [docs.aws.amazon.com/wellarchitected/latest/generative-ai-on-aws/](https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-on-aws/) | Official AWS reading | Free | AIF-C01 / AIP-C01 | Broken (404) | outdated | 404. Do not republish; the V2 page already uses the Generative AI Lens. | AIF, AIP |
| 22 | Learn more | [skillbuilder.aws/certification/microcredentials](https://skillbuilder.aws/certification/microcredentials) | Badge programme | Free | Multiple | Reachable (200) | current | Keep. | AIF, CLF, SAA, DVA, DEA, MLA, SOA, SAP, DOP, AIP, SCS, ANS |
| 23 | Explore programs | [www.credly.com/organizations/amazon-web-services/collections/customer-…](https://www.credly.com/organizations/amazon-web-services/collections/customer-learning-programs/badge_templates) | Badge programme | Free | Multiple | Reachable (200) | current | Keep. | AIF, CLF, SAA, DVA, DEA, MLA, SOA, SAP, DOP, AIP, SCS, ANS |
| 24 | Learn more | [aws.amazon.com/blogs/training-and-certification/introducing-aws-simule…](https://aws.amazon.com/blogs/training-and-certification/introducing-aws-simulearn-learning-plan-badges-verifiable-proof-of-hands-on-cloud-skills/) | Official AWS reading | Free | Multiple | Reachable (200) | usable-with-caveat | Keep as background; programme access varies. | AIF, CLF, SAA, DVA, DEA, MLA, SOA, SAP, DOP, AIP, SCS, ANS |
| 25 | https://aws.amazon.com/about-aws/whats-new/2026/07/aws-builder-center-sandbox/ | [aws.amazon.com/about-aws/whats-new/2026/07/aws-builder-center-sandbox/](https://aws.amazon.com/about-aws/whats-new/2026/07/aws-builder-center-sandbox/) | Hands-on platform | Free | Multiple | Reachable (200) | current | Keep. | AIF, CLF, SAA, DVA, DEA, MLA, SOA, SAP, DOP, AIP, SCS, ANS |
| 26 | Cloud Quest Recertify | [explore.skillbuilder.aws/learn/course/external/view/elearning/17623/aw…](https://explore.skillbuilder.aws/learn/course/external/view/elearning/17623/aws-cloud-quest-recertify-cloud-practitioner) | Official AWS training | Free (tier varies) | CLF-C02 renewal | Broken (soft 404) | outdated | Soft 404. Do not republish. | AIF |
| 28 | AWS Cloud Practitioner | [aws.amazon.com/certification/certified-cloud-practitioner/](https://aws.amazon.com/certification/certified-cloud-practitioner/) | Official AWS exam page | Free | CLF-C02 | Reachable (200) | current | Keep. | CLF |
| 29 | CLF-C02 Exam Guide v1.2 (PDF) | [d1.awsstatic.com/onedam/marketing-channels/website/aws/en_US/certifica…](https://d1.awsstatic.com/onedam/marketing-channels/website/aws/en_US/certification/approved/pdfs/docs-cloud-practitioner/AWS-Certified-Cloud-Practitioner_Exam-Guide.pdf) | Official AWS exam guide | Free | CLF-C02 | Reachable (200) | usable-with-caveat | Keep; the PDF edition may lag the live docs guide. | CLF |
| 30 | TutorialsDojo Exam Guide | [tutorialsdojo.com/aws-cloud-practitioner-clf-c02-exam-guide/](https://tutorialsdojo.com/aws-cloud-practitioner-clf-c02-exam-guide/) | Vendor-written overview | Free | CLF-C02 | Reachable (200) | usable-with-caveat | Keep as secondary reading, not official scope. | CLF |
| 31 | Access the course | [explore.skillbuilder.aws/learn/course/external/view/elearning/134/aws-…](https://explore.skillbuilder.aws/learn/course/external/view/elearning/134/aws-cloud-practitioner-essentials) | Official AWS training | Free | CLF-C02 | Broken (soft 404) | outdated | Soft 404. Do not republish; the V2 page link is also affected. | CLF |
| 32 | Watch on YouTube | [youtu.be/NhDYbskXRgc](https://youtu.be/NhDYbskXRgc) | Video course | Free | CLF-C02 | Redirect (200) | usable-with-caveat | Keep. | CLF |
| 33 | ExamPro | [exampro.co](https://exampro.co) | Video course / practice portal | Free + paid | Multiple | Redirect (200) | usable-with-caveat | Keep. | CLF, SAA, DVA, SOA, DOP, AIP, SCS |
| 34 | Udemy Course | [www.udemy.com/course/aws-certified-cloud-practitioner-training-course/](https://www.udemy.com/course/aws-certified-cloud-practitioner-training-course/) | Video course | Paid | CLF-C02 | Unchecked (403) | usable-with-caveat | Keep; 403 to automated checks. | CLF |
| 35 | AWS CAF Overview | [aws.amazon.com/cloud-adoption-framework/](https://aws.amazon.com/cloud-adoption-framework/) | Official AWS reading | Free | CLF-C02 | Reachable (200) | current | Keep. | CLF |
| 36 | Free course on Skill Builder | [explore.skillbuilder.aws/learn/course/external/view/elearning/189/intr…](https://explore.skillbuilder.aws/learn/course/external/view/elearning/189/introduction-to-the-aws-cloud-adoption-framework-caf) | Official AWS training | Free | CLF-C02 | Broken (soft 404) | outdated | Soft 404. Do not republish. | CLF |
| 37 | AWS WAF Overview | [aws.amazon.com/architecture/well-architected/](https://aws.amazon.com/architecture/well-architected/) | Official AWS reading | Free | Multiple | Reachable (200) | current | Keep. | CLF, SAA, SAP |
| 38 | Free course on Skill Builder | [explore.skillbuilder.aws/learn/course/external/view/elearning/108/aws-…](https://explore.skillbuilder.aws/learn/course/external/view/elearning/108/aws-well-architected-foundations) | Official AWS training | Free | CLF-C02 | Broken (soft 404) | outdated | Soft 404. Do not republish. | CLF |
| 39 | TutorialsDojo Cheat Sheets | [tutorialsdojo.com/aws-cheat-sheets-overview/](https://tutorialsdojo.com/aws-cheat-sheets-overview/) | Community revision notes | Free | CLF-C02 | Reachable (200) | usable-with-caveat | Keep as revision aid. | CLF |
| 40 | Digital Cloud Training / Neil Davis | [digitalcloud.training/category/aws-cheat-sheets/aws-cloud-practitioner…](https://digitalcloud.training/category/aws-cheat-sheets/aws-cloud-practitioner/) | Community revision notes | Free | CLF-C02 | Reachable (200) | usable-with-caveat | Keep as revision aid. | CLF |
| 41 | AWS Official 20-question set | [explore.skillbuilder.aws/learn/courses/14050/exam-prep-official-questi…](https://explore.skillbuilder.aws/learn/courses/14050/exam-prep-official-question-set-aws-certified-cloud-practitioner-clf-c02-english) | Practice exam | Free | CLF-C02 | Redirect (200) | usable-with-caveat | Redirects to the current question set; update the stored URL. | CLF |
| 42 | Skill Builder | [explore.skillbuilder.aws/learn/course/external/view/elearning/14637/aw…](https://explore.skillbuilder.aws/learn/course/external/view/elearning/14637/aws-certified-cloud-practitioner-official-practice-exam-clf-c02-english) | Practice exam | Paid | CLF-C02 | Broken (soft 404) | outdated | Soft 404. Do not republish. | CLF |
| 43 | Practice Exams Course | [www.udemy.com/course/aws-certified-cloud-practitioner-practice-exams-c…](https://www.udemy.com/course/aws-certified-cloud-practitioner-practice-exams-c/) | Practice exam | Paid | CLF-C02 | Unchecked (403) | usable-with-caveat | Keep; 403 to automated checks. | CLF |
| 44 | whizlabs.com | [www.whizlabs.com/aws-certified-cloud-practitioner/](https://www.whizlabs.com/aws-certified-cloud-practitioner/) | Practice exam | Paid | CLF-C02 | Reachable (200) | usable-with-caveat | Keep; listed without an author endorsement. | CLF |
| 45 | AWS Cloud Quest: Cloud Practitioner | [explore.skillbuilder.aws/learn/course/internal/view/elearning/11458/aw…](https://explore.skillbuilder.aws/learn/course/internal/view/elearning/11458/aws-cloud-quest-cloud-practitioner) | Hands-on platform | Free (tier varies) | CLF-C02 | Broken (soft 404) | outdated | Soft 404. Do not republish. | CLF |
| 46 | SkillBuilder ExamPrep Course | [explore.skillbuilder.aws/learn/course/external/view/elearning/16434/ex…](https://explore.skillbuilder.aws/learn/course/external/view/elearning/16434/exam-prep-standard-course-aws-certified-cloud-practitioner-clf-c02-english) | Official AWS training | Free | CLF-C02 | Redirect (200) | usable-with-caveat | Redirects to the exam-prep category; update the stored URL. | CLF |
| 47 | CLF-C02 notes by u/cgreciano | [psychedelic-cuticle-e7b.notion.site/AWS-Cloud-Practitioner-CLF-C02-1cb…](https://psychedelic-cuticle-e7b.notion.site/AWS-Cloud-Practitioner-CLF-C02-1cb86c7395e78094a7cfff1bcec54c81) | Community notes | Free | CLF-C02 | Reachable (200) | usable-with-caveat | Keep as a supplement. | CLF |
| 48 | his website | [www.christiangreciano.com/](https://www.christiangreciano.com/) | Community notes | Free | CLF-C02 | Reachable (200) | usable-with-caveat | Keep as a supplement. | CLF |
| 49 | AWS Solutions Architect Associate | [aws.amazon.com/certification/certified-solutions-architect-associate/](https://aws.amazon.com/certification/certified-solutions-architect-associate/) | Official AWS exam page | Free | SAA-C03 | Reachable (200) | current | Keep. | SAA |
| 50 | SAA-C03 Exam Guide (PDF) | [d1.awsstatic.com/training-and-certification/docs-sa-assoc/AWS-Certifie…](https://d1.awsstatic.com/training-and-certification/docs-sa-assoc/AWS-Certified-Solutions-Architect-Associate_Exam-Guide.pdf) | Official AWS exam guide | Free | SAA-C03 | Reachable (200) | usable-with-caveat | Keep; prefer the live docs guide. | SAA |
| 51 | Search Skill Builder for SAA | [skillbuilder.aws/search?page=1&examCertificationName=AWS+Certified+Sol…](https://skillbuilder.aws/search?page=1&examCertificationName=AWS+Certified+Solutions+Architect+-+Associate&price=free&category=learning_plan) | Official AWS training | Free | SAA-C03 | Reachable (200) | usable-with-caveat | Search URL is unstable; keep only with a caveat. | SAA |
| 52 | Watch on YouTube | [youtu.be/c3Cn4xYfxJY](https://youtu.be/c3Cn4xYfxJY) | Video course | Free | SAA-C03 | Redirect (200) | usable-with-caveat | Keep. | SAA |
| 53 | Udemy Course | [www.udemy.com/course/aws-certified-solutions-architect-associate-hands…](https://www.udemy.com/course/aws-certified-solutions-architect-associate-hands-on/) | Video course | Paid | SAA-C03 | Unchecked (403) | usable-with-caveat | Keep; 403 to automated checks. | SAA |
| 54 | QA SAA Course | [platform.qa.com/learning-paths/aws-solutions-architect-associate-saa-c…](https://platform.qa.com/learning-paths/aws-solutions-architect-associate-saa-c03-certification-preparation-for-aws-1-7446/) | Video course | Paid | SAA-C03 | Reachable (200) | usable-with-caveat | Keep. | SAA |
| 55 | learn.cantrill.io | [learn.cantrill.io/](https://learn.cantrill.io/) | Video course | Paid | Multiple | Reachable (200) | usable-with-caveat | Keep. | SAA, DVA, SOA, SAP, DOP, SCS, ANS |
| 56 | AWS Whitepapers | [aws.amazon.com/whitepapers/](https://aws.amazon.com/whitepapers/) | Official AWS reading | Free | Multiple | Reachable (200) | current | Keep. | SAA, SAP, DOP |
| 57 | TutorialsDojo Cheat Sheets | [tutorialsdojo.com/aws-cheat-sheets/](https://tutorialsdojo.com/aws-cheat-sheets/) | Community revision notes | Free | SAA-C03 / SOA-C03 | Reachable (200) | usable-with-caveat | Keep as revision aid. | SAA, SOA |
| 58 | Neil Davis — Digital Cloud Cheat Sheets | [digitalcloud.training/category/aws-cheat-sheets/aws-solutions-architec…](https://digitalcloud.training/category/aws-cheat-sheets/aws-solutions-architect-associate/) | Community revision notes | Free | SAA-C03 | Reachable (200) | usable-with-caveat | Keep as revision aid. | SAA |
| 59 | AWS Official Practice Questions — 20 free questions | [skillbuilder.aws/search?page=1&examCertificationName=AWS+Certified+Sol…](https://skillbuilder.aws/search?page=1&examCertificationName=AWS+Certified+Solutions+Architect+-+Associate&price=free&searchText=%22official+practice+question+set%22) | Practice exam | Free | SAA-C03 | Reachable (200) | usable-with-caveat | Search URL is unstable; keep only with a caveat. | SAA |
| 60 | Skill Builder | [skillbuilder.aws/search?page=1&examCertificationName=AWS+Certified+Sol…](https://skillbuilder.aws/search?page=1&examCertificationName=AWS+Certified+Solutions+Architect+-+Associate&price=subscription_needed&searchText=%22official+practice+exam%22) | Practice exam | Subscription | SAA-C03 | Reachable (200) | usable-with-caveat | Search URL is unstable; keep only with a caveat. | SAA |
| 61 | tutorialsdojo.com | [tutorialsdojo.com](https://tutorialsdojo.com) | Practice exam portal | Paid | Multiple | Reachable (200) | usable-with-caveat | Keep; prefer a direct question-bank link. | SAA, DVA, SOA, SAP, DOP, AIP, SCS, ANS |
| 62 | whizlabs.com | [www.whizlabs.com/aws-solutions-architect-associate/](https://www.whizlabs.com/aws-solutions-architect-associate/) | Practice exam | Paid | SAA-C03 | Reachable (200) | usable-with-caveat | Keep; not endorsed by the author. | SAA |
| 63 | AWS Builder Labs | [aws.amazon.com/training/digital/aws-builder-labs/](https://aws.amazon.com/training/digital/aws-builder-labs/) | Hands-on platform | Free + paid | Multiple | Redirect (200) | current | Redirects to immersive learning; update the label and URL. | SAA, DVA, DEA, MLA, SOA, SCS, ANS |
| 64 | AWS Developer Associate | [aws.amazon.com/certification/certified-developer-associate/](https://aws.amazon.com/certification/certified-developer-associate/) | Official AWS exam page | Free | DVA-C03 | Reachable (200) | current | Keep; the page now serves DVA-C03. | DVA |
| 65 | DVA-C02 Exam Guide (PDF) | [d1.awsstatic.com/training-and-certification/docs-dev-associate/AWS-Cer…](https://d1.awsstatic.com/training-and-certification/docs-dev-associate/AWS-Certified-Developer-Associate_Exam-Guide.pdf) | Official AWS exam guide | Free | DVA-C02 | Reachable (200) | outdated | Historical DVA-C02 PDF; keep only on the archive page. | DVA |
| 66 | Developer Learning Plan | [skillbuilder.aws/learning-plan/2MB11RS27E/developer-learning-plan-incl…](https://skillbuilder.aws/learning-plan/2MB11RS27E/developer-learning-plan-includes-labs/BT3ARXRZY3) | Official AWS training | Free + paid | DVA-C02 | Reachable (200) | outdated | DVA-C02-era plan; verify any current replacement by name. | DVA |
| 67 | Exam Prep Plan DVA-C02 | [skillbuilder.aws/learning-plan/ZWHYYQBTUK/exam-prep-plan-aws-certified…](https://skillbuilder.aws/learning-plan/ZWHYYQBTUK/exam-prep-plan-aws-certified-developer--associate-dvac02--english/NG34SRVV2G) | Official AWS training | Free + paid | DVA-C02 | Reachable (200) | outdated | DVA-C02-era plan; verify any current replacement by name. | DVA |
| 68 | Watch on YouTube | [youtu.be/TTcyhhH2FWE](https://youtu.be/TTcyhhH2FWE) | Video course | Free | DVA-C02 | Redirect (200) | outdated | DVA-C02-era course; historical only. | DVA |
| 69 | Udemy Course | [www.udemy.com/course/aws-certified-developer-associate-exam-training/](https://www.udemy.com/course/aws-certified-developer-associate-exam-training/) | Video course | Paid | DVA-C02 | Unchecked (403) | outdated | DVA-C02-era; 403 to automated checks. | DVA |
| 70 | QA DVA Course | [platform.qa.com/learning-paths/aws-developer-associate-dva-c02-certifi…](https://platform.qa.com/learning-paths/aws-developer-associate-dva-c02-certification-preparation-1-9403/) | Video course | Paid | DVA-C02 | Reachable (200) | outdated | DVA-C02-era path; historical only. | DVA |
| 71 | AWS Official Practice Questions — 20 questions | [skillbuilder.aws/search?page=1&examCertificationName=AWS+Certified+Dev…](https://skillbuilder.aws/search?page=1&examCertificationName=AWS+Certified+Developer+-+Associate&price=free&searchText=%22official+practice+question+set%22) | Practice exam | Free | DVA-C02 | Reachable (200) | outdated | Search URL; DVA-C02-era. | DVA |
| 72 | Practice Exams Course | [www.udemy.com/course/aws-developer-associate-practice-exams/](https://www.udemy.com/course/aws-developer-associate-practice-exams/) | Practice exam | Paid | DVA-C02 | Unchecked (403) | outdated | DVA-C02-era; 403 to automated checks. | DVA |
| 73 | whizlabs.com | [www.whizlabs.com/aws-developer-associate/](https://www.whizlabs.com/aws-developer-associate/) | Practice exam | Paid | DVA-C02 | Reachable (200) | outdated | DVA-C02-era. | DVA |
| 74 | QA Platform | [cloudacademy.com/learning-paths/aws-developer-associate-dva-c02-certif…](https://cloudacademy.com/learning-paths/aws-developer-associate-dva-c02-certification-preparation-1-9403/) | Video course | Paid | DVA-C02 | Redirect (200) | outdated | Redirects to QA; DVA-C02-era. | DVA |
| 75 | AWS Data Engineer Associate | [aws.amazon.com/certification/certified-data-engineer-associate/](https://aws.amazon.com/certification/certified-data-engineer-associate/) | Official AWS exam page | Free | DEA-C01 | Reachable (200) | current | Keep. | DEA |
| 76 | official exam guide | [docs.aws.amazon.com/aws-certification/latest/examguides/data-engineer-…](https://docs.aws.amazon.com/aws-certification/latest/examguides/data-engineer-associate-01.html) | Official AWS exam guide | Free | DEA-C01 | Redirect (200) | outdated | Redirects to the guide index, not the guide. Use the full guide URL. | DEA |
| 77 | Skill Builder | [explore.skillbuilder.aws/learn/course/internal/view/elearning/18437/fu…](https://explore.skillbuilder.aws/learn/course/internal/view/elearning/18437/fundamentals-of-analytics-on-aws-part-1) | Official AWS training | Free | DEA-C01 | Broken (soft 404) | outdated | Soft 404. Do not republish. | DEA |
| 78 | Skill Builder | [explore.skillbuilder.aws/learn/course/internal/view/elearning/18440/fu…](https://explore.skillbuilder.aws/learn/course/internal/view/elearning/18440/fundamentals-of-analytics-on-aws-part-2) | Official AWS training | Free | DEA-C01 | Broken (soft 404) | outdated | Soft 404. Do not republish. | DEA |
| 79 | QA Learn DEA course | [platform.qa.com/learning-paths/aws-certified-data-engineer-associate-d…](https://platform.qa.com/learning-paths/aws-certified-data-engineer-associate-dea-c01-certification-preparation-for-aws-1-12529/) | Video course | Paid | DEA-C01 | Reachable (200) | usable-with-caveat | Keep. | DEA |
| 80 | Exam Prep Standard Course | [explore.skillbuilder.aws/learn/course/internal/view/elearning/18546/ex…](https://explore.skillbuilder.aws/learn/course/internal/view/elearning/18546/exam-prep-standard-course-aws-certified-data-engineer-associate-dea-c01) | Official AWS training | Free | DEA-C01 | Broken (soft 404) | outdated | Soft 404. Do not republish. | DEA |
| 81 | Exam Prep Enhanced Course | [explore.skillbuilder.aws/learn/course/external/view/elearning/18603/ex…](https://explore.skillbuilder.aws/learn/course/external/view/elearning/18603/exam-prep-enhanced-course-aws-certified-data-engineer-associate-dea-c01-english) | Official AWS training | Subscription | DEA-C01 | Redirect (200) | usable-with-caveat | Redirects to the exam-prep category; update the stored URL. | DEA |
| 82 | Official Practice Question Set | [explore.skillbuilder.aws/learn/course/external/view/elearning/16985/aw…](https://explore.skillbuilder.aws/learn/course/external/view/elearning/16985/aws-certified-data-engineer-associate-official-practice-question-set-dea-c01-english) | Practice exam | Free | DEA-C01 | Broken (soft 404) | outdated | Soft 404. Do not republish. | DEA |
| 83 | TutorialsDojo Sampler | [portal.tutorialsdojo.com/courses/free-aws-certified-data-engineer-asso…](https://portal.tutorialsdojo.com/courses/free-aws-certified-data-engineer-associate-practice-exam-sampler/) | Practice exam | Free | DEA-C01 | Reachable (200) | usable-with-caveat | Keep. | DEA |
| 84 | Official Pretest | [explore.skillbuilder.aws/learn/course/external/view/elearning/18609/ex…](https://explore.skillbuilder.aws/learn/course/external/view/elearning/18609/exam-prep-official-pretest-aws-certified-data-engineer-associate-dea-c01-english) | Practice exam | Subscription | DEA-C01 | Broken (soft 404) | outdated | Soft 404. Do not republish. | DEA |
| 85 | TutorialsDojo DEA-C01 | [portal.tutorialsdojo.com/courses/aws-certified-data-engineer-associate…](https://portal.tutorialsdojo.com/courses/aws-certified-data-engineer-associate-practice-exam-dea-c01/) | Practice exam | Paid | DEA-C01 | Reachable (200) | usable-with-caveat | Keep. | DEA |
| 86 | Udemy | [www.udemy.com/course/aws-certified-data-engineer-associate-practice-ex…](https://www.udemy.com/course/aws-certified-data-engineer-associate-practice-exams-dea) | Practice exam | Paid | DEA-C01 | Unchecked (403) | usable-with-caveat | Keep; 403 to automated checks. | DEA |
| 87 | Udemy | [www.udemy.com/course/practice-exams-aws-certified-data-engineer-associ…](https://www.udemy.com/course/practice-exams-aws-certified-data-engineer-associate/) | Practice exam | Paid | DEA-C01 | Unchecked (403) | unverified | Community-contributed; 403 to checks. Do not present as endorsed. | DEA |
| 88 | Udemy | [www.udemy.com/course/aws-certified-data-engineer-associate-dea-c01-exa…](https://www.udemy.com/course/aws-certified-data-engineer-associate-dea-c01-exams/) | Practice exam | Paid | DEA-C01 | Unchecked (403) | unverified | Community-contributed; 403 to checks. Do not present as endorsed. | DEA |
| 89 | Passed DEA with 1 year of experience | [www.reddit.com/r/AWSCertifications/comments/1gghtrn/pass_aws_certified…](https://www.reddit.com/r/AWSCertifications/comments/1gghtrn/pass_aws_certified_data_engineer_with_1_year_of/) | Community experience | Free | DEA-C01 | Reachable (200) | outdated | 2024 pass report; historical context only. | DEA |
| 90 | Passed DEA-C01 — no data engineering background | [www.reddit.com/r/AWSCertifications/comments/1f79sf5/passed_the_deac01_…](https://www.reddit.com/r/AWSCertifications/comments/1f79sf5/passed_the_deac01_exam_no/) | Community experience | Free | DEA-C01 | Reachable (200) | outdated | 2024 pass report; historical context only. | DEA |
| 91 | Passed DEA Associate — today! | [www.reddit.com/r/AWSCertifications/comments/1ehpcga/passed_aws_certifi…](https://www.reddit.com/r/AWSCertifications/comments/1ehpcga/passed_aws_certified_data_engineer_associate_today/) | Community experience | Free | DEA-C01 | Reachable (200) | outdated | 2024 pass report; historical context only. | DEA |
| 92 | Data Engineering certification checked and done | [www.reddit.com/r/AWSCertifications/comments/1eemr38/aws_data_engineeri…](https://www.reddit.com/r/AWSCertifications/comments/1eemr38/aws_data_engineering_certification_checked_and/) | Community experience | Free | DEA-C01 | Reachable (200) | outdated | 2024 pass report; historical context only. | DEA |
| 93 | Passed Data Engineer Associate | [www.reddit.com/r/AWSCertifications/comments/1bktd5j/passed_data_engine…](https://www.reddit.com/r/AWSCertifications/comments/1bktd5j/passed_data_engineer_associate/) | Community experience | Free | DEA-C01 | Reachable (200) | outdated | 2024 pass report; historical context only. | DEA |
| 94 | Beta vs GA exam comparison | [www.reddit.com/r/AWSCertifications/s/3abPsy4q0s](https://www.reddit.com/r/AWSCertifications/s/3abPsy4q0s) | Community experience | Free | DEA-C01 | Redirect (200) | unverified | Short link resolves to a comment; keep as anecdote, not scope. | DEA |
| 95 | Scored 930 in DEA — tier list and tips | [medium.com/@MichaelCCC/how-i-scored-930-in-aws-data-engineer-associate…](https://medium.com/@MichaelCCC/how-i-scored-930-in-aws-data-engineer-associate-certification-dea-c01-ad5f2c50f727) | Community experience | Free | DEA-C01 | Unchecked (403) | unverified | Medium article; 403 to checks, anecdotal. | DEA |
| 96 | AWS ML Engineer Associate | [aws.amazon.com/certification/certified-machine-learning-engineer-assoc…](https://aws.amazon.com/certification/certified-machine-learning-engineer-associate/) | Official AWS exam page | Free | MLA-C02 | Reachable (200) | current | Keep. | MLA |
| 97 | Read the official AWS Training & Certification blog post announcing MLA-C02 | [aws.amazon.com/blogs/training-and-certification/](https://aws.amazon.com/blogs/training-and-certification/) | Official AWS blog index | Free | MLA-C02 | Reachable (200) | usable-with-caveat | Root blog, not the specific announcement. Replace with a targeted post only if sourced. | MLA |
| 98 | official exam guide | [d1.awsstatic.com/training-and-certification/docs-machine-learning-engi…](https://d1.awsstatic.com/training-and-certification/docs-machine-learning-engineer-associate/AWS-Certified-Machine-Learning-Engineer-Associate_Exam-Guide.pdf) | Official AWS exam guide | Free | MLA-C01 | Reachable (200) | outdated | MLA-C01-era PDF; historical only. | MLA |
| 99 | QA MLA Course | [platform.qa.com/learning-paths/aws-certified-machine-learning-engineer…](https://platform.qa.com/learning-paths/aws-certified-machine-learning-engineer-associate-mla-c01-certification-preparation-14842/) | Video course | Paid | MLA-C01 | Reachable (200) | outdated | MLA-C01-era. | MLA |
| 100 | Skill Builder search for MLA | [skillbuilder.aws/search?page=1&examCertificationName=AWS+Certified+Mac…](https://skillbuilder.aws/search?page=1&examCertificationName=AWS+Certified+Machine+Learning+Engineer+-+Associate&category=learning_plan) | Official AWS training | Free + paid | MLA-C01 | Reachable (200) | outdated | Search URL; MLA-C01-era. | MLA |
| 101 | Skill Builder | [skillbuilder.aws/search?page=1&examCertificationName=AWS+Certified+Mac…](https://skillbuilder.aws/search?page=1&examCertificationName=AWS+Certified+Machine+Learning+Engineer+-+Associate&price=free&searchText=%22practice+question%22) | Practice exam | Free | MLA-C01 | Reachable (200) | outdated | Search URL; MLA-C01-era. | MLA |
| 102 | Skill Builder | [skillbuilder.aws/search?page=1&examCertificationName=AWS+Certified+Mac…](https://skillbuilder.aws/search?page=1&examCertificationName=AWS+Certified+Machine+Learning+Engineer+-+Associate&searchText=%22pretest%22&price=subscription_needed) | Practice exam | Subscription | MLA-C01 | Reachable (200) | outdated | Search URL; MLA-C01-era. | MLA |
| 103 | TutorialsDojo Sampler | [portal.tutorialsdojo.com/courses/free-aws-certified-machine-learning-e…](https://portal.tutorialsdojo.com/courses/free-aws-certified-machine-learning-engineer-associate-practice-exams-mla-c01-sampler/) | Practice exam | Free | MLA-C01 | Reachable (200) | outdated | MLA-C01 sampler. | MLA |
| 104 | TutorialsDojo MLA | [portal.tutorialsdojo.com/courses/aws-certified-machine-learning-engine…](https://portal.tutorialsdojo.com/courses/aws-certified-machine-learning-engineer-associate-practice-exams-mla-c01-2024/) | Practice exam | Paid | MLA-C01 | Redirect (200) | superseded | Redirects to MLA-C02 practice exams; version changed. | MLA |
| 105 | Amazon | [a.co/d/3Q9fBN0](https://a.co/d/3Q9fBN0) | Book | Paid | MLA-C01 | Broken (404) | outdated | 404. Do not republish without a stable ISBN/publisher link. | MLA |
| 106 | O'Reilly | [www.oreilly.com/library/view/aws-certified-machine/9781394319954/](https://www.oreilly.com/library/view/aws-certified-machine/9781394319954/) | Book | Paid | MLA-C01 | Reachable (200) | outdated | MLA-C01 edition; historical only. | MLA |
| 107 | Community Notes | [psychedelic-cuticle-e7d.notion.site/AWS-Machine-Learning-Engineer-Asso…](https://psychedelic-cuticle-e7d.notion.site/AWS-Machine-Learning-Engineer-Associate-MLA-C01-19686c7395e780e1bab0eac37d0401a0) | Community notes | Free | MLA-C01 | Reachable (200) | outdated | MLA-C01 notes; historical supplement. | MLA |
| 108 | AWS Well-Architected — Machine Learning Lens | [docs.aws.amazon.com/wellarchitected/latest/machine-learning-lens/](https://docs.aws.amazon.com/wellarchitected/latest/machine-learning-lens/) | Official AWS reading | Free | General AWS / ML | Reachable (200) | current | Keep as architecture background. | MLA |
| 109 | new question types | [www.reddit.com/r/AWSCertifications/comments/1ea16sa/new_question_types…](https://www.reddit.com/r/AWSCertifications/comments/1ea16sa/new_question_types_for_new_exams/) | Community notes | Free | MLA / general | Reachable (200) | unverified | Anecdotal question-type report; keep as context only. | MLA |
| 110 | Passed AWS Certified Machine Learning Engineer | [www.reddit.com/r/AWSCertifications/comments/1f9tj4y/passed_aws_certifi…](https://www.reddit.com/r/AWSCertifications/comments/1f9tj4y/passed_aws_certified_machine_learning_engineer/) | Community experience | Free | MLA-C01 | Reachable (200) | outdated | MLA-C01 pass report; historical. | MLA |
| 111 | ME1-C01 Beta exam experience | [www.reddit.com/r/AWSCertifications/comments/1f2j5vo/me1c01_aws_certifi…](https://www.reddit.com/r/AWSCertifications/comments/1f2j5vo/me1c01_aws_certified_machine_learning_engineer/) | Community experience | Free | MLA-C01 | Reachable (200) | outdated | ME1-C01 beta report; historical. | MLA |
| 112 | Passed my very first AWS certification (MLA) | [www.reddit.com/r/AWSCertifications/comments/1ff2azm/passed_my_very_fir…](https://www.reddit.com/r/AWSCertifications/comments/1ff2azm/passed_my_very_first_aws_certification/) | Community experience | Free | MLA-C01 | Reachable (200) | outdated | MLA-C01 pass report; historical. | MLA |
| 113 | DEA vs MLA discussion | [www.reddit.com/r/AWSCertifications/comments/1fctpy2/aws_data_engineeri…](https://www.reddit.com/r/AWSCertifications/comments/1fctpy2/aws_data_engineering_associate_vs_machine/) | Community experience | Free | MLA-C01 | Reachable (200) | outdated | MLA-C01-era comparison; historical. | MLA |
| 114 | AWS CloudOps Engineer Associate | [aws.amazon.com/certification/certified-sysops-admin-associate/](https://aws.amazon.com/certification/certified-sysops-admin-associate/) | Official AWS exam page | Free | SOA-C02 / SOA-C03 | Reachable (200) | usable-with-caveat | Alias page; use the CloudOps Engineer page for current booking. | SOA |
| 115 | SOA-C02 Exam Guide (PDF) | [d1.awsstatic.com/training-and-certification/docs-sysops-associate/AWS-…](https://d1.awsstatic.com/training-and-certification/docs-sysops-associate/AWS-Certified-SysOps-Administrator-Associate_Exam-Guide.pdf) | Official AWS exam guide | Free | SOA-C02 | Reachable (200) | outdated | SOA-C02 retired; historical only. | SOA |
| 116 | Search Skill Builder for SOA | [skillbuilder.aws/search?page=1&examCertificationName=AWS+Certified+Sys…](https://skillbuilder.aws/search?page=1&examCertificationName=AWS+Certified+SysOps+Administrator+-+Associate&price=free&category=learning_plan) | Official AWS training | Free | SOA-C02 | Reachable (200) | outdated | Search URL for the old exam name. | SOA |
| 117 | Watch on YouTube | [youtu.be/QN574SUEP2I](https://youtu.be/QN574SUEP2I) | Video course | Free | SOA-C02 | Redirect (200) | outdated | SOA-C02-era. | SOA |
| 118 | Digital Cloud Training | [www.udemy.com/course/aws-certified-sysops-administrator-associate-hand…](https://www.udemy.com/course/aws-certified-sysops-administrator-associate-hands-on/) | Video course | Paid | SOA-C02 | Unchecked (403) | outdated | Old SysOps branding; 403 to checks. | SOA |
| 119 | QA SOA Course | [platform.qa.com/learning-paths/sysops-administrator-associate-soa-c02-…](https://platform.qa.com/learning-paths/sysops-administrator-associate-soa-c02-certification-preparation-for-aws-1-7445/) | Video course | Paid | SOA-C02 | Reachable (200) | outdated | SOA-C02-era path. | SOA |
| 120 | AWS CLI User Guide | [docs.aws.amazon.com/cli/latest/userguide/](https://docs.aws.amazon.com/cli/latest/userguide/) | Official AWS reading | Free | SOA-C03 / general | Reachable (200) | current | Keep. | SOA |
| 121 | Neil Davis — Digital Cloud Cheat Sheets | [digitalcloud.training/category/aws-cheat-sheets/aws-sysops-administrat…](https://digitalcloud.training/category/aws-cheat-sheets/aws-sysops-administrator-associate/) | Community revision notes | Free | SOA-C02 | Redirect (200) | superseded | Redirects to the CloudOps cheat-sheet category; update the label. | SOA |
| 122 | AWS Official Practice Questions — 20 free questions | [skillbuilder.aws/search?page=1&examCertificationName=AWS+Certified+Sys…](https://skillbuilder.aws/search?page=1&examCertificationName=AWS+Certified+SysOps+Administrator+-+Associate&price=free&searchText=%22official+practice+question+set%22) | Practice exam | Free | SOA-C02 | Reachable (200) | outdated | Search URL for the old exam name. | SOA |
| 123 | Skill Builder | [skillbuilder.aws/search?page=1&examCertificationName=AWS+Certified+Sys…](https://skillbuilder.aws/search?page=1&examCertificationName=AWS+Certified+SysOps+Administrator+-+Associate&price=subscription_needed&searchText=%22official+practice+exam%22) | Practice exam | Subscription | SOA-C02 | Reachable (200) | outdated | Search URL for the old exam name. | SOA |
| 124 | whizlabs.com | [www.whizlabs.com/aws-sysops-administrator-associate/](https://www.whizlabs.com/aws-sysops-administrator-associate/) | Practice exam | Paid | SOA-C02 | Reachable (200) | outdated | Old SysOps branding. | SOA |
| 125 | AWS Solutions Architect Professional | [aws.amazon.com/certification/certified-solutions-architect-professiona…](https://aws.amazon.com/certification/certified-solutions-architect-professional/) | Official AWS exam page | Free | SAP-C03 | Reachable (200) | current | Keep. | SAP |
| 126 | SAP-C02 Exam Guide (PDF) | [d1.awsstatic.com/training-and-certification/docs-sa-pro/AWS-Certified-…](https://d1.awsstatic.com/training-and-certification/docs-sa-pro/AWS-Certified-Solutions-Architect-Professional_Exam-Guide.pdf) | Official AWS exam guide | Free | SAP-C02 | Reachable (200) | outdated | SAP-C02 retired; historical only. | SAP |
| 127 | r/AWSCertifications SAP-C02 | [www.reddit.com/r/AWSCertifications/search/?q=SAP-C02&restrict_sr=1](https://www.reddit.com/r/AWSCertifications/search/?q=SAP-C02&restrict_sr=1) | Community search link | Free | SAP-C02 | Reachable (200) | outdated | Search link for the retired version; do not present as current. | SAP |
| 128 | Search Skill Builder for SAP | [skillbuilder.aws/search?page=1&examCertificationName=AWS+Certified+Sol…](https://skillbuilder.aws/search?page=1&examCertificationName=AWS+Certified+Solutions+Architect+-+Professional&price=free&category=learning_plan) | Official AWS training | Free | SAP-C02 | Reachable (200) | outdated | Search URL; SAP-C02-era. | SAP |
| 129 | Watch on YouTube | [youtu.be/hyEw7dQ9-JE](https://youtu.be/hyEw7dQ9-JE) | Video course | Free | SAP-C02 | Redirect (200) | outdated | SAP-C02-era. | SAP |
| 130 | Udemy Course | [www.udemy.com/course/aws-certified-solutions-architect-professional/](https://www.udemy.com/course/aws-certified-solutions-architect-professional/) | Video course | Paid | SAP-C02 | Unchecked (403) | outdated | SAP-C02-era; 403 to checks. | SAP |
| 131 | QA SAP Course | [platform.qa.com/learning-paths/aws-certified-solutions-architect-profe…](https://platform.qa.com/learning-paths/aws-certified-solutions-architect-professional-sap-c02-certification-preparation/) | Video course | Paid | SAP-C02 | Reachable (200) | outdated | SAP-C02-era path. | SAP |
| 132 | Skill Builder | [skillbuilder.aws/](https://skillbuilder.aws/) | Official AWS training | Free + paid | Multiple | Reachable (200) | current | Keep as the platform entry point. | SAP, AIP, SCS |
| 133 | AWS Migration Hub | [aws.amazon.com/migration-hub/](https://aws.amazon.com/migration-hub/) | Official AWS reading | Free | SAP-C02 | Redirect (200) | usable-with-caveat | Redirects to AWS Transform; update the label. | SAP |
| 134 | AWS Networking & Content Delivery blog | [aws.amazon.com/blogs/networking-and-content-delivery/](https://aws.amazon.com/blogs/networking-and-content-delivery/) | Official AWS reading | Free | SAP / general | Reachable (200) | current | Keep. | SAP |
| 135 | Skill Builder | [skillbuilder.aws/search?page=1&examCertificationName=AWS+Certified+Sol…](https://skillbuilder.aws/search?page=1&examCertificationName=AWS+Certified+Solutions+Architect+-+Professional&price=subscription_needed&searchText=%22official+practice+exam%22) | Practice exam | Subscription | SAP-C02 | Reachable (200) | outdated | Search URL; SAP-C02-era. | SAP |
| 136 | QA Platform | [platform.qa.com/](https://platform.qa.com/) | Video course portal | Paid | Multiple | Broken (login wall) | unverified | Redirects to a login page; not a usable resource link. | SAP, SCS, ANS |
| 137 | AWS DevOps Engineer Professional | [aws.amazon.com/certification/certified-devops-engineer-professional/](https://aws.amazon.com/certification/certified-devops-engineer-professional/) | Official AWS exam page | Free | DOP-C02 | Reachable (200) | current | Keep. | DOP |
| 138 | DOP-C02 Exam Guide (PDF) | [d1.awsstatic.com/training-and-certification/docs-devops-pro/AWS-Certif…](https://d1.awsstatic.com/training-and-certification/docs-devops-pro/AWS-Certified-DevOps-Engineer-Professional_Exam-Guide.pdf) | Official AWS exam guide | Free | DOP-C02 | Reachable (200) | usable-with-caveat | Keep; prefer the live docs guide. | DOP |
| 139 | Search Skill Builder for DOP | [skillbuilder.aws/search?page=1&examCertificationName=AWS+Certified+Dev…](https://skillbuilder.aws/search?page=1&examCertificationName=AWS+Certified+DevOps+Engineer+-+Professional&price=free&category=learning_plan) | Official AWS training | Free | DOP-C02 | Reachable (200) | usable-with-caveat | Search URL is unstable. | DOP |
| 140 | QA Platform | [platform.qa.com/learning-paths/aws-devops-engineer-professional-dop-c0…](https://platform.qa.com/learning-paths/aws-devops-engineer-professional-dop-c02-certification-preparation-for-aws-4694/) | Video course | Paid | DOP-C02 | Reachable (200) | usable-with-caveat | Keep. | DOP |
| 141 | CodeCommit | [aws.amazon.com/codecommit/](https://aws.amazon.com/codecommit/) | Official AWS service reference | Free | DOP-C02 | Reachable (200) | current | Keep as a service reference. | DOP |
| 142 | CodeBuild | [aws.amazon.com/codebuild/](https://aws.amazon.com/codebuild/) | Official AWS service reference | Free | DOP-C02 | Reachable (200) | current | Keep as a service reference. | DOP |
| 143 | CodeDeploy | [aws.amazon.com/codedeploy/](https://aws.amazon.com/codedeploy/) | Official AWS service reference | Free | DOP-C02 | Reachable (200) | current | Keep as a service reference. | DOP |
| 144 | CodePipeline | [aws.amazon.com/codepipeline/](https://aws.amazon.com/codepipeline/) | Official AWS service reference | Free | DOP-C02 | Reachable (200) | current | Keep as a service reference. | DOP |
| 145 | CloudFormation | [aws.amazon.com/cloudformation/](https://aws.amazon.com/cloudformation/) | Official AWS service reference | Free | DOP-C02 | Reachable (200) | current | Keep as a service reference. | DOP |
| 146 | Elastic Beanstalk | [aws.amazon.com/elasticbeanstalk/](https://aws.amazon.com/elasticbeanstalk/) | Official AWS service reference | Free | DOP-C02 | Reachable (200) | current | Keep as a service reference. | DOP |
| 147 | CloudWatch | [aws.amazon.com/cloudwatch/](https://aws.amazon.com/cloudwatch/) | Official AWS service reference | Free | DOP-C02 | Reachable (200) | current | Keep as a service reference. | DOP |
| 148 | CloudTrail | [aws.amazon.com/cloudtrail/](https://aws.amazon.com/cloudtrail/) | Official AWS service reference | Free | DOP-C02 | Reachable (200) | current | Keep as a service reference. | DOP |
| 149 | AWS Config | [aws.amazon.com/config/](https://aws.amazon.com/config/) | Official AWS service reference | Free | DOP-C02 | Reachable (200) | current | Keep as a service reference. | DOP |
| 150 | Systems Manager | [aws.amazon.com/systems-manager/](https://aws.amazon.com/systems-manager/) | Official AWS service reference | Free | DOP-C02 | Reachable (200) | current | Keep as a service reference. | DOP |
| 151 | IAM | [aws.amazon.com/iam/](https://aws.amazon.com/iam/) | Official AWS service reference | Free | DOP-C02 | Reachable (200) | current | Keep as a service reference. | DOP |
| 152 | KMS | [aws.amazon.com/kms/](https://aws.amazon.com/kms/) | Official AWS service reference | Free | DOP-C02 | Reachable (200) | current | Keep as a service reference. | DOP |
| 153 | Secrets Manager | [aws.amazon.com/secrets-manager/](https://aws.amazon.com/secrets-manager/) | Official AWS service reference | Free | DOP-C02 | Reachable (200) | current | Keep as a service reference. | DOP |
| 154 | Skill Builder | [skillbuilder.aws/search?page=1&examCertificationName=AWS+Certified+Dev…](https://skillbuilder.aws/search?page=1&examCertificationName=AWS+Certified+DevOps+Engineer+-+Professional&price=subscription_needed&searchText=%22official+practice+exam%22) | Practice exam | Subscription | DOP-C02 | Reachable (200) | usable-with-caveat | Search URL is unstable. | DOP |
| 155 | Udemy Course | [www.udemy.com/course/aws-devops-engineer-professional-dop-c01/](https://www.udemy.com/course/aws-devops-engineer-professional-dop-c01/) | Video course | Paid | DOP-C01 | Unchecked (403) | outdated | DOP-C01 URL inside a DOP-C02 guide; 403 to checks. | DOP |
| 156 | AWS GenAI Developer Professional | [aws.amazon.com/certification/certified-generative-ai-developer-profess…](https://aws.amazon.com/certification/certified-generative-ai-developer-professional/) | Official AWS exam page | Free | AIP-C01 | Reachable (200) | current | Keep. | AIP |
| 157 | Official Exam Guide | [docs.aws.amazon.com/aip-exam-guide/latest/index.html](https://docs.aws.amazon.com/aip-exam-guide/latest/index.html) | Official AWS exam guide | Free | AIP-C01 | Broken (404) | outdated | 404. Superseded by the current ai-professional-01 guide. | AIP |
| 158 | Domain 1 Review | [skillbuilder.aws/review/domain1-aip](https://skillbuilder.aws/review/domain1-aip) | Official AWS training | Free | AIP-C01 | Reachable (200) | usable-with-caveat | Keep. | AIP |
| 159 | Domain 2 Review | [skillbuilder.aws/review/domain2-aip](https://skillbuilder.aws/review/domain2-aip) | Official AWS training | Free | AIP-C01 | Reachable (200) | usable-with-caveat | Keep. | AIP |
| 160 | Domain 3 Review | [skillbuilder.aws/review/domain3-aip](https://skillbuilder.aws/review/domain3-aip) | Official AWS training | Free | AIP-C01 | Reachable (200) | usable-with-caveat | Keep. | AIP |
| 161 | Domain 4 Review | [skillbuilder.aws/review/domain4-aip](https://skillbuilder.aws/review/domain4-aip) | Official AWS training | Free | AIP-C01 | Reachable (200) | usable-with-caveat | Keep. | AIP |
| 162 | Domain 5 Review | [skillbuilder.aws/review/domain5-aip](https://skillbuilder.aws/review/domain5-aip) | Official AWS training | Free | AIP-C01 | Reachable (200) | usable-with-caveat | Keep. | AIP |
| 163 | Udemy Course | [www.udemy.com/course/aws-certified-generative-ai-developer-professiona…](https://www.udemy.com/course/aws-certified-generative-ai-developer-professional/) | Video course | Paid | AIP-C01 | Unchecked (403) | usable-with-caveat | Keep; 403 to checks. | AIP |
| 164 | AWS Official Practice Questions — 20 free questions | [skillbuilder.aws/search?page=1&examCertificationName=AWS+Certified+Gen…](https://skillbuilder.aws/search?page=1&examCertificationName=AWS+Certified+Generative+AI+Developer+-+Professional&price=free&searchText=%22official+practice+question+set%22) | Practice exam | Free | AIP-C01 | Reachable (200) | usable-with-caveat | Search URL is unstable. | AIP |
| 165 | Udemy Course | [www.udemy.com/course/aws-certified-generative-ai-developer-pro-3-pract…](https://www.udemy.com/course/aws-certified-generative-ai-developer-pro-3-practice-exams/) | Practice exam | Paid | AIP-C01 | Unchecked (403) | usable-with-caveat | Keep; provider has a history of link churn. | AIP |
| 166 | AWS Security Specialty | [aws.amazon.com/certification/certified-security-specialty/](https://aws.amazon.com/certification/certified-security-specialty/) | Official AWS exam page | Free | SCS-C03 | Reachable (200) | current | Keep. | SCS |
| 167 | SCS-C02 Exam Guide (PDF) | [d1.awsstatic.com/training-and-certification/docs-security-spec/AWS-Cer…](https://d1.awsstatic.com/training-and-certification/docs-security-spec/AWS-Certified-Security-Specialty_Exam-Guide.pdf) | Official AWS exam guide | Free | SCS-C02 | Reachable (200) | outdated | SCS-C02 retired; historical only. | SCS |
| 168 | Search Skill Builder for SCS | [skillbuilder.aws/search?page=1&examCertificationName=AWS+Certified+Sec…](https://skillbuilder.aws/search?page=1&examCertificationName=AWS+Certified+Security+-+Specialty&price=free&category=learning_plan) | Official AWS training | Free | SCS-C02 | Reachable (200) | outdated | Search URL; SCS-C02-era. | SCS |
| 169 | Udemy | [www.udemy.com/course/aws-certified-security-specialty/](https://www.udemy.com/course/aws-certified-security-specialty/) | Video course | Paid | SCS-C03 | Unchecked (403) | outdated | 403 to checks; spot-check found old content. | SCS |
| 170 | AWS Security Blog | [aws.amazon.com/blogs/security/](https://aws.amazon.com/blogs/security/) | Official AWS reading | Free | SCS / security | Reachable (200) | current | Keep. | SCS |
| 171 | AWS Ramp-Up Guide: Security | [d1.awsstatic.com/training-and-certification/ramp-up-guides/Ramp-Up_Gui…](https://d1.awsstatic.com/training-and-certification/ramp-up-guides/Ramp-Up_Guide_Security.pdf) | Official AWS reading | Free | SCS / security | Unchecked (403) | usable-with-caveat | 403 to checks; verify in a browser. | SCS |
| 172 | IAM Deep Dive from re:Inforce 2022 | [www.youtube.com/watch?v=y7sBfR_iXfU](https://www.youtube.com/watch?v=y7sBfR_iXfU) | Video course | Free | SCS / security | Reachable (200) | usable-with-caveat | Older talk; keep as background. | SCS |
| 173 | IAM Policy Ninja | [www.youtube.com/watch?v=5e1gHjV9Vok](https://www.youtube.com/watch?v=5e1gHjV9Vok) | Video course | Free | SCS / security | Reachable (200) | usable-with-caveat | Older talk; keep as background. | SCS |
| 174 | whizlabs.com | [www.whizlabs.com/aws-certified-security-specialty/](https://www.whizlabs.com/aws-certified-security-specialty/) | Practice exam | Paid | SCS-C03 | Reachable (200) | usable-with-caveat | Keep; not personally endorsed by the author. | SCS |
| 175 | AWS Advanced Networking Specialty | [aws.amazon.com/certification/certified-advanced-networking-specialty/](https://aws.amazon.com/certification/certified-advanced-networking-specialty/) | Official AWS exam page | Free | ANS-C01 | Reachable (200) | current | Keep; exam retires 2026-12-31. | ANS |
| 176 | ANS-C01 Exam Guide (PDF) | [d1.awsstatic.com/training-and-certification/docs-advanced-networking/A…](https://d1.awsstatic.com/training-and-certification/docs-advanced-networking/AWS-Certified-Advanced-Networking-Specialty_Exam-Guide.pdf) | Official AWS exam guide | Free | ANS-C01 | Unchecked (403) | outdated | 403 to checks; exam is retiring. Treat as historical. | ANS |
| 177 | Search Skill Builder for ANS | [skillbuilder.aws/search?page=1&examCertificationName=AWS+Certified+Adv…](https://skillbuilder.aws/search?page=1&examCertificationName=AWS+Certified+Advanced+Networking+-+Specialty&price=free) | Official AWS training | Free | ANS-C01 | Reachable (200) | usable-with-caveat | Search URL is unstable. | ANS |
| 178 | Udemy | [www.udemy.com/course/aws-certified-advanced-networking-specialty/](https://www.udemy.com/course/aws-certified-advanced-networking-specialty/) | Video course | Paid | ANS-C01 | Unchecked (403) | usable-with-caveat | Keep; 403 to checks. | ANS |
| 179 | Building a Scalable and Secure Multi-VPC AWS Network Infrastructure | [docs.aws.amazon.com/whitepapers/latest/building-scalable-secure-multi-…](https://docs.aws.amazon.com/whitepapers/latest/building-scalable-secure-multi-vpc-network-infrastructure/welcome.html) | Official AWS reading | Free | ANS-C01 | Reachable (200) | current | Keep. | ANS |
| 180 | Amazon Virtual Private Cloud Connectivity Options | [docs.aws.amazon.com/whitepapers/latest/aws-vpc-connectivity-options/we…](https://docs.aws.amazon.com/whitepapers/latest/aws-vpc-connectivity-options/welcome.html) | Official AWS reading | Free | ANS-C01 | Reachable (200) | current | Keep. | ANS |
| 181 | High Performance Computing on AWS | [docs.aws.amazon.com/whitepapers/latest/high-performance-computing-on-a…](https://docs.aws.amazon.com/whitepapers/latest/high-performance-computing-on-aws/welcome.html) | Official AWS reading | Free | ANS-C01 | Broken (404) | outdated | 404. Do not republish. | ANS |
| 182 | AWS Official Practice Questions — 20 free questions on Skill Builder | [skillbuilder.aws/search?page=1&examCertificationName=AWS+Certified+Adv…](https://skillbuilder.aws/search?page=1&examCertificationName=AWS+Certified+Advanced+Networking+-+Specialty&price=free&searchText=%22official+practice+question+set%22) | Practice exam | Free | ANS-C01 | Reachable (200) | usable-with-caveat | Search URL is unstable. | ANS |

## Broken and soft-404 links

These are the links that fail even though some return HTTP 200. The exact redirect target is recorded.

| # | URL | Guides | Observed status | Exact behaviour | Recommendation |
| ---: | --- | --- | --- | --- | --- |
| 18 | [explore.skillbuilder.aws/learn/course/external/view/elearning/17904/bu…](https://explore.skillbuilder.aws/learn/course/external/view/elearning/17904/building-generative-ai-applications-using-amazon-bedrock-aws-digital-training) | AIF | Broken (soft 404) | HTTP 200 after redirect to a Skill Builder search URL with the not-found banner; the named course or plan no longer resolves. Final: `https://skillbuilder.aws/search?searchText=building-generative-ai-applications-using-amazon-bedrock-aws-digital-training…` | Soft 404. Do not republish; search Skill Builder by course name. |
| 21 | [docs.aws.amazon.com/wellarchitected/latest/generative-ai-on-aws/](https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-on-aws/) | AIF, AIP | Broken (404) | HTTP 404 at the recorded URL. Final: `https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-on-aws/` | 404. Do not republish; the V2 page already uses the Generative AI Lens. |
| 26 | [explore.skillbuilder.aws/learn/course/external/view/elearning/17623/aw…](https://explore.skillbuilder.aws/learn/course/external/view/elearning/17623/aws-cloud-quest-recertify-cloud-practitioner) | AIF | Broken (soft 404) | HTTP 200 after redirect to a Skill Builder search URL with the not-found banner; the named course or plan no longer resolves. Final: `https://skillbuilder.aws/search?searchText=aws-cloud-quest-recertify-cloud-practitioner&showRedirectNotFoundBanner=true` | Soft 404. Do not republish. |
| 31 | [explore.skillbuilder.aws/learn/course/external/view/elearning/134/aws-…](https://explore.skillbuilder.aws/learn/course/external/view/elearning/134/aws-cloud-practitioner-essentials) | CLF | Broken (soft 404) | HTTP 200 after redirect to a Skill Builder search URL with the not-found banner; the named course or plan no longer resolves. Final: `https://skillbuilder.aws/search?searchText=aws-cloud-practitioner-essentials&showRedirectNotFoundBanner=true` | Soft 404. Do not republish; the V2 page link is also affected. |
| 36 | [explore.skillbuilder.aws/learn/course/external/view/elearning/189/intr…](https://explore.skillbuilder.aws/learn/course/external/view/elearning/189/introduction-to-the-aws-cloud-adoption-framework-caf) | CLF | Broken (soft 404) | HTTP 200 after redirect to a Skill Builder search URL with the not-found banner; the named course or plan no longer resolves. Final: `https://skillbuilder.aws/search?searchText=introduction-to-the-aws-cloud-adoption-framework-caf&showRedirectNotFoundBann…` | Soft 404. Do not republish. |
| 38 | [explore.skillbuilder.aws/learn/course/external/view/elearning/108/aws-…](https://explore.skillbuilder.aws/learn/course/external/view/elearning/108/aws-well-architected-foundations) | CLF | Broken (soft 404) | HTTP 200 after redirect to a Skill Builder search URL with the not-found banner; the named course or plan no longer resolves. Final: `https://skillbuilder.aws/search?searchText=aws-well-architected-foundations&showRedirectNotFoundBanner=true` | Soft 404. Do not republish. |
| 42 | [explore.skillbuilder.aws/learn/course/external/view/elearning/14637/aw…](https://explore.skillbuilder.aws/learn/course/external/view/elearning/14637/aws-certified-cloud-practitioner-official-practice-exam-clf-c02-english) | CLF | Broken (soft 404) | HTTP 200 after redirect to a Skill Builder search URL with the not-found banner; the named course or plan no longer resolves. Final: `https://skillbuilder.aws/search?searchText=aws-certified-cloud-practitioner-official-practice-exam-clf-c02-english&showR…` | Soft 404. Do not republish. |
| 45 | [explore.skillbuilder.aws/learn/course/internal/view/elearning/11458/aw…](https://explore.skillbuilder.aws/learn/course/internal/view/elearning/11458/aws-cloud-quest-cloud-practitioner) | CLF | Broken (soft 404) | HTTP 200 after redirect to a Skill Builder search URL with the not-found banner; the named course or plan no longer resolves. Final: `https://skillbuilder.aws/search?searchText=aws-cloud-quest-cloud-practitioner&showRedirectNotFoundBanner=true` | Soft 404. Do not republish. |
| 77 | [explore.skillbuilder.aws/learn/course/internal/view/elearning/18437/fu…](https://explore.skillbuilder.aws/learn/course/internal/view/elearning/18437/fundamentals-of-analytics-on-aws-part-1) | DEA | Broken (soft 404) | HTTP 200 after redirect to a Skill Builder search URL with the not-found banner; the named course or plan no longer resolves. Final: `https://skillbuilder.aws/search?searchText=fundamentals-of-analytics-on-aws-part-1&showRedirectNotFoundBanner=true` | Soft 404. Do not republish. |
| 78 | [explore.skillbuilder.aws/learn/course/internal/view/elearning/18440/fu…](https://explore.skillbuilder.aws/learn/course/internal/view/elearning/18440/fundamentals-of-analytics-on-aws-part-2) | DEA | Broken (soft 404) | HTTP 200 after redirect to a Skill Builder search URL with the not-found banner; the named course or plan no longer resolves. Final: `https://skillbuilder.aws/search?searchText=fundamentals-of-analytics-on-aws-part-2&showRedirectNotFoundBanner=true` | Soft 404. Do not republish. |
| 80 | [explore.skillbuilder.aws/learn/course/internal/view/elearning/18546/ex…](https://explore.skillbuilder.aws/learn/course/internal/view/elearning/18546/exam-prep-standard-course-aws-certified-data-engineer-associate-dea-c01) | DEA | Broken (soft 404) | HTTP 200 after redirect to a Skill Builder search URL with the not-found banner; the named course or plan no longer resolves. Final: `https://skillbuilder.aws/search?searchText=exam-prep-standard-course-aws-certified-data-engineer-associate-dea-c01&showR…` | Soft 404. Do not republish. |
| 82 | [explore.skillbuilder.aws/learn/course/external/view/elearning/16985/aw…](https://explore.skillbuilder.aws/learn/course/external/view/elearning/16985/aws-certified-data-engineer-associate-official-practice-question-set-dea-c01-english) | DEA | Broken (soft 404) | HTTP 200 after redirect to a Skill Builder search URL with the not-found banner; the named course or plan no longer resolves. Final: `https://skillbuilder.aws/search?searchText=aws-certified-data-engineer-associate-official-practice-question-set-dea-c01-…` | Soft 404. Do not republish. |
| 84 | [explore.skillbuilder.aws/learn/course/external/view/elearning/18609/ex…](https://explore.skillbuilder.aws/learn/course/external/view/elearning/18609/exam-prep-official-pretest-aws-certified-data-engineer-associate-dea-c01-english) | DEA | Broken (soft 404) | HTTP 200 after redirect to a Skill Builder search URL with the not-found banner; the named course or plan no longer resolves. Final: `https://skillbuilder.aws/search?searchText=exam-prep-official-pretest-aws-certified-data-engineer-associate-dea-c01-engl…` | Soft 404. Do not republish. |
| 105 | [a.co/d/3Q9fBN0](https://a.co/d/3Q9fBN0) | MLA | Broken (404) | HTTP 404 at the recorded URL. Final: `https://a.co/d/3Q9fBN0` | 404. Do not republish without a stable ISBN/publisher link. |
| 136 | [platform.qa.com/](https://platform.qa.com/) | SAP, SCS, ANS | Broken (login wall) | HTTP 200 after redirect to the QA login page; no resource content is served. Final: `https://platform.qa.com/login/` | Redirects to a login page; not a usable resource link. |
| 157 | [docs.aws.amazon.com/aip-exam-guide/latest/index.html](https://docs.aws.amazon.com/aip-exam-guide/latest/index.html) | AIP | Broken (404) | HTTP 404 at the recorded URL. Final: `https://docs.aws.amazon.com/aip-exam-guide/latest/` | 404. Superseded by the current ai-professional-01 guide. |
| 181 | [docs.aws.amazon.com/whitepapers/latest/high-performance-computing-on-a…](https://docs.aws.amazon.com/whitepapers/latest/high-performance-computing-on-aws/welcome.html) | ANS | Broken (404) | HTTP 404 at the recorded URL. Final: `https://docs.aws.amazon.com/whitepapers/latest/high-performance-computing-on-aws/welcome.html` | 404. Do not republish. |

### Current-page impact

The current CLF-C02 page links all five of these dead Skill Builder resources:

- Cloud Practitioner Essentials (`elearning/134`).
- Introduction to the Cloud Adoption Framework (`elearning/189`).
- Well-Architected Foundations (`elearning/108`).
- Official CLF-C02 practice exam (`elearning/14637`).
- Cloud Quest: Cloud Practitioner (`elearning/11458`).

The current DEA-C01 page links all five of these dead Skill Builder resources:

- Fundamentals of Data Analytics on AWS, Part 1 (`elearning/18437`).
- Fundamentals of Data Analytics on AWS, Part 2 (`elearning/18440`).
- Exam Prep Standard Course DEA-C01 (`elearning/18546`).
- Official DEA-C01 practice question set (`elearning/16985`).
- Exam Prep Official Pretest DEA-C01 (`elearning/18609`).

Recommendation: remove or replace these deep links with a stable Skill Builder category page or a plain-text "search by course name" instruction. Do not guess a new numeric course ID. These are current-page defects, not archive defects.

## Blocked or unchecked links

These returned 403 to automated checks. A person with a normal browser session may still reach them. None is confirmed current.

| URL | Guides | Observed behaviour | Compatibility |
| --- | --- | --- | --- |
| [www.udemy.com/course/aws-certified-ai-practitioner-aif-c01-hands-on-in…](https://www.udemy.com/course/aws-certified-ai-practitioner-aif-c01-hands-on-in-depth) | AIF | HTTP 403 on HEAD and GET with a desktop browser user-agent. Treat as bot/WAF-blocked, not deleted. | usable-with-caveat |
| [www.udemy.com/course/aws-certified-cloud-practitioner-training-course/](https://www.udemy.com/course/aws-certified-cloud-practitioner-training-course/) | CLF | HTTP 403 on HEAD and GET with a desktop browser user-agent. Treat as bot/WAF-blocked, not deleted. | usable-with-caveat |
| [www.udemy.com/course/aws-certified-cloud-practitioner-practice-exams-c…](https://www.udemy.com/course/aws-certified-cloud-practitioner-practice-exams-c/) | CLF | HTTP 403 on HEAD and GET with a desktop browser user-agent. Treat as bot/WAF-blocked, not deleted. | usable-with-caveat |
| [www.udemy.com/course/aws-certified-solutions-architect-associate-hands…](https://www.udemy.com/course/aws-certified-solutions-architect-associate-hands-on/) | SAA | HTTP 403 on HEAD and GET with a desktop browser user-agent. Treat as bot/WAF-blocked, not deleted. | usable-with-caveat |
| [www.udemy.com/course/aws-certified-developer-associate-exam-training/](https://www.udemy.com/course/aws-certified-developer-associate-exam-training/) | DVA | HTTP 403 on HEAD and GET with a desktop browser user-agent. Treat as bot/WAF-blocked, not deleted. | outdated |
| [www.udemy.com/course/aws-developer-associate-practice-exams/](https://www.udemy.com/course/aws-developer-associate-practice-exams/) | DVA | HTTP 403 on HEAD and GET with a desktop browser user-agent. Treat as bot/WAF-blocked, not deleted. | outdated |
| [www.udemy.com/course/aws-certified-data-engineer-associate-practice-ex…](https://www.udemy.com/course/aws-certified-data-engineer-associate-practice-exams-dea) | DEA | HTTP 403 on HEAD and GET with a desktop browser user-agent. Treat as bot/WAF-blocked, not deleted. | usable-with-caveat |
| [www.udemy.com/course/practice-exams-aws-certified-data-engineer-associ…](https://www.udemy.com/course/practice-exams-aws-certified-data-engineer-associate/) | DEA | HTTP 403 on HEAD and GET with a desktop browser user-agent. Treat as bot/WAF-blocked, not deleted. | unverified |
| [www.udemy.com/course/aws-certified-data-engineer-associate-dea-c01-exa…](https://www.udemy.com/course/aws-certified-data-engineer-associate-dea-c01-exams/) | DEA | HTTP 403 on HEAD and GET with a desktop browser user-agent. Treat as bot/WAF-blocked, not deleted. | unverified |
| [medium.com/@MichaelCCC/how-i-scored-930-in-aws-data-engineer-associate…](https://medium.com/@MichaelCCC/how-i-scored-930-in-aws-data-engineer-associate-certification-dea-c01-ad5f2c50f727) | DEA | HTTP 403 on HEAD and GET with a desktop browser user-agent. Treat as bot/WAF-blocked, not deleted. | unverified |
| [www.udemy.com/course/aws-certified-sysops-administrator-associate-hand…](https://www.udemy.com/course/aws-certified-sysops-administrator-associate-hands-on/) | SOA | HTTP 403 on HEAD and GET with a desktop browser user-agent. Treat as bot/WAF-blocked, not deleted. | outdated |
| [www.udemy.com/course/aws-certified-solutions-architect-professional/](https://www.udemy.com/course/aws-certified-solutions-architect-professional/) | SAP | HTTP 403 on HEAD and GET with a desktop browser user-agent. Treat as bot/WAF-blocked, not deleted. | outdated |
| [www.udemy.com/course/aws-devops-engineer-professional-dop-c01/](https://www.udemy.com/course/aws-devops-engineer-professional-dop-c01/) | DOP | HTTP 403 on HEAD and GET with a desktop browser user-agent. Treat as bot/WAF-blocked, not deleted. | outdated |
| [www.udemy.com/course/aws-certified-generative-ai-developer-professiona…](https://www.udemy.com/course/aws-certified-generative-ai-developer-professional/) | AIP | HTTP 403 on HEAD and GET with a desktop browser user-agent. Treat as bot/WAF-blocked, not deleted. | usable-with-caveat |
| [www.udemy.com/course/aws-certified-generative-ai-developer-pro-3-pract…](https://www.udemy.com/course/aws-certified-generative-ai-developer-pro-3-practice-exams/) | AIP | HTTP 403 on HEAD and GET with a desktop browser user-agent. Treat as bot/WAF-blocked, not deleted. | usable-with-caveat |
| [www.udemy.com/course/aws-certified-security-specialty/](https://www.udemy.com/course/aws-certified-security-specialty/) | SCS | HTTP 403 on HEAD and GET with a desktop browser user-agent. Treat as bot/WAF-blocked, not deleted. | outdated |
| [d1.awsstatic.com/training-and-certification/ramp-up-guides/Ramp-Up_Gui…](https://d1.awsstatic.com/training-and-certification/ramp-up-guides/Ramp-Up_Guide_Security.pdf) | SCS | HTTP 403 on HEAD and GET with a desktop browser user-agent. Treat as bot/WAF-blocked, not deleted. | usable-with-caveat |
| [d1.awsstatic.com/training-and-certification/docs-advanced-networking/A…](https://d1.awsstatic.com/training-and-certification/docs-advanced-networking/AWS-Certified-Advanced-Networking-Specialty_Exam-Guide.pdf) | ANS | HTTP 403 on HEAD and GET with a desktop browser user-agent. Treat as bot/WAF-blocked, not deleted. | outdated |
| [www.udemy.com/course/aws-certified-advanced-networking-specialty/](https://www.udemy.com/course/aws-certified-advanced-networking-specialty/) | ANS | HTTP 403 on HEAD and GET with a desktop browser user-agent. Treat as bot/WAF-blocked, not deleted. | usable-with-caveat |

The two blocked `d1.awsstatic.com` PDFs need a manual browser check before they are described as available or withdrawn. The ANS-C01 exam guide PDF is additionally affected by the exam retirement, so it should be treated as historical regardless.

## Redirects

These resolve, but the stored URL is not the final destination. A redirect is not automatically a defect: some are harmless short-link normalisation, others change the exam version.

| # | Stored URL | Final URL | Assessment |
| ---: | --- | --- | --- |
| 5 | [youtu.be/WZeZZ8_W-M4](https://youtu.be/WZeZZ8_W-M4) | [www.youtube.com/watch?v=WZeZZ8_W-M4&feature=youtu.be](https://www.youtube.com/watch?v=WZeZZ8_W-M4&feature=youtu.be) | Short-link normalisation; same video. |
| 13 | [portal.tutorialsdojo.com/courses/aws-certified-ai-practitioner-practic…](https://portal.tutorialsdojo.com/courses/aws-certified-ai-practitioner-practice-exams-aif-c01-2024/) | [portal.tutorialsdojo.com/courses/aws-certified-ai-practitioner-aif-c01…](https://portal.tutorialsdojo.com/courses/aws-certified-ai-practitioner-aif-c01-practice-exams/) | Harmless redirect. |
| 32 | [youtu.be/NhDYbskXRgc](https://youtu.be/NhDYbskXRgc) | [www.youtube.com/watch?v=NhDYbskXRgc&feature=youtu.be](https://www.youtube.com/watch?v=NhDYbskXRgc&feature=youtu.be) | Short-link normalisation; same video. |
| 33 | [exampro.co](https://exampro.co) | [www.exampro.co/](https://www.exampro.co/) | Harmless redirect. |
| 41 | [explore.skillbuilder.aws/learn/courses/14050/exam-prep-official-questi…](https://explore.skillbuilder.aws/learn/courses/14050/exam-prep-official-question-set-aws-certified-cloud-practitioner-clf-c02-english) | [skillbuilder.aws/learn/E4W52ZKK6P/exam-prep-official-question-set-aws-…](https://skillbuilder.aws/learn/E4W52ZKK6P/exam-prep-official-question-set-aws-certified-cloud-practitioner-clf-c02-english/RJSZKD3MG3) | Resolves to a current Skill Builder item; update the stored URL. |
| 46 | [explore.skillbuilder.aws/learn/course/external/view/elearning/16434/ex…](https://explore.skillbuilder.aws/learn/course/external/view/elearning/16434/exam-prep-standard-course-aws-certified-cloud-practitioner-clf-c02-english) | [skillbuilder.aws/category/exam-prep/cloud-practitioner](https://skillbuilder.aws/category/exam-prep/cloud-practitioner) | Resolves to the current exam-prep category; update the stored URL. |
| 52 | [youtu.be/c3Cn4xYfxJY](https://youtu.be/c3Cn4xYfxJY) | [www.youtube.com/watch?v=c3Cn4xYfxJY&feature=youtu.be](https://www.youtube.com/watch?v=c3Cn4xYfxJY&feature=youtu.be) | Short-link normalisation; same video. |
| 63 | [aws.amazon.com/training/digital/aws-builder-labs/](https://aws.amazon.com/training/digital/aws-builder-labs/) | [aws.amazon.com/training/digital/immersive-learning/](https://aws.amazon.com/training/digital/immersive-learning/) | Builder Labs now redirects to immersive learning; update the label. |
| 68 | [youtu.be/TTcyhhH2FWE](https://youtu.be/TTcyhhH2FWE) | [www.youtube.com/watch?v=TTcyhhH2FWE&feature=youtu.be](https://www.youtube.com/watch?v=TTcyhhH2FWE&feature=youtu.be) | Short-link normalisation; same video. |
| 74 | [cloudacademy.com/learning-paths/aws-developer-associate-dva-c02-certif…](https://cloudacademy.com/learning-paths/aws-developer-associate-dva-c02-certification-preparation-1-9403/) | [platform.qa.com/learning-paths/aws-developer-associate-dva-c02-certifi…](https://platform.qa.com/learning-paths/aws-developer-associate-dva-c02-certification-preparation-1-9403/) | Cloud Academy path now served by QA; same course, verify edition. |
| 76 | [docs.aws.amazon.com/aws-certification/latest/examguides/data-engineer-…](https://docs.aws.amazon.com/aws-certification/latest/examguides/data-engineer-associate-01.html) | [docs.aws.amazon.com/aws-certification/latest/examguides/](https://docs.aws.amazon.com/aws-certification/latest/examguides/) | Lands on the exam-guide index, not the guide; use the full guide URL. |
| 81 | [explore.skillbuilder.aws/learn/course/external/view/elearning/18603/ex…](https://explore.skillbuilder.aws/learn/course/external/view/elearning/18603/exam-prep-enhanced-course-aws-certified-data-engineer-associate-dea-c01-english) | [skillbuilder.aws/category/exam-prep/data-engineer-associate](https://skillbuilder.aws/category/exam-prep/data-engineer-associate) | Resolves to the current exam-prep category; update the stored URL. |
| 94 | [www.reddit.com/r/AWSCertifications/s/3abPsy4q0s](https://www.reddit.com/r/AWSCertifications/s/3abPsy4q0s) | [www.reddit.com/r/AWSCertifications/comments/1byvt3f/deac01_question_wh…](https://www.reddit.com/r/AWSCertifications/comments/1byvt3f/deac01_question_who_has_sat_the_exam_since/l2l2czh/?share_id=zlHS6QGW939DNK72dogi8&utm_content=2&utm_medium=android_app&utm_name=androidcss&utm_source=share&utm_term=1) | Short link resolves to a comment permalink; keep as anecdote. |
| 104 | [portal.tutorialsdojo.com/courses/aws-certified-machine-learning-engine…](https://portal.tutorialsdojo.com/courses/aws-certified-machine-learning-engineer-associate-practice-exams-mla-c01-2024/) | [portal.tutorialsdojo.com/courses/aws-certified-machine-learning-engine…](https://portal.tutorialsdojo.com/courses/aws-certified-machine-learning-engineer-associate-mla-c02-practice-exams/) | Now points at MLA-C02; version changed. |
| 117 | [youtu.be/QN574SUEP2I](https://youtu.be/QN574SUEP2I) | [www.youtube.com/watch?v=QN574SUEP2I&feature=youtu.be](https://www.youtube.com/watch?v=QN574SUEP2I&feature=youtu.be) | Short-link normalisation; same video. |
| 121 | [digitalcloud.training/category/aws-cheat-sheets/aws-sysops-administrat…](https://digitalcloud.training/category/aws-cheat-sheets/aws-sysops-administrator-associate/) | [digitalcloud.training/category/aws-cheat-sheets/aws-cloudops-engineer-…](https://digitalcloud.training/category/aws-cheat-sheets/aws-cloudops-engineer-associate/) | Renamed to CloudOps; update the label. |
| 129 | [youtu.be/hyEw7dQ9-JE](https://youtu.be/hyEw7dQ9-JE) | [www.youtube.com/watch?v=hyEw7dQ9-JE&feature=youtu.be](https://www.youtube.com/watch?v=hyEw7dQ9-JE&feature=youtu.be) | Short-link normalisation; same video. |
| 133 | [aws.amazon.com/migration-hub/](https://aws.amazon.com/migration-hub/) | [aws.amazon.com/transform/](https://aws.amazon.com/transform/) | Migration Hub label now lands on AWS Transform; update the label. |

## Version-specific resource flags

### DVA-C02 (retired after 2026-11-30)

- The legacy exam guide PDF and every DVA-C02-era Skill Builder plan, course and practice bank are **outdated** for DVA-C03.
- The current page correctly labels old courses outdated and the archive keeps the DVA-C02 guide.
- Do not present a renamed DVA-C03 course as re-recorded without checking its outline against the current guide.

### SAP-C02 (retired after 2026-11-16)

- The SAP-C02 guide PDF, Skill Builder plans, Maarek/Neal/QA courses and TutorialsDojo/Neal practice banks are **outdated** for SAP-C03.
- The archive keeps the still-published SAP-C02 guide. The live SAP-C03 guide is the current scope document.
- The legacy QA link points at an SAA-C03 path, not SA Pro. Do not reuse it even as historical evidence of a QA SA Pro course.

### SOA-C02 / SOA-C03 (rename; SOA-C02 ended 2025-09-29)

- The SOA-C02 guide PDF and every SysOps-branded course are **outdated** for SOA-C03.
- The old `certified-sysops-admin-associate` page still resolves as an alias; use the CloudOps Engineer page for current booking.
- Digital Cloud's SysOps cheat-sheet URL redirects to the CloudOps category, so it is usable only with the new label.
- The legacy SOA-C02 guide itself is 404; do not substitute the SOA-C03 guide as if it were the same scope.

### SCS-C02 / SCS-C03 (SCS-C02 ended 2025-12-01)

- The SCS-C02 guide PDF and SCS-C02-era courses are **outdated** for SCS-C03.
- Neal Davis's course was spot-checked by the community author and found to lack GenAI coverage and still carry an older practice-exam code. Keep the outdated label.
- TutorialsDojo's SCS-C03 listing was still being migrated at publication; verify its current coverage before calling it current.

### MLA-C01 / MLA-C02 (MLA-C01 English ended 2026-09-28; all languages 2027-01-14)

- The MLA-C01 PDF, Maarek course, QA path and TutorialsDojo MLA-C01 sets are **outdated** for MLA-C02.
- TutorialsDojo's old MLA-C01 full practice URL redirects to an MLA-C02 set. The redirect is useful but the stored URL is **superseded**.
- The Sybex book links are MLA-C01-era. The Amazon short link is 404; the O'Reilly page resolves. Do not present either as MLA-C02 coverage.

### ANS-C01 (retires 2026-12-31)

- The legacy page's **2026-08-25** date is wrong. The verified AWS page and ledger state **2026-12-31**. Do not reintroduce the older date anywhere.
- The exam guide PDF returned 403 and the exam is retiring. Treat the guide and all courses/practice banks as **historical** after 2026-12-31.
- AWS names no replacement certification. Do not imply that Security Specialty or another exam is a direct replacement.

## What this audit does not establish

- It does not verify the contents, edition, instructor, price or refund terms of any third-party course or question bank.
- It does not verify that a provider has re-recorded a course for a new exam code. A matching title is not evidence of matching coverage.
- It does not treat a resolving URL as a quality signal. Several legacy pages are live but explicitly target retired exams.
- It does not check regional availability, login-gated content, coupon prices or Udemy regional pricing.
- It does not replace a browser check for the 19 blocked links.

## Files and method

- Inputs: `_legacy_docs/**/*.md`, `sources/reddit-extractions/*.md`, `sources/reddit-source-manifest.json`, `sources/official-verification-ledger.json`, `src/data/exams.ts`, `src/data/evidence.ts`.
- The durable records are this file and `sources/certification-content-parity.md`.
- Check date: 2026-12-03. No page was edited.

---

## Post-migration link changes (2026-12-03)

### Removed or replaced dead links

All 10 current-page soft-404s identified above were removed or replaced. None of the numeric
`explore.skillbuilder.aws` IDs was guessed or reused.

| Page | Removed link | Replacement |
| --- | --- | --- |
| CLF-C02 | Cloud Practitioner Essentials (`elearning/134`) | Skill Builder search for "aws cloud practitioner essentials" |
| CLF-C02 | Introduction to the Cloud Adoption Framework (`elearning/189`) | Removed; the page keeps the official CAF link and a plain search instruction |
| CLF-C02 | Well-Architected Foundations (`elearning/108`) | Removed; the page keeps the official WAF link and a plain search instruction |
| CLF-C02 | Official CLF-C02 practice exam (`elearning/14637`) | Skill Builder search for the official practice exam |
| CLF-C02 | Cloud Quest: Cloud Practitioner (`elearning/11458`) | AWS immersive-learning landing page |
| DEA-C01 | Fundamentals of Data Analytics Part 1 (`elearning/18437`) | Skill Builder search for "fundamentals of analytics on aws" |
| DEA-C01 | Fundamentals of Data Analytics Part 2 (`elearning/18440`) | Same search link |
| DEA-C01 | Exam Prep Standard Course (`elearning/18546`) | Verified DEA-C01 exam-prep category |
| DEA-C01 | Official 20-question set (`elearning/16985`) | Verified DEA-C01 exam-prep category |
| DEA-C01 | Official pretest (`elearning/18609`) | Verified DEA-C01 exam-prep category |

### Newly used destinations checked at migration time

| Destination | Observed 2026-12-03 | Notes |
| --- | --- | --- |
| `skillbuilder.aws/category/exam-prep/solutions-architect-associate-SAA-C03` | 200; rendered SAA-C03 exam-prep page | Used for the SAA free/mixed path |
| `skillbuilder.aws/category/exam-prep/data-engineer-associate-DEA-C01` | 200; rendered DEA-C01 page | Used for DEA standard, practice and pretest |
| `skillbuilder.aws/category/exam-prep/devops-engineer-professional-DOP-C02` | 200; rendered DOP-C02 page | Used for the DOP free/mixed path |
| `skillbuilder.aws/category/exam-prep/security-specialty-SCS-C03` | 200; rendered SCS-C03 page | Used for the SCS free/mixed path and practice guidance |
| `skillbuilder.aws/category/exam-prep/advanced-networking-specialty-ANS-C01` | 200; rendered ANS-C01 page | Used for the ANS free/mixed path |
| `skillbuilder.aws/search?searchText=...` (CLF essentials, CLF practice, DEA analytics) | 200; rendered search results | Search links are more durable than dead IDs but still unstable; labels say "search" |
| `aws.amazon.com/training/digital/immersive-learning/` | 200 | Replaces the dead Cloud Quest deep link |
| `portal.tutorialsdojo.com/courses/aws-certified-machine-learning-engineer-associate-mla-c02-practice-exams/` | 200 | Replaces the MLA-C01 URL that redirects here |
| `www.exampro.co/` | 200 | Added as the legacy ExamPro CLF option, access unverified |
| `www.oreilly.com/library/view/aws-certified-machine/9781394319954/` | 403 to automated request | Browser-reachable per the baseline audit; labelled MLA-C01 and ISBN-backed |
| `aws.amazon.com/transform/` | 200 | Label normalised from Migration Hub |

### New finding that supersedes the earlier redirect note

The baseline audit recorded `skillbuilder.aws/category/exam-prep/cloud-practitioner` as the current
CLF redirect target. At migration time that path rendered **Page not found**, and
`cloud-practitioner-CLF-C02` also returned the not-found view. CLF therefore uses search links and
plain course-name guidance instead of a category URL. Do not restore the category path without a
fresh browser check.

### Deliberately not added

- Thomas Hass and Pawel Krakowiak practice links remain names without URLs (community-contributed,
  bot-blocked, unverified).
- The DOP-C02 official practice exam remains unverified; the legacy link still points to SAP-C02.
- The SCS-C03 official question set and the ANS Networking Core badge / re:Invent session have no
  captured stable URLs.
- The AIF "Building Generative AI Applications using Amazon Bedrock" soft-404 was not restored.
- The ANS High Performance Computing whitepaper 404 was removed, not replaced.

---

## Maintenance review (2026-12-04)

This section records only the official destinations added or rechecked by the post-launch content
maintenance review. The legacy inventory above is unchanged. Every URL below was opened in the
project browser session on **2026-12-04**; each returned HTTP 200 and rendered the expected AWS or
Skill Builder title rather than a not-found view.

| Destination | Observed 2026-12-04 | Notes |
| --- | --- | --- |
| `aws.amazon.com/certification/recertification/` | 200; AWS Recertification | Three-year renewal, one-year Skill Builder maintenance, 90-day window, paid subscription, per-certification options |
| `skillbuilder.aws/certification/recertification` | 200; Maintenance of Certification | Maintenance entry point |
| `skillbuilder.aws/learn/WWVDFJCJVB/aws-cloud-quest-recertify-cloud-practitioner/8CK11R6JYW` | 200; AWS Cloud Quest: Recertify Cloud Practitioner | Free CLF activity; six-month window; three-year extension |
| `aws.amazon.com/training/digital/immersive-learning/` | 200; AWS immersive learning | Free account limited access; subscription unlocks full suite |
| `aws.amazon.com/blogs/training-and-certification/introducing-the-new-aws-cloud-quest-ai-powered-practice-hands-on-building-and-a-path-to-official-aws-badges/` | 200; 2026-08-11 Cloud Quest refresh | AI dialogue, live builds, diagrams, DIY challenges, badges, replay |
| `skillbuilder.aws/certification/microcredentials` | 200; Microcredentials catalogue | Live catalogue is authoritative for the count |
| `skillbuilder.aws/learn/XV3B4RGA8Q/aws-serverless-demonstrated/BYD5SH8R5C` | 200; AWS Serverless Demonstrated | Direct credential page |
| `skillbuilder.aws/learn/GTGKXBWUGU/aws-agentic-ai-demonstrated/SJK9ZKVCYU` | 200; AWS Agentic AI Demonstrated | May 2026 updated assessment |
| `skillbuilder.aws/learn/EM5GTXEQB6/aws-application-networking-demonstrated/GS9ZN623HY` | 200; AWS Application Networking Demonstrated | Direct credential page |
| `skillbuilder.aws/learn/UQWKF19DT7/aws-incident-response-demonstrated/VH96JY5RJZ` | 200; AWS Incident Response Demonstrated | Direct credential page |
| `skillbuilder.aws/learn/JWNE2TPE6J/aws-mlops-demonstrated/FV55WQPV8G` | 200; AWS MLOps Demonstrated | Direct credential page |
| `skillbuilder.aws/learn/D5KCRHGVJ3/aws-data-streaming-demonstrated/8J9N6ZT5R4` | 200; AWS Data Streaming Demonstrated | Direct credential page |
| `skillbuilder.aws/learn/CXQUD7AC5F/aws-data-lakehouse-demonstrated/2FNRMHXE62` | 200; AWS Data Lakehouse Demonstrated | Direct credential page |
| `skillbuilder.aws/learn/Y2PFJC725K/aws-data-visualization-demonstrated/K817X4D424` | 200; AWS Data Visualization Demonstrated | Direct credential page |
| `skillbuilder.aws/learn/Z8M87YZWXB/aws-securing-agent-identities-demonstrated/9ZRC3U51YT` | 200; AWS Securing Agent Identities Demonstrated | Direct credential page |
| `skillbuilder.aws/learn/2MHE4K7STM/aws-databases-for-agentic-ai-demonstrated/NYCNC3CU6X` | 200; AWS Databases for Agentic AI Demonstrated | Direct credential page |
| `skillbuilder.aws/learning-plan/TSP9R1XQ6P/aws-ai-business-strategist-learning-plan/BDE88AHVZN` | 200; AWS AI Business Strategist Learning Plan | 13 modules; free account sign-in |
| `skillbuilder.aws/learning-plan/B8J6KKJ45C/exam-prep-plan--aws-certified-ai-business-strategist-aibc01--english/KQ8WMK8CTE` | 200; AIB-C01 Exam Prep Plan | Some trainings subscription-gated |
| `skillbuilder.aws/learn/NN5MQE4G3M/official-practice-question-set-aws-certified-ai-business-strategist-aibc01--english/9TUSJ7NJ7N` | 200; AIB-C01 Practice Question Set | 20 questions |
| `skillbuilder.aws/learning-plan/BWGJFP1FQQ/exam-prep-plan-aws-certified-developer--associate-dvac03--english/RU4YN92QSK` | 200; DVA-C03 Exam Prep Plan | 16h 30m; some trainings subscription-gated |
| `skillbuilder.aws/learning-plan/M4WVZHZ8SK/exam-prep-plan-aws-certified-solutions-architect--professional-sapc03--english/43P6VNDHGM` | 200; SAP-C03 Exam Prep Plan | 16h; some trainings subscription-gated |
| `docs.aws.amazon.com/aws-certification/latest/advanced-networking-specialty-01/ans-01-revisions.html` | 200; ANS-C01 Revisions | Version 1.1, 2026-11-26; five services removed from out-of-scope list |
| `docs.aws.amazon.com/aws-certification/latest/advanced-networking-specialty-01/ans-01-out-of-scope-services.html` | 200; Out-of-Scope AWS Services | Current list |
| `docs.aws.amazon.com/aws-certification/latest/advanced-networking-specialty-01/ans-01-in-scope-services.html` | 200; In-Scope AWS Services | Five removed services are not added here |

Access limits:

- Skill Builder shows course and plan content to signed-out visitors but requires a free account to
  enrol. The AIB-C01 learning plan has no subscription warning; the AIB-C01, DVA-C03 and SAP-C03
  Exam Prep Plans explicitly say some trainings require a subscription.
- No third-party course, question bank or community link was added by this review.
