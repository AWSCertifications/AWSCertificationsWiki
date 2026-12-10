/**
 * Field-level evidence model.
 *
 * No value is public unless its fact is `verified` and backed by at least one
 * source with a real URL. Candidate and previously reported values stay null.
 *
 * Phase 2C verified the 13 candidate records and six retired/transition records
 * against AWS certification pages, official exam guides, AWS Training and
 * Certification announcements, Pearson VUE and AWS policy pages on 2026-12-02.
 *
 * The 2026-12-04 maintenance review rechecked the AIF-C01 language note and the
 * ANS-C01 guide revision, and added official recertification, microcredential,
 * AIB-C01, DVA-C03/SAP-C03 exam-prep and Cloud Quest sources.
 */

export type VerificationStatus = 'verified' | 'pending' | 'conflicted' | 'historical';

export type EvidenceSourceType =
  | 'aws-official'
  | 'exam-provider'
  | 'reddit-community'
  | 'legacy-wiki'
  | 'other';

export interface EvidenceSource {
  id: string;
  type: EvidenceSourceType;
  /** Real source URL, or null when the ledger captured no URL. */
  url: string | null;
  title: string;
  /** ISO date the source was retrieved, or null when not checked. */
  accessedAt: string | null;
  publishedAt?: string | null;
  notes?: string;
}

export interface VerifiedFact<T> {
  value: T | null;
  status: VerificationStatus;
  evidence: EvidenceSource[];
  notes?: string;
}

const withNotes = (notes?: string): { notes?: string } => (notes ? { notes } : {});

export const pendingFact = <T>(notes?: string): VerifiedFact<T> => ({
  value: null,
  status: 'pending',
  evidence: [],
  ...withNotes(notes),
});

export const historicalFact = <T>(notes?: string): VerifiedFact<T> => ({
  value: null,
  status: 'historical',
  evidence: [],
  ...withNotes(notes),
});

export const conflictedFact = <T>(
  evidence: readonly EvidenceSource[],
  notes?: string
): VerifiedFact<T> => ({
  value: null,
  status: 'conflicted',
  evidence: [...evidence],
  ...withNotes(notes),
});

export const verifiedFact = <T>(
  value: T,
  evidence: readonly EvidenceSource[],
  notes?: string
): VerifiedFact<T> => ({
  value,
  status: 'verified',
  evidence: [...evidence],
  ...withNotes(notes),
});

export const isVerified = <T>(
  fact: VerifiedFact<T>
): fact is VerifiedFact<T> & { value: T } =>
  fact.status === 'verified' && fact.value !== null;

/** Public output: only a verified fact exposes a value. */
export const publicValue = <T>(fact: VerifiedFact<T>): T | null =>
  fact.status === 'verified' ? fact.value : null;

/**
 * Sources checked for Phase 2C. Every accessedAt below is the retrieval date
 * recorded in sources/exam-verification-report.md.
 */
export const EVIDENCE_SOURCES: readonly EvidenceSource[] = [
  {
    id: 'aws-exam-guide-index',
    type: 'aws-official',
    url: 'https://docs.aws.amazon.com/aws-certification/latest/examguides/',
    title: 'AWS Certification exam guides index',
    accessedAt: '2026-12-02',
    notes:
      'Live index listing the current exam guides, including the AIB-C01 Business guide and the DVA-C03, SAP-C03 and MLA-C02 guides.',
  },
  {
    id: 'aws-certification-faqs',
    type: 'aws-official',
    url: 'https://aws.amazon.com/certification/faqs/',
    title: 'AWS Certification FAQs',
    accessedAt: '2026-12-06',
    notes:
      'States the 14-calendar-day retake wait, the two-year wait after passing, results within five business days, benefits within five business days, the 50% benefit location, Xvoucher and Pearson VUE as team-voucher sellers, and the GI Bill reimbursement route.',
  },
  {
    id: 'aws-before-testing',
    type: 'aws-official',
    url: 'https://aws.amazon.com/certification/policies/before-testing/',
    title: 'AWS Certification: Before Testing policies',
    accessedAt: '2026-12-06',
    notes:
      'Current USD price table by tier, exam-cancellation and rescheduling limits (up to 24 hours before, twice per appointment), beta-exam policy (one attempt; pass earns a three-year certification), and the rule that voucher expiration dates cannot be extended.',
  },
  {
    id: 'aws-certification-benefits',
    type: 'aws-official',
    url: 'https://aws.amazon.com/certification/benefits/',
    title: 'Benefits for AWS Certified Individuals',
    accessedAt: '2026-12-06',
    notes:
      'Standing 50% discount voucher toward recertification or any other AWS Certification exam; account-bound; not a dated public offer and no fixed expiry is stated on the page.',
  },
  {
    id: 'aws-bulk-voucher',
    type: 'aws-official',
    url: 'https://aws.amazon.com/certification/bulk-voucher/',
    title: 'AWS Certification exam vouchers',
    accessedAt: '2026-12-06',
    notes:
      'Team voucher purchase through Pearson VUE, with a self-service portal to assign, manage and track vouchers; no public individual discount is stated. The AWS FAQ also names Xvoucher as an authorized team-voucher seller.',
  },
  {
    id: 'aws-student-rewards-faq',
    type: 'aws-official',
    url: 'https://builder.aws.com/faq#student-rewards',
    title: 'AWS Builder Center FAQ: Student Rewards',
    accessedAt: '2026-12-06',
    notes:
      '11-month verification; 12-month Skill Builder welcome reward; 12-month credit validity; one $100 Foundational voucher; voucher code issued within eight business days of claiming; redeemable for six months from claim; single-use; no replacement for a failed attempt; non-transferable; $5 referral capped at $25; country exclusions. One answer names Cloud Practitioner and another names Cloud Practitioner or AI Practitioner.',
  },
  {
    id: 'aws-student-builder-groups-2026',
    type: 'aws-official',
    url: 'https://builder.aws.com/content/3ITldzpQS7bvgVN01IkU2rFJn1o/applications-are-open-become-an-aws-student-builder-group-leader',
    title: 'Applications Are Open: Become an AWS Student Builder Group Leader',
    accessedAt: '2026-12-05',
    publishedAt: '2026-08-27',
    notes:
      'Join an existing group by 2026-11-15 at 11:59 PM PT; start a new group by 2027-01-24 at 11:59 PM PT. 12-month leader term, six or more events, 18+ and enrolled at a post-secondary institution.',
  },
  {
    id: 'va-vet-tec-2',
    type: 'other',
    url: 'https://www.va.gov/education/other-va-education-benefits/vet-tec-2/',
    title: 'VA VET TEC 2.0',
    accessedAt: '2026-12-05',
    notes:
      '4,000 paid participants per fiscal year; 2,061 openings as of 2026-12-01; funded through 2027-09-30; first participation does not require prior VA education eligibility; repeat participation requires one day of Post-9/11 entitlement and an 18-month wait.',
  },
  {
    id: 'aws-activate-credits',
    type: 'aws-official',
    url: 'https://aws.amazon.com/activate/portfolio',
    title: 'AWS Activate Credits',
    accessedAt: '2026-12-05',
    notes:
      'Activate Founders starts at $1,000 and reaches $5,000 for select self-funded startups; Portfolio offers up to $200,000; AI startup credits are invite-only at $200,000 or more; pre-Series B, 10-year age limit and Paid plan eligibility.',
  },
  {
    id: 'aws-voucher-campaign-terms',
    type: 'aws-official',
    url: 'https://aws.amazon.com/certification/bulk-voucher/terms-and-conditions/',
    title: 'Voucher Campaigns Terms and Conditions',
    accessedAt: '2026-12-06',
    notes:
      'Publishes the Q2 2026 Professional/Specialty voucher-with-free-retake terms (purchase closed 2026-06-30 16:00 UTC; initial exam to 2026-12-31; retake to 2027-04-30; 14-day wait) and the expired AIF2CLOUD terms.',
  },
  {
    id: 'pearsonvue-aif2cloud',
    type: 'exam-provider',
    url: 'https://www.pearsonvue.com/us/en/aws/aif2cloud.html',
    title: 'AWS AI & Cloud Foundational Certifications: 50% off AIF-C01 and free CLF-C02',
    accessedAt: '2026-12-06',
    notes:
      'Promo code AIF2CLOUD; AIF-C01 had to be passed by 2026-09-30 and CLF-C02 taken by 2026-11-30. The page may still display the expired terms, but both deadlines have passed.',
  },
  {
    id: 'aws-apcr-terms',
    type: 'aws-official',
    url: 'https://pages.awscloud.com/GLOBAL_TRAINCERT_LN_Terms-and-conditions-APCR.html',
    title: 'AWS Partner Certification Readiness (APCR) 2026 terms and conditions',
    accessedAt: '2026-12-06',
    notes:
      '2026 partner-employee programme: 18+, AWS Partner employee, more than 50% of the self-paced plan, more than one live session, one voucher per participant while supplies last, 30-day use, unused vouchers may be revoked, excludes listed countries, ends 2026-12-31 at 5:00 PM PDT. The terms do not state a voucher amount or exam-level restriction.',
  },
  {
    id: 'aws-reinvent-2026-faq',
    type: 'aws-official',
    url: 'https://aws.amazon.com/events/reinvent/faqs/',
    title: 'AWS re:Invent 2026 FAQ: AWS Certification',
    accessedAt: '2026-12-06',
    notes:
      'Event ran 2026-11-30 to 2026-12-04. In-person registrants receive one 50% discount voucher; virtual attendees are excluded; exam appointment can be for any day before 2027-01-31; voucher expires 2027-01-31 at 11:59 PM PDT; one per individual; cannot combine; exams were not delivered onsite.',
  },
  {
    id: 'builder-aws-get-certified-cee',
    type: 'aws-official',
    url: 'https://builder.aws.com/content/3Er1Y5Olh0D4EuNKiyDAQbpyzQk/join-the-aws-ai-and-ml-get-certified-challenge-for-central-and-eastern-europe',
    title: 'AWS AI Get Certified Challenge for Central and Eastern Europe',
    accessedAt: '2026-12-02',
    publishedAt: '2026-06-15',
    notes:
      'Applications closed; registration deadline recorded as 2026-08-25. Programme offered a 50% voucher to eligible participants.',
  },
  {
    id: 'aws-apcr-voucher-faq',
    type: 'other',
    url: 'https://events.ringcentral.com/canvas/org/O21ecmfda3XwvnOVWG5rBbcXU/page/aws-partner-certification-readiness-voucher-faq',
    title: 'AWS Partner Certification Readiness: Voucher FAQ',
    accessedAt: '2026-12-06',
    notes:
      'AWS Partner Training event platform. States 100% primary and 50% secondary vouchers while supplies last, exam-specific vouchers, 30-day use, one attempt, matched company email, live attendance only, and cohort distribution dates including 2026-12-18 and 2026-12-21. Its "at least 50%" and "at least one live session" wording is looser than the APCR 2026 terms and is not used as the controlling rule.',
  },
  {
    id: 'aws-partner-training-certification',
    type: 'aws-official',
    url: 'https://aws.amazon.com/partners/training/certification/',
    title: 'AWS Partner Certification Readiness training schedule',
    accessedAt: '2026-12-06',
    notes:
      'Official partner-training page. Lists the November 2026 Solutions Architect and AI Business Strategist cohorts; the voucher FAQ supplies the December distribution dates.',
  },
  {
    id: 'pearsonvue-global-retake-2026',
    type: 'exam-provider',
    url: 'https://www.pearsonvue.com/us/en/test-takers/free-retake.html',
    title: 'Pearson VUE Global Retake 2026: redeem your free retake',
    accessedAt: '2026-12-06',
    notes:
      'Opt-in and first attempt completed 2026-09-29 through 2026-11-17; free retake 2027-01-04 through 2027-04-07; one retake per participating programme; AWS excludes ANS, MLA, SAP, DVA and beta exams; cannot combine with vouchers; AWS participants received 50% off the first scheduled exam.',
  },
  {
    id: 'aws-academy-faq',
    type: 'aws-official',
    url: 'https://aws.amazon.com/training/awsacademy/faq',
    title: 'AWS Academy FAQs',
    accessedAt: '2026-12-06',
    notes:
      'Institutions may request a 50% discount voucher for student AWS Certification exams; the voucher redeems to students for 100% of its value. Educators may request 100% discount vouchers. Institution membership and educator nomination are required.',
  },
  {
    id: 'aws-student-rewards-page',
    type: 'aws-official',
    url: 'https://builder.aws.com/student-rewards',
    title: 'AWS Builder Center: Student Rewards',
    accessedAt: '2026-12-06',
    notes:
      'Verified students receive 12 months of Skill Builder, $10 at 7 badges, $20 at 14 badges and a $100 AWS Certification voucher at 21 badges; SheerID verification; about five minutes to start.',
  },
  {
    id: 'aws-veterans-reimbursement',
    type: 'aws-official',
    url: 'https://aws.amazon.com/certification/veterans-reimbursement/',
    title: 'AWS Certification exam reimbursement for US veterans',
    accessedAt: '2026-12-06',
    notes:
      'VA GI Bill reimbursement up to $2,000 per AWS Certification exam fee; veterans only; active duty is not eligible for this route; training and practice exams are not reimbursable; VA Form 22-0803; retakes follow AWS policy.',
  },
  {
    id: 'va-licensing-certification-tests',
    type: 'other',
    url: 'https://www.va.gov/education/about-gi-bill-benefits/how-to-use-benefits/licensing-and-certification-tests/',
    title: 'VA: Licensing and certification tests and prep courses',
    accessedAt: '2026-12-06',
    notes:
      'Up to $2,000 per approved test, including registration and administrative fees; pay first and request reimbursement on VA Form 22-0803; retakes and recertification tests may be reimbursed; only VA-approved tests qualify.',
  },
  {
    id: 'ivmf-o2o-faq',
    type: 'other',
    url: 'https://ivmf.syracuse.edu/programs/o2o/faq',
    title: 'IVMF Onward to Opportunity FAQ',
    accessedAt: '2026-12-06',
    notes:
      'Free training and coaching; one certification exam fee covered only for transitioning active-duty participants, unemployed veterans or unemployed military spouses; retakes are out of pocket; one-time participation.',
  },
  {
    id: 'udemy-exam-vouchers',
    type: 'other',
    url: 'https://www.udemy.com/all-certification-vouchers/',
    title: 'Udemy: certification exam vouchers and Second Chance',
    accessedAt: '2026-12-06',
    notes:
      'Third-party paid vouchers advertised with at least 10% savings; Udemy coupons and discount codes cannot be applied to voucher purchases; retake assurance is an optional paid add-on, not an AWS free retake; vouchers and retakes are non-refundable and non-transferable and expire as stated.',
  },
  {
    id: 'udemy-aws-voucher-clf',
    type: 'other',
    url: 'https://www.udemy.com/certification-vouchers/aws-certified-cloud-practitioner',
    title: 'Udemy: AWS Certified Cloud Practitioner Exam Voucher + Second Chance',
    accessedAt: '2026-12-06',
    notes:
      'AWS voucher sold by Udemy; valid for at least nine months from purchase; country-of-purchase restriction; Second Chance retake voucher valid at least nine months from issuance; claim by original voucher expiry; non-refundable and non-transferable.',
  },
  {
    id: 'udemy-aws-voucher-news',
    type: 'other',
    url: 'https://about.udemy.com/udemy-news/udemy-accelerates-career-journeys-with-in-demand-aws-certification-vouchers',
    title: 'Udemy: AWS certification vouchers with 10% savings for US learners',
    accessedAt: '2026-12-06',
    notes:
      'Udemy announcement that US learners receive 10% savings on AWS exam vouchers; this is a third-party seller, not an AWS public discount.',
  },
  {
    id: 'aws-educate-learner-faq',
    type: 'aws-official',
    url: 'https://www.awseducate.com/registration/s/learner-faqs?language=en_US',
    title: 'AWS Educate learner FAQs: Emerging Talent Community',
    accessedAt: '2026-12-06',
    notes:
      'ETC retires on 2026-12-09; activity, points and rewards do not transfer to AWS Builder Center; rewards can be requested until 12AM UTC on 2026-12-09.',
  },
  {
    id: 'aws-september-2026-offerings',
    type: 'aws-official',
    url: 'https://aws.amazon.com/blogs/training-and-certification/september-2026-new-offerings/',
    title: 'Certification updates from AWS Training and Certification: September 2026',
    accessedAt: '2026-12-02',
    publishedAt: '2026-09-01',
    notes:
      'MLA-C02 beta dates and format; SAP-C03 and DVA-C03 GA dates; last days for MLA-C01, SAP-C02 and DVA-C02.',
  },
  {
    id: 'aws-dva-c03-sap-c03-announcement',
    type: 'aws-official',
    url: 'https://aws.amazon.com/blogs/training-and-certification/register-now-updated-developer-associate-and-solutions-architect-professional-exams/',
    title: 'Register now: Updated Developer Associate and Solutions Architect Professional exams',
    accessedAt: '2026-12-04',
    publishedAt: '2026-10-27',
    notes:
      'Announces the DVA-C03 and SAP-C03 Exam Prep Plans and links the official exam guides; repeats the SAP-C02 last day (2026-11-16) and DVA-C02 last day (2026-11-30).',
  },
  {
    id: 'aws-recertification-page',
    type: 'aws-official',
    url: 'https://aws.amazon.com/certification/recertification/',
    title: 'AWS Recertification',
    accessedAt: '2026-12-06',
    notes:
      'Three-year exam renewal; one-year Skill Builder maintenance for eligible certifications; active certification and 90-day window; paid subscription requirement for maintenance; per-certification options; free Cloud Quest CLF recertification with a six-month eligibility window and three-year extension. The page lists Cloud Quest as free and does not state a paid subscription requirement for it.',
  },
  {
    id: 'skillbuilder-recertification',
    type: 'aws-official',
    url: 'https://skillbuilder.aws/certification/recertification',
    title: 'AWS Skill Builder: Maintenance of Certification',
    accessedAt: '2026-12-04',
    notes: 'Skill Builder maintenance entry point linked from the AWS Recertification page.',
  },
  {
    id: 'skillbuilder-cloud-quest-recertify-clf',
    type: 'aws-official',
    url: 'https://skillbuilder.aws/learn/WWVDFJCJVB/aws-cloud-quest-recertify-cloud-practitioner/8CK11R6JYW',
    title: 'AWS Cloud Quest: Recertify Cloud Practitioner',
    accessedAt: '2026-12-04',
    notes: 'Free Cloud Quest activity referenced by the AWS Recertification page for CLF-C02.',
  },
  {
    id: 'aws-cloud-quest-refresh-2026',
    type: 'aws-official',
    url: 'https://aws.amazon.com/blogs/training-and-certification/introducing-the-new-aws-cloud-quest-ai-powered-practice-hands-on-building-and-a-path-to-official-aws-badges/',
    title: 'Introducing the new AWS Cloud Quest: AI-powered practice, hands-on building, and a path to official AWS badges',
    accessedAt: '2026-12-04',
    publishedAt: '2026-08-11',
    notes:
      'Refresh: AI customer dialogue, live AWS solution building, solution diagrams and DIY challenges, certification-aligned assignments, replayable completed labs for free-tier learners, Cloud Practitioner and Generative AI Practitioner badges.',
  },
  {
    id: 'aws-immersive-learning',
    type: 'aws-official',
    url: 'https://aws.amazon.com/training/digital/immersive-learning/',
    title: 'AWS immersive learning',
    accessedAt: '2026-12-04',
    notes:
      'Free-account learners get limited access to most immersive learning experiences; a Skill Builder Individual or Team subscription unlocks the full suite. Describes Cloud Quest and the separate Recertify activity.',
  },
  {
    id: 'skillbuilder-microcredentials-catalogue',
    type: 'aws-official',
    url: 'https://skillbuilder.aws/certification/microcredentials',
    title: 'AWS Skill Builder microcredentials catalogue',
    accessedAt: '2026-12-04',
    notes: 'Current catalogue entry point; the live catalogue is authoritative for the number of credentials.',
  },
  {
    id: 'aws-microcredentials-free-2026-04-23',
    type: 'aws-official',
    url: 'https://aws.amazon.com/blogs/training-and-certification/microcredentials-from-aws-are-now-free-heres-why-that-matters/',
    title: 'Microcredentials from AWS are now free',
    accessedAt: '2026-12-04',
    publishedAt: '2026-04-23',
    notes: 'Names the first four microcredentials and states free access with no Skill Builder subscription.',
  },
  {
    id: 'aws-microcredentials-mlops-2026-05-28',
    type: 'aws-official',
    url: 'https://aws.amazon.com/blogs/training-and-certification/may-2026-new-offerings',
    title: 'New courses and certification updates from AWS Training and Certification in May 2026',
    accessedAt: '2026-12-04',
    publishedAt: '2026-05-28',
    notes: 'Adds AWS MLOps Demonstrated and updates AWS Agentic AI Demonstrated.',
  },
  {
    id: 'aws-microcredentials-data-2026-07-30',
    type: 'aws-official',
    url: 'https://aws.amazon.com/blogs/training-and-certification/prove-your-data-analytics-skills-three-new-microcredentials-now-available/',
    title: 'Prove your data analytics skills: Three new microcredentials now available',
    accessedAt: '2026-12-04',
    publishedAt: '2026-07-30',
    notes: 'Adds Data Streaming, Data Lakehouse and Data Visualization microcredentials.',
  },
  {
    id: 'aws-microcredentials-agentic-2026-09-29',
    type: 'aws-official',
    url: 'https://aws.amazon.com/blogs/training-and-certification/prove-your-agentic-ai-skills-two-new-microcredentials-now-available/',
    title: 'Prove your agentic AI skills: Two new microcredentials now available',
    accessedAt: '2026-12-04',
    publishedAt: '2026-09-29',
    notes: 'Adds Securing Agent Identities and Databases for Agentic AI; lists the existing portfolio.',
  },
  {
    id: 'skillbuilder-dva-c03-exam-prep-plan',
    type: 'aws-official',
    url: 'https://skillbuilder.aws/learning-plan/BWGJFP1FQQ/exam-prep-plan-aws-certified-developer--associate-dvac03--english/RU4YN92QSK',
    title: 'Exam Prep Plan: AWS Certified Developer - Associate (DVA-C03 - English)',
    accessedAt: '2026-12-04',
    notes: '16 hours 30 minutes; some trainings require a paid Skill Builder subscription.',
  },
  {
    id: 'skillbuilder-sap-c03-exam-prep-plan',
    type: 'aws-official',
    url: 'https://skillbuilder.aws/learning-plan/M4WVZHZ8SK/exam-prep-plan-aws-certified-solutions-architect--professional-sapc03--english/43P6VNDHGM',
    title: 'Exam Prep Plan: AWS Certified Solutions Architect - Professional (SAP-C03 - English)',
    accessedAt: '2026-12-04',
    notes: '16 hours; some trainings require a paid Skill Builder subscription.',
  },
  {
    id: 'ans-c01-guide-revisions',
    type: 'aws-official',
    url: 'https://docs.aws.amazon.com/aws-certification/latest/advanced-networking-specialty-01/ans-01-revisions.html',
    title: 'ANS-C01 exam guide revisions',
    accessedAt: '2026-12-04',
    notes:
      'Version 1.1 published 2026-11-26; removes CloudSearch, Data Pipeline, QLDB, RoboMaker and Sumerian from the out-of-scope list. No replacement domain weights.',
  },
  {
    id: 'ans-c01-out-of-scope-services',
    type: 'aws-official',
    url: 'https://docs.aws.amazon.com/aws-certification/latest/advanced-networking-specialty-01/ans-01-out-of-scope-services.html',
    title: 'ANS-C01 out-of-scope AWS services',
    accessedAt: '2026-12-04',
    notes: 'Current out-of-scope list after the 2026-11-26 revision.',
  },
  {
    id: 'ans-c01-in-scope-services',
    type: 'aws-official',
    url: 'https://docs.aws.amazon.com/aws-certification/latest/advanced-networking-specialty-01/ans-01-in-scope-services.html',
    title: 'ANS-C01 in-scope AWS services',
    accessedAt: '2026-12-04',
    notes: 'Current in-scope list; does not add the five services removed from the out-of-scope list.',
  },
  {
    id: 'aws-operations-rename-2025',
    type: 'aws-official',
    url: 'https://aws.amazon.com/blogs/training-and-certification/exam-update-and-new-name-for-operations-certification/',
    title: 'Register now: Exam update and new name for cloud operations certification',
    accessedAt: '2026-12-02',
    publishedAt: '2025-07-15',
    notes:
      'SOA-C03 replaces SOA-C02; last day to take SOA-C02 was 2025-09-29; CloudOps Engineer is the new name.',
  },
  {
    id: 'aws-ai-security-expansion-2025',
    type: 'aws-official',
    url: 'https://aws.amazon.com/blogs/training-and-certification/big-news-aws-expands-ai-certification-portfolio-and-updates-security-certification',
    title: 'AWS expands AI certification portfolio and updates security certification',
    accessedAt: '2026-12-02',
    publishedAt: '2025-10-14',
    notes:
      'SCS-C02 last day 2025-12-01; SCS-C03 registration open. MLS-C01 last day 2026-03-31. AIP-C01 beta last day 2026-03-31.',
  },
  {
    id: 'aws-aib-c01-beta-announcement',
    type: 'aws-official',
    url: 'https://aws.amazon.com/blogs/training-and-certification/introducing-aws-certified-ai-business-strategist-built-for-the-people-who-scale-ai',
    title: 'Introducing AWS Certified AI Business Strategist',
    accessedAt: '2026-12-04',
    publishedAt: '2026-09-01',
    notes:
      'Beta registration opened 2026-09-01; delivery began 2026-09-29; early-adopter badge for certifications earned by 2027-02-15. The badge deadline is not a general-availability date.',
  },
  {
    id: 'aws-clf-c02-announcement',
    type: 'aws-official',
    url: 'https://aws.amazon.com/blogs/training-and-certification/coming-soon-updates-to-aws-certified-cloud-practitioner-exam',
    title: 'Coming soon: updates to AWS Certified Cloud Practitioner exam',
    accessedAt: '2026-12-02',
    publishedAt: '2023-06-20',
    notes: 'CLF-C02 available starting 2023-09-19; CLF-C01 available through 2023-09-18.',
  },
  {
    id: 'aib-c01-official-page',
    type: 'aws-official',
    url: 'https://aws.amazon.com/certification/certified-ai-business-strategist/',
    title: 'AWS Certified AI Business Strategist (beta exam)',
    accessedAt: '2026-12-06',
    notes:
      'Beta exam: 170 minutes, 85 questions, USD 50 beta price, standard price USD 100; English and Japanese; no published beta end date; early-adopter badge for earning the certification by 2027-02-15, which is not a beta closing date; no coding or AWS implementation experience required; six months alongside AI initiatives recommended. The page says the exam does not assess AWS services knowledge.',
  },
  {
    id: 'aib-c01-exam-guide',
    type: 'aws-official',
    url: 'https://docs.aws.amazon.com/aws-certification/latest/ai-business-strategist-01/ai-business-strategist-01.html',
    title: 'AWS Certified AI Business Strategist (AIB-C01) exam guide',
    accessedAt: '2026-12-04',
    notes:
      'Standard-format guide: 130 minutes, minimum passing score 700, four domains weighted 24/28/24/24. Requires no coding or hands-on AWS implementation experience; recommends six months alongside AI initiatives.',
  },
  {
    id: 'clf-c02-official-page',
    type: 'aws-official',
    url: 'https://aws.amazon.com/certification/certified-cloud-practitioner/',
    title: 'AWS Certified Cloud Practitioner official page',
    accessedAt: '2026-12-02',
    notes: '90 minutes, 65 questions, USD 100, Foundational. Italian and German exam versions retire after 2026-12-31.',
  },
  {
    id: 'clf-c02-exam-guide',
    type: 'aws-official',
    url: 'https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02.html',
    title: 'AWS Certified Cloud Practitioner (CLF-C02) exam guide',
    accessedAt: '2026-12-02',
    notes: '50 scored questions, minimum passing score 700, domains 24/30/34/12.',
  },
  {
    id: 'aif-c01-official-page',
    type: 'aws-official',
    url: 'https://aws.amazon.com/certification/certified-ai-practitioner/',
    title: 'AWS Certified AI Practitioner official page',
    accessedAt: '2026-12-04',
    notes: '90 minutes, 65 questions, USD 100, Foundational. Italian and German exam versions retired after 2026-10-15; the exam itself remains current.',
  },
  {
    id: 'aif-c01-exam-guide',
    type: 'aws-official',
    url: 'https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01.html',
    title: 'AWS Certified AI Practitioner (AIF-C01) exam guide',
    accessedAt: '2026-12-02',
    notes: '50 scored questions, minimum passing score 700, domains 20/24/28/14/14.',
  },
  {
    id: 'saa-c03-official-page',
    type: 'aws-official',
    url: 'https://aws.amazon.com/certification/certified-solutions-architect-associate/',
    title: 'AWS Certified Solutions Architect - Associate official page',
    accessedAt: '2026-12-02',
    notes: '130 minutes, 65 questions, USD 150, Associate.',
  },
  {
    id: 'saa-c03-exam-guide',
    type: 'aws-official',
    url: 'https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03.html',
    title: 'AWS Certified Solutions Architect - Associate (SAA-C03) exam guide',
    accessedAt: '2026-12-02',
    notes: '50 scored questions, minimum passing score 720, domains 30/26/24/20.',
  },
  {
    id: 'dva-c03-official-page',
    type: 'aws-official',
    url: 'https://aws.amazon.com/certification/certified-developer-associate/',
    title: 'AWS Certified Developer - Associate official page',
    accessedAt: '2026-12-02',
    notes: 'DVA-C03 current version: 130 minutes, 65 questions, USD 150, Associate.',
  },
  {
    id: 'dva-c03-exam-guide',
    type: 'aws-official',
    url: 'https://docs.aws.amazon.com/aws-certification/latest/developer-associate-03/developer-associate-03.html',
    title: 'AWS Certified Developer - Associate (DVA-C03) exam guide',
    accessedAt: '2026-12-02',
    notes: '50 scored questions, minimum passing score 720, domains 30/26/22/22.',
  },
  {
    id: 'soa-c03-official-page',
    type: 'aws-official',
    url: 'https://aws.amazon.com/certification/certified-cloudops-engineer-associate/',
    title: 'AWS Certified CloudOps Engineer - Associate official page',
    accessedAt: '2026-12-02',
    notes: '130 minutes, 65 questions, USD 150, Associate; formerly SysOps Administrator - Associate.',
  },
  {
    id: 'soa-c03-exam-guide',
    type: 'aws-official',
    url: 'https://docs.aws.amazon.com/aws-certification/latest/sysops-administrator-associate-03/sysops-administrator-associate-03.html',
    title: 'AWS Certified CloudOps Engineer - Associate (SOA-C03) exam guide',
    accessedAt: '2026-12-02',
    notes: '50 scored questions, minimum passing score 720, domains 22/22/22/16/18.',
  },
  {
    id: 'soa-c03-comparison',
    type: 'aws-official',
    url: 'https://docs.aws.amazon.com/aws-certification/latest/sysops-administrator-associate-03/sysops-administrator-associate-03-comparison.html',
    title: 'Comparison of SOA-C02 and SOA-C03',
    accessedAt: '2026-12-02',
    notes:
      'States SOA-C02 was in use until 2025-09-29 and SOA-C03 was in use beginning 2025-09-30.',
  },
  {
    id: 'dea-c01-official-page',
    type: 'aws-official',
    url: 'https://aws.amazon.com/certification/certified-data-engineer-associate/',
    title: 'AWS Certified Data Engineer - Associate official page',
    accessedAt: '2026-12-02',
    notes: '130 minutes, 65 questions, USD 150, Associate.',
  },
  {
    id: 'dea-c01-exam-guide',
    type: 'aws-official',
    url: 'https://docs.aws.amazon.com/aws-certification/latest/data-engineer-associate-01/data-engineer-associate-01.html',
    title: 'AWS Certified Data Engineer - Associate (DEA-C01) exam guide',
    accessedAt: '2026-12-02',
    notes: '50 scored questions, minimum passing score 720, domains 34/26/22/18.',
  },
  {
    id: 'mla-c02-official-page',
    type: 'aws-official',
    url: 'https://aws.amazon.com/certification/certified-machine-learning-engineer-associate/',
    title: 'AWS Certified Machine Learning Engineer - Associate official page',
    accessedAt: '2026-12-06',
    notes:
      'Comparison table: MLA-C02 beta is 170 minutes, 85 questions, USD 75, English only, general availability TBD; MLA-C01 current is 130 minutes, 65 questions, USD 150. Beta registration opened 2026-09-01 and delivery began 2026-09-29; no beta end date is published.',
  },
  {
    id: 'mla-c02-exam-guide',
    type: 'aws-official',
    url: 'https://docs.aws.amazon.com/aws-certification/latest/machine-learning-engineer-associate-02/machine-learning-engineer-associate-02.html',
    title: 'AWS Certified Machine Learning Engineer - Associate (MLA-C02) exam guide',
    accessedAt: '2026-12-02',
    notes: '50 scored questions, minimum passing score 720, domains 28/24/24/24.',
  },
  {
    id: 'sap-c03-official-page',
    type: 'aws-official',
    url: 'https://aws.amazon.com/certification/certified-solutions-architect-professional/',
    title: 'AWS Certified Solutions Architect - Professional official page',
    accessedAt: '2026-12-02',
    notes: 'SAP-C03 current version: 180 minutes, 75 questions, USD 300, Professional.',
  },
  {
    id: 'sap-c03-exam-guide',
    type: 'aws-official',
    url: 'https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-professional-03/solutions-architect-professional-03.html',
    title: 'AWS Certified Solutions Architect - Professional (SAP-C03) exam guide',
    accessedAt: '2026-12-02',
    notes: '65 scored questions, minimum passing score 750, domains 25/25/15/15/20.',
  },
  {
    id: 'dop-c02-official-page',
    type: 'aws-official',
    url: 'https://aws.amazon.com/certification/certified-devops-engineer-professional/',
    title: 'AWS Certified DevOps Engineer - Professional official page',
    accessedAt: '2026-12-02',
    notes: '180 minutes, 75 questions, USD 300, Professional.',
  },
  {
    id: 'dop-c02-exam-guide',
    type: 'aws-official',
    url: 'https://docs.aws.amazon.com/aws-certification/latest/devops-engineer-professional-02/devops-engineer-professional-02.html',
    title: 'AWS Certified DevOps Engineer - Professional (DOP-C02) exam guide',
    accessedAt: '2026-12-02',
    notes: '65 scored questions, minimum passing score 750, domains 22/17/15/15/14/17.',
  },
  {
    id: 'aip-c01-official-page',
    type: 'aws-official',
    url: 'https://aws.amazon.com/certification/certified-generative-ai-developer-professional/',
    title: 'AWS Certified Generative AI Developer - Professional official page',
    accessedAt: '2026-12-02',
    notes: '180 minutes, 75 questions, USD 300, Professional.',
  },
  {
    id: 'aip-c01-exam-guide',
    type: 'aws-official',
    url: 'https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01.html',
    title: 'AWS Certified Generative AI Developer - Professional (AIP-C01) exam guide',
    accessedAt: '2026-12-02',
    notes: '65 scored questions, minimum passing score 750, domains 31/26/20/12/11.',
  },
  {
    id: 'scs-c03-official-page',
    type: 'aws-official',
    url: 'https://aws.amazon.com/certification/certified-security-specialty/',
    title: 'AWS Certified Security - Specialty official page',
    accessedAt: '2026-12-02',
    notes: '170 minutes, 65 questions, USD 300, Specialty.',
  },
  {
    id: 'scs-c03-exam-guide',
    type: 'aws-official',
    url: 'https://docs.aws.amazon.com/aws-certification/latest/security-specialty-03/security-specialty-03.html',
    title: 'AWS Certified Security - Specialty (SCS-C03) exam guide',
    accessedAt: '2026-12-02',
    notes: '50 scored questions, minimum passing score 750, domains 16/14/18/20/18/14.',
  },
  {
    id: 'ans-c01-exam-page',
    type: 'aws-official',
    url: 'https://aws.amazon.com/certification/certified-advanced-networking-specialty/',
    title: 'AWS Certified Advanced Networking - Specialty page',
    accessedAt: '2026-12-04',
    notes:
      'Retiring: last day to take the exam is 2026-12-31. AWS names no replacement certification and points to Skill Builder training.',
  },
  {
    id: 'ans-c01-exam-guide',
    type: 'aws-official',
    url: 'https://docs.aws.amazon.com/aws-certification/latest/advanced-networking-specialty-01/advanced-networking-specialty-01.html',
    title: 'AWS Certified Advanced Networking - Specialty (ANS-C01) exam guide',
    accessedAt: '2026-12-04',
    notes:
      '50 scored questions, minimum passing score 750, domains 30/26/20/24. Guide version 1.1 published 2026-11-26; the out-of-scope service list changed but the domain weights did not.',
  },
  {
    id: 'mls-c01-official-page',
    type: 'aws-official',
    url: 'https://aws.amazon.com/certification/certified-machine-learning-specialty/',
    title: 'AWS Certified Machine Learning - Specialty page',
    accessedAt: '2026-12-02',
    notes: 'Retired after 2026-03-31; certifications earned remain active for three years.',
  },
  {
    id: 'mls-c01-exam-guide',
    type: 'aws-official',
    url: 'https://docs.aws.amazon.com/aws-certification/latest/machine-learning-specialty-01/machine-learning-specialty-01.html',
    title: 'AWS Certified Machine Learning - Specialty (MLS-C01) exam guide',
    accessedAt: '2026-12-02',
    notes: '50 scored questions, minimum passing score 750, four domains.',
  },
  {
    id: 'dva-c02-exam-guide',
    type: 'aws-official',
    url: 'https://docs.aws.amazon.com/aws-certification/latest/developer-associate-02/developer-associate-02.html',
    title: 'AWS Certified Developer - Associate (DVA-C02) exam guide',
    accessedAt: '2026-12-02',
    notes: 'Historical guide still live: 130 minutes, 50 scored questions, passing score 720.',
  },
  {
    id: 'sap-c02-exam-guide',
    type: 'aws-official',
    url: 'https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-professional-02/solutions-architect-professional-02.html',
    title: 'AWS Certified Solutions Architect - Professional (SAP-C02) exam guide',
    accessedAt: '2026-12-02',
    notes: 'Historical guide still live: 65 scored questions, passing score 750.',
  },
  {
    id: '1d1xg1p',
    type: 'reddit-community',
    url: 'https://www.reddit.com/r/AWSCertifications/comments/1d1xg1p/aws_certified_cloud_practitioner_clfc02_ccp/',
    title: 'AWS Certified Cloud Practitioner CLF-C02 (CCP) Resources',
    accessedAt: '2026-12-02',
    publishedAt: '2024-05-27',
    notes: 'Community thread. Not official verification.',
  },
  {
    id: '1eazhs2',
    type: 'reddit-community',
    url: 'https://www.reddit.com/r/AWSCertifications/comments/1eazhs2/aws_certified_ai_practitioner_aif_resources/',
    title: 'AWS Certified AI Practitioner (AIF) resources',
    accessedAt: '2026-12-02',
    publishedAt: '2024-07-24',
    notes: 'Community thread. Not official verification.',
  },
  {
    id: '1d5kkuw',
    type: 'reddit-community',
    url: 'https://www.reddit.com/r/AWSCertifications/comments/1d5kkuw/aws_certified_solutions_architect_associate/',
    title: 'AWS Certified Solutions Architect Associate (SAA-C03) Resources',
    accessedAt: '2026-12-02',
    publishedAt: '2024-06-01',
    notes: 'Community thread. Not official verification.',
  },
  {
    id: '1db1vhf',
    type: 'reddit-community',
    url: 'https://www.reddit.com/r/AWSCertifications/comments/1db1vhf/aws_certified_developer_associate_dvac02_resources/',
    title: 'AWS Certified Developer Associate (DVA-C02) Resources',
    accessedAt: '2026-12-02',
    publishedAt: '2024-06-08',
    notes: 'Community thread for the retired DVA-C02 version. Not official verification.',
  },
  {
    id: '195sbcj',
    type: 'reddit-community',
    url: 'https://www.reddit.com/r/AWSCertifications/comments/195sbcj/aws_certified_data_engineer_associate_dea_deac01/',
    title: 'AWS Certified Data Engineer - Associate / DEA / DEA-C01 new certification exam',
    accessedAt: '2026-12-02',
    publishedAt: '2024-01-13',
    notes: 'Community thread. Not official verification.',
  },
  {
    id: '1fn0hrw',
    type: 'reddit-community',
    url: 'https://www.reddit.com/r/AWSCertifications/comments/1fn0hrw/aws_certified_machine_learning_engineer_associate/',
    title: 'AWS Certified Machine Learning Engineer Associate (MLA) resources',
    accessedAt: '2026-12-02',
    publishedAt: '2024-09-22',
    notes: 'Community thread covering the MLA transition. Not official verification.',
  },
  {
    id: '1ncudf1',
    type: 'reddit-community',
    url: 'https://www.reddit.com/r/AWSCertifications/comments/1ncudf1/aws_certified_cloudops_engineer_associate_soac03/',
    title: 'AWS Certified CloudOps Engineer - Associate (SOA-C03) - Resources',
    accessedAt: '2026-12-02',
    publishedAt: '2025-09-09',
    notes: 'Community thread covering the SOA transition. Not official verification.',
  },
  {
    id: '1go5tv9',
    type: 'reddit-community',
    url: 'https://www.reddit.com/r/AWSCertifications/comments/1go5tv9/aws_certified_solutions_architect_professional/',
    title: 'AWS Certified Solutions Architect Professional (SAP-C02) resources',
    accessedAt: '2026-12-02',
    publishedAt: '2024-11-10',
    notes: 'Community thread for the retired SAP-C02 version. Not official verification.',
  },
  {
    id: '1hpk48l',
    type: 'reddit-community',
    url: 'https://www.reddit.com/r/AWSCertifications/comments/1hpk48l/aws_certified_devops_engineer_professional_dopc02/',
    title: 'AWS Certified DevOps Engineer Professional (DOP-C02) resources',
    accessedAt: '2026-12-02',
    publishedAt: '2024-12-30',
    notes: 'Community thread. Not official verification.',
  },
  {
    id: '1ovzn53',
    type: 'reddit-community',
    url: 'https://www.reddit.com/r/AWSCertifications/comments/1ovzn53/aws_certified_generative_ai_developer/',
    title: 'AWS Certified Generative AI Developer Professional (AIP-C01) Resources',
    accessedAt: '2026-12-02',
    publishedAt: '2025-11-13',
    notes: 'Community thread. Not official verification.',
  },
  {
    id: '1pahzk0',
    type: 'reddit-community',
    url: 'https://www.reddit.com/r/AWSCertifications/comments/1pahzk0/aws_certified_security_specialty_scsc03_resources/',
    title: 'AWS Certified Security - Specialty (SCS-C03) resources',
    accessedAt: '2026-12-02',
    publishedAt: '2025-11-30',
    notes: 'Community thread covering the SCS transition. Not official verification.',
  },
  {
    id: '1iqaqck',
    type: 'reddit-community',
    url: 'https://www.reddit.com/r/AWSCertifications/comments/1iqaqck/aws_certified_advanced_networking_specialty/',
    title: 'AWS Certified Advanced Networking - Specialty (ANS-C01) resources',
    accessedAt: '2026-12-02',
    publishedAt: '2025-02-15',
    notes: 'Community thread. The retirement claim is now confirmed by the AWS exam page.',
  },
  // AIB-C01 preparation resources checked 2026-12-04. These records document
  // preparation resources; they do not verify or change official exam facts.
  {
    id: 'aib-skillbuilder-learning-plan',
    type: 'aws-official',
    url: 'https://skillbuilder.aws/learning-plan/TSP9R1XQ6P/aws-ai-business-strategist-learning-plan/BDE88AHVZN',
    title: 'AWS AI Business Strategist Learning Plan — AWS Skill Builder',
    accessedAt: '2026-12-04',
    notes: 'AWS Builder Center describes a 13-module plan mapped to the four AIB-C01 domains. Confirm item-level free/subscription access after signing in.',
  },
  {
    id: 'aib-skillbuilder-exam-prep-plan',
    type: 'aws-official',
    url: 'https://skillbuilder.aws/learning-plan/B8J6KKJ45C/exam-prep-plan--aws-certified-ai-business-strategist-aibc01--english/KQ8WMK8CTE',
    title: 'Exam Prep Plan: AWS Certified AI Business Strategist (AIB-C01 — English)',
    accessedAt: '2026-12-04',
    notes: 'Official four-step plan with domain review/practice material, the official question set, walkthrough questions and a Meeting Simulator. The plan states that some trainings require a subscription.',
  },
  {
    id: 'aib-official-question-set',
    type: 'aws-official',
    url: 'https://skillbuilder.aws/learn/NN5MQE4G3M/official-practice-question-set-aws-certified-ai-business-strategist-aibc01--english/9TUSJ7NJ7N',
    title: 'Official Practice Question Set: AWS Certified AI Business Strategist (AIB-C01 — English)',
    accessedAt: '2026-12-04',
    notes: 'AWS-authored 20-question set, free with Skill Builder account, repeatable, with feedback and recommended resources. It is not the full Official Practice Exam.',
  },
  {
    id: 'aib-skillbuilder-exam-prep-access',
    type: 'aws-official',
    url: 'https://aws.amazon.com/certification/certification-prep/',
    title: 'AWS Certification exam-preparation access and subscription overview',
    accessedAt: '2026-12-04',
    notes: 'Distinguishes free 20-question Official Practice Question Sets from subscription-based Official Pretests, Official Practice Exams and expanded exam-prep material. Individual subscription listed from USD 29/month.',
  },
  {
    id: 'aib-skillbuilder-exam-prep-faq',
    type: 'aws-official',
    url: 'https://skillbuilder.aws/support/faq/digital-training',
    title: 'AWS Skill Builder FAQ — Official Practice Question Sets, Pretests and Practice Exams',
    accessedAt: '2026-12-04',
    notes: 'Explains that official question sets contain 20 questions; AWS’s exam-preparation access page places full-length Official Pretests and Official Practice Exams behind a Skill Builder subscription.',
  },
  {
    id: 'aib-aws-cert-policies',
    type: 'aws-official',
    url: 'https://aws.amazon.com/certification/policies/before-testing/',
    title: 'AWS Certification Before Testing policies — beta exams, results and accommodations',
    accessedAt: '2026-12-04',
    notes: 'Beta exams can be taken once; results are available within five business days; candidates who pass earn a three-year certification. A non-native English speaker taking an exam in English can request the ESL +30-minute extension once, before registering.',
  },
  {
    id: 'aib-aws-builder-preparation-article',
    type: 'aws-official',
    url: 'https://builder.aws.com/content/3ImE9lJ2iYY80czblITDg2h3jAr/aws-certified-ai-business-strategist-who-its-for-and-how-to-prepare',
    title: 'AWS Builder Center: AWS Certified AI Business Strategist — Who It’s For and How to Prepare',
    accessedAt: '2026-12-04',
    publishedAt: '2026-09-02',
    notes: 'Lists the 13-module learning plan, exam-prep pathway, 20-question set, walkthrough questions and Meeting Simulator; states the full Official Practice Exam is unavailable during beta.',
  },
  {
    id: 'aib-coreconcept-free-video',
    type: 'other',
    url: 'https://coreconceptlearning.com/courses/aws-certified-ai-business-strategist-aib-c01',
    title: 'Core Concept Learning — AWS Certified AI Business Strategist AIB-C01 Exam Prep',
    accessedAt: '2026-12-04',
    notes: 'Provider advertises a free self-paced course of about 2.5 hours / eight lessons and 34 topics across all four domains. The separately linked practice center advertises ten free full-length sets (650 original questions) using a 65-question, 130-minute standard-format pace; it is independent, not AWS material.',
  },
  {
    id: 'aib-coreconcept-free-practice',
    type: 'other',
    url: 'https://coreconceptlearning.com/practice/aws-certified-ai-business-strategist-aib-c01',
    title: 'Core Concept Learning — 10 free AIB-C01 practice exams',
    accessedAt: '2026-12-04',
    notes: 'Page title and copy advertise 10 free full-length AIB-C01 practice sets with 650 original questions, explanations and a 65-item / 130-minute standard-format timer. The beta is 85 questions / 170 minutes, so this is a study resource rather than a beta simulation.',
  },
  {
    id: 'aib-maruchin-free-video',
    type: 'other',
    url: 'https://www.youtube.com/watch?v=9L6sg-doHSQ',
    title: 'Maruchin Tech — free AIB-C01 exam-preparation video',
    accessedAt: '2026-12-04',
    publishedAt: '2026-09-08',
    notes: 'Free YouTube exam-preparation video from Maruchin Tech. Console hands-on walkthroughs and original practice questions are advertised in the separate paid Udemy course.',
  },
  {
    id: 'aib-raykov-udemy-course',
    type: 'other',
    url: 'https://www.udemy.com/course/aib-c01-aws-certified-ai-business-strategist/',
    title: 'Vladimir Raykov — AWS Certified AI Business Strategist AIB-C01 Training',
    accessedAt: '2026-12-04',
    notes: 'Udemy listing checked 2026-12-04; updated November 2026, about 5h07, eight sections, quizzes, full practice exam and study guide; includes Bedrock playgrounds, knowledge-base/retrieval, Guardrails and evaluation demonstrations. Price varies.',
  },
  {
    id: 'aib-maarek-udemy-course',
    type: 'other',
    url: 'https://www.udemy.com/course/aws-certified-ai-business-strategist-aib/',
    title: 'Stéphane Maarek — Ultimate AWS Certified AI Business Strategist AIB-C01',
    accessedAt: '2026-12-04',
    notes: 'Udemy listing checked 2026-12-04; updated November 2026, about 3h32, quizzes, CozyCo business case, role plays, slides and included practice exam. Price varies.',
  },
  {
    id: 'aib-maruchin-udemy-course',
    type: 'other',
    url: 'https://www.udemy.com/course/aws-ai-business-strategist-aib-en/',
    title: 'Maruchin Tech — AWS Certified AI Business Strategist (AIB) Exam Prep Course',
    accessedAt: '2026-12-04',
    notes: 'Udemy listing checked 2026-12-04; updated September 2026, about 4h24, 39 lectures, original questions and console walkthroughs for PartyRock, Bedrock Playground, Bedrock Knowledge Base and SageMaker JumpStart. AWS account is needed only to follow the console lessons.',
  },
  {
    id: 'aib-tutorialsdojo-free-sampler',
    type: 'other',
    url: 'https://portal.tutorialsdojo.com/courses/free-aws-certified-ai-business-strategist-practice-exams-aib-c01-sampler/',
    title: 'Tutorials Dojo — Free AIB-C01 Practice Exams Sampler',
    accessedAt: '2026-12-04',
    notes: 'Free sampler with timed/review access and flashcards; full bank is a separate paid listing.',
  },
  {
    id: 'aib-tutorialsdojo-paid-tests',
    type: 'other',
    url: 'https://portal.tutorialsdojo.com/courses/aws-certified-ai-business-strategist-aib-c01-practice-exams/',
    title: 'Tutorials Dojo — AWS Certified AI Business Strategist AIB-C01 Practice Exams',
    accessedAt: '2026-12-04',
    notes: 'Listing includes randomized, timed, review and section-based modes, quizzes, flashcards and one-year access. Promotional price was shown at retrieval; no user reviews were listed on the product page at retrieval.',
  },
  {
    id: 'aib-udemy-maarek-practice-tests',
    type: 'other',
    url: 'https://www.udemy.com/course/aws-certified-ai-business-strategist-practice-exams/',
    title: 'Abhishek Singh and Stéphane Maarek — AIB-C01 Practice Exams',
    accessedAt: '2026-12-04',
    notes: 'Udemy listing checked 2026-12-04; advertises 340 questions across four practice tests with explanations. Price varies.',
  },
  {
    id: 'aib-neal-davis-udemy-practice-tests',
    type: 'exam-provider',
    url: 'https://www.udemy.com/course/aws-certified-ai-business-strategist-practice-exams-aib/',
    title: 'AWS Certified AI Business Strategist Practice Exams AIB-C01 — Neal Davis / Digital Cloud Training',
    accessedAt: '2026-12-04',
    notes: 'Udemy listing checked 2026-12-04; Neal Davis / Digital Cloud Training; 390 questions across six 65-question practice tests; multiple-choice and multiple-response; timed tests, answer explanations and test reports; updated December 2026. Paid; price varies. The 65-question tests make this a supplementary question bank, not an exact 85-question / 170-minute beta simulation.',
  },
  {
    id: 'aib-whizlabs-tests',
    type: 'other',
    url: 'https://www.whizlabs.com/aws-certified-ai-business-strategist/',
    title: 'Whizlabs — AWS Certified AI Business Strategist (AIB-C01) Beta',
    accessedAt: '2026-12-04',
    notes: 'Provider lists four quizzes and a free practice-test entry point; its page separates one free quiz from three paid quizzes. Confirm checkout terms.',
  },
  {
    id: 'aib-github-practice-set',
    type: 'other',
    url: 'https://github.com/zghanw/aws-ai-business-strategist',
    title: 'AIB-C01 Practice — independent GitHub question set',
    accessedAt: '2026-12-04',
    notes: 'Repository advertises 340 original scenario questions, 85 per domain, explanations for every option and no signup. Repository last reviewed 2026-09-30; independent and not AWS endorsed.',
  },
  {
    id: 'aib-effortlessmath-practice-center',
    type: 'other',
    url: 'https://www.effortlessmath.com/aws-certified-ai-business-strategist/',
    title: 'Effortless Math — AWS AIB-C01 Online Center',
    accessedAt: '2026-12-04',
    notes: 'Independent free study center advertises an 85-question original practice set, flashcards, domain guides and quick review. Provider states questions are not an AWS exam form or calibrated score predictor; its page cites public AWS exam information checked 2026-10-15.',
  },
  {
    id: '1y9e772',
    type: 'reddit-community',
    url: 'https://www.reddit.com/r/AWSCertifications/comments/1y9e772/free_aibc01_ai_business_strategist_practice_exam/',
    title: 'Free AIB-C01 (AI Business Strategist) practice exam: 86 original questions, free until Dec 31',
    accessedAt: '2026-12-04',
    publishedAt: '2026-11-30',
    notes: 'Author u/Cautious-Support3430 disclosed building Exam Ascent and writing the question set. The Reddit post advertised 86 original questions; the site checked 2026-12-04 advertised a 143-question bank, 20 questions without an account, and full access with a free account through 2026-12-31. AI-assisted drafting with author review; self-published/promotional, not AWS or moderator endorsed.',
  },
  {
    id: '1wtz7gu',
    type: 'reddit-community',
    url: 'https://www.reddit.com/r/AWSCertifications/comments/1wtz7gu/passed_aib_1013_on_the_golden_path/',
    title: 'Passed AIB - 10/13 on the Golden Path!',
    accessedAt: '2026-12-04',
    publishedAt: '2026-09-30',
    notes: 'u/VelkiaHI self-reported passing with little exam-specific preparation; emphasized logic, interpreting scenarios and business judgement. Personal experience, not a representative sample.',
  },
  {
    id: '1wu3e1w',
    type: 'reddit-community',
    url: 'https://www.reddit.com/r/AWSCertifications/comments/1wu3e1w/passed_the_aws_certified_ai_business_strategist/',
    title: 'Passed the AWS Certified AI Business Strategist exam',
    accessedAt: '2026-12-04',
    publishedAt: '2026-09-30',
    notes: 'u/cchigoriwa self-reported a month of preparation using free Skill Builder material, mock exams and personal AI-generated notes; highlighted the shift from implementation to business value, readiness and governance.',
  },
  {
    id: '1wwsvrp',
    type: 'reddit-community',
    url: 'https://www.reddit.com/r/AWSCertifications/comments/1wwsvrp/passed_aws_ai_business_strategist_beta_exam/',
    title: 'Passed AWS AI Business Strategist beta exam!',
    accessedAt: '2026-12-04',
    publishedAt: '2026-10-03',
    notes: 'u/Holy_Shifter self-reported several days of preparation using free Skill Builder material and personal notes; discussed business reasoning, dense wording and some AI/ML service context.',
  },
  {
    id: '1x6d3n9',
    type: 'reddit-community',
    url: 'https://www.reddit.com/r/AWSCertifications/comments/1x6d3n9/passed_aws_certified_ai_business_strategist/',
    title: 'Passed AWS Certified AI Business Strategist (AIB-C01) with just 3 days of preparation — my experience',
    accessedAt: '2026-12-04',
    publishedAt: '2026-10-15',
    notes: 'u/TraditionalAd2595 self-reported using a Maarek course and mock exams; said scenario reasoning and business objectives mattered more than memorizing mock questions.',
  },
  {
    id: '1x6fin2',
    type: 'reddit-community',
    url: 'https://www.reddit.com/r/AWSCertifications/comments/1x6fin2/passed_the_new_aws_certified_ai_business/',
    title: 'Passed the New AWS Certified AI Business Strategist - Beta Exam in 5 Days! My First AWS Certification Exam Experience',
    accessedAt: '2026-12-04',
    publishedAt: '2026-10-15',
    notes: 'u/Few-Engineering-4135 self-reported about 5–7 days of preparation with Whizlabs and described business use cases, value, adoption and organizational decisions as prominent.',
  },
  {
    id: '1xhqc2i',
    type: 'reddit-community',
    url: 'https://www.reddit.com/r/AWSCertifications/comments/1xhqc2i/passed_aws_certified_ai_business_strategist/',
    title: 'Passed AWS Certified AI Business Strategist (AIB-C01) beta exam',
    accessedAt: '2026-12-04',
    publishedAt: '2026-10-28',
    notes: 'u/acwwat self-reported about ten hours over three days using the paid Skill Builder Exam Prep Plan, domain reviews, flashcards, CAF-AI and Well-Architected GenAI/ML material. Candidate-reported timing in the post conflicts with AWS beta timing and is not repeated as an exam fact.',
  },
  {
    id: '1y5dg8s',
    type: 'reddit-community',
    url: 'https://www.reddit.com/r/AWSCertifications/comments/1y5dg8s/passed_aibc01_as_a_software_engineer_my/',
    title: 'Passed AIB-C01 as a Software Engineer. My preparation below',
    accessedAt: '2026-12-04',
    publishedAt: '2026-11-25',
    notes: 'u/thetastydurian self-reported about three weeks of preparation using the Maarek course, the Maarek/Singh practice tests and the free Skill Builder question set; found the actual exam slightly trickier than the practice tests and kept an error log.',
  },
  {
    id: '1yb1e1i',
    type: 'reddit-community',
    url: 'https://www.reddit.com/r/AWSCertifications/comments/1yb1e1i/passed_aibc01_2_days_of_real_prep_my_experience/',
    title: 'Passed AIB-C01, ~2 days of real prep, my experience',
    accessedAt: '2026-12-04',
    publishedAt: '2026-12-02',
    notes: 'u/vennieso self-reported about two days of real preparation after scoring 17/20 cold on the official question set; used Skill Builder domain reviews, the AWS Prescriptive Guidance maturity model and independent practice questions. Described ambiguous wording and 85-question fatigue; prior AIF-C01 helped with Domains 1 and 3.',
  },
];

const sourceIndex = new Map(EVIDENCE_SOURCES.map((source) => [source.id, source]));

export const getEvidence = (id: string): EvidenceSource | undefined => sourceIndex.get(id);

const isHttpUrl = (value: string | null): boolean => {
  if (!value) return false;
  try {
    const url = new URL(value);
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch {
    return false;
  }
};

/**
 * A verified fact needs a resolved AWS-owned or exam-provider source with a
 * real URL. Community, legacy and other sources cannot verify official facts.
 */
export const hasOfficialVerification = <T>(fact: VerifiedFact<T>): boolean =>
  isVerified(fact) &&
  fact.evidence.some((source) => {
    const resolved = getEvidence(source.id);
    return (
      resolved !== undefined &&
      (resolved.type === 'aws-official' || resolved.type === 'exam-provider') &&
      isHttpUrl(source.url) &&
      resolved.url === source.url
    );
  });

export const evidenceByIds = (ids: readonly string[]): EvidenceSource[] =>
  ids.map((id) => {
    const source = getEvidence(id);
    if (!source) throw new Error(`Unknown evidence source: ${id}`);
    return source;
  });
