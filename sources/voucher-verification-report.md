# Voucher verification report

Reference date: 2026-12-06

Scope: the five Vouchers & Benefits pages, `src/data/vouchers.ts`, the voucher table component, the official voucher ledger, the prior voucher report and the 2026 Reddit voucher thread. Each live offer was rechecked against AWS, Pearson VUE, AWS Builder Center, AWS Academy, the VA or the named issuer. No offer is presented as active without exact verified terms.

## Status summary

| Route | Type | Status on 2026-12-06 | Verification |
| --- | --- | --- | --- |
| AWS re:Invent 2026 in-person attendee voucher | Event voucher | Event ended 2026-12-04; redemption only for existing in-person attendees through 2027-01-31 | Verified, AWS re:Invent FAQ |
| AWS Partner Certification Readiness (APCR) 2026 | Conditional partner-employee voucher | Active while supplies last; programme ends 2026-12-31 at 5:00 PM PDT | Verified, APCR terms and voucher FAQ |
| AWS Exam Pass Benefit | Standing account benefit | Active; account-bound; no fixed public expiry stated | Verified, AWS benefits page and FAQ |
| AIB-C01 beta pricing | Built-in beta exam price | $50 beta / $100 standard; beta open; no published closing date | Verified, AWS exam page |
| MLA-C02 beta pricing | Built-in beta exam price | $75 beta / $150 standard; English only; GA TBD | Verified, AWS exam page |
| AWS Student Rewards | Milestone reward | Ongoing; one $100 Foundational voucher at 21 badges | Verified, Builder Center page and FAQ |
| AWS Academy | Institution programme | Ongoing; institution-requested student 50% voucher; educator 100% | Verified, AWS Academy FAQ |
| Pearson VUE Global Retake 2026 | Free retake for existing opt-ins | Opt-in closed 2026-11-17; retake window 2027-01-04 to 2027-04-07 | Verified, Pearson VUE terms |
| Q2 2026 Professional/Specialty voucher with free retake | Prepaid voucher | Purchases closed 2026-06-30 16:00 UTC; initial exam to 2026-12-31; retake to 2027-04-30 | Verified, AWS voucher terms |
| AIF2CLOUD | Expired campaign | AIF-C01 deadline 2026-09-30; CLF-C02 deadline 2026-11-30 | Verified, Pearson VUE and AWS terms |
| AWS AI Get Certified Challenge for CEE | Closed conditional programme | Registration closed 2026-08-25; possible voucher after December pre-assessment | Verified, AWS Builder Center |
| Emerging Talent Community | Retiring programme | Retires 2026-12-09; points and rewards do not transfer | Verified, AWS Educate learner FAQ |
| Udemy voucher + Second Chance | Paid third-party bundle | Available; 10% claim; no coupon stacking; paid retake assurance | Verified as a third-party product, not an AWS offer |
| US GI Bill / O2O / SpouseWorks | Reimbursement or funding | Route-specific; not an AWS voucher | Verified, VA / AWS / IVMF / Military OneSource |
| 25% off any exam plus free retake (Q1 2026) | Community claim | Expired; no official terms captured | Unverified |
| Pearson VUE 20% off AWS exam vouchers | Community claim | Expired 2025-12-31; no primary terms captured | Unverified |
| Community-reported Professional/Specialty 50% voucher | Community claim | Contradicted by official Q2 2026 terms | Unverified |

## A. AWS 50% Exam Pass Benefit

Verified:

- AWS lists a **50% discount voucher** for certified individuals, applicable to recertification or any other AWS exam.
- The voucher is in the **Benefits** section of the AWS Certification Account; benefits are available within **five business days** after passing.
- It is **single-use**. AWS's FAQ says exam vouchers are valid for a single use.
- It is **non-transferable** under the AWS Certification Agreement.
- The public benefits page does **not** state a fixed three-year expiry. The account shows the expiry.
- Voucher expiration dates **cannot be extended**.
- The booking flow has one voucher field; campaign terms prohibit combining offers. Treat it as one discount per booking.
- A failed attempt does not earn a benefit. If the benefit is used on a failed attempt, it is normally spent.

Not verified:

- A fixed three-year term tied to certification validity. The community explainer says this; the public benefits page does not.
- Whether a **beta pass** generates the benefit. The beta policy says a pass earns the certification, but not that it issues the 50% benefit.
- Whether a **cancelled or missed booking** restores the benefit. The official pages describe the fee/refund rule but not the voucher-restoration mechanics.
- An accumulation limit for multiple passes. The community pattern is one benefit per pass, but AWS does not publish a limit.

Tier values (standard USD, before tax):

| Tier | Standard fee | 50% benefit price |
| --- | ---: | ---: |
| Business | $100 | $50 |
| Foundational | $100 | $50 |
| Associate | $150 | $75 |
| Professional | $300 | $150 |
| Specialty | $300 | $150 |

## B. Beta pricing

AIB-C01:

- $50 beta; $100 standard.
- 170 minutes, 85 questions.
- English and Japanese.
- Beta registration opened 2026-09-01; delivery began 2026-09-29.
- The early-adopter badge deadline is **2027-02-15**, but that is not a beta closing date.
- No beta closing or GA date is published.

MLA-C02:

- $75 beta; $150 standard.
- 170 minutes, 85 questions.
- **English only** during beta; additional languages at GA.
- Registration opened 2026-09-01; delivery began 2026-09-29.
- GA is **TBD**; no beta closing date is published.

These are built-in exam prices, not vouchers and not codes. They are deliberately not added to the dated voucher array.

## C. AWS Student Rewards

Verified:

- SheerID verification for students at eligible accredited higher-education institutions; 18+.
- Completing verification and the Builder Center profile unlocks **12 months of Skill Builder**.
- 7 badges: **$10 AWS credits**.
- 14 badges: a further **$20 AWS credits**.
- 21 badges: a **$100 AWS Certification voucher**, usable toward a Foundational exam and covering the full fee up to $100.
- The voucher code is issued within **eight business days** of selecting **Claim voucher**.
- The voucher is redeemable for **six months from the date it is claimed**, not from the date the badge was earned.
- One voucher per student; single-use; **no replacement for a failed attempt**; retake cost is the student's.
- Verified status lasts **11 months**; earned rewards are honoured, but new rewards stop until re-verification.
- Rewards are non-transferable; credits go to the student's own AWS account.
- One FAQ answer says the voucher is for **Cloud Practitioner**; another says **Cloud Practitioner or AI Practitioner**. The conflict is unresolved and recorded in the page.

Separate from ETC: Student Rewards has its own SheerID and badge requirements. ETC membership, points or progress do not confer eligibility.

## D. AWS Academy

Verified:

- Membership is at the institution level; a Program Administrator applies, accepts terms and nominates educators.
- Students do not sign up individually.
- Member institutions may request a **50% discount voucher** for student AWS Certification exams; the voucher **redeems to students for 100% of its value**.
- Educators may request **100% discount vouchers**.
- Students receive a complimentary 12-month Skill Builder subscription.
- Access is institution-controlled; the public page does not state a universal student entitlement or a public code.

## E. APCR 2026

Verified from the 2026 terms:

- 18+; employee of an AWS Partner registered with the AWS Partner Network.
- Register for an APCR programme.
- Complete **more than 50%** of the assigned self-paced digital learning plan.
- Attend **more than one** live session.
- One voucher per participant while supplies last; participation in multiple programmes does not add vouchers.
- Voucher must be used within **30 days of receipt**; unused vouchers may be revoked.
- One exam attempt; a failed attempt is retaken at the participant's cost.
- Voucher is tied to the cohort's exam track.
- Cannot be combined with other offers; non-transferable; not resellable.
- Programme ends **2026-12-31 at 5:00 PM PDT**.
- Excludes Argentina, Brazil, France, Germany, Italy, Mexico, Quebec, Russia, Spain, Cuba, Iran, North Korea, Syria and the Crimea region.

Verified from the APCR voucher FAQ:

- Primary vouchers cover 100%; secondary vouchers cover 50% once the primary supply is exhausted.
- The voucher is exam-specific.
- Registration, attendance and Skill Builder emails must match.
- Only live attendance counts; replays do not.
- One exam attempt; retake is out of pocket.
- Cohort distribution dates include 2026-12-18 for APJC/EMEA Solutions Architect and AI Business Strategist, and 2026-12-21 for AMER Solutions Architect.

Conflict: the voucher FAQ says "at least 50%" and "at least one live session"; the 2026 terms say "more than 50%" and "more than one live session". The stricter terms are used. The T&C do not state a voucher amount; the FAQ's 100%/50% description is recorded as supply-dependent, not a guaranteed entitlement.

A 21 December AI Business Strategist distribution date was checked. No official source for it was found. The verified AIB dates are a final live session on 2026-12-10 and distribution on 2026-12-18.

## F. AWS re:Invent 2026

Verified:

- Event: 2026-11-30 to 2026-12-04, Las Vegas.
- In-person registrants receive one 50% discount voucher; virtual attendees are not eligible.
- Voucher code is in the re:Invent Attendee Portal.
- Exam appointment can be for any day **before 2027-01-31**.
- Voucher expires **2027-01-31 at 11:59 PM PDT** as published.
- One voucher per individual; cannot be combined with other offers.
- Exams were not delivered onsite.

Status change: the event has ended. The offer is no longer active for new attendees or purchases. It is modelled as `redemption-open` with an `Event ended` participation deadline, not as an active offer.

## G. Pearson VUE Global Retake 2026

Verified:

- Opt-in, registration, payment and first attempt: 2026-09-29 to 2026-11-17.
- Free retake: 2027-01-04 to 2027-04-07.
- Retakes cannot be taken 2026-11-18 to 2027-01-03.
- One free retake per participating programme.
- 18+.
- AWS exclusions: **ANS, MLA, SAP, DVA and beta exams**.
- AWS offer could not be combined with other offers, including vouchers.
- Participating AWS exams received 50% off the first scheduled exam.
- All programme retake rules still apply.

Status: not a new first-attempt offer. Only existing opt-ins with a failed first attempt can use the 2027 retake window.

## H. Q2 2026 Professional/Specialty voucher

Verified:

- Purchases closed **2026-06-30 at 16:00 UTC** through the Pearson-AWS Mindhub voucher store.
- Voucher covered **100% of the initial exam**, plus **one free retake** of the same exam version after a failed first attempt.
- Initial exam deadline: **2026-12-31**.
- Retake deadline: **2027-04-30**.
- 14-calendar-day retake wait.
- Only the first unsuccessful attempt qualifies; terminated, revoked or invalidated sessions do not.
- One per customer/account; no combining; non-transferable.
- Excludes Cuba, Iran, North Korea, Syria, Russia and the Crimea region.

Status: `redemption-open`, existing holders only.

## I. AIF2CLOUD

Verified:

- 50% off AIF-C01 with code `AIF2CLOUD`.
- Free CLF-C02 attempt after passing AIF-C01.
- AIF-C01 had to be passed by **2026-09-30**.
- CLF-C02 had to be taken by **2026-11-30**.
- No voucher issued for CLF-C02; the free attempt was applied at registration.
- Excludes Cuba, Iran, North Korea, Syria, the Crimea region and Russia.

Status: expired. Both deadlines passed before the reference date.

## J. Udemy vouchers and Second Chance

Verified from Udemy pages:

- Udemy advertises **at least 10% savings** on its voucher landing page; its announcement states 10% for US learners.
- Udemy sells AWS exam vouchers; the Cloud Practitioner voucher page says it can be used for all Foundational certification exams.
- Voucher valid for **at least nine months from purchase**; country-of-purchase restriction.
- Vouchers are **non-refundable, non-transferable** and valid only for the specified exam/provider.
- Udemy coupons and discount codes **cannot** be applied to voucher purchases.
- **Second Chance** is an optional paid retake assurance bought with the voucher. It is not an AWS free retake.
- Claim Second Chance by the original voucher's expiry; Udemy verifies the result and issues a new voucher within seven days; new voucher valid at least nine months from issuance.
- If the first attempt passes, the retake assurance has no further value and is not refundable.

No regional price is published; prices vary by exam, bundle, country and promotion. Udemy is not the AWS-authorized team-voucher seller named on the AWS bulk-voucher page.

## K. ETC transition

Verified:

- ETC retires on **2026-12-09**.
- Activity, points and rewards do not transfer to AWS Builder Center.
- Rewards can be requested until **12AM UTC on 2026-12-09**.
- Student Rewards is separate and does not inherit ETC eligibility.

Status on 2026-12-06: transition pending, not already retired.

## L. Free Cloud Quest Cloud Practitioner recertification

Verified:

- AWS lists **Cloud Quest: Recertify Cloud Practitioner** as a free game-based activity with no exam or prep required.
- Available when the Cloud Practitioner certification is due to expire **within six months**.
- Completion extends the certification by **three years**.
- The page does not state a paid Skill Builder subscription requirement for Cloud Quest, unlike paid maintenance.
- It is not a voucher and not an exam discount.

## M. Employer, team and bulk purchase

Verified:

- AWS names **Pearson VUE** and **Xvoucher** as authorized team-voucher sellers.
- Pearson's portal lets an organisation assign, manage and track vouchers.
- AWS describes volume-based discounts for team purchases.
- A team purchase is a distribution from the organisation's pool to a named candidate.
- A voucher already issued to an individual is non-transferable and may not be resold.
- An employer reimbursement is a separate employment benefit.

## N. US military and veterans

Verified:

- AWS's veterans page: VA reimbursement up to **$2,000** per AWS Certification exam fee; veterans covered by a GI Bill with an education provision; **active duty is not eligible** for this route; training and practice exams are not reimbursable; VA Form 22-0803.
- VA: up to $2,000 per approved test; pay first and request reimbursement; retakes and recertification tests may be reimbursed; only VA-approved tests qualify.
- O2O: free training and coaching; one certification exam fee covered only for transitioning active-duty participants, unemployed veterans or unemployed military spouses; retakes out of pocket; one-time participation.
- SpouseWorks: up to $4,000 lifetime / $2,000 per fiscal year for an approved licence, certification, degree or continuing education; not an AWS programme.
- Amazon Technical Apprenticeship: paid job route; may include certification preparation, not a guaranteed exam voucher.
- VET TEC 2.0: tuition, books and housing; not an exam-fee voucher.

## Offers moved

| Offer | Previous state | New state on 2026-12-06 | Why |
| --- | --- | --- | --- |
| re:Invent 2026 in-person voucher | active | redemption-open, existing in-person attendees only | Event ended 2026-12-04 |
| APCR 2026 | active conditional | active conditional | Programme still open to cohorts until 2026-12-31 |
| Q2 2026 Professional/Specialty | redemption-open | redemption-open | Purchase closed; initial exam and retake windows remain |
| AIF2CLOUD | expired | expired | Both deadlines passed |
| CEE AI Get Certified | closed-to-new-purchases | closed-to-new-purchases / past | Registration closed 2026-08-25 |
| ETC vouchers | community claim | transition pending; archive | Retires 2026-12-09; no transfer |
| Udemy voucher + Second Chance | unverified third-party | verified third-party paid bundle, not an AWS offer | Udemy terms now captured |
| Pearson VUE Global Retake | not recorded | redemption-only free retake | Opt-in closed 2026-11-17; retake window 2027 |

## Verified savings routes by type

| Type | Examples | Can it be combined? | Main trap |
| --- | --- | --- | --- |
| Standing account benefit | 50% Exam Pass Benefit | No stacking assumption; one voucher field | Expiry is in the account and cannot be extended |
| Dated campaign voucher | APCR 2026; Q2 2026; AIF2CLOUD; re:Invent; CEE | Campaign terms say no | Closed purchase/attendance vs open redemption |
| Built-in beta price | AIB-C01 $50; MLA-C02 $75 | Not a voucher; no code | Beta end date not published; benefit eligibility unverified |
| Conditional programme reward | APCR; Student Rewards; AWS Academy | No | Registration or badge milestone is not a guarantee |
| Paid retake bundle | Udemy + Second Chance | No Udemy coupon stacking | Not an AWS free retake; non-refundable |
| Reimbursement | VA GI Bill; employer reimbursement | Reimbursement is separate from the voucher price | Pay first; approval and documentation required |
| Free recertification | Cloud Quest: Recertify Cloud Practitioner | Not a voucher | Only CLF; within six months of expiry |

## Unverified or unresolved claims

- Exam Pass Benefit fixed three-year expiry.
- Beta passes generating the Exam Pass Benefit.
- Cancelled/missed booking restoring the Exam Pass Benefit.
- An accumulation limit for multiple passes.
- Student Rewards voucher scope: Cloud Practitioner vs Cloud Practitioner or AI Practitioner.
- APCR amount: 100%/50% is in the voucher FAQ, not the 2026 T&C; cohort terms control.
- APCR completion threshold: >50% / >1 live session in the T&C vs at least 50% / at least one in the FAQ.
- AIB beta closing date and GA date.
- MLA-C02 beta closing date and GA date.
- Udemy's exact regional prices and current per-exam stock.
- AI Business Strategist APCR distribution on 21 December 2026: not found in official sources.

## Sources

Official AWS and Pearson VUE:

- https://aws.amazon.com/certification/benefits/
- https://aws.amazon.com/certification/faqs/
- https://aws.amazon.com/certification/policies/before-testing/
- https://aws.amazon.com/certification/bulk-voucher/
- https://aws.amazon.com/certification/bulk-voucher/terms-and-conditions/
- https://aws.amazon.com/certification/veterans-reimbursement/
- https://aws.amazon.com/events/reinvent/faqs/
- https://aws.amazon.com/partners/training/certification/
- https://pages.awscloud.com/GLOBAL_TRAINCERT_LN_Terms-and-conditions-APCR.html
- https://events.ringcentral.com/canvas/org/O21ecmfda3XwvnOVWG5rBbcXU/page/aws-partner-certification-readiness-voucher-faq
- https://aws.amazon.com/training/awsacademy/
- https://aws.amazon.com/training/awsacademy/faq
- https://builder.aws.com/student-rewards
- https://builder.aws.com/faq#student-rewards
- https://www.awseducate.com/registration/s/learner-faqs?language=en_US
- https://aws.amazon.com/certification/recertification/
- https://aws.amazon.com/certification/certified-ai-business-strategist/
- https://aws.amazon.com/certification/certified-machine-learning-engineer-associate/
- https://www.pearsonvue.com/us/en/test-takers/free-retake.html
- https://www.pearsonvue.com/us/en/aws/aif2cloud.html

Government and programme sources:

- https://www.va.gov/education/about-gi-bill-benefits/how-to-use-benefits/licensing-and-certification-tests/
- https://ivmf.syracuse.edu/programs/o2o/faq
- https://militaryonesource.mil/benefits/spouseworks-scholarship

Third-party paid product:

- https://www.udemy.com/all-certification-vouchers/
- https://www.udemy.com/certification-vouchers/aws-certified-cloud-practitioner
- https://about.udemy.com/udemy-news/udemy-accelerates-career-journeys-with-in-demand-aws-certification-vouchers

Community context:

- https://www.reddit.com/r/AWSCertifications/comments/1q0vu4p/2026_aws_vouchers_exam_discounts_coupons_other/
- https://www.reddit.com/r/AWSCertifications/comments/1hliosn/aws_exam_benefit_50_off_any_other_aws_exam_if_you/
- https://www.reddit.com/r/AWSCertifications/comments/1prmdv5/no_resale_transfer_of_50_exam_benefit_vouchers_in/
