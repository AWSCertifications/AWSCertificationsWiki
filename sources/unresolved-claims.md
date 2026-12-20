# Unresolved Sources and Claims

Generated: 2026-12-02T09:22:45.301Z

## Maintenance follow-up (2026-12-16)

The 2026-12-16 local maintenance pass rechecked official sources. The machine-readable record is `sources/official-verification-ledger.json`; public updates are in `src/data/changelog.ts` and the pages listed in the final report. This addendum supersedes the dated status statements below where they differ.

### Resolved or reclassified on 2026-12-16

| Claim | Resolution | Evidence |
| --- | --- | --- |
| ETC already retired | Yes. The AWS Educate learner FAQ states the ETC and AWS Educate Job Board were retired on 2026-12-09 in favour of AWS Builder Center. Earlier FAQ text said points and rewards did not transfer and reward requests closed at 12AM UTC that day. | [AWS Educate learner FAQ](https://www.awseducate.com/registration/s/learner-faqs?language=en_US) |
| ETC references on AWS Educate marketing and AWS Academy pages | Stale. Those pages still mention Job Board/ETC access or rewards; the learner FAQ is the current status source. | AWS Educate page, AWS Academy page and FAQ |
| Recertification Skill Builder eligibility | AWS Recertification on 2026-12-16 lists one-year Skill Builder maintenance for SAA-C03, DVA-C03, SOA-C03, DEA-C01, MLA-C02, SAP-C03, DOP-C02, SCS-C03 and ANS-C01. AIB-C01, CLF-C02, AIF-C01 and AIP-C01 do not list it. DEA-C01, MLA-C02, SCS-C03 and ANS-C01 are all listed, so the earlier audit concern is resolved. | [AWS Recertification](https://aws.amazon.com/certification/recertification/) |
| Builder Center badges | Six new badges and six retired badges announced 2026-12-11. Earned badges and rewards remain; in-progress retired-badge progress ended; Student Rewards 7/14/21 milestones unchanged. | [Announcement](https://builder.aws.com/content/3NIfCDpnEaBjtDb173bJmrpjd9J/six-new-badges-are-here-more-ways-to-learn-build-and-connect), [Badges FAQ](https://builder.aws.com/faq#badges) |
| Student Rewards country exclusions | Current FAQ excludes China, Cuba, Iran, North Korea, Syria, Crimea, Tunisia and Donetsk/Luhansk; Hong Kong and Taiwan are not in the current list. Referral rewards have additional exclusions and count referrals linked from 2026-11-20. | [Student Rewards FAQ](https://builder.aws.com/faq#student-rewards) |
| CEE AI Get Certified Challenge voucher | Registration closed 2026-08-25. Up to 5,000 eligible participants; complete learning period and score at least 80% on the pre-test for 3 months premium Skill Builder and a 50% voucher for AIF-C01, Machine Learning Engineer - Associate or AIP-C01; voucher usable on or before 2027-01-30; not beta; cannot combine. | [Challenge page](https://builder.aws.com/content/3Er1Y5Olh0D4EuNKiyDAQbpyzQk/join-the-aws-ai-and-ml-get-certified-challenge-for-central-and-eastern-europe) |
| Microcredential validity and retakes | Catalogue listed 10 on 2026-12-16. AWS Certification FAQs state 12-month validity, renewal from 9 months after passing, and a 25-day wait after a failed attempt; the catalogue also offers a Preview Experience. | Skill Builder catalogue, [AWS Certification FAQs](https://aws.amazon.com/certification/faqs/) |
| DoD SkillBridge link | The old dodskillbridge.defense.gov hostname no longer resolves. The official program site is [skillbridge.mil](https://www.skillbridge.mil/) (DoW SkillBridge). | [DoW SkillBridge](https://www.skillbridge.mil/) |
| Link-check failures | Localhost examples converted to inline code; exact Reddit Help article URLs and the About Udemy announcement URL excluded as browser-only 403 pages; no AWS domain added to exclusions. | `.lycheeignore`, `.lychee.toml`, README, contribution guide |
| AIB-C01 and MLA-C02 status | Both remain beta on 2026-12-16; no beta closing or GA date is published. | AIB-C01 page/guide, MLA page |

### Still unresolved on 2026-12-16

| Claim | What remains unknown | Why |
| --- | --- | --- |
| Student Rewards voucher scope | Cloud Practitioner only vs Cloud Practitioner or AI Practitioner | Two FAQ answers name Cloud Practitioner; a third names Cloud Practitioner or AI Practitioner. The conflict remained in the live FAQ on 2026-12-16. |
| Exam Pass Benefit fixed three-year expiry, beta-pass eligibility, cancellation restoration and stacking | No official statement | The public benefits page and beta policy do not state these terms; community claims are not promoted. |
| AIB-C01 and MLA-C02 beta closing/GA dates | Not published | AIB-C01 early-adopter badge deadline 2027-02-15 is not a GA date; MLA-C02 GA is TBD. |
| APCR voucher amount and 21 December AI Business Strategist distribution | Not confirmed in the 2026 terms / not found | Terms do not state an amount or exam restriction; voucher FAQ describes supply-dependent 100%/50% vouchers and was last checked 2026-12-06. |
| AWS Educate and AWS Academy stale ETC copy | Official pages conflict | The learner FAQ says ETC retired 2026-12-09; the Educate marketing page and Academy page/FAQ still mention ETC or Job Board. |
| Udemy regional prices and per-exam stock | Variable | Product pages were last checked 2026-12-06; the announcement page was live in a browser on 2026-12-16. |

## Voucher follow-up (2026-12-06)

The Vouchers & Benefits refresh rechecked every live route and split vouchers, built-in beta pricing, conditional rewards, paid retake bundles, reimbursements and free recertification. The detailed record is in `sources/voucher-verification-report.md`; the machine-readable record is `sources/official-verification-ledger.json`.

### Resolved or reclassified on 2026-12-06

| Claim | Resolution | Evidence |
| --- | --- | --- |
| re:Invent 2026 voucher is active | Reclassified as **redemption-open** for existing in-person attendees only. The event ended 2026-12-04; no new registration or purchase. The exam appointment is before 2027-01-31 and the voucher expires 2027-01-31 at 11:59 PM PDT. | AWS re:Invent FAQ |
| APCR 2026 is a public voucher | No. It is conditional and restricted to employees of AWS Partner Network organisations; >50% self-paced, >1 live session, one voucher while supplies last, 30-day use. | APCR 2026 terms; APCR voucher FAQ |
| APCR 100% / 50% tiers | The 2026 T&C do not state an amount. The separate APCR voucher FAQ describes 100% primary and 50% secondary vouchers once the primary supply is exhausted. Treat the amount as cohort-specific and supply-dependent. | APCR terms; APCR voucher FAQ |
| APCR December cohort dates | APJC/EMEA Solutions Architect and AI Business Strategist distribution: 2026-12-18. AMER Solutions Architect distribution: 2026-12-21. AI Business Strategist final live session: 2026-12-10. No AI Business Strategist 21 December distribution was found. | APCR voucher FAQ; AWS Partner training schedule |
| Student Rewards voucher scope | Unresolved conflict: one FAQ answer says Cloud Practitioner; another says Cloud Practitioner or AI Practitioner. | Builder Center Student Rewards FAQ |
| Student Rewards voucher limits | One per student, single-use, no replacement for a failed attempt, code issued within eight business days of claiming, redeemable for six months from claim. | Builder Center Student Rewards FAQ |
| AWS Academy student voucher | Institution may request a 50% discount voucher; it redeems to students for 100% of value. Educators may request 100% vouchers. | AWS Academy FAQ |
| Pearson VUE Global Retake is a new offer | No. Opt-in and first attempt closed 2026-11-17; only the 2027-01-04 to 2027-04-07 free retake remains for eligible existing opt-ins. AWS exclusions: ANS, MLA, SAP, DVA and beta. | Pearson VUE terms |
| Udemy 10% and Second Chance | Verified as a third-party paid product: at least 10% advertised, coupons cannot be applied, voucher valid at least nine months from purchase, country-limited, non-refundable, and Second Chance is a paid retake assurance, not an AWS free retake. | Udemy voucher pages and announcement |
| ETC already retired | No. It retires 2026-12-09. On 2026-12-06 it is transition pending; points and rewards do not transfer to Student Rewards. | AWS Educate learner FAQ |
| Free Cloud Quest recertification is a voucher | No. It is a free activity for an active Cloud Practitioner within six months of expiry; completion adds three years. It is not an exam-fee voucher. | AWS Recertification page |
| Beta pricing is a voucher | No. AIB-C01 is $50 beta / $100 standard; MLA-C02 is $75 beta / $150 standard. These are built-in exam prices with no code. | AWS AIB-C01 and MLA-C02 pages |

### Still unresolved on 2026-12-06

| Claim | What remains unknown | Why |
| --- | --- | --- |
| Exam Pass Benefit fixed three-year expiry | No fixed public term | The public benefits page says to check the expiry in the account; only the community explainer states three years. |
| Beta pass earns the 50% Exam Pass Benefit | No official statement either way | The beta policy confirms the certification, not the discount benefit. |
| Cancelled or missed booking restores the benefit | No official statement | The cancellation policy describes the exam fee, not the benefit-restoration mechanics. |
| Multiple passes create multiple stackable vouchers | No published accumulation limit | One benefit per pass is community-described; the public page does not state a stacking or accumulation rule. |
| AIB-C01 beta closing date / GA | Not published | The page gives the early-adopter badge deadline (2027-02-15), not a beta closing date. |
| MLA-C02 beta closing date / GA | Not published | GA is TBD. |
| Udemy regional prices and current per-exam stock | Not stable | Prices vary by exam, bundle, country and promotion; no regional price is published. |
| APCR AI Business Strategist 21 December distribution | No official source found | The voucher FAQ records 18 December for APJC/EMEA AIB and 21 December for AMER Solutions Architect. |

## Phase 2C official verification (2026-12-02)

Phase 2C checked the 13 candidate exams and six retired/transition records against AWS certification pages, official exam guides, AWS Training and Certification announcements, AWS policy pages and Pearson VUE. The detailed evidence is in `sources/exam-verification-report.md`, `sources/voucher-verification-report.md`, `sources/official-resource-audit.md` and `sources/official-verification-ledger.json`.

### Resolved claims

| Claim | Resolution | Evidence |
| --- | --- | --- |
| Thirteen candidate codes, titles and tiers | All 13 are confirmed against current AWS pages and guides. AIB-C01 is a Business-tier exam; the other tiers match the catalogue. | AWS exam pages and guides, accessed 2026-12-02 |
| Lifecycle of all 13 candidates | CLF-C02, AIF-C01, SAA-C03, DVA-C03, SOA-C03, DEA-C01, SAP-C03, DOP-C02, AIP-C01 and SCS-C03 are current; AIB-C01 and MLA-C02 are beta; ANS-C01 is retiring. | AWS pages, September 2026 announcement, October 2025 announcement |
| DVA-C02 to DVA-C03 | DVA-C02 last day 2026-11-30; DVA-C03 GA 2026-12-01. | AWS September 2026 and October 2026 announcements |
| SAP-C02 to SAP-C03 | SAP-C02 last day 2026-11-16; SAP-C03 GA 2026-11-17. | Same announcements |
| SOA-C02 to SOA-C03 | SOA-C02 last day 2025-09-29; SOA-C03 is the renamed CloudOps Engineer exam and is current. | AWS cloud operations rename announcement |
| SCS-C02 to SCS-C03 | SCS-C02 last day 2025-12-01; SCS-C03 current from 2025-12-02. | AWS AI/security announcement and SCS-C03 guide appendix |
| MLA-C01 to MLA-C02 | MLA-C01 English last day 2026-09-28; MLA-C02 beta from 2026-09-29; GA 2027-01-14; MLA-C01 retired in all languages 2027-01-14. | AWS September 2026 announcement |
| ANS-C01 retirement | Last day is 2026-12-31, not 2026-08-25. No replacement certification is named. | AWS ANS-C01 page |
| AIB-C01 duration 130 vs 170 | Different formats: the beta page states 170 minutes/85 questions; the guide states 130 minutes for the standard format. The record publishes the beta value (170) for the current beta lifecycle. | AIB-C01 page, AIB-C01 guide, AWS Before Testing beta policy |
| Exam fees, durations, question counts, passing scores and domain weights | Verified for all 13 candidates from AWS pages and guides. | See exam report per-exam tables |
| Official page and guide URLs | Verified for all 13 candidates. Legacy seed URLs were replaced where the current guide path differs. | AWS pages and AWS Documentation |
| Active vouchers | As of 2026-12-06, APCR 2026 is the only active dated voucher. The re:Invent 2026 in-person voucher is redemption-only after the event ended on 2026-12-04. | AWS re:Invent FAQ; APCR terms |
| AIF2CLOUD status | Expired: AIF-C01 deadline 2026-09-30 and CLF-C02 deadline 2026-11-30 both passed. | Pearson VUE and AWS voucher terms |
| Legacy Professional/Specialty 50% claim | Not supported. The official Q2 2026 offer was a 100% voucher plus a free retake, not 50% off. | AWS voucher campaign terms |
| CEE AI Get Certified Challenge deadline | Registration closed on 2026-08-25, not 2026-08-15. | AWS Builder Center programme page |
| AWS Knowledge: Architecting badge | Retired. The Credly URL redirects to the retired badge. | Credly |
| Builder Center URL | `aws.amazon.com/builder-center/` is 404; current home is `builder.aws.com`. | Direct fetch |
| Legacy Skill Builder deep links | Most old `explore.skillbuilder.aws` course and learning-plan links redirect to a search page or the Skill Builder home. They are not current direct links. | Direct fetch of each legacy URL |

### Unresolved claims after Phase 2C

| Claim | What could not be established | Why |
| --- | --- | --- |
| Release date for AIF-C01, SAA-C03, DEA-C01, DOP-C02, AIP-C01 and ANS-C01 | No first-delivery date | No primary AWS statement was retrieved. Registration or announcement dates were not substituted for delivery dates. |
| Historical guides for SOA-C02, SCS-C02 and MLA-C01 | No live official guide URL | The former guide URLs return HTTP 404. Retirement dates are still verified from announcements. |
| AIB-C01 GA date | No GA date | AWS has announced beta delivery and an early-adopter deadline of 2027-02-15, but no GA date. The record stays beta. |
| AIO-C00 to AIP-C01 transition | No such code | No AWS page, guide or Pearson VUE page uses AIO-C00 or AP1-C01. The official code is AIP-C01. No predecessor is recorded. |
| 25% off plus free retake (Q1 2026) | No official terms or URL | The Reddit thread and legacy page repeat the claim without a primary link. It remains expired and unverified. |
| Pearson VUE 20% voucher offer (2025) | No official terms or URL | No primary page captured. It remains expired and unverified. |
| Udemy 10% voucher and retake terms | **Partially resolved 2026-12-06** | Udemy is still a third party, not an AWS-authorized team-voucher seller. Its pages verify at least 10% advertised savings, a nine-month minimum voucher validity, country-of-purchase limits, no coupon stacking, non-refundable terms and paid Second Chance retake assurance. Exact regional prices and stock remain variable. |
| Community-reported Professional/Specialty 50% voucher | No seller, eligibility or end date | The official Q2 2026 terms describe a different offer. The community report remains unverified. |
| Microcredential count (4 vs 5) | **Resolved on 2026-12-04** | AWS announcements through 2026-09-29 name ten microcredentials: four in April, MLOps in May, three data-analytics credentials in July, and two agentic-AI credentials in September. The old four-versus-five comparison was a dated snapshot, not a conflict. The live catalogue remains authoritative and may list more. |
| Per-thread Reddit claims listed below | Varies | The original per-thread conflicts and stale claims remain as recorded. They are community context, not official facts. |

### Required verification before publication (updated)

- Release dates: only publish a date when an AWS page or announcement states the first delivery date. Six candidate records remain pending.
- Historical guides: do not link a successor guide as if it were the old version. SOA-C02, SCS-C02 and MLA-C01 guide URLs are 404 and stay pending.
- AIB-C01: do not label the exam current or published with a GA date until AWS announces GA. The beta duration is 170 minutes; the standard-format guide value is 130 minutes.
- AIP-C01: use AIP-C01 only. Do not publish AIO-C00, AP1-C01 or any other code as an AWS certification.
- Vouchers: as of 2026-12-06, APCR 2026 is the only active dated voucher. The re:Invent 2026 in-person voucher is redemption-only after the event ended on 2026-12-04. AIF2CLOUD and the Q2 2026 Professional/Specialty purchase window are closed. See the 2026-12-06 follow-up section above for the current split.
- Resource links: replace legacy `explore.skillbuilder.aws` deep links with current Skill Builder category pages; do not republish them as direct course links.
- Reddit claims: keep the per-thread conflicts, stale notes and comment limitations below. They are not resolved by Phase 2C and must not be presented as official facts.

## Inaccessible or incomplete sources

- `1q0vu4p`: 2026 : AWS Vouchers / Exam Discounts / Coupons / Other Certification related promotions: partial. Phase 2A extraction completed from Reddit JSON. Body reviewed in full; 30 of 117 reported comments inspected as a top-ranked/update-relevant sample. 16 recommended links extracted. See sources/reddit-extractions/1q0vu4p.md. Frontmatter declared 8 links; 16 parseable resource links found.
- `1db1vhf`: AWS Certified Developer Associate  (DVA-C02) Resources: partial. Phase 2A extraction completed from Reddit JSON. Body reviewed in full; 23 of 55 reported comments inspected as a top-ranked/update-relevant sample. 15 recommended links extracted. See sources/reddit-extractions/1db1vhf.md.
- `1iqaqck`: AWS Certified Advanced Networking - Specialty (ANS-C01) resources: partial. Phase 2A extraction completed from Reddit JSON. Body reviewed in full; 7 of 10 reported comments inspected as a top-ranked/update-relevant sample. 18 recommended links extracted. See sources/reddit-extractions/1iqaqck.md. Frontmatter declared 15 links; 18 parseable resource links found.
- `1l1pmnr`: The "How long does it take for Exam Results" thread...: partial. Phase 2A extraction completed from Reddit JSON. Body reviewed in full; 19 of 56 reported comments inspected as a top-ranked/update-relevant sample. 0 recommended links extracted. See sources/reddit-extractions/1l1pmnr.md.
- `1it2onf`: Absolute beginners guide to starting on AWS and working way up to Certification levels: partial. Phase 2A extraction completed from Reddit JSON. Body reviewed in full; 26 of 63 reported comments inspected as a top-ranked/update-relevant sample. 17 recommended links extracted. See sources/reddit-extractions/1it2onf.md. Frontmatter declared 15 links; 17 parseable resource links found.
- `199nbun`: No payment options to learn AWS (with Digital Badges) for Beginners: partial. Phase 2A extraction completed from Reddit JSON. Body reviewed in full; 19 of 40 reported comments inspected as a top-ranked/update-relevant sample. 23 recommended links extracted. See sources/reddit-extractions/199nbun.md. Frontmatter declared 19 links; 23 parseable resource links found.
- `1t9buyp`: 32 AWS Knowledge Digital Badges & most are FREE: partial. Phase 2A extraction completed from Reddit JSON. Body reviewed in full; 10 of 15 reported comments inspected as a top-ranked/update-relevant sample. 8 recommended links extracted. See sources/reddit-extractions/1t9buyp.md.
- `1kx9s2q`: ETC - Emerging Talent Community - FAQ on Rewards / Points: partial. Phase 2A extraction completed from Reddit JSON. Body reviewed in full; 6 of 16 reported comments inspected as a top-ranked/update-relevant sample. 3 recommended links extracted. See sources/reddit-extractions/1kx9s2q.md.

## Unresolved conflicts and stale claims

- `1q0vu4p` [conflict]: Only 30 of 117 comments were available in the brief; later eligibility corrections may be missing.
- `1q0vu4p` [conflict]: No offer is confirmed active as of the 2026-12-02 retrieval date; the AIF2CLOUD deadlines have passed.
- `1q0vu4p` [conflict]: The Professional/Specialty 50% offer and Udemy terms are community reports without captured official terms.
- `1q0vu4p` [conflict]: Exam prices and regional exclusions are not stated in the source.
- `1q0vu4p` [stale]: The entire thread is a 2026 snapshot last edited `2026-06-14`. By retrieval on `2026-12-02`, the AIF2CLOUD deadlines (`2026-09-30` for AIF, `2026-11-30` for CLF) had passed.
- `1q0vu4p` [stale]: The 25% plus free-retake offer expired `2026-02-15`, with any retake required by `2026-03-31`.
- `1q0vu4p` [stale]: The Pearson VUE 20% voucher offer expired `2025-12-31`.
- `1q0vu4p` [stale]: ETC vouchers were a 2025 program and were not active in 2026 according to the captured author replies.
- `1q0vu4p` [stale]: The 2023, 2024, and 2025 threads are historical and should not be presented as current offer lists.
- `1q0vu4p` [stale]: The body's "last updated 14-June-2026" banner is itself stale relative to the retrieval date.
- `1q0vu4p` [stale]: Udemy's corporate status and voucher terms may change; the author notes a planned merger with Coursera.
- `1d1xg1p` [conflict]: CLF-C02 is the code used by this 2025 guide; the current exam code and lifecycle need official confirmation.
- `1d1xg1p` [conflict]: The post's claim that official AWS materials were free through the end of 2025 predates retrieval.
- `1d1xg1p` [conflict]: The linked 2025 voucher thread, discount eligibility and retake window are historical and must not be presented as active.
- `1d1xg1p` [conflict]: Udemy prices, the removed Skillbuilder practice-exam trial and third-party course editions are unverified.
- `1d1xg1p` [conflict]: Several commenters describe practice questions as closely matching the live exam; that is a dump-risk warning, not reusable evidence.
- `1d1xg1p` [stale]: The guide still uses CLF-C02 and an exam guide dated September 2025. The current exam code and guide need official verification.
- `1d1xg1p` [stale]: The statement that all official AWS materials were free until the end of 2025 has expired.
- `1d1xg1p` [stale]: The post links a 2025 voucher/discount thread. A newer 2026 thread exists in the related AIF guide and should be used instead after verification.
- `1d1xg1p` [stale]: The free trial for the official practice exam had already been removed in 2024.
- `1d1xg1p` [stale]: The linked YouTube course is a 2024 refresh; it may still be useful, but its coverage of the current exam guide is not established.
- `1d1xg1p` [stale]: Udemy prices, coupon availability and third-party course editions are volatile and were not verified.
- `1d1xg1p` [stale]: Pass scores, study durations and claims of close question matches are anecdotal. The latter may indicate dump-derived content and should not be amplified.
- `1eazhs2` [conflict]: AIF-C01 and the linked exam guide need official confirmation as current at publication.
- `1eazhs2` [conflict]: The guide's pathway still links a 2025 voucher thread while its FAQ links a 2026 thread.
- `1eazhs2` [conflict]: The beta-era price, voucher stacking and code discussions are historical and must not be reused as current terms.
- `1eazhs2` [conflict]: The post's statements about question count and delayed results require checks against the current AWS exam guide.
- `1eazhs2` [conflict]: Third-party courses, practice exams and 2024 Skillbuilder links may have changed.
- `1eazhs2` [stale]: The recommended pathway links a 2025 voucher thread, while the FAQ was updated to a 2026 thread. The older link should not be presented as current.
- `1eazhs2` [stale]: Beta references, the USD 75 beta price, beta-result timing and voucher-stacking discussion belong to 2024. A posted `AWS50Retake2025` code is expired or unverified and should not be reproduced as active.
- `1eazhs2` [stale]: The post says there are 65 questions and that results are not shown immediately. Both claims need confirmation against the current exam guide and delivery provider.
- `1eazhs2` [stale]: The Amazon Q learning-plan URL uses the older `explore.skillbuilder.aws/learning_plan/view/...` form and may redirect or be retired.
- `1eazhs2` [stale]: The freeCodeCamp course, Udemy courses and TutorialsDojo package may have been revised since the linked versions. Course durations and contents are not verified.
- `1eazhs2` [stale]: A commenter's coupon-bearing Udemy link was not carried forward because it is a promotional offer of unknown provenance.
- `1eazhs2` [stale]: Claims that practice questions closely matched the exam are anecdotal and may indicate dump-derived content.
- `1d5kkuw` [conflict]: SAA-C03 and the linked exam guide need official confirmation as current at publication.
- `1d5kkuw` [conflict]: The post's re:Invent 2023 and 2024 scope advice is stale for a December 2026 publication.
- `1d5kkuw` [conflict]: A November 2026 comment from the author says the guide is only about 80% current; no full refresh was verified.
- `1d5kkuw` [conflict]: Skillbuilder search links, paid tiers and third-party course editions may have changed.
- `1d5kkuw` [conflict]: Commenters' practice-question overlap claims and score reports are unverified.
- `1d5kkuw` [stale]: The guide's "last updated" line is June 2025, although a November 2026 comment suggests the date may be inaccurate. Either way, it predates the retrieval date by more than a year.
- `1d5kkuw` [stale]: The recommendation to review re:Invent 2023 and re:Invent 2024 announcements is stale for December 2026. Newer re:Invent material is not covered.
- `1d5kkuw` [stale]: Skillbuilder links are search URLs rather than stable course links and may return different results or require login.
- `1d5kkuw` [stale]: The guide still uses SAA-C03. The current exam code, guide version and lifecycle need official confirmation.
- `1d5kkuw` [stale]: Udemy prices, coupons, regional pricing tactics and the new-account workaround are not stable.
- `1d5kkuw` [stale]: The claim that TutorialsDojo is an AWS Authorized Training Partner and the descriptions of provider differences need current verification.
- `1d5kkuw` [stale]: Pass scores, study durations and question-overlap claims are community anecdotes.
- `1d5kkuw` [stale]: A Cloud Academy/QA branding transition is noted in the post; old links may redirect.
- `1db1vhf` [conflict]: DVA-C02 is treated here as legacy relative to a candidate DVA-C03; the current code, lifecycle and exam guide are unresolved.
- `1db1vhf` [conflict]: The guide was last edited in July 2025, while 2026 commenters report AI and Bedrock topics that the body does not cover.
- `1db1vhf` [conflict]: The author explicitly left the additional-material section incomplete.
- `1db1vhf` [conflict]: Skillbuilder links are written for DVA-C02 and may break or redirect after a code transition.
- `1db1vhf` [conflict]: Several comments promote practice providers with exact-question overlap claims; these are unverified and dump-adjacent.
- `1db1vhf` [stale]: The guide is explicitly written for DVA-C02 and was last edited in July 2025. A candidate DVA-C03 is unresolved, so the code, guide and Skillbuilder links may all be transitional.
- `1db1vhf` [stale]: The recommendation to review re:Invent 2023 announcements is obsolete for a December 2026 publication.
- `1db1vhf` [stale]: The body says the additional-material section will be updated soon but remains incomplete.
- `1db1vhf` [stale]: The 2026 reports of AI, Bedrock and context-management questions are not reflected in the course or topic guidance.
- `1db1vhf` [stale]: Cloud Academy has been rebranded as QA in the guide, but both URLs are retained; the older link may redirect.
- `1db1vhf` [stale]: Udemy pricing, coupons, course versions and practice-exam contents were not verified.
- `1db1vhf` [stale]: Exact-question overlap claims from Skillcertpro and Pass4itexam are dump-adjacent and should not be preserved as endorsements.
- `1db1vhf` [stale]: The guide's "one course is enough" advice is the author's opinion and does not guarantee coverage of newer services.
- `195sbcj` [conflict]: The post says the guide will be updated soon and links a separate January 2026 note about changes to the DEA exam guide.
- `195sbcj` [conflict]: DEA-C01 and the linked guide must be confirmed as current at publication.
- `195sbcj` [conflict]: The author's statement that the scaled passing score is 720 requires official verification.
- `195sbcj` [conflict]: Beta dates, result timing, the 2024 free-retake offer and the former seven-day trial are historical.
- `195sbcj` [conflict]: Community-contributed courses and practice exams are not endorsements, and their prices and quality are unverified.
- `195sbcj` [stale]: The post began as beta-exam coverage and still contains beta-result timing, beta difficulty and early general-availability reactions from 2024.
- `195sbcj` [stale]: The Pearson VUE free-retake offer mentioned in comments expired on 15 April 2024.
- `195sbcj` [stale]: The guide says a seven-day trial for the paid Skillbuilder exam-prep and pretest products used to exist; it does not establish that a trial exists now.
- `195sbcj` [stale]: The post's January 2026 note says an update is still pending and points to a separate discussion of changes to the DEA exam guide. The body may not reflect those changes.
- `195sbcj` [stale]: DEA-C01 needs official confirmation as the current code and guide version at publication.
- `195sbcj` [stale]: The stated scaled passing score of 720 is an author claim that must be checked against AWS's current exam guide.
- `195sbcj` [stale]: TutorialsDojo, Udemy and QA product contents, prices and editions may have changed.
- `195sbcj` [stale]: Exam-feedback links from 2024 are historical experiences, not current scope guidance.
- `195sbcj` [stale]: Community-contributed courses were already noted as costing more than the author's usual practice-exam purchases; no current price should be inferred.
- `1fn0hrw` [conflict]: MLA-C01 versus a later MLA-C02 revision is not evidenced in this brief; confirm the live exam code and lifecycle before publishing.
- `1fn0hrw` [conflict]: SkillBuilder search URLs are query links that may return different learning plans over time.
- `1fn0hrw` [conflict]: Several named books and practice-test offers are self-promotional comment links; edition and quality are unverified.
- `1fn0hrw` [stale]: The body still contains beta-era wording ("the exam is still in BETA", beta FAQ, beta retake rules) although the same post states the exam is no longer in beta and was last edited in October 2025. The two statements are internally inconsistent.
- `1fn0hrw` [stale]: The `ME1-C01` code is described by the author as the beta code; it should not be presented as a separate certification.
- `1fn0hrw` [stale]: The "2025 Vouchers / Discounts" link is tied to 2025 and has since been superseded by the 2026 vouchers thread.
- `1fn0hrw` [stale]: Udemy price thresholds (USD 15 for courses, "never over" guidance) are point-in-time advice, not current prices.
- `1fn0hrw` [stale]: The TutorialsDojo full practice exam URL carries a `2024` slug; confirm whether a newer edition exists.
- `1fn0hrw` [stale]: The Notion notes URL is a personal workspace link with no stability guarantee.
- `1fn0hrw` [stale]: The Amazon `a.co` short link is opaque and should be resolved to a stable ISBN or publisher page before publication.
- `1fn0hrw` [stale]: The exam guide is a static PDF hosted on `d1.awsstatic.com`; AWS may move or replace it.
- `1ncudf1` [conflict]: Body is dated 1-Oct-2025 and states third-party courses were not yet updated; later comments report refreshes that are not incorporated.
- `1ncudf1` [conflict]: The AWS Educate voucher discussion in comments is unresolved and time-bound.
- `1ncudf1` [conflict]: Several comment links are promotional practice-test listings of unverified quality.
- `1ncudf1` [stale]: The entire "Important NOTE" about third-party providers not having updated courses reflects September/October 2025 and is contradicted by later comments about Cantrill and by TutorialsDojo's SOA-C03 listing.
- `1ncudf1` [stale]: Neil Davis's course and practice exams still carry SysOps titles and may still target SOA-C02 content; verify before recommending.
- `1ncudf1` [stale]: Stephane Maarek's SOA course update status is asserted as of October 2025 only.
- `1ncudf1` [stale]: The empty link labelled "Paid Official Practice exams from Skillbuilder" is a broken reference in the body; the real pretest link appears elsewhere.
- `1ncudf1` [stale]: The post links the 2025 discounts thread; a 2026 vouchers thread now exists.
- `1ncudf1` [stale]: QA Learning was formerly Cloud Academy; older references and URLs may still use the Cloud Academy name.
- `1ncudf1` [stale]: Udemy price guidance (never more than USD 20) is point-in-time advice.
- `1go5tv9` [conflict]: The brief provides no evidence of a candidate SAP-C03; confirm whether SAP-C02 is still the live code before publishing.
- `1go5tv9` [conflict]: Three of fourteen reported comments are not shown in the brief (one is marked removed by Reddit), so comment coverage is partial.
- `1go5tv9` [conflict]: The guide's QA/Cloud Academy link points at an SAA-C03 path, not the SA Pro path.
- `1go5tv9` [stale]: The guide was last edited in April 2026 and still treats SAP-C02 as current. The brief contains no SAP-C03 evidence, but a successor exam is plausible given AWS's versioning cadence; verify before publishing the code as current.
- `1go5tv9` [stale]: The exam guide PDF link is explicitly labelled older than the docs page; it may not reflect the latest domain weighting.
- `1go5tv9` [stale]: The QA/Cloud Academy URL points to an SAA-C03 associate learning path, not the professional path, and appears to be a copy/paste error.
- `1go5tv9` [stale]: The Stephane Maarek link description mentions the Associate course, which conflicts with the surrounding SA Pro context.
- `1go5tv9` [stale]: The 2025-era references to a removed SkillBuilder free trial and "re:Invent 2023" announcements are stale.
- `1go5tv9` [stale]: Cloud Academy has been folded into QA Learning; older branding and paths may redirect or disappear.
- `1go5tv9` [stale]: TutorialsDojo link is given as a bare domain, so the specific SA Pro question bank is not deep-linked.
- `1hpk48l` [conflict]: The guide's 'AWS Official Practice exam' link points to the SAP-C02 practice exam, not DOP-C02.
- `1hpk48l` [conflict]: The 'Additional Material' section is explicitly unfinished in the body.
- `1hpk48l` [conflict]: Comment sample is thin and includes dump-site promotion; only 6 of 10 comments are shown in the brief.
- `1hpk48l` [stale]: Last edited March 2025; references to "re:Invent 2023/2024", the 2025 vouchers thread and a removed SkillBuilder free trial are stale.
- `1hpk48l` [stale]: The official practice-exam link is wrong for this certification (SAP-C02 URL), so any claim that the guide links a DOP-C02 official practice exam is unsupported.
- `1hpk48l` [stale]: The guide states it could not find a Neil Davis DOP-C02 video course; that availability may have changed.
- `1hpk48l` [stale]: "Additional Material" is an empty placeholder, so the guide's coverage of supplementary topics is incomplete.
- `1hpk48l` [stale]: Udemy price guidance (never more than USD 20) is point-in-time advice.
- `1hpk48l` [stale]: AWS documentation and SkillBuilder course links use legacy `explore.skillbuilder.aws` paths that may redirect.
- `1ovzn53` [conflict]: The post states a USD 300 exam fee, but commenters report booking at USD 75 and EUR 83 with discounts; pricing is inconsistent and unverified.
- `1ovzn53` [conflict]: The beta code is written as AP1-C01 in the post; this may be a typo and needs official confirmation.
- `1ovzn53` [conflict]: One late comment is truncated in the brief, so its full account is unavailable.
- `1ovzn53` [stale]: The body states the exam costs USD 300 plus taxes. Comment-reported booking amounts (USD 75, EUR 83) do not reconcile with a simple 50% discount, so the price cannot be published without checking AWS's current fee page.
- `1ovzn53` [stale]: The post says the beta code was AP1-C01; the official code is AIP-C01, and the beta label may be a typo. Do not present AP1-C01 as a separate valid certification code.
- `1ovzn53` [stale]: Beta-era guidance and "everyone who wrote before 1 April sat the beta" are historical.
- `1ovzn53` [stale]: Frank Kane Udemy links have broken repeatedly; both the course and practice-exam URLs need checking.
- `1ovzn53` [stale]: The SkillBuilder and LinkedIn Learning URLs may redirect or require institutional access.
- `1ovzn53` [stale]: Recertification scope was sourced informally and may lag the official page.
- `1ovzn53` [stale]: The 2026 vouchers thread linked in the post is current at retrieval but is itself time-bound.
- `1ovzn53` [stale]: Skill Builder pricing in comments (about USD 30 per month) is user-reported, not verified.
- `1pahzk0` [conflict]: Course coverage claims for SCS-C03 are author spot-checks only; verify each provider's current outline coverage.
- `1pahzk0` [conflict]: Body mixes 2025 and 2026 dates (see 'As of 9-March-2025' caveat under Stéphane Maarek).
- `1pahzk0` [conflict]: SAA-to-Specialty 50% discount claim is unverified.
- `1pahzk0` [stale]: The post's framing that "the exam is new and hasn't yet started" was accurate in late 2025 but is stale by retrieval; SCS-C03 has since had public pass reports in the same thread.
- `1pahzk0` [stale]: The Cantrill caveat ("as of 30-Nov-2025 the course does not look to include any SCS-C03 domains") and the Maarek caveat dated "9-March-2025" inside a body last edited 9-March-2026 are both snapshots. Provider coverage may have changed; the 2025/2026 date mismatch looks like an author typo.
- `1pahzk0` [stale]: Tutorials Dojo content being "C02 only for now" is explicitly a temporary state per the author.
- `1pahzk0` [stale]: The vouchers link points at a 2025-dated thread; discount programs are annual and likely superseded.
- `1pahzk0` [stale]: Udemy pricing guidance ("never pay more than USD 20") reflects the author's observation of list-vs-discount pricing, not a policy.
- `1iqaqck` [conflict]: Retirement claim (last exam day 2026-08-25) is unverified and must be checked against AWS before publishing.
- `1iqaqck` [conflict]: Three nested replies from the thread were not included in the brief.
- `1iqaqck` [conflict]: Course-provider coverage claims are author impressions, not verified outlines.
- `1iqaqck` [stale]: **Retirement status is the main issue.** The body states the exam is being retired, with a last test date of 2026-08-25, and that existing certifications stay valid for the standard three years. The brief's instruction is to flag this as unverified: the date passed before this extraction's retrieval date, so the claim must be checked against AWS before the wiki presents the exam as bookable or closed.
- `1iqaqck` [stale]: The body's scope commentary ("anything from re:Invent 2023 is now in scope… re:Invent 2024 not until later into 2025") was written for a 2025 exam cycle and is stale.
- `1iqaqck` [stale]: The CBT Nuggets question and the general "subreddit favourites" framing date from February 2025.
- `1iqaqck` [stale]: The vouchers link is a 2025 thread.
- `1iqaqck` [stale]: The post still recommends preparing for and booking the exam while its own header says the exam is retiring; the two halves of the page are in tension and should not be merged uncritically.
- `1l1pmnr` [conflict]: The '5 business days' official deadline is the author's restatement, not a cited AWS policy.
- `1l1pmnr` [conflict]: Post says only Cloud Practitioner returns a result at test end, but a later comment reports an instant AI Practitioner pass and a non-instant Cloud Practitioner result.
- `1l1pmnr` [conflict]: Only 19 of 56 comments were available in the brief; the results table is a partial snapshot.
- `1l1pmnr` [stale]: The body's manual table (`2–5h: 3`, `6–10h: 4`, `11–24h: 1`, `1–2 days: 1`, `>2 days: 1`, plus empty buckets) reflects responses as of the 2025-10 edit and was never completed. Do not present it as a distribution.
- `1l1pmnr` [stale]: The "only Cloud Practitioner returns an instant result" statement appears to be superseded by the AI Practitioner report and needs re-checking against current AWS exam pages.
- `1l1pmnr` [stale]: Exam codes mentioned in comments (SAA-C03, DVA-C02, SOA-C03, SAP, AIF) are current-generation but will age; keep them as historical context only.
- `1l1pmnr` [stale]: The 5-business-day figure is repeated community lore and should be sourced to AWS, not to this thread.
- `1it2onf` [conflict]: Author warns the Skill Builder refresh may have broken some links; several URLs need re-testing.
- `1it2onf` [conflict]: Badge count conflicts with the companion post (10 here, 11 there).
- `1it2onf` [conflict]: Voucher/reward eligibility described in comments is time-limited and unverified.
- `1it2onf` [stale]: The author's own note at the top: the Skill Builder refresh may have broken links. Several Skill Builder URLs in the body are long, hash-based learning-plan links and are the most likely to have moved.
- `1it2onf` [stale]: Cloud Quest Cloud Practitioner has moved in and out of the paid tier; the post calls it optional and the author notes tier changes. Do not present it as reliably free.
- `1it2onf` [stale]: SimuLearn GenAI access is described as varying over time ("was free for a short while").
- `1it2onf` [stale]: Free exam-voucher rewards tied to AWS Educate / Emerging Talent Community are described as largely gone by mid-2025. The body's phrasing ("previously helped with earning vouchers - currently there are not much rewards") is honest but easy to misread as a current benefit.
- `1it2onf` [stale]: The recommendation to skip Cloud Practitioner is a 2025-2026 opinion tied to voucher economics that no longer apply cleanly.
- `1it2onf` [stale]: Badge counts conflict between this post (10) and the companion beginner post (11).
- `1it2onf` [stale]: Card Clash and trivia URLs point at Skill Builder search/legacy paths rather than stable course pages.
- `199nbun` [conflict]: Free/paid tier status of Cloud Quest and SimuLearn changes repeatedly; all access claims need re-checking.
- `199nbun` [conflict]: AWS Educate badge count and Emerging Talent Community voucher benefit are unverified.
- `199nbun` [conflict]: Only 19 of 40 comments were available in the brief.
- `199nbun` [stale]: Post is from January 2024 and last edited 2025-09-05; the AWS training estate has changed materially since, including at least one Skill Builder refresh.
- `199nbun` [stale]: **Cloud Quest Cloud Practitioner is stated to have moved to the paid tier.** The same post still describes it as free in the body text, so the two statements conflict; the author's later beginner roadmap leaves it optional.
- `199nbun` [stale]: SimuLearn and Cloud Quest GenAI were "newly free" at different points in 2025; free access has historically flipped. Treat all free-tier claims as volatile.
- `199nbun` [stale]: "Knowing Generative AI is going to be a key skill in 2025 and beyond" is dated framing.
- `199nbun` [stale]: AWS Educate's Emerging Talent Community is described as a route to exam vouchers; the author hedges ("possibly vouchers"), and a later comment on the companion post reports those rewards ending. Do not present as a current benefit.
- `199nbun` [stale]: The Twitch "Power Hour" walkthrough series may not have a current archive; live-only content is not durable.
- `199nbun` [stale]: Skill Builder URLs are legacy `explore.skillbuilder.aws` course-view paths, several of which broke in the platform refresh.
- `199nbun` [stale]: Badge count (11) conflicts with the companion roadmap (10).
- `1d1o522` [conflict]: Free/subscription status of each Skill Builder learning plan is volatile and must be rechecked.
- `1d1o522` [conflict]: The AWS Knowledge: Architecting badge is retired; the plan's current state and any replacement pathway need official confirmation.
- `1d1o522` [conflict]: Several course and badge links may redirect or 404 after the 2025 Skill Builder catalogue changes.
- `1d1o522` [stale]: The AWS Knowledge: Architecting badge is explicitly retired in the post; the June 2025 edit supersedes the original instructions.
- `1d1o522` [stale]: The "all of this learning is free" claim is contradicted by the post's own update and by the author's comments about paid-tier movement.
- `1d1o522` [stale]: The 2024-refreshed Andrew Brown course may have been superseded; no newer version is referenced.
- `1d1o522` [stale]: The post links to a "2025 Vouchers / Discounts" thread, which is stale by 2026.
- `1d1o522` [stale]: Badge availability, Credly links and Skill Builder learning-plan IDs are all subject to change and several were already broken or redirected at the time of the edit.
- `1t9buyp` [conflict]: The author's ranked Good/Bad/Ugly comment is truncated in the brief after the Security entry; the remaining badge rankings were not reviewable.
- `1t9buyp` [conflict]: The '32 badges' count and each badge's free status were true for the author in May 2026 and need rechecking.
- `1t9buyp` [conflict]: Lab/free-tier cost exposure is only answered anecdotally; no official statement was captured.
- `1t9buyp` [stale]: The count of 32 badges is a May 2026 snapshot; AWS adds and retires badges, and the author had already seen earlier ones removed.
- `1t9buyp` [stale]: "Most are free" is not "all are free"; the author did not validate every badge, and some paths may include subscription content or labs.
- `1t9buyp` [stale]: The claim that a failed assessment can be retaken after 24 hours indefinitely is the author's experience and should not be published as policy.
- `1t9buyp` [stale]: The voucher offer in the comments is not a program fact and may be a scam or a terms violation.
- `1kx9s2q` [conflict]: Only 6 of 16 reported comments were available in the brief, and none add post-August-2025 reward status.
- `1kx9s2q` [conflict]: The post describes suspended/removed voucher rewards as of 2025; current ETC reward availability is unverified.
- `1kx9s2q` [conflict]: No official AWS statement on a successor or replacement rewards program is cited, so none may be asserted.
- `1kx9s2q` [stale]: The voucher and AWS credit rewards described were removed in 2025; the post itself is a record of that removal, not a current guide to earning them.
- `1kx9s2q` [stale]: The "select few post-March 2025 sign-ups still see vouchers" observation dates from the 2025-08-17 edit and may no longer hold.
- `1kx9s2q` [stale]: The struck-through rival-cloud sweepstakes is explicitly marked expired in the post.
- `1kx9s2q` [stale]: All linked Reddit threads about voucher removal are 2025 discussions and describe a state that may since have changed.
- `1kx9s2q` [stale]: The AWS Educate FAQ wording about points never expiring should be treated as a historical quote until the live page is checked.
- `1l1t7a4` [conflict]: Udemy regional pricing and sale pricing change constantly; no price should be published from this thread.
- `1l1t7a4` [conflict]: Whether Udemy's newer review/practice mode is available on every Jon Bonso course is unverified.
- `1l1t7a4` [conflict]: One long comparison comment was truncated in the brief; its full detail was not reviewed.
- `1l1t7a4` [stale]: Regional Udemy pricing cited in the post (for example a Rs 399 / roughly $5 price in India versus $15-20 elsewhere) is illustrative and volatile; do not publish it as current.
- `1l1t7a4` [stale]: The claim that direct Tutorials Dojo access is one year only reflects the 2025-2026 terms and should be rechecked.
- `1l1t7a4` [stale]: The struck-through sentence about Udemy lacking review mode is obsolete as of the May 2026 edit.
- `1l1t7a4` [stale]: Course availability by exam changes; the DEA gap reported in June 2025 may or may not still exist.
- `1l1t7a4` [stale]: Tutorials Dojo's FAQ table and UI may have changed since the screenshot was taken.
- `1hliosn` [conflict]: Benefit validity, expiry and Certmetrics navigation are from December 2024 and need rechecking against current AWS terms.
- `1hliosn` [conflict]: Promo codes mentioned in comments are separate offers, unverified and may be expired or invalid.
- `1hliosn` [conflict]: No official AWS page confirming the 3-year benefit window is linked in the thread; only the Certmetrics terms page is cited.
- `1hliosn` [stale]: The linked 2025 vouchers/discounts thread is out of date for 2026.
- `1hliosn` [stale]: The promo code deadline of 21 May 2025 in the comments has expired.
- `1hliosn` [stale]: The author's description of Certmetrics menus reflects December 2024 and the portal may have changed.
- `1hliosn` [stale]: The three-year expiry and certification-linked availability are stated by the author, not quoted from an official page in the post; they need revalidation.
- `1hliosn` [stale]: Promo codes mentioned by commenters are time-limited and may be invalid, region-specific or not genuine.
- `15n62c8` [conflict]: No quantified practice-score-to-pass mapping exists; score bands are the author's informal observations, not data.
- `15n62c8` [conflict]: One of the five reported comments was not present in the retrieved sample.
- `15n62c8` [conflict]: Practice exam products and their question banks have changed since 2023.
- `15n62c8` [stale]: The post is from August 2023 and refers to practice products and question banks as they existed then. Specific banks, course versions, and question counts may have changed.
- `15n62c8` [stale]: The 60/70/80% bands are the author's informal observations from browsing the subreddit, not measured correlations. They should not be presented as current AWS guidance or as statistically supported thresholds.
- `15n62c8` [stale]: No exam code or passing score is stated, so nothing in the post is tied to a specific certification version.
- `1ogjkqf` [conflict]: Free/paid status and pricing for third-party platforms were not verified and may have changed since late 2025.
- `1ogjkqf` [conflict]: Some AWS labs require an AWS account; possible AWS service charges are not addressed in the post.
- `1ogjkqf` [conflict]: One comment's resource list carries ChatGPT referral parameters and one unverified domain; provenance is weak.
- `1ogjkqf` [stale]: The post was last edited `2025-11-23`; platform catalogs, free-tier boundaries, and prices may have changed.
- `1ogjkqf` [stale]: The note that some Well-Architected Labs were unavailable for revision was a transient condition, not a permanent gap.
- `1ogjkqf` [stale]: The Terraform course and Cloud Resume Challenge are versioned or fee-based products; confirm the current edition and price.
- `1ogjkqf` [stale]: AWS Builder Labs' free/paid split is variable and should not be presented as a fixed catalog.
- `1ogjkqf` [stale]: The Skilr domain and the ChatGPT-tagged links are not reliable enough for publication without verification.
- `1u5rc9m` [conflict]: The five microcredential names and individual catalog URLs are not enumerated in the captured body or comments.
- `1u5rc9m` [conflict]: Two of the ten reported comments were not present in the retrieved sample.
- `1u5rc9m` [conflict]: Free access, badge issuance, and renewal terms are time-sensitive and require current verification.
- `1u5rc9m` [stale]: "There are now 5" is accurate only as of June 2026. AWS may have added, renamed, retired, or re-priced credentials by the retrieval date.
- `1u5rc9m` [stale]: The statement that the credentials are free reflects a change from the original paid-tier launch and could change again.
- `1u5rc9m` [stale]: The preview image URL is Reddit-hosted and may expire; it is not a stable source.
- `1u5rc9m` [stale]: The comparison with brain dumps and proctored exams is the author's opinion, not an AWS assessment-integrity statement.
- `1prmdv5` [conflict]: No comments were posted, so there is no community discussion or correction to incorporate.
- `1prmdv5` [conflict]: The quoted AWS Certification Agreement section and its numbering must be checked against the current agreement.
- `1prmdv5` [stale]: The post is from December 2025. The AWS Certification Agreement may have been revised since then; the section number, wording, and remedy language should be checked against the current version.
- `1prmdv5` [stale]: The 50% exam benefit program itself may have changed in eligibility, timing, or redemption mechanics. This post describes the non-transfer rule, not the full benefit terms.
- `1prmdv5` [stale]: No specific voucher code, price, or expiry is stated, so there is no dated offer to expire.

## Required verification before publication

- Exam codes, lifecycle status, fees, durations, question counts, domains and retirement dates: verify against official AWS exam pages/guides.
- Voucher codes, eligibility, expiry and transfer terms: verify against AWS/Pearson VUE or the issuing provider.
- Course versions and exam-code coverage: verify the provider's current syllabus.
- Reddit comment claims (discount codes, pass scores, exam-question overlap): keep as community-reported, not fact.

## Maintenance review (2026-12-04)

The post-launch review rechecked the following claims and added official sources. It did not resolve unrelated Reddit claims or invent replacement programmes.

### Resolved or clarified

| Claim | Result | Evidence |
| --- | --- | --- |
| Recertification is only an exam retake | Clarified: AWS lists a three-year exam-based renewal and a one-year Skill Builder maintenance route for eligible certifications. Maintenance needs an active certification within 90 days of expiration and a paid Skill Builder subscription. | AWS Recertification, accessed 2026-12-04 |
| Cloud Practitioner has no non-exam recertification | Corrected: AWS lists the free Cloud Quest: Recertify Cloud Practitioner activity, with a six-month eligibility window and a three-year extension. | AWS Recertification and Skill Builder activity, accessed 2026-12-04 |
| The 50% Exam Pass Benefit is part of Skill Builder maintenance | Not supported. The 50% benefit is an exam discount; Skill Builder maintenance is a separate paid-subscription route. | AWS Recertification and Benefits pages, accessed 2026-12-04 |
| Microcredential count is four or five | Resolved as a dated list: AWS announcements through 2026-09-29 name ten credentials. The live catalogue is authoritative and may list more. | AWS April, May, July and September 2026 announcements; catalogue checked 2026-12-04 |
| AIB-C01 has no official preparation resources | Corrected: AWS published 13 digital modules across four domains, an Exam Prep Plan, a 20-question Practice Question Set and walk-through questions. The Early Adopter badge deadline is 2027-02-15. | AWS 2026-09-01 announcement and Skill Builder pages, checked 2026-12-04 |
| DVA-C03 and SAP-C03 have no current exam-prep plans | Corrected: AWS announced both Exam Prep Plans on 2026-10-27. Some plan content requires a subscription. | AWS 2026-10-27 announcement and Skill Builder plans, checked 2026-12-04 |
| All Cloud Quest content is free | Not supported. Free accounts get limited access to most immersive learning; a subscription unlocks the full suite. | AWS immersive-learning page, checked 2026-12-04 |
| AIF-C01 Italian and German retire in the future | Corrected: the 2026-10-15 language-retirement date has passed. The overall AIF-C01 exam remains current in the other languages. | AWS AI Practitioner page, checked 2026-12-04 |
| ANS-C01 guide has not changed | Corrected: version 1.1 was published 2026-11-26 and removed five services from the out-of-scope list. No replacement domain weights were published, and the services are not added to the in-scope list. | ANS-C01 revisions, in-scope and out-of-scope pages, checked 2026-12-04 |

### Still unresolved

- AIB-C01 general-availability date: AWS has still not announced one. The record remains beta.
- Microcredential expiry, renewal, attempt limits and retake rules: the announcements do not state a universal policy. Check the individual assessment page.
- Whether the current live Skill Builder catalogue contains more than the ten named credentials: the catalogue is dynamic; this review does not freeze a total.
- ANS-C01 replacement certification: AWS still names none. Do not present another exam as a direct replacement.
- Any claim about third-party AIB-C01, DVA-C03 or SAP-C03 course coverage: no third-party resource was verified by this review.

## Correction notice (2026-12-19)

This is a historical research record. Later verification confirmed that AWS does not publish separate beta passing scores for AIB-C01 or MLA-C02; any earlier statement treating 700 or 720 as a verified beta threshold is unverified and must not be used. The standard-format guide minimum is not a published beta threshold. See the current `src/data/exams.ts` and `sources/site-wide-audit-remediation-2026-12-18.md` remediation record.
