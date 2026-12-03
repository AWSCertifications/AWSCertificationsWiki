# Phase 3 Migration Coverage — Reddit Sources

Reference date: 2026-12-02

Scope: the parent FAQ `1nf3cab` and all 25 linked r/AWSCertifications discussions. This record replaces the provisional legacy destinations in `sources/content-taxonomy.md` and `migration-manifest.json` with the final Phase 3 routes.

The matrix below is a destination and provenance record, not a publication approval. A source is "mapped" when its material has a final public route, or an explicit archive decision, and that route exists under `src/content/docs/`. Community claims remain community-reported; official exam and voucher facts come from the verified data layer.

## Summary

| Measure | Result |
| --- | --- |
| Sources in scope | 26 (1 parent FAQ + 25 threads) |
| Mapped to a final route or archive decision | 26/26 |
| Orphaned sources | 0 |
| Retrieval status: complete body review | 18/26 |
| Retrieval status: partial | 8/26 |
| Final destination routes checked | 47 unique routes, all exist |
| Missing destination routes / blockers | 0 |

"Complete" is the Phase 2A retrieval status for body review. It does not mean every comment was read. All 26 sources used a sampled comment review; the sample size is recorded per row. Each Reddit ID has a matching extraction record at `sources/reddit-extractions/<id>.md`.

## Coverage matrix

| Inventory # | Reddit ID | Thread title | FAQ item | Primary category | Final destination route(s) | Retrieval / comments sampled | Archive decision and migration note |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | `1nf3cab` | Frequently Asked Questions on this subreddit. | Parent | Home / index | `/`, `/guide/`, `/guide/getting-started/` | complete body; 20/25 comments sampled | No archive. The original is retained as the parent source and linked from the FAQ draft. The wiki summarises and links; it does not mirror the post. Item 13 stays blank. |
| 1 | `1q0vu4p` | 2026 : AWS Vouchers / Exam Discounts / Coupons / Other Certification related promotions | 1 | Vouchers & benefits | `/vouchers/`, `/vouchers/active/`, `/vouchers/eligibility/`, `/vouchers/archive/` | partial; 30/117 comments sampled | Expired AIF2CLOUD, 25% + retake, Pearson VUE 20% and the historical 2023–2025 threads are archive material. No offer from this thread is presented as active; active offers come from the verified voucher data. |
| 2 | `1d1xg1p` | AWS Certified Cloud Practitioner CLF-C02 (CCP) Resources | 2.1 | Certifications — Foundational | `/certs/foundational/cloud-practitioner/` | complete body; 30/164 comments sampled | No archive; CLF-C02 is current. The 2025 voucher link, free-through-2025 claim and old practice-exam trial are labelled historical. |
| 3 | `1eazhs2` | AWS Certified AI Practitioner (AIF) resources | 2.2 | Certifications — Foundational | `/certs/foundational/ai-practitioner/` | complete body; 30/57 comments sampled | No archive; AIF-C01 is current. Beta price, beta code and 2024 voucher-stacking claims are excluded. |
| 4 | `1d5kkuw` | AWS Certified Solutions Architect Associate (SAA-C03) Resources | 3.1 | Certifications — Associate | `/certs/associate/solutions-architect-associate/` | complete body; 30/161 comments sampled | No archive; SAA-C03 is current. The author's "about 80% current" remark and re:Invent 2023/2024 scope advice are kept as dated context. |
| 5 | `1db1vhf` | AWS Certified Developer Associate  (DVA-C02) Resources | 3.2 | Certifications — Associate | `/certs/associate/developer-associate/`, `/certs/archive/developer-associate-dva-c02/` | partial; 23/55 comments sampled | Source is DVA-C02. DVA-C02 retired after 2026-11-30; its guide and resources are archived. The current page is DVA-C03. No current-version community thread exists. |
| 6 | `195sbcj` | AWS Certified Data Engineer - Associate / DEA / DEA-C01 new certification exam | 3.3 | Certifications — Associate | `/certs/associate/data-engineer-associate/` | complete body; 30/82 comments sampled | No archive; DEA-C01 is current. Beta dates, the expired 2024 retake offer and the thread's passing-score claim are not republished as current facts. |
| 7 | `1fn0hrw` | AWS Certified Machine Learning Engineer Associate (MLA) resources | 3.4 | Certifications — Associate | `/certs/associate/machine-learning-engineer-associate/`, `/certs/archive/machine-learning-engineer-associate-mla-c01/` | complete body; 27/59 comments sampled | Source is MLA-C01. MLA-C01 is archived; the current page is MLA-C02 beta, reaching GA on 2027-01-14. `ME1-C01` is treated as a beta label, not a separate certification. |
| 8 | `1ncudf1` | AWS Certified CloudOps Engineer - Associate (SOA-C03) - Resources | 3.5 | Certifications — Associate | `/certs/associate/cloudops-engineer-associate/`, `/certs/archive/cloudops-engineer-associate-soa-c02/` | complete body; 12/18 comments sampled | Source is SOA-C03. SOA-C02 is archived as the former SysOps version. The body's October 2025 provider-update note is dated and superseded by later comment reports. |
| 9 | `1go5tv9` | AWS Certified Solutions Architect Professional (SAP-C02) resources | 4.1 | Certifications — Professional | `/certs/professional/solutions-architect-professional/`, `/certs/archive/solutions-architect-professional-sap-c02/` | complete body; 11/14 comments sampled | Source is SAP-C02. SAP-C02 retired after 2026-11-16 and is archived; the current page is SAP-C03. The mislinked QA associate path and the wrong official practice-exam link are not carried forward. |
| 10 | `1hpk48l` | AWS Certified DevOps Engineer Professional (DOP-C02) resources | 4.2 | Certifications — Professional | `/certs/professional/devops-engineer-professional/` | complete body; 6/10 comments sampled | No archive; DOP-C02 is current. The SAP-C02 practice-exam mislink and the unfinished "Additional Material" section are recorded as source defects, not reproduced. |
| 11 | `1ovzn53` | AWS Certified Generative AI Developer Professional (AIP-C01) Resources | 4.3 | Certifications — Professional | `/certs/professional/generative-ai-developer-professional/` | complete body; 24/56 comments sampled | No archive; AIP-C01 is current. The `AP1-C01` beta typo and the conflicting fee reports are excluded. Recertification scope stays flagged because the public AWS page was not confirmed at extraction. |
| 12 | `1pahzk0` | AWS Certified Security - Specialty (SCS-C03) resources | 5.1 | Certifications — Specialty | `/certs/specialty/security-specialty/`, `/certs/archive/security-specialty-scs-c02/` | complete body; 4/4 comments sampled | Source is SCS-C03. SCS-C02 is archived. Provider coverage claims remain author spot-checks and are not presented as verified syllabi. |
| 13 | `1iqaqck` | AWS Certified Advanced Networking - Specialty (ANS-C01) resources | 5.2 | Certifications — Specialty | `/certs/specialty/advanced-networking-specialty/`, `/archive/retired-certifications/` | partial; 7/10 comments sampled | Source says the last test date was 2026-08-25; the AWS-verified value is 2026-12-31. The current page carries the verified `retiring` status. No separate archive page yet; the archive index records the upcoming retirement. |
| 14 | `1l1pmnr` | The "How long does it take for Exam Results" thread... | 6 | Exam logistics | `/guide/exam-experience/`, `/guide/` | partial; 19/56 comments sampled | No archive. The manual wait-time table is not published as a distribution. The five-business-day statement is sourced to AWS; the thread's instant-result exception is corrected with later reports. |
| 15 | `1it2onf` | Absolute beginners guide to starting on AWS and working way up to Certification levels | 7 | Learning pathways | `/pathways/`, `/pathways/solutions-architect/`, `/pathways/machine-learning/` | partial; 26/63 comments sampled | No archive. The beginner sequence is rebuilt on the pathways pages; free-resource detail lives in preparation and labs. The "skip Cloud Practitioner" opinion is labelled as community advice; conflicting badge counts are not repeated. |
| 16 | `199nbun` | No payment options to learn AWS (with Digital Badges) for Beginners | 8.1 | Free learning | `/prepare/free-learning/`, `/prepare/digital-badges/`, `/labs/` | partial; 19/40 comments sampled | No archive. Volatile free/paid tiers and the AWS Educate simulation caveat are preserved. No badge count is published as current. |
| 17 | `1d1o522` | No payment options to learn AWS (with Digital Badges) - Intermediate level | 8.2 | Free learning | `/prepare/free-learning/`, `/prepare/digital-badges/`, `/labs/aws-skill-builder/` | complete body; 12/15 comments sampled | No archive. The retired AWS Knowledge: Architecting badge and the plan's free/paid flips are labelled historical. |
| 18 | `1t9buyp` | 32 AWS Knowledge Digital Badges & most are FREE | 8.3 | Digital badges | `/prepare/digital-badges/`, `/prepare/microcredentials/` | partial; 10/15 comments sampled | No archive. The 32-badge count is treated as a May 2026 snapshot; "most are free" is not upgraded to "all are free". |
| 19 | `1kx9s2q` | ETC - Emerging Talent Community - FAQ on Rewards / Points | 9 | Programs (historical) | `/programs/rewards/`, `/programs/students/`, `/archive/discontinued-programs/`, `/archive/expired-vouchers/` | partial; 6/16 comments sampled | The 2025 ETC voucher/credit withdrawal is archive material. No successor programme is asserted; current reward availability is not claimed. |
| 20 | `1l1t7a4` | Jon Bonso on Udemy vs Tutorialsdojo.com | 10 | Resource comparison | `/prepare/tutorials-dojo/`, `/prepare/practice-exams/` | complete body; 7/11 comments sampled | No archive. The channel comparison is retained without fixed regional prices or a permanent access-duration claim. |
| 21 | `1hliosn` | AWS Exam Benefit : 50% off any other AWS exam if you pass any AWS Exam | 11 | Exam benefits | `/vouchers/exam-pass-benefit/`, `/guide/exam-benefits/` | complete body; 6/11 comments sampled | No archive. Canonical benefit terms live on the voucher page. The 2024 Certmetrics navigation is dated; comment promo codes are excluded. |
| 22 | `15n62c8` | Mapping practice exam results to predicting real exam performance - "Am I ready?" | 12 | Practice readiness | `/prepare/practice-exam-scores/`, `/prepare/practice-exams/`, `/prepare/study-strategy/` | complete body; 4/5 comments sampled | No archive. The 60/70/80% bands are labelled as 2023 community heuristics, not a score-to-pass mapping or AWS guidance. |
| 23 | `1ogjkqf` | Resources to get hands on for passing exams and beyond | 14 | Hands-on | `/labs/`, `/labs/projects/`, `/labs/aws-skill-builder/` | complete body; 4/4 comments sampled | No archive. The variable free/paid lab split and AWS-account cost caveat are retained. ChatGPT-tagged links and the unverified Skilr domain are excluded. |
| 24 | `1u5rc9m` | 5 official AWS "Microcredentials" for FREE! Hands on Validation of skills! | 15 | Microcredentials | `/prepare/microcredentials/`, `/prepare/digital-badges/`, `/community/resources/` | complete body; 8/10 comments sampled | No archive. The five-credential count is a June 2026 snapshot; the official catalogue is linked instead of inventing names or URLs. |
| 25 | `1prmdv5` | No resale / transfer of 50% exam benefit vouchers in this subreddit | 16 | Community policy | `/community/rules/`, `/vouchers/exam-pass-benefit/`, `/community/resources/` | complete body; 0/0 comments (none posted) | No archive. The non-transfer rule and the AWS Certification Agreement reference are preserved. The page is policy context, not legal advice. |
| **Total: 26** | **26/26 mapped** | **0 orphaned** | — | — | — | **18 complete / 8 partial** | **Every source has a destination or an explicit archive decision.** |

## Partial comment coverage

These eight sources have `retrievalStatus: partial`. The limitation is sampled comment review, not a missing body or a missing extraction.

| # | Reddit ID | Comments sampled | What may be missing |
| --- | --- | --- | --- |
| 1 | `1q0vu4p` | 30/117 | Later eligibility corrections and post-November-2026 offers |
| 5 | `1db1vhf` | 23/55 | Later reports about DVA-C03 scope and provider updates |
| 13 | `1iqaqck` | 7/10 | Nested replies, including provider and retirement discussion |
| 14 | `1l1pmnr` | 19/56 | Later result-timing reports and corrections |
| 15 | `1it2onf` | 26/63 | Later link fixes and 2026 currency checks |
| 16 | `199nbun` | 19/40 | Later free/paid tier changes and AWS Educate corrections |
| 18 | `1t9buyp` | 10/15 | The truncated badge ranking after the Security entry |
| 19 | `1kx9s2q` | 6/16 | Post-August-2025 ETC reward status |

The other 18 sources were marked complete for body retrieval, but their comments were still sampled. No thread in this corpus received a full comment-tree audit.

## Route verification

Method: each final route was resolved under `src/content/docs/` as either `<route>.mdx` or `<route>/index.mdx`; `/` resolves to `src/content/docs/index.mdx`. Legacy redirect stubs under `public/` were not counted as content destinations.

- Unique final destinations in the matrix: 47.
- Routes found: 47/47.
- Missing routes: 0.
- Blockers: none.

The route set includes the 12 current exam pages referenced by the threads, five retired-version archive pages, and the guide, pathway, voucher, preparation, lab, program, community and archive routes used by the matrix.

## Final exam-route mapping

The Phase 2A provisional paths (`/foundational/...`, `/associate/...`, `/professional/...`, `/specialty/...`) are legacy redirects. The final public pages are under `/certs/`.

| Source thread | Source exam | Current page | Archived version page |
| --- | --- | --- | --- |
| `1d1xg1p` | CLF-C02 | `/certs/foundational/cloud-practitioner/` | Not applicable — current |
| `1eazhs2` | AIF-C01 | `/certs/foundational/ai-practitioner/` | Not applicable — current |
| `1d5kkuw` | SAA-C03 | `/certs/associate/solutions-architect-associate/` | Not applicable — current |
| `1db1vhf` | DVA-C02 | `/certs/associate/developer-associate/` (DVA-C03) | `/certs/archive/developer-associate-dva-c02/` |
| `195sbcj` | DEA-C01 | `/certs/associate/data-engineer-associate/` | Not applicable — current |
| `1fn0hrw` | MLA-C01 | `/certs/associate/machine-learning-engineer-associate/` (MLA-C02 beta) | `/certs/archive/machine-learning-engineer-associate-mla-c01/` |
| `1ncudf1` | SOA-C03 | `/certs/associate/cloudops-engineer-associate/` | `/certs/archive/cloudops-engineer-associate-soa-c02/` |
| `1go5tv9` | SAP-C02 | `/certs/professional/solutions-architect-professional/` (SAP-C03) | `/certs/archive/solutions-architect-professional-sap-c02/` |
| `1hpk48l` | DOP-C02 | `/certs/professional/devops-engineer-professional/` | Not applicable — current |
| `1ovzn53` | AIP-C01 | `/certs/professional/generative-ai-developer-professional/` | Not applicable — current |
| `1pahzk0` | SCS-C03 | `/certs/specialty/security-specialty/` | `/certs/archive/security-specialty-scs-c02/` |
| `1iqaqck` | ANS-C01 | `/certs/specialty/advanced-networking-specialty/` | No separate page — retirement recorded on the current page and `/archive/retired-certifications/` |

There is no r/AWSCertifications thread for AIB-C01, so the 13th current exam page is listed on the site but is not represented in this source matrix.

## Notes and limits

- The manifest and extraction records were written before Phase 2C resolved the exam lifecycle. Where they disagree with the verified data, the verified data and current route win; the conflict is recorded in `MIGRATION_REPORT.md`.
- Archive decisions are content decisions, not deletions. Every original Reddit thread is retained as a source link in the replacement FAQ draft; archiving a topic on the wiki does not delete the thread.
- All 25 thread permalinks are retained from the 2026-12-02 extraction manifest. They were not re-fetched during this documentation pass.
- No source was assigned a route that does not exist. No new Reddit content was created, and no Reddit post or comment was modified.
