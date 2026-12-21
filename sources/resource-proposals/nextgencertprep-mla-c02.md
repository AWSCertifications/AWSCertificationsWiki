# Resource Proposal Record

## Proposal

**Proposal title**

A short MLA-C01 to MLA-C02 review with a worked retrieval example

**Action**

Add

**Contributor**

@yingjieapple2026-tech, affiliated with NextGenCertPrep

**Target certification**

AWS Certified Machine Learning Engineer – Associate

**Target examination code**

MLA-C02. The page also explains the [ME1-C02 beta label](https://aws.amazon.com/certification/certified-machine-learning-engineer-associate/).

**Resource type**

Supplementary study guide with interactive examples

**Provider / Publisher**

NextGenCertPrep

**Resource title**

ME1-C02 or MLA-C02? Updating your AWS study notes

**Canonical URL**

https://nextgencertprep.com/mla-c02/learn/

**Author / Instructor**

NextGenCertPrep. AI tools assisted with content and editing. No individual instructor credential is claimed.

**Current examination-version compatibility**

The guide compares selected tasks in the MLA-C01 and MLA-C02 outlines. The worked example focuses on retrieval evaluation, particularly MLA-C02 task 2.3.10. The booking information is time-sensitive. Candidates should use the version and duration shown in their appointment.

**Relevant examination domains**

The main exercise covers model development and retrieval monitoring in domain 2. It connects to retrieval configuration in domain 3. Examples also touch on data preparation in domain 1 and production monitoring in domain 4.

**Actual syllabus or content**

The guide compares the four domains and shows how to revise older notes. In the [worked example](https://nextgencertprep.com/mla-c02/learn/#retrieval-check), five queries each have one known relevant passage. Its rank is 1, 4, 5, 9 or absent. Expanding the cutoff from five results to ten raises the observed hit rate from 3/5 to 4/5 with identical rankings. Learners can check the calculation, try a [retrieval question](https://nextgencertprep.com/mla-c02/learn/#example-D2) and review the reasoning. Other examples cover data leakage, batch inference and monitoring with delayed labels.

**Access model**

Free guide on a commercial site

**Price**

US$0 for this guide and its four examples on 21 December 2026. The site describes separate optional paid practice packs. The proposed listing covers only the free guide.

**Regional restrictions**

Not verified. The guide is in English.

**Trial or subscription requirements**

No registration, payment card or subscription required. Interactive answer selection uses JavaScript. The text version includes worked answers.

**Date checked**

2026-12-21

**Supporting evidence**

- [AWS comparison of the two versions](https://docs.aws.amazon.com/aws-certification/latest/machine-learning-engineer-associate-02/mla-02-comparison.html) lists tasks 2.2.9, 2.3.10, 3.1.8 and 3.2.7.
- [AWS certification page](https://aws.amazon.com/certification/certified-machine-learning-engineer-associate/) provides current booking information.
- [Public guide](https://nextgencertprep.com/mla-c02/learn/) includes the source links, calculation and interactive examples.

**Known limitations**

The dataset is illustrative. The guide covers selected tasks and has four example questions. It offers no hands-on lab, full exam simulation or score prediction. The examples are independently written from public objectives. No independent evidence of an effect on exam outcomes is available. Some automated HTTP clients received a 403 response during checks. Normal browser checks and a separate HTTP request succeeded.

**Distinct value compared with existing listings**

The community directory already includes AWS practice questions and full courses. This page gives someone with prior notes a small, reproducible check of a new retrieval skill before they decide what to study again. A reader can verify the result by hand without enrolling.

**Contributor's conflict-of-interest disclosure**

I maintain NextGenCertPrep materials and have a commercial interest in visits and potential future sales. AI assisted in preparing this proposal. The link is canonical and carries no referral incentive. Please evaluate the resource independently.

**Reason for proposing the change**

The [AWS comparison](https://docs.aws.amazon.com/aws-certification/latest/machine-learning-engineer-associate-02/mla-02-comparison.html) adds retrieval accuracy assessment in 2.3.10. Someone updating old notes can use the exercise to check whether the retriever changed or only the evaluation cutoff changed.

## Contributor attestations

- [x] I understand this requests evaluation. Publication requires a separate review and implementation.
- [x] I have not modified `src/data/certification-resources.ts`, `src/data/resource-providers.ts` or live resource cards in this proposal PR.
- [x] I supplied public evidence and identified unknown or unverified information.
- [x] I disclosed any ownership, employment, teaching, sales, affiliate or sponsorship relationship.
- [x] I did not include confidential examination content, voucher codes, personal data or private correspondence.

## Council review decision

**For an unconflicted Council reviewer only. The proposal author must not complete this section.**

An active, unconflicted Council of Testers member posts the decision as a separate public review comment in the PR discussion. The proposal author's own statements never count as the Council decision, and a maintainer's approval is not a substitute. A conflicted Council member must recuse and is not the reviewer or decision-maker; another unconflicted Council member must take over. Do not mark this proposal accepted without a Council rationale.

```text
Council Review Decision: Accepted / Rejected / Deferred

Reviewing Council Member:
Conflict of Interest: No conflict / Recused

Criteria assessed:
- Exam-version compatibility:
- Content and domain relevance:
- Quality and accuracy:
- Access and pricing transparency:
- Evidence and source verification:
- Distinct value compared with existing resources:

Evidence considered:

Decision rationale:

Missing evidence or limitations:

Next step:
- Accepted: link the Council implementation PR.
- Rejected: explain the rejection and close the proposal.
- Deferred: list the evidence required to continue.
```
