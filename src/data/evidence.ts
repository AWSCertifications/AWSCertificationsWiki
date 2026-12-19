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
 *
 * The 2026-12-16 maintenance pass rechecked official recertification options,
 * Builder Center badge changes, Student Rewards, ETC retirement, voucher
 * campaigns, AIB-C01/ANS-C01 status, AWS Educate/Academy eligibility notes and
 * the live microcredentials catalogue.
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
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16. States the 14-calendar-day retake wait, the two-year wait after passing, results within five business days, benefits within five business days, the 50% benefit location, Xvoucher and Pearson VUE as team-voucher sellers, and the GI Bill reimbursement route. Microcredential FAQ: credentials are valid for 12 months; renewal can start 9 months after passing; an expired credential can be retaken after the 25-day wait following a failed attempt; passed microcredentials appear in CertMetrics under Exam History, then Microcredentials; Credly emails a badge on passing.',
  },
  {
    id: 'aws-before-testing',
    type: 'aws-official',
    url: 'https://aws.amazon.com/certification/policies/before-testing/',
    title: 'AWS Certification: Before Testing policies',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16. Current USD price table by tier (Business/Foundational $100, Associate $150, Professional/Specialty $300); exam-cancellation and rescheduling limits (up to 24 hours before, twice per appointment), beta-exam policy (one attempt; pass earns a three-year certification), and the rule that voucher expiration dates cannot be extended.',
  },
  {
    id: 'aws-certification-benefits',
    type: 'aws-official',
    url: 'https://aws.amazon.com/certification/benefits/',
    title: 'Benefits for AWS Certified Individuals',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16. Standing 50% discount voucher toward recertification or any other AWS Certification exam; account-bound; not a dated public offer and no fixed expiry is stated on the page.',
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
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16. 11-month verification; 12-month Skill Builder welcome reward; 12-month credit validity; one $100 Foundational voucher; voucher code issued within eight business days of claiming; redeemable for six months from claim; single-use; no replacement for a failed attempt; non-transferable; $5 referral credit capped at $25 and capped at five eligible referrals. General eligibility exclusions: China, Cuba, Iran, North Korea, Syria, Crimea, Tunisia and Donetsk/Luhansk; Hong Kong and Taiwan are not in this list. Referral rewards have an additional exclusion list (Brazil, Thailand, Malaysia, Italy, Argentina, Mexico, Germany, Spain, Poland, France, China, Cuba, Iran, North Korea, Syria, Crimea, Tunisia, Donetsk/Luhansk) and only referrals from 2026-11-20 count. Voucher-scope conflict remains: two answers name Cloud Practitioner; one names Cloud Practitioner or AI Practitioner.',
  },
  {
    id: 'builder-center-new-badges-2026-12-11',
    type: 'aws-official',
    url: 'https://builder.aws.com/content/3NIfCDpnEaBjtDb173bJmrpjd9J/six-new-badges-are-here-more-ways-to-learn-build-and-connect',
    title: 'Six New Badges Are Here: More Ways to Learn, Build, and Connect',
    accessedAt: '2026-12-16',
    publishedAt: '2026-12-11',
    notes:
      'AWS Builder Center announcement, published 2026-12-11 and last modified 2026-12-12. Six new badges: 45-Day Login Streak, Read 20 Articles, First Mobile Login, 45-Day Like Streak, First Vote on Featured Poll and 4 Votes in 4 Weeks. Six retired badges: 7-day, 30-day and 90-day comment streaks, 10 likes on 5 articles, 10 likes on 5 comments and replies on 10 comments. Earned badges, including retired ones, remain on profiles and already earned rewards remain. In-progress progress on retired badges ended and does not carry over.',
  },
  {
    id: 'builder-center-badges-faq',
    type: 'aws-official',
    url: 'https://builder.aws.com/faq#badges',
    title: 'AWS Builder Center FAQ: Badges',
    accessedAt: '2026-12-16',
    notes:
      'Confirmed retired badge list and retention rules. Some existing activity counts: a 45-day login streak (or following 50+ builders) triggers an automatic badge; existing article reading progress of 10 or fewer counts toward Read 20 Articles; mobile app users log in again. Badges recognise participation and community engagement, not AWS certifications or skill-based validation. Daily streaks use UTC days; weekly streaks run Monday-Sunday UTC.',
  },
  {
    id: 'aws-student-builder-groups-2026',
    type: 'aws-official',
    url: 'https://builder.aws.com/content/3ITldzpQS7bvgVN01IkU2rFJn1o/applications-are-open-become-an-aws-student-builder-group-leader',
    title: 'Applications Are Open: Become an AWS Student Builder Group Leader',
    accessedAt: '2026-12-16',
    publishedAt: '2026-08-27',
    notes:
      'Join an existing group by 2026-11-15 at 11:59 PM PT; start a new group by 2027-01-24 at 11:59 PM PT. 12-month leader term, six or more events, 18+ and enrolled at a post-secondary institution.',
  },
  {
    id: 'va-vet-tec-2',
    type: 'other',
    url: 'https://www.va.gov/education/other-va-education-benefits/vet-tec-2/',
    title: 'VA VET TEC 2.0',
    accessedAt: '2026-12-14',
    notes:
      '4,000 paid participants per fiscal year; 2,018 openings as of 2026-12-14; funded through 2027-09-30; first participation does not require prior VA education eligibility; repeat participation requires one day of Post-9/11 entitlement and an 18-month wait.',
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
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16. Publishes Q2 2026 Professional/Specialty voucher-with-free-retake terms (purchase before 2026-06-30 16:00 UTC; initial exam by 2026-12-31; failed first attempt retake by 2027-04-30; 14-day wait; 18+; excluded countries) and expired AI/Cloud Foundational promotion terms (AIF-C01 by 2026-09-30; free CLF-C02 attempt by 2026-11-30).',
  },
  {
    id: 'pearsonvue-aif2cloud',
    type: 'exam-provider',
    url: 'https://www.pearsonvue.com/us/en/aws/aif2cloud.html',
    title: 'AWS AI & Cloud Foundational Certifications: 50% off AIF-C01 and free CLF-C02',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16. Expired promotion; AIF-C01 had to be passed by 2026-09-30 and CLF-C02 taken by 2026-11-30. The page still displays the expired terms, but both deadlines have passed.',
  },
  {
    id: 'aws-apcr-terms',
    type: 'aws-official',
    url: 'https://pages.awscloud.com/GLOBAL_TRAINCERT_LN_Terms-and-conditions-APCR.html',
    title: 'AWS Partner Certification Readiness (APCR) 2026 terms and conditions',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16. 2026 partner-employee programme: 18+, AWS Partner employee, more than 50% of the self-paced plan, more than one live session, one voucher per participant while supplies last, 30-day use, unused vouchers may be revoked, excludes listed countries, ends 2026-12-31 at 5:00 PM PDT. The terms do not state a voucher amount or exam-level restriction.',
  },
  {
    id: 'aws-reinvent-2026-faq',
    type: 'aws-official',
    url: 'https://aws.amazon.com/events/reinvent/faqs/',
    title: 'AWS re:Invent 2026 FAQ',
    accessedAt: '2026-12-19',
    notes:
      'The live FAQ no longer contains the AWS Certification voucher section (rechecked 2026-12-19). Event dates and general re:Invent information remain on the live page. Voucher conditions previously quoted here are preserved in the archived 2026-12-07 capture and the separate AWS Certification experiences page and APN blog records.'
  },
  {
    id: 'aws-reinvent-2026-faq-archive',
    type: 'other',
    url: 'https://web.archive.org/web/20261207214738id_/https://aws.amazon.com/events/reinvent/faqs/',
    title: 'Archived AWS re:Invent 2026 FAQ (capture 2026-12-07)',
    accessedAt: '2026-12-19',
    notes:
      'Archived 2026-12-07 before AWS removed the certification section. The archived FAQ states event dates 2026-11-30 to 2026-12-04, in-person registrant eligibility, one 50% voucher per individual, no combination with other offers, no onsite exams, an appointment before 2027-01-31, and voucher expiry 2027-01-31 at 11:59 PM PDT.'
  },
  {
    id: 'aws-reinvent-2026-experiences-certification',
    type: 'aws-official',
    url: 'https://aws.amazon.com/events/reinvent/experiences/certification/',
    title: 'AWS re:Invent 2026 certification experiences',
    accessedAt: '2026-12-19',
    notes:
      'Official re:Invent 2026 experiences page for certification: states the 50% discount voucher for in-person attendees and voucher delivery in the Attendee Portal. Detailed deadlines are supplemented by the APN blog and archived FAQ.'
  },
  {
    id: 'aws-reinvent-2026-apn-blog',
    type: 'aws-official',
    url: 'https://aws.amazon.com/blogs/apn/know-before-you-go-an-aws-partners-guide-to-reinvent-2026/',
    title: 'Know before you go: An AWS Partner guide to re:Invent 2026',
    accessedAt: '2026-12-19',
    publishedAt: '2026-10-27',
    notes:
      'AWS APN blog published 2026-10-27. Still states the 50% voucher for in-person re:Invent 2026 attendees, delivery in the Attendee Portal, and completing testing by 2027-01-31.'
  },
  {
    id: 'builder-aws-get-certified-cee',
    type: 'aws-official',
    url: 'https://builder.aws.com/content/3Er1Y5Olh0D4EuNKiyDAQbpyzQk/join-the-aws-ai-and-ml-get-certified-challenge-for-central-and-eastern-europe',
    title: 'AWS AI Get Certified Challenge for Central and Eastern Europe',
    accessedAt: '2026-12-16',
    publishedAt: '2026-06-15',
    notes:
      'Checked 2026-12-16. Applications closed 2026-08-25 5:00 PM CEST. Programme limited to the first 5,000 eligible participants, 18+ developers residing in listed Central and Eastern European countries. Complete learning period and score at least 80% on the exam pre-test to receive 3 months of premium Skill Builder access and a 50% discount voucher for one of AIF-C01, Machine Learning Engineer - Associate or AIP-C01 (standard prices USD 100/150/300; discounted USD 50/75/150). Voucher must be used on or before 2027-01-30 and cannot be used for beta exams. Learning period September-November 2026; certification registration and exams November-December 2026.',
  },
  {
    id: 'aws-apcr-voucher-faq',
    type: 'other',
    url: 'https://events.ringcentral.com/canvas/org/O21ecmfda3XwvnOVWG5rBbcXU/page/aws-partner-certification-readiness-voucher-faq',
    title: 'AWS Partner Certification Readiness: Voucher FAQ',
    accessedAt: '2026-12-06',
    notes:
      'Last checked 2026-12-19 for the AWS Partner Training schedule context. The FAQ describes 100% primary and 50% secondary vouchers while supplies last, exam-specific vouchers, 30-day use, one attempt, matched company email and live attendance only. Its "at least 50%" and "at least one live session" wording is looser than the APCR 2026 terms and is not used as the controlling rule. The AWS partner-training schedule now lists January-February 2027 cohorts; earlier November-December cohort dates are historical. Confirm with the programme how new participants can complete before the 2026-12-31 programme end.',
  },
  {
    id: 'aws-partner-training-certification',
    type: 'aws-official',
    url: 'https://aws.amazon.com/partners/training/certification/',
    title: 'AWS Partner Certification Readiness training schedule',
    accessedAt: '2026-12-19',
    notes:
      'Official partner-training page. Checked 2026-12-19: lists January-February 2027 cohorts. Earlier November-December 2026 cohort dates are historical and no longer support new participation before the programme ends.',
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
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16. Verified students receive 12 months of Skill Builder, $10 in AWS credits at 7 badges, $20 at 14 badges and a $100 AWS Certification voucher at 21 badges; SheerID verification; about five minutes to start; $5 referral credit per verified peer. Voucher scope is not stated on this page; the FAQ conflict is recorded separately.',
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
    accessedAt: '2026-12-16',
    publishedAt: '2025-12-16',
    notes:
      'Udemy announcement (page live 2026-12-16) that US learners receive 10% savings on AWS exam vouchers; this is a third-party seller, not an AWS public discount. The page returns 403 to Lychee automated clients and loads in a browser.',
  },
  {
    id: 'aws-educate-learner-faq',
    type: 'aws-official',
    url: 'https://www.awseducate.com/registration/s/learner-faqs?language=en_US',
    title: 'AWS Educate learner FAQs: Emerging Talent Community and Job Board retirement',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16: FAQ now states the ETC was retired on 9 December 2026 in favour of AWS Builder Center and the AWS Educate Job Board retired on 9 December 2026. Earlier FAQ checked 2026-12-05 said ETC activity, points and rewards do not transfer to Builder Center and reward requests closed at 12AM UTC on 9 December 2026. The public AWS Academy page/FAQ and the AWS Educate marketing page still mention the ETC or Job Board; treat those references as stale.',
  },
  {
    id: 'dow-skillbridge-official',
    type: 'other',
    url: 'https://www.skillbridge.mil/',
    title: 'DoW SkillBridge (official U.S. Department of War program site)',
    accessedAt: '2026-12-16',
    notes:
      'Official SkillBridge site reached at the new hostname; the prior www.dodskillbridge.defense.gov hostname no longer resolves. Site describes DoW SkillBridge transition training for service members within 180 days of discharge, command approval, authorized providers and provider MOU data.',
  },
  {
    id: 'reddithelp-modmail',
    type: 'other',
    url: 'https://support.reddithelp.com/hc/en-us/articles/210896606-What-s-mod-mail-and-how-do-I-send-a-message',
    title: 'Reddit Help: What is mod mail and how do I send a message?',
    accessedAt: '2026-12-16',
    notes:
      'Official Reddit Help article, updated 2026-10-05; loaded in a browser on 2026-12-16. Returns 403 to Lychee automated clients.',
  },
  {
    id: 'reddithelp-automoderator',
    type: 'other',
    url: 'https://support.reddithelp.com/hc/en-us/articles/52866343172500-Full-automoderator-documentation',
    title: 'Reddit Help: Full automoderator documentation',
    accessedAt: '2026-12-16',
    notes:
      'Official Reddit Help article, updated 2026-09-30; loaded in a browser on 2026-12-16. Returns 403 to Lychee automated clients.',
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
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16. Renewal adds three years from completion; Skill Builder maintenance adds one year from completion and requires an active certification within 90 days of expiration plus an active paid Skill Builder subscription (Monthly, Annual or Team). The page lists Skill Builder maintenance for SAA-C03, DVA-C03, SOA-C03, DEA-C01, MLA-C02, SAP-C03, DOP-C02, SCS-C03 and ANS-C01. AIB-C01, CLF-C02, AIF-C01 and AIP-C01 do not list Skill Builder maintenance. CLF-C02 may use free Cloud Quest: Recertify Cloud Practitioner within six months of expiry for a three-year extension, with no paid subscription requirement stated. AIF-C01 renewal options are latest AIF-C01, latest Machine Learning Engineer - Associate, or latest Generative AI Developer - Professional.',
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
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16: catalogue page lists 10 microcredentials. Describes timed hands-on assessments in a live AWS-provisioned environment with no hints and no pausing, a Preview Experience practice environment, and a 25-day wait before re-attempting after a failed real assessment. Listed durations for current entries were about 1 hour 40 minutes to 2 hours 20 minutes; individual pages control. Agentic AI listing says prior-version passes remain valid and can be verified on CertMetrics and/or Credly.',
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
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16 in browser: learning plan, 16 hours 30 minutes, 16 trainings, last updated 2026-10-30; sign up or sign in to enroll. Page states 4 steps, practice assessments with more than 125 exam-style questions, domain review videos, hands-on labs and 100 flashcards; some trainings require a subscription. Outline includes the Official Practice Question Set, four domain review courses, four domain practice activities, four domain SimuLearn activities, the Official Practice Exam and Exam Prep Summary. No separate Official Pretest is listed.',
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
    accessedAt: '2026-12-16',
    publishedAt: '2026-09-01',
    notes:
      'Checked 2026-12-16: beta registration opened 2026-09-01; delivery began 2026-09-29; early-adopter badge for certifications earned by 2027-02-15. The badge deadline is not a general-availability date.',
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
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16; page still labels the exam beta. Beta exam: 170 minutes, 85 questions, USD 50 beta price, standard price USD 100; English and Japanese; no published beta end date; early-adopter badge for earning the certification by 2027-02-15, which is not a beta closing date; no coding or AWS implementation experience required; six months alongside AI initiatives recommended. The page says the exam does not assess AWS services knowledge.',
  },
  {
    id: 'aib-c01-exam-guide',
    type: 'aws-official',
    url: 'https://docs.aws.amazon.com/aws-certification/latest/ai-business-strategist-01/ai-business-strategist-01.html',
    title: 'AWS Certified AI Business Strategist (AIB-C01) exam guide',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16. Standard-format guide: 130 minutes, minimum passing score 700, four domains weighted 24/28/24/24; multiple choice and multiple response; no penalty for guessing and unanswered questions are scored incorrect. Requires no coding or hands-on AWS implementation experience; recommends six months alongside AI initiatives.',
  },
  {
    id: 'clf-c02-official-page',
    type: 'aws-official',
    url: 'https://aws.amazon.com/certification/certified-cloud-practitioner/',
    title: 'AWS Certified Cloud Practitioner official page',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16: 90 minutes, 65 questions; multiple choice or multiple response; USD 100, Foundational; Italian and German versions retire after 2026-12-31. Lists the four-step Skill Builder preparation sequence, Official Practice Question Set, Official Pretest, Official Practice Exam, Cloud Quest, AWS Builder Labs and AWS Escape Room.',
  },
  {
    id: 'clf-c02-exam-guide',
    type: 'aws-official',
    url: 'https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02.html',
    title: 'AWS Certified Cloud Practitioner (CLF-C02) exam guide',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16: current guide version 1.3; 65 questions (50 scored, 15 unscored); minimum passing score 700; domains 24/30/34/12; response types are multiple choice and multiple response only; unanswered questions are scored incorrect with no guessing penalty. Out-of-scope job tasks include coding, designing cloud architecture, troubleshooting, implementation, and load and performance testing. Names both the Well-Architected Framework (Task 1.2) and the AWS Cloud Adoption Framework (Task 1.3 skill).',
  },
  {
    id: 'clf-c02-exam-guide-revisions',
    type: 'aws-official',
    url: 'https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/clf-02-revisions.html',
    title: 'AWS Certified Cloud Practitioner (CLF-C02) exam guide revisions',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16: change history lists versions 1.0 (2026-06-24), 1.1 (2026-08-28), 1.2 (2026-09-24) and 1.3 (2026-10-29). Version 1.3 removes eight services from the out-of-scope list: Amazon Elastic Transcoder, AWS Elemental MediaStore, Amazon Lookout for Metrics, Amazon Lumberyard, Amazon Monitron, AWS Panorama, AWS RoboMaker and Amazon WorkDocs. No domain or weight changes are recorded.',
  },
  {
    id: 'aif-c01-official-page',
    type: 'aws-official',
    url: 'https://aws.amazon.com/certification/certified-ai-practitioner/',
    title: 'AWS Certified AI Practitioner official page',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16: 90 minutes, 65 questions, USD 100, Foundational; the exam remains current. Italian and German language versions retired after 2026-10-15. The page lists the four-step Skill Builder preparation sequence, Official Practice Question Set, Official Pretest, Official Practice Exam, AWS SimuLearn and AWS Escape Room.',
  },
  {
    id: 'aif-c01-exam-guide',
    type: 'aws-official',
    url: 'https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01.html',
    title: 'AWS Certified AI Practitioner (AIF-C01) exam guide',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16: exam guide version 1.2; 50 scored and 15 unscored questions; minimum passing score 700; domains 20/24/28/14/14. The current response-types section lists multiple choice and multiple response; no ordering or matching format is shown on the guide at retrieval.',
  },
  {
    id: 'aif-c01-exam-guide-revisions',
    type: 'aws-official',
    url: 'https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/aif-01-revisions.html',
    title: 'AWS Certified AI Practitioner (AIF-C01) exam guide revisions',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16: change history lists versions 1.0 (2026-03-26), 1.1 (2026-04-30) and 1.2 (2026-10-29). Version 1.2 removes six services from the out-of-scope list: Amazon Elastic Transcoder, AWS Elemental MediaStore, AWS IoT 1-Click, AWS IoT Analytics, AWS IoT Events and Amazon Nimble Studio. The revision page records no new objectives for version 1.2.',
  },
  {
    id: 'saa-c03-official-page',
    type: 'aws-official',
    url: 'https://aws.amazon.com/certification/certified-solutions-architect-associate/',
    title: 'AWS Certified Solutions Architect - Associate official page',
    accessedAt: '2026-12-17',
    notes:
      'Checked 2026-12-17: 130 minutes, 65 questions (multiple choice or multiple response), USD 150, Associate; Pearson VUE test center or online proctored; English, French, Italian, Japanese, Korean, Portuguese (Brazil), Spanish (Latin America), Spanish (Spain), Simplified Chinese and Traditional Chinese; Italian retires after 2026-12-31. Promotes the four-step Skill Builder Exam Prep Plan, Official Practice Question Set and Official Practice Exam.',
  },
  {
    id: 'saa-c03-exam-guide',
    type: 'aws-official',
    url: 'https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03.html',
    title: 'AWS Certified Solutions Architect - Associate (SAA-C03) exam guide',
    accessedAt: '2026-12-17',
    notes:
      'Checked 2026-12-17: current guide version 1.1 published 2026-10-29; 130 minutes, 65 questions (50 scored, 15 unscored), passing score 720, multiple choice and multiple response; domains Design Secure Architectures 30%, Design Resilient Architectures 26%, Design High-Performing Architectures 24% and Design Cost-Optimized Architectures 20%; target candidate has at least one year of hands-on AWS solution-design experience; validates designing solutions based on the AWS Well-Architected Framework; version 1.1 revises in-scope and out-of-scope service lists.',
  },
  {
    id: 'saa-c03-exam-guide-revisions',
    type: 'aws-official',
    url: 'https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/saa-03-revisions.html',
    title: 'AWS Certified Solutions Architect - Associate (SAA-C03) exam guide revisions',
    accessedAt: '2026-12-17',
    notes:
      'Checked 2026-12-17: revision history lists version 1.0 (2026-08-28) and version 1.1 (2026-10-29). Version 1.1 removed Amazon Elastic Transcoder from the in-scope list and removed AWS DeepComposer, Amazon DevOps Guru, Amazon Elastic Inference, Amazon Managed Blockchain and Amazon Sumerian from the out-of-scope list. No domain weights changed.',
  },
  {
    id: 'saa-well-architected-framework',
    type: 'aws-official',
    url: 'https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html',
    title: 'AWS Well-Architected Framework',
    accessedAt: '2026-12-17',
    notes:
      'Checked 2026-12-17: official AWS Well-Architected Framework documentation, last updated 2026-11-16. Covers architecture pillars and design guidance; the SAA-C03 exam guide states that the exam validates designing solutions based on the framework.',
  },
  {
    id: 'saa-skillbuilder-exam-prep-plan',
    type: 'aws-official',
    url: 'https://skillbuilder.aws/learning-plan/UYRXS2DF85/exam-prep-plan-aws-certified-solutions-architect--associate-saac03--english/U991QUF9C3',
    title: 'Exam Prep Plan: AWS Certified Solutions Architect - Associate (SAA-C03)',
    accessedAt: '2026-12-17',
    notes:
      'Checked 2026-12-17: 18h 25m four-step preparation plan with more than 100 exam-style questions, domain review videos, hands-on labs, 40 flashcards and additional AWS knowledge-refresh activities. Some activities require a Skill Builder subscription. Separate from the 66h 45m Learning Plan.',
  },
  {
    id: 'saa-skillbuilder-exam-prep-hub',
    type: 'aws-official',
    url: 'https://skillbuilder.aws/category/exam-prep/solutions-architect-associate-SAA-C03',
    title: 'SAA-C03 Exam Prep hub - AWS Skill Builder',
    accessedAt: '2026-12-17',
    notes:
      'Checked 2026-12-17: official SAA-C03 preparation hub lists the 18h 25m Exam Prep Plan, 66h 45m AWS Solutions Architect Learning Plan (Includes Labs), Official Practice Question Set and Official Practice Exam; Step 3 includes domain review, Domain 1 to 4 SimuLearn practice and AWS Escape Room. No SAA-C03 Official Pretest is listed.',
  },
  {
    id: 'saa-skillbuilder-question-set',
    type: 'aws-official',
    url: 'https://skillbuilder.aws/learn/6NV91XYP1P/official-practice-question-set-aws-certified-solutions-architect--associate-saac03--english/N1HSPV1K17',
    title: 'Official Practice Question Set: AWS Certified Solutions Architect - Associate (SAA-C03)',
    accessedAt: '2026-12-17',
    notes:
      'Checked 2026-12-17: 20 questions aligned to SAA-C03, 40 minutes, free access, answer feedback and rationales, recommended AWS learning resources, multiple attempts; updated 2026-07-17. Distinct from the 65-question Official Practice Exam.',
  },
  {
    id: 'saa-skillbuilder-practice-exam',
    type: 'aws-official',
    url: 'https://skillbuilder.aws/learn/R3KVD4BBJY/official-practice-exam-aws-certified-solutions-architect--associate-saac03--english/W7GU3R1HCT',
    title: 'Official Practice Exam: AWS Certified Solutions Architect - Associate (SAA-C03)',
    accessedAt: '2026-12-17',
    notes:
      'Checked 2026-12-17: full-length 65-question SAA-C03 practice exam, 130-minute limit, scaled scoring and answer feedback, subscription access required; updated 2026-07-17. Distinct from the 20-question Official Practice Question Set.',
  },
  {
    id: 'saa-skillbuilder-learning-plan',
    type: 'aws-official',
    url: 'https://skillbuilder.aws/learning-plan/EB6SVX4CTK/aws-solutions-architect-learning-plan-includes-labs/SAJSTUCC44',
    title: 'AWS Solutions Architect Learning Plan (Includes Labs)',
    accessedAt: '2026-12-17',
    notes:
      'Checked 2026-12-17: 66h 45m, 36 resources, Intermediate; broader architecture and AWS service training with guided labs. Some trainings in this learning plan require a subscription. Distinct from the 18h 25m Exam Prep Plan.',
  },
  {
    id: 'saa-skillbuilder-cloud-quest',
    type: 'aws-official',
    url: 'https://skillbuilder.aws/learn/1KGYFXENMW/aws-cloud-quest-solutions-architect/K8MVTYUJFH',
    title: 'AWS Cloud Quest: Solutions Architect',
    accessedAt: '2026-12-17',
    notes:
      'Checked 2026-12-17: 27-hour role with 27 hands-on assignments covering architecture design, console practice, networking, compute, storage, security, databases, serverless and monitoring; requires a Skill Builder subscription. Listing last updated 2024-06-05.',
  },
  {
    id: 'saa-skillbuilder-escape-room',
    type: 'aws-official',
    url: 'https://skillbuilder.aws/learn/YYGHZQP16M/aws-escape-room-exam-prep-for-aws-certified-solutions-architect--associate-saac03/3Y814YKXCB',
    title: 'AWS Escape Room: Exam Prep for AWS Certified Solutions Architect - Associate (SAA-C03)',
    accessedAt: '2026-12-17',
    notes:
      'Checked 2026-12-17: approximately 6 hours of gamified SAA-C03 exam preparation with architecture puzzles, scenario activities and knowledge checks; subscription access required. Game interactions are learning activities, not official AWS exam question formats.',
  },
  {
    id: 'saa-skillbuilder-simulearn-domain-1',
    type: 'aws-official',
    url: 'https://skillbuilder.aws/learn/JNQGXED1WQ/domain-1-practice-aws-simulearn--aws-certified-solutions-architect--associate-saac03--english/KCCEZ2NW6X',
    title: 'Domain 1 Practice: AWS SimuLearn - AWS Certified Solutions Architect - Associate (SAA-C03)',
    accessedAt: '2026-12-17',
    notes:
      'Checked 2026-12-17: one-hour SAA-C03 Domain 1 (Design Secure Architectures) scenario with an AI-guided customer conversation followed by a guided lab in the AWS Management Console. Access requires a Skill Builder subscription.',
  },
  {
    id: 'saa-skillbuilder-simulearn-domain-2',
    type: 'aws-official',
    url: 'https://skillbuilder.aws/learn/UHDFB5B7TE/domain-2-practice-aws-simulearn--aws-certified-solutions-architect--associate-saac03--english/B1ANHY7VA9',
    title: 'Domain 2 Practice: AWS SimuLearn - AWS Certified Solutions Architect - Associate (SAA-C03)',
    accessedAt: '2026-12-17',
    notes:
      'Checked 2026-12-17: one-hour SAA-C03 Domain 2 (Design Resilient Architectures) scenario with an AI-guided customer conversation followed by a guided lab in the AWS Management Console. Access requires a Skill Builder subscription.',
  },
  {
    id: 'saa-skillbuilder-simulearn-domain-3',
    type: 'aws-official',
    url: 'https://skillbuilder.aws/learn/G97U1ZBM1Q/domain-3-practice-aws-simulearn--aws-certified-solutions-architect--associate-saac03--english/GS3TFZ89RT',
    title: 'Domain 3 Practice: AWS SimuLearn - AWS Certified Solutions Architect - Associate (SAA-C03)',
    accessedAt: '2026-12-17',
    notes:
      'Checked 2026-12-17: one-hour SAA-C03 Domain 3 (Design High-Performing Architectures) scenario with an AI-guided customer conversation followed by a guided live AWS Management Console lab covering serverless architecture objectives. Access requires a Skill Builder subscription; listing last updated 2025-11-10.',
  },
  {
    id: 'saa-skillbuilder-simulearn-domain-4',
    type: 'aws-official',
    url: 'https://skillbuilder.aws/learn/XYVK3NGBWU/domain-4-practice-aws-simulearn--aws-certified-solutions-architect--associate-saac03--english/YA2JFKKM9W',
    title: 'Domain 4 Practice: AWS SimuLearn - AWS Certified Solutions Architect - Associate (SAA-C03)',
    accessedAt: '2026-12-17',
    notes:
      'Checked 2026-12-17: one-hour SAA-C03 Domain 4 (Design Cost-Optimized Architectures) scenario with an AI-guided customer conversation followed by a guided lab in the AWS Management Console. Access requires a Skill Builder subscription; listing last updated 2026-02-10.',
  },
  {
    id: 'saa-udemy-maarek-video',
    type: 'other',
    url: 'https://www.udemy.com/course/aws-certified-solutions-architect-associate-saa-c03/',
    title: 'Ultimate AWS Certified Solutions Architect Associate 2027 (SAA-C03) - Udemy',
    accessedAt: '2026-12-17',
    notes:
      'Checked 2026-12-17: created by Stéphane Maarek; updated 2026-12; 33 sections, 399 lectures, 27h 23m total; 800+ downloadable slides, one included practice test and 11 articles. Paid Udemy course; no temporary price, rating or review count published.',
  },
  {
    id: 'saa-udemy-neal-video',
    type: 'other',
    url: 'https://www.udemy.com/course/aws-certified-solutions-architect-associate-hands-on/',
    title: 'AWS Certified Solutions Architect Associate (SAA-C03) Course - Udemy',
    accessedAt: '2026-12-17',
    notes:
      'Checked 2026-12-17: created by Neal Davis / Digital Cloud Training; updated 2026-12; 19 sections, 288 lectures, 23h 27m total; guided practical exercises, architecture diagrams, assignments and one included practice test. Paid Udemy course; no temporary price, rating or review count published.',
  },
  {
    id: 'saa-learn-cantrill-course',
    type: 'other',
    url: 'https://learn.cantrill.io/p/aws-certified-solutions-architect-associate-saa-c031',
    title: 'AWS Certified Solutions Architect - Associate (SAA-C03) - Learn Cantrill',
    accessedAt: '2026-12-17',
    notes:
      'Checked 2026-12-17: current direct SAA-C03 course listing from provider Learn Cantrill; explicitly names James Lee as instructor; scenario-based architecture training includes demonstrations and a full practice exam. Paid course; temporary pricing not published.',
  },
  {
    id: 'saa-tutorialsdojo-video-course',
    type: 'other',
    url: 'https://portal.tutorialsdojo.com/courses/aws-certified-solutions-architect-associate-exam-video-course/',
    title: 'AWS Certified Solutions Architect Associate SAA-C03 Video Course - Tutorials Dojo',
    accessedAt: '2026-12-17',
    notes:
      'Checked 2026-12-17: 14+ hours of video, 191 lessons, 1,000+ downloadable slides, one full 65-question practice exam, 10+ PlayCloud hands-on labs, 13 quizzes and interactive flashcards; instructor Jon Bonso; one-year access. Paid direct; no rating or review count published.',
  },
  {
    id: 'saa-tutorialsdojo-study-guide',
    type: 'other',
    url: 'https://portal.tutorialsdojo.com/product/tutorials-dojo-study-guide-ebook-aws-certified-solutions-architect-associate/',
    title: 'Study Guide eBook: AWS Certified Solutions Architect Associate SAA-C03 - Tutorials Dojo',
    accessedAt: '2026-12-17',
    notes:
      'Checked 2026-12-17: 390+ page downloadable study guide eBook covering SAA-C03 concepts, study guides, comparisons of similar AWS services, exam overview and preparation guidance. Supplementary material rather than a video course; paid direct.',
  },
  {
    id: 'saa-tutorialsdojo-sampler',
    type: 'other',
    url: 'https://portal.tutorialsdojo.com/courses/free-aws-certified-solutions-architect-associate-practice-exams-sampler/',
    title: 'AWS Certified Solutions Architect Associate SAA-C03 Free Sampler - Tutorials Dojo',
    accessedAt: '2026-12-17',
    notes:
      'Checked 2026-12-17: free sampler with 30 SAA-C03 sample questions, 15 in timed mode and 15 in review mode. Free access; no paid bundle.',
  },
  {
    id: 'saa-tutorialsdojo-practice-exams',
    type: 'other',
    url: 'https://portal.tutorialsdojo.com/product/aws-certified-solutions-architect-associate-practice-exams/',
    title: 'AWS Certified Solutions Architect Associate SAA-C03 Practice Exams 2026 - Tutorials Dojo',
    accessedAt: '2026-12-17',
    notes:
      'Checked 2026-12-17: timed, review, section-based and topic-based modes plus a randomized final assessment, detailed explanations, references and cheat sheets; one-year access; paid direct. Product page advertises 401 questions while an older support response describes 390 unique questions, so no aggregate total is published.',
  },
  {
    id: 'saa-udemy-maarek-singh-practice',
    type: 'other',
    url: 'https://www.udemy.com/course/practice-exams-aws-certified-solutions-architect-associate/',
    title: 'Practice Exams: AWS Certified Solutions Architect Associate (SAA-C03) - Udemy',
    accessedAt: '2026-12-17',
    notes:
      'Checked 2026-12-17: created by Stéphane Maarek and Abhishek Singh; updated 2026-09; 390 original questions across six full-length 65-question practice tests with detailed explanations; SAA-C03 aligned. Separate product from the video course; paid Udemy; no rating or review count published.',
  },
  {
    id: 'saa-udemy-neal-practice',
    type: 'other',
    url: 'https://www.udemy.com/course/aws-certified-solutions-architect-associate-practice-tests-k/',
    title: 'AWS Certified Solutions Architect Associate Practice Exams (SAA-C03) - Udemy',
    accessedAt: '2026-12-17',
    notes:
      'Checked 2026-12-17: created by Neal Davis / Digital Cloud Training; updated 2026-12; 390 questions across six practice tests with 65 questions each, timed and scored with explanations and reference links; SAA-C03 aligned. Separate standalone bank; paid Udemy; no rating or review count published.',
  },
  {
    id: 'saa-exampro-saa-c03',
    type: 'other',
    url: 'https://www.exampro.co/saa-c03',
    title: 'ExamPro AWS Certified Solutions Architect Associate (SAA-C03)',
    accessedAt: '2026-12-17',
    notes:
      'Checked 2026-12-17: direct SAA-C03 product with one free practice exam and optional paid subscription package including three practice exams, 51.5 hours video, 574 lectures, 117 follow-alongs and 539 flashcards. Freemium access; temporary prices and ratings not published.',
  },
  {
    id: 'saa-qa-path',
    type: 'other',
    url: 'https://platform.qa.com/learning-paths/aws-solutions-architect-associate-saa-c03-certification-preparation-for-aws-1-7446/',
    title: 'AWS Solutions Architect - Associate (SAA-C03) Certification Preparation - QA',
    accessedAt: '2026-12-17',
    notes:
      'Checked 2026-12-17: SAA-C03 learning path listed as Intermediate, up to 72h 15m, 11 courses, 1 resource, 17 exams and bundled hands-on labs. The checked page displayed 25 labs while an older listing said 22, so no lab count is published. Subscription or trial access required; bundled activities are not separate cards.',
  },
  {
    id: 'saa-pluralsight-path',
    type: 'other',
    url: 'https://www.pluralsight.com/paths/aws-certified-solutions-architect-associate-saa-c03',
    title: 'AWS Certified Solutions Architect - Associate (SAA-C03) path - Pluralsight',
    accessedAt: '2026-12-17',
    notes:
      'Checked 2026-12-17: five courses, six labs and a practice exam, about 49 hours; subscription access. Component course content includes material dated 2024 and 2025, so it is optional and not presented as freshly updated for the October 2026 guide revision.',
  },
  {
    id: 'saa-kodekloud-path',
    type: 'other',
    url: 'https://kodekloud.com/learning-path/aws',
    title: 'AWS Learning Path - KodeKloud',
    accessedAt: '2026-12-17',
    notes:
      'Checked 2026-12-17: broader AWS Learning Path whose description includes AWS Certified Solutions Architect - Associate (SAA-C03) preparation and AWS Playground practical environments, alongside cloud foundations, S3, IAM, Lambda, EC2, containers, EKS and CI/CD. Subscription access; the claimed 250-question count was not independently confirmed and is not published.',
  },
  {
    id: 'saa-freecodecamp-brown',
    type: 'other',
    url: 'https://youtu.be/c3Cn4xYfxJY',
    title: 'AWS Certified Solutions Architect Associate Certification (SAA-C03) full course - freeCodeCamp.org',
    accessedAt: '2026-12-17',
    notes:
      'Checked 2026-12-17: direct video redirects to YouTube canonical watch page; title identifies SAA-C03, channel freeCodeCamp.org, published 2024-05-23, course developed by Andrew Brown of ExamPro, free, approximately 50 hours. Older 2024 edition; not represented as updated to exam guide version 1.1.',
  },
  {
    id: 'dva-c03-official-page',
    type: 'aws-official',
    url: 'https://aws.amazon.com/certification/certified-developer-associate/',
    title: 'AWS Certified Developer - Associate official page',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16: DVA-C03 current version: 130 minutes, 65 questions; either multiple choice or multiple response; USD 150; Associate; Pearson VUE testing center or online proctored exam; English, Japanese, Korean, Portuguese (Brazil), Simplified Chinese and Spanish (Latin America). Promotes the 4-step Skill Builder Exam Prep Plan, Official Practice Question Set, Official Practice Exam, Builder Labs, Cloud Quest and AWS Jam.',
  },
  {
    id: 'dva-c03-exam-guide',
    type: 'aws-official',
    url: 'https://docs.aws.amazon.com/aws-certification/latest/developer-associate-03/developer-associate-03.html',
    title: 'AWS Certified Developer - Associate (DVA-C03) exam guide',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16: 50 scored and 15 unscored questions; minimum passing score 720; domains 30/26/22/22; multiple choice and multiple response; unanswered questions are scored incorrect with no guessing penalty. Target candidate has 1 or more years of hands-on experience developing and maintaining AWS applications; recommended general IT knowledge includes application development tools and AI-assisted development workflows. Out-of-scope job tasks include architecture design, designing CI/CD pipelines, administering IAM users and groups or servers, foundation model selection, prompt engineering and RAG architecture design, AI safety frameworks, guardrails and governance, ETL pipelines and AWS networking infrastructure.',
  },
  {
    id: 'dva-c03-comparison',
    type: 'aws-official',
    url: 'https://docs.aws.amazon.com/aws-certification/latest/developer-associate-03/dva-03-comparison.html',
    title: 'Comparison of DVA-C02 and DVA-C03 - AWS Certified Developer - Associate',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16: DVA-C02 was in use until 2026-11-30 and DVA-C03 is in use beginning 2026-12-01. Domain weights change from 32/26/24/18 to 30/26/22/22. DVA-C03 adds Task 2.3 with five AI service security skills covering access, data privacy and private connectivity, input and output filtering with PII/PHI redaction and prompt-injection protection, secure agent interactions and sensitive logging content. It also adds AI-assisted code generation, review, refactoring and security scanning; integration of managed AWS AI services; presigned URLs; container image build and management; container orchestration; AI-assisted testing, test automation and CI/CD support; and AI-assisted error analysis and optimization. Several skills move between domains and related skills are consolidated.',
  },
  {
    id: 'soa-c03-official-page',
    type: 'aws-official',
    url: 'https://aws.amazon.com/certification/certified-cloudops-engineer-associate/',
    title: 'AWS Certified CloudOps Engineer - Associate official page',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16: 130 minutes, 65 questions (multiple choice or multiple response), USD 150, Associate; intended candidate has about 1 year deploying, managing and operating AWS workloads. Promotes the 4-step Skill Builder plan, Official Practice Question Set, Official Pretest and Official Practice Exam, and mentions Builder Labs, Cloud Quest and AWS Jam generically. No practical-lab or exam-lab section is described. Simplified Chinese and Korean retire after 2026-11-19.',
  },
  {
    id: 'soa-c03-exam-guide',
    type: 'aws-official',
    url: 'https://docs.aws.amazon.com/aws-certification/latest/sysops-administrator-associate-03/sysops-administrator-associate-03.html',
    title: 'AWS Certified CloudOps Engineer - Associate (SOA-C03) exam guide',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16: 50 scored and 15 unscored questions, minimum passing score 720, domains 22/22/22/16/18; multiple choice and multiple response only, no lab section. Target candidate needs deployment, management, troubleshooting, networking and security experience plus scripting, OS, containerization/orchestration basics and CI/CD/Git familiarity. Revision page lists guide versions 1.0 (2025-09-30), 1.1 (2026-06-01) and 1.2 (2026-10-29); includes CloudFormation and AWS CDK, CloudWatch, CloudTrail, Config, EventBridge, containers, multi-account and multi-Region scope.',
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
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16: Associate; 130 minutes; 65 questions (multiple choice or multiple response); USD 150; English, Japanese, Korean and Simplified Chinese. Ideal candidate has 2 to 3 years of data engineering or data architecture experience and at least 1 to 2 years of hands-on AWS experience. Promotes the four-step Skill Builder plan, Official Practice Question Set, Official Pretest, Official Practice Exam, Cloud Quest, Builder Labs and AWS Jam.',
  },
  {
    id: 'dea-c01-exam-guide',
    type: 'aws-official',
    url: 'https://docs.aws.amazon.com/aws-certification/latest/data-engineer-associate-01/data-engineer-associate-01.html',
    title: 'AWS Certified Data Engineer - Associate (DEA-C01) exam guide',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16: guide version 1.2; 50 scored and 15 unscored questions; minimum passing score 720; domains 34/26/22/18; multiple choice and multiple response; no penalty for guessing. Target candidate has 2 to 3 years of data engineering experience and 1 to 2 years of hands-on AWS experience. Current domain objectives include LLM integration for data processing, Apache Iceberg and open table formats, vector index types such as HNSW and IVF, SageMaker Catalog, SageMaker Unified Studio, schema evolution, data quality, monitoring and governance.',
  },
  {
    id: 'dea-c01-exam-guide-revisions',
    type: 'aws-official',
    url: 'https://docs.aws.amazon.com/aws-certification/latest/data-engineer-associate-01/dea-01-revisions.html',
    title: 'AWS Certified Data Engineer - Associate (DEA-C01) exam guide revisions',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16: change history lists versions 1.2 (2026-11-26), 1.1 (2025-12-12) and 1.0 (first release). Version 1.2 changes remove six services from the out-of-scope list: Amazon Chime, Amazon WorkMail, AWS IoT 1-Click, AWS IoT Events, Amazon Elastic Transcoder and Amazon Nimble Studio. The revision page records no domain or weight changes for version 1.2.',
  },
  {
    id: 'dea-c01-in-scope-services',
    type: 'aws-official',
    url: 'https://docs.aws.amazon.com/aws-certification/latest/data-engineer-associate-01/dea-01-in-scope-services.html',
    title: 'DEA-C01 in-scope AWS services',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16: in-scope list covers analytics, application integration, cloud financial management, compute, containers, databases, developer tools, management and governance, migration and transfer, networking, security and storage services. Examples include Athena, EMR, AWS Glue, Lake Formation, Kinesis Data Firehose and Data Streams, Managed Service for Apache Flink, MSK, Redshift, SageMaker AI, S3 Tables, AWS DMS, EventBridge, Step Functions, MWAA, CloudWatch, CloudTrail and Config.',
  },
  {
    id: 'dea-c01-out-of-scope-services',
    type: 'aws-official',
    url: 'https://docs.aws.amazon.com/aws-certification/latest/data-engineer-associate-01/dea-01-out-of-scope-services.html',
    title: 'DEA-C01 out-of-scope AWS services',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16: out-of-scope list includes Amazon FinSpace, Amazon Connect, AWS Elastic Beanstalk, Amazon Lightsail, AWS X-Ray, AWS Amplify and EC2 Image Builder. The six services removed in version 1.2 (Amazon Chime, Amazon WorkMail, AWS IoT 1-Click, AWS IoT Events, Amazon Elastic Transcoder and Amazon Nimble Studio) are not present in the current out-of-scope list.',
  },
  {
    id: 'mla-c02-official-page',
    type: 'aws-official',
    url: 'https://aws.amazon.com/certification/certified-machine-learning-engineer-associate/',
    title: 'AWS Certified Machine Learning Engineer - Associate official page',
    accessedAt: '2026-12-17',
    notes:
      'Checked 2026-12-17. Comparison table: MLA-C02 beta is 170 minutes, 85 questions, USD 75, English only, Pearson VUE test center or online proctored, general availability TBD on this page; MLA-C01 current is 130 minutes, 65 questions, USD 150. Beta registration opened 2026-09-01 and delivery began 2026-09-29; no beta end date is published. The page labels the updated beta code MLA-C02 in prose and once as ME1-C02 in the table; the wiki uses MLA-C02 as published in the exam guide and other AWS pages. The September 2026 offerings evidence records general availability on 2027-01-14 and MLA-C01 retirement in all languages that day.',
  },
  {
    id: 'mla-c02-exam-guide',
    type: 'aws-official',
    url: 'https://docs.aws.amazon.com/aws-certification/latest/machine-learning-engineer-associate-02/machine-learning-engineer-associate-02.html',
    title: 'AWS Certified Machine Learning Engineer - Associate (MLA-C02) exam guide',
    accessedAt: '2026-12-17',
    notes:
      'Checked 2026-12-17: version MLA-C02. Four domains with weights 28/24/24/24: Data Preparation for ML and AI; ML Model and Foundation Model (FM) Development; Deployment and Orchestration of ML and AI Workflows; Operating, Monitoring, and Securing ML and AI Solutions. Target candidate has at least 1 year using Amazon SageMaker AI, Amazon Bedrock and other AWS ML engineering services plus at least 1 year in a related role. Question types are multiple choice and multiple response; 50 questions affect the score and 15 unscored questions do not. Standard exam minimum scaled passing score is 720, with a footnote that the pass or fail designation does not apply to the beta version. Beta delivery is 85 questions in 170 minutes, so beta uses a different format and no standard passing threshold is shown.',
  },
  {
    id: 'mla-c02-update-blog',
    type: 'aws-official',
    url: 'https://aws.amazon.com/blogs/training-and-certification/updates-to-aws-certified-machine-learning-engineer-associate-mla-c02/',
    title: 'Updates to AWS Certified Machine Learning Engineer - Associate (MLA-C02)',
    accessedAt: '2026-12-17',
    publishedAt: '2026-07-14',
    notes:
      'Checked 2026-12-17: published 2026-07-14. Announces MLA-C02 adds generative AI, agentic AI, foundation models and LLMs alongside traditional ML engineering, with expanded Amazon Bedrock and responsible AI coverage; domain structure remains the same. Beta details: 170 minutes, 85 questions, USD 75, English only, Pearson VUE test center or online proctoring. Dates: registration opens 2026-09-01, last day for MLA-C01 in English 2026-09-28, beta delivery begins 2026-09-29. MLA-C01 remains available in Japanese, Korean and Simplified Chinese during beta.',
  },
  {
    id: 'mla-c02-comparison',
    type: 'aws-official',
    url: 'https://docs.aws.amazon.com/aws-certification/latest/machine-learning-engineer-associate-02/mla-02-comparison.html',
    title: 'Comparison of MLA-C01 and MLA-C02 - AWS Certified Machine Learning Engineer - Associate exam guide',
    accessedAt: '2026-12-17',
    notes:
      'Checked 2026-12-17: official side-by-side comparison. Domain weights move from 28/26/22/24 in MLA-C01 to 28/24/24/24 in MLA-C02. Additions cover vector databases, embeddings and RAG data preparation, FM fine-tuning and distillation data, foundation-model selection and customisation in Amazon Bedrock, RAG and agentic workflow deployment, Bedrock knowledge bases and prompt management, human evaluation and LLM-as-judge metrics, agent monitoring, FM cost optimisation, Bedrock API keys and Bedrock Guardrails.',
  },
  {
    id: 'mla-c02-exam-prep-plan',
    type: 'aws-official',
    url: 'https://skillbuilder.aws/learning-plan/XGYSGHMJD2/exam-prep-plan-aws-certified-machine-learning-engineer--associate-mlac02--english/5FD2DC27G1',
    title: 'Exam Prep Plan: AWS Certified Machine Learning Engineer - Associate (MLA-C02 - English) - AWS Skill Builder',
    accessedAt: '2026-12-17',
    notes:
      'Checked 2026-12-17 in browser: Learning plan, 16 hours, 16 trainings, last updated 2026-09-01; 4 steps. Description advertises more than 125 exam-style questions, hands-on labs, videos reviewing each domain and task statement, 100 flashcards and role-based knowledge refresh resources. Page states some trainings require a Skill Builder subscription. Direct product URL verified; replaces the generic exam-prep category wrapper.',
  },
  {
    id: 'mla-c02-official-question-set',
    type: 'aws-official',
    url: 'https://skillbuilder.aws/learn/FCCHUGZKPJ/official-practice-question-set-aws-certified-machine-learning--associate-mlac02--english/6HKC8HDE5C',
    title: 'Official Practice Question Set: AWS Certified Machine Learning - Associate (MLA-C02 - English) - AWS Skill Builder',
    accessedAt: '2026-12-17',
    notes:
      'Checked 2026-12-17 in browser: Certification Exam Preparation, 30 minutes, Access Free, last updated 2026-08-31. Description states 20 questions developed by AWS, aligns with MLA-C02 exam and guide, gives detailed feedback for answer choices and recommended resources, and can be taken multiple times. Short question set, not a full-length practice exam.',
  },
  {
    id: 'mla-c02-official-pretest',
    type: 'aws-official',
    url: 'https://skillbuilder.aws/learn/PKHY9QH5PB/official-pretest-aws-certified-machine-learning--associate-mlac02--english/JHR83C3UDM',
    title: 'Official Pretest: AWS Certified Machine Learning - Associate (MLA-C02 - English) - AWS Skill Builder',
    accessedAt: '2026-12-17',
    notes:
      'Checked 2026-12-17 in browser: Certification Exam Preparation, 2 hours 10 minutes, 65 questions with 130-minute time limit, aligns with MLA-C02 exam and guide, same question style, rigor, time and scaled scoring method as the certification exam, with detailed feedback and recommended resources. Page requires a Skill Builder subscription and shows USD 29/month or USD 449/year. Standard 65-question, 130-minute format; not the 85-question, 170-minute beta format.',
  },
  {
    id: 'mla-c02-learning-plan',
    type: 'aws-official',
    url: 'https://skillbuilder.aws/learning-plan/AY5A6VN52B/aws-ml-engineer-associate-learning-plan-includes-labs/C21UPEK6R9',
    title: 'AWS ML Engineer Associate Learning Plan (includes labs) - AWS Skill Builder',
    accessedAt: '2026-12-17',
    notes:
      'Checked 2026-12-17 in browser: Learning plan, 25 hours 25 minutes, Advanced, 19 trainings, last updated 2026-09-01. Description says structured around ML lifecycle phases with courses and hands-on labs spanning data preparation, model development, deployment and orchestration, and operations, monitoring and security for traditional ML and generative AI workloads. Page states some trainings require a subscription. Separate from the 16-hour four-step MLA-C02 Exam Prep Plan.',
  },
  {
    id: 'mla-c02-machine-learning-lens',
    type: 'aws-official',
    url: 'https://docs.aws.amazon.com/wellarchitected/latest/machine-learning-lens/machine-learning-lens.html',
    title: 'Machine Learning Lens - AWS Well-Architected Framework',
    accessedAt: '2026-12-17',
    notes:
      'Checked 2026-12-17: official AWS Well-Architected Machine Learning Lens, publication date 2025-11-19. Covers the ML lifecycle, data preparation, model development, deployment, operations and responsible ML practices. Reference documentation only; not an exam-preparation course and not every section is an explicit MLA-C02 objective.',
  },
  {
    id: 'mla-c02-generative-ai-lens',
    type: 'aws-official',
    url: 'https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/generative-ai-lens.html',
    title: 'Generative AI Lens - AWS Well-Architected Framework',
    accessedAt: '2026-12-17',
    notes:
      'Checked 2026-12-17: official AWS Well-Architected Generative AI Lens, publication date 2025-11-19. Covers foundation-model selection, RAG, customisation, integration, deployment, observability, responsible AI and GenAI security across Well-Architected pillars. Distinct reference resource from the Machine Learning Lens.',
  },
  {
    id: 'mla-c02-agentic-ai-lens',
    type: 'aws-official',
    url: 'https://docs.aws.amazon.com/wellarchitected/latest/agentic-ai-lens/agentic-ai-lens.html',
    title: 'Agentic AI Lens - AWS Well-Architected Framework',
    accessedAt: '2026-12-17',
    notes:
      'Checked 2026-12-17: official AWS Well-Architected Agentic AI Lens, publication date 2026-06-10. Covers secure, reliable and cost-efficient agent workflows, orchestration, agent memory, identity, observability and operations. Supplementary reference only; not every section is explicitly examined and the card labels it optional.',
  },
  {
    id: 'mla-c02-datacumulus-course',
    type: 'other',
    url: 'https://courses.datacumulus.com/aws-certified-machine-learning-engineer-associate/',
    title: 'AWS Certified Machine Learning Engineer Associate (MLA-C02) - DataCumulus',
    accessedAt: '2026-12-17',
    notes:
      'Checked 2026-12-17 in browser: live page title and description name MLA-C02; 25 total hours and 367 lectures; description states fully updated for MLA-C02 including generative AI, foundation model, RAG and agentic AI topics with expanded Amazon Bedrock coverage; lists SageMaker end to end, data preparation and feature engineering, MLOps CI/CD, monitoring, cost optimisation, foundation models, RAG, Bedrock, AI agents and companion practice questions. Provider page links the video course and separate practice exams. Ratings, student counts and promotional prices omitted.',
  },
  {
    id: 'mla-c02-tutorialsdojo-video-course',
    type: 'other',
    url: 'https://portal.tutorialsdojo.com/courses/aws-certified-machine-learning-engineer-associate-mla-c02-video-course/',
    title: 'AWS Certified Machine Learning Engineer Associate MLA-C02 Video Course 2026 - Tutorials Dojo',
    accessedAt: '2026-12-17',
    notes:
      'Checked 2026-12-17 in browser: exact candidate URL now resolves to a live MLA-C02-titled course. Listing shows 24+ hours of video, 288 lessons, 10+ PlayCloud hands-on labs, one full 65-question MLA-C02 practice simulator, bonus flashcards, course certificate and unlimited access for 1 year. Public outline includes Bedrock, foundation models, embeddings, RAG, knowledge bases, AgentCore, agentic AI, prompt engineering, SageMaker, responsible AI and governance, and all four MLA-C02 domain sections. Some body copy and older lesson titles retain MLA-C01 wording; verification relies on the MLA-C02 title, current outline and updated domain sections. Promotional pricing and ratings omitted.',
  },
  {
    id: 'mla-c02-tutorialsdojo-study-guide',
    type: 'other',
    url: 'https://portal.tutorialsdojo.com/product/study-guide-ebook-aws-certified-machine-learning-engineer-associate-mla-c02/',
    title: 'Study Guide eBook - AWS Certified Machine Learning Engineer Associate MLA-C02 - Tutorials Dojo',
    accessedAt: '2026-12-17',
    notes:
      'Checked 2026-12-17 in browser: exact candidate URL resolves to a live product titled Study Guide eBook - AWS Certified Machine Learning Engineer Associate MLA-C02. Listing states 300+ pages of cheat sheets, study guides, exam tips and sample questions, with service coverage including Amazon SageMaker AI, Amazon Bedrock, Comprehend, Rekognition, Transcribe, Lex and Polly. Paid direct; download link expires one year after purchase, downloaded content retained, up to three updated re-downloads within a year. Promotional prices omitted.',
  },
  {
    id: 'mla-c02-singh-maarek-practice-exams',
    type: 'other',
    url: 'https://www.udemy.com/course/practice-exams-aws-certified-machine-learning-engineer-associate/',
    title: 'Practice Exams: AWS Machine Learning Engineer Associate Cert - Udemy',
    accessedAt: '2026-12-17',
    notes:
      'Checked 2026-12-17 on the live canonical Udemy product page: created by Stephane Maarek and Abhishek Singh; last updated 10/2026; What you will learn and test titles name MLA-C02. Included in This Course lists 255 questions with three practice tests of 85 questions each; the page summary and meta description still say 195 high-quality test questions. Detailed explanations, retakes and mobile access are listed. Question-count conflict recorded: curriculum lists 3 x 85 (255 total) while summary says 195. Rating, student count and price omitted.',
  },
  {
    id: 'mla-c02-tutorialsdojo-practice-exams',
    type: 'other',
    url: 'https://portal.tutorialsdojo.com/courses/aws-certified-machine-learning-engineer-associate-mla-c02-practice-exams/',
    title: 'AWS Certified Machine Learning Engineer Associate Practice Exams MLA-C02 2026 - Tutorials Dojo',
    accessedAt: '2026-12-17',
    notes:
      'Checked 2026-12-17 in browser: exact candidate URL resolves to a live MLA-C02-titled practice-exam course. Listing includes 4 timed-mode sets, 4 review-mode sets, 4 section-based sets mapped to the four MLA-C02 domains, 1 randomized test of 65 questions, interactive flashcards, detailed explanations and reference links, and unlimited access for 1 year. Paid direct. Vendor practice modes are not official AWS exam question formats and the 65-question randomized test is not the 85-question beta format. Promotional prices and ratings omitted.',
  },
  {
    id: 'mla-c02-mlops-workshop',
    type: 'aws-official',
    url: 'https://catalog.workshops.aws/mlops-from-idea-to-production/en-US',
    title: 'Amazon SageMaker AI MLOps: from idea to production - AWS Workshop Studio',
    accessedAt: '2026-12-17',
    notes:
      'Checked 2026-12-17 in browser: AWS Workshop Studio, supplied URL redirects to /en-US. Five-lab workshop covers SageMaker AI processing and training jobs with a custom container, Managed MLflow for experiment tracking and registry, SageMaker Pipelines for preprocessing, training, evaluation, explainability and registration, real-time endpoints with data capture and drift and quality monitoring with Evidently, and SageMaker Projects with CodeCommit, CodePipeline and CodeBuild for CI/CD. Full workshop steps 1-5 takes about three hours; core steps 1-4 about two hours; fast track about one and a half hours. Workshop can run in an own AWS account and includes a cleanup section.',
  },
  {
    id: 'mla-c02-cloud-quest-genai',
    type: 'aws-official',
    url: 'https://skillbuilder.aws/learn/5YB3FCEE1H/aws-cloud-quest-generative-ai-practitioner/26A81MG83V',
    title: 'AWS Cloud Quest: Generative AI Practitioner - AWS Skill Builder',
    accessedAt: '2026-12-17',
    notes:
      'Checked 2026-12-17 in browser: supplied candidate URL /elearning/19378 redirects to Skill Builder search with an inactive-link banner. Direct current product is AWS Cloud Quest: Generative AI Practitioner, 10 hours, last updated 2025-07-11. Page description lists 10 free hands-on assignments, instructional videos, architecture diagrams, knowledge quizzes and tournament mode, covering foundation models, RAG knowledge assistants, secure chat assistants, Amazon Bedrock, Amazon Q Developer and SageMaker AI. Product Overview shows Access Free while search result card carries a Subscription label; discrepancy recorded and card uses Freemium with access-conditions-vary. Ratings omitted.',
  },
  {
    id: 'mla-c02-builder-lab-pipelines',
    type: 'aws-official',
    url: 'https://skillbuilder.aws/learn/8CNHXTHBFX/orchestrate-ml-workflow-using-amazon-sagemaker-pipelines-and-model-registry/4MWGF8YG2J',
    title: 'Orchestrate ML Workflow using Amazon SageMaker Pipelines and Model Registry - AWS Skill Builder',
    accessedAt: '2026-12-17',
    notes:
      'Checked 2026-12-17 in browser: AWS Builder Lab, 1 hour, Access Subscription Needed, Advanced, last updated 2024-07-23. Description and objectives cover creating an Amazon SageMaker pipeline, viewing steps and artifacts, registering trained models with the model registry through a pipeline step, plus data loading, transformation, training and tuning, evaluation, bias detection and deployment.',
  },
  {
    id: 'mla-c02-builder-lab-build-models',
    type: 'aws-official',
    url: 'https://skillbuilder.aws/learn/V4N9X9XV6E/build-machine-learning-models-with-amazon-sagemaker/HTVY1DP1CH',
    title: 'Build Machine Learning Models with Amazon SageMaker - AWS Skill Builder',
    accessedAt: '2026-12-17',
    notes:
      'Checked 2026-12-17 in browser: AWS Builder Lab, 1 hour, Access Subscription Needed, Fundamental, last updated 2025-02-21. Objectives cover navigating the SageMaker domain, creating a space, launching SageMaker Studio, cloning a repository and running a linear regression model with Python and scikit-learn.',
  },
  {
    id: 'mla-c02-builder-lab-train-model',
    type: 'aws-official',
    url: 'https://skillbuilder.aws/learn/WBJQJZ1N12/train-a-model-with-amazon-sagemaker/B95GE3S4AZ',
    title: 'Train a model with Amazon SageMaker - AWS Skill Builder',
    accessedAt: '2026-12-17',
    notes:
      'Checked 2026-12-17 in browser: AWS Builder Lab, 1 hour, Access Subscription Needed, Advanced, last updated 2025-04-26. Objectives cover training a model with built-in SageMaker algorithms, writing custom training and inference code with AWS-maintained frameworks, importing custom libraries and setting up a hyperparameter tuning job in SageMaker.',
  },
  {
    id: 'mla-c02-builder-lab-guardrails',
    type: 'aws-official',
    url: 'https://skillbuilder.aws/learn/DEFW74BV18/building-secure-and-responsible-gen-ai-with-guardrails-for-amazon-bedrock/EWW6F5XMSH',
    title: 'Building Secure and Responsible Gen AI with GuardRails for Amazon Bedrock - AWS Skill Builder',
    accessedAt: '2026-12-17',
    notes:
      'Checked 2026-12-17 in browser: AWS Builder Lab, 1 hour, Access Subscription Needed, Advanced. Description covers building a secure generative AI chatbot with Amazon Bedrock, using RAG, implementing guardrails, access control and logging. Objectives cover enabling model access, creating a knowledge base with sample files in S3, testing prompts, enabling prompt attack filters and handling PII data.',
  },
  {
    id: 'mla-c02-dct-course-hold',
    type: 'other',
    url: 'https://learn.digitalcloud.training/course/aws-machine-learning-engineer-associate-video-course',
    title: 'AWS Machine Learning Engineer Associate Video Course - Digital Cloud Training',
    accessedAt: '2026-12-17',
    notes:
      'Checked 2026-12-17 in browser; held from publication. Provider landing page is now accessible and links this direct video course. Course page title is generic and does not say MLA-C02; lists 12 hours and Subscription access. Curriculum mentions Bedrock, RAG and foundation models but has no agentic AI and no responsible AI coverage terms, and the provider page mixes MLA-C01-era facts (130 minutes, 65 questions, USD 150). Not verified as current MLA-C02 preparation.',
  },
  {
    id: 'mla-c02-dct-practice-hold',
    type: 'other',
    url: 'https://learn.digitalcloud.training/course/aws-machine-learning-engineer-associate-practice-exams',
    title: 'AWS Machine Learning Engineer Associate Practice Exams - Digital Cloud Training',
    accessedAt: '2026-12-17',
    notes:
      'Checked 2026-12-17 in browser; held from publication. Direct product title and page do not mention MLA-C02; page mixes 65-question 130-minute exam claims with lessons showing 40-question sets and a stated total of 80 questions. No GenAI, foundation-model or agentic-AI coverage is shown. Not verified as current MLA-C02 practice.',
  },
  {
    id: 'mla-c02-tutorialsdojo-sampler-hold',
    type: 'other',
    url: 'https://portal.tutorialsdojo.com/product/free-aws-certified-machine-learning-engineer-associate-practice-exam-sampler/',
    title: 'FREE AWS Certified Machine Learning Engineer Associate Practice Exam - Sampler - Tutorials Dojo',
    accessedAt: '2026-12-17',
    notes:
      'Checked 2026-12-17 in browser; held from publication. Supplied URL is a product tag archive with one result; canonical direct product URL is recorded here. Although the title is generic, the product description explicitly refers to the MLA-C01 certification and official MLA-C01 syllabus, so it is not a verified MLA-C02 sampler and is not published on the MLA-C02 page.',
  },
  {
    id: 'sap-c03-official-page',
    type: 'aws-official',
    url: 'https://aws.amazon.com/certification/certified-solutions-architect-professional/',
    title: 'AWS Certified Solutions Architect - Professional official page',
    accessedAt: '2026-12-17',
    notes:
      'Checked 2026-12-17: SAP-C03 is current with 180 minutes, 75 questions either multiple choice or multiple response, USD 300, Professional tier, and Pearson VUE testing centre or online proctored delivery. GA delivery began 2026-11-17; SAP-C02 was last available 2026-11-16.',
  },
  {
    id: 'sap-c03-exam-guide',
    type: 'aws-official',
    url: 'https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-professional-03/solutions-architect-professional-03.html',
    title: 'AWS Certified Solutions Architect - Professional (SAP-C03) exam guide',
    accessedAt: '2026-12-17',
    notes:
      'Checked 2026-12-17: 65 scored and 10 unscored questions, minimum passing score 750, five content domains weighted 25/25/15/15/20. Target candidate has at least two years designing and implementing AWS solutions and can advise on architecture across multiple applications and projects in complex organizations, including cloud-native, serverless, multi-account and AI-integrated environments.',
  },
  {
    id: 'dop-c02-official-page',
    type: 'aws-official',
    url: 'https://aws.amazon.com/certification/certified-devops-engineer-professional/',
    title: 'AWS Certified DevOps Engineer - Professional official page',
    accessedAt: '2026-12-17',
    notes:
      'Checked 2026-12-17: current DOP-C02 exam listing confirms 180 minutes, 75 questions, USD 300, Professional tier. Promotes Skill Builder exam preparation including the four-step Exam Prep Plan, Official Practice Question Set and Official Practice Exam.',
  },
  {
    id: 'dop-c02-exam-guide',
    type: 'aws-official',
    url: 'https://docs.aws.amazon.com/aws-certification/latest/devops-engineer-professional-02/devops-engineer-professional-02.html',
    title: 'AWS Certified DevOps Engineer - Professional (DOP-C02) exam guide',
    accessedAt: '2026-12-17',
    notes:
      'Checked 2026-12-17: current DOP-C02 exam guide records 65 scored and 10 unscored questions, 180 minutes, minimum passing score 750, and six domains: SDLC Automation 22%, Configuration Management and IaC 17%, Resilient Cloud Solutions 15%, Monitoring and Logging 15%, Incident and Event Response 14%, and Security and Compliance 17%. Target candidate has 2 or more years provisioning, operating and managing AWS environments plus scripting and automation experience.',
  },
  {
    id: 'dop-well-architected-framework',
    type: 'aws-official',
    url: 'https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html',
    title: 'AWS Well-Architected Framework',
    accessedAt: '2026-12-17',
    notes:
      'Checked 2026-12-17: official Well-Architected Framework documentation, last updated 2026-11-16. Covers architectural best practices for designing and operating secure, reliable, efficient, cost-effective and sustainable workloads on AWS.',
  },
  {
    id: 'dop-operational-excellence-pillar',
    type: 'aws-official',
    url: 'https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/welcome.html',
    title: 'Operational excellence - AWS Well-Architected Framework',
    accessedAt: '2026-12-17',
    notes:
      'Checked 2026-12-17: official Operational Excellence Pillar guidance covering organizing teams, designing and operating workloads at scale, operations as code and continuous improvement.',
  },
  {
    id: 'dop-skillbuilder-exam-prep-plan',
    type: 'aws-official',
    url: 'https://skillbuilder.aws/learning-plan/2PTQME1CCS/exam-prep-plan-aws-certified-devops-engineer--professional-dopc02--english/724EJD3G8X',
    title: 'Exam Prep Plan: AWS Certified DevOps Engineer - Professional (DOP-C02 - English)',
    accessedAt: '2026-12-17',
    notes:
      'Checked 2026-12-17: 13h 50m four-step preparation plan with 19 trainings, 140+ exam-style questions, domain review videos, hands-on labs, 50 flashcards and additional knowledge-refresh activities; page states some trainings require a Skill Builder subscription. Distinct from the separate DevOps Engineer Learning Plan with Labs, which was not added without independent product verification.',
  },
  {
    id: 'dop-skillbuilder-exam-prep-hub',
    type: 'aws-official',
    url: 'https://skillbuilder.aws/category/exam-prep/devops-engineer-professional-DOP-C02',
    title: 'DOP-C02 Exam Prep hub - AWS Skill Builder',
    accessedAt: '2026-12-17',
    notes:
      'Checked 2026-12-17: official DOP-C02 prep hub lists the 13h 50m Exam Prep Plan, Official Practice Question Set, domain reviews and domain practice activities, two SimuLearn activities covering Domains 1 and 4, and the Official Practice Exam. No standalone DOP-C02 Pretest product was listed.',
  },
  {
    id: 'dop-skillbuilder-question-set',
    type: 'aws-official',
    url: 'https://skillbuilder.aws/learn/KE7KPXG5TV/official-practice-question-set-aws-certified-devops-engineer--professional-dopc02--english/B1S6SB2JP6',
    title: 'Official Practice Question Set: AWS Certified DevOps Engineer - Professional (DOP-C02 - English)',
    accessedAt: '2026-12-17',
    notes:
      'Checked 2026-12-17: 20 AWS-authored questions aligned to DOP-C02, 50-minute listing duration, Free access, detailed answer feedback and recommended learning resources; repeatable with questions in a different order. Distinct from the 75-question Official Practice Exam.',
  },
  {
    id: 'dop-skillbuilder-practice-exam',
    type: 'aws-official',
    url: 'https://skillbuilder.aws/learn/DBEXDDQGYJ/official-practice-exam-aws-certified-devops-engineer--professional-dopc02--english/KGEYZ2NSZS',
    title: 'Official Practice Exam: AWS Certified DevOps Engineer - Professional (DOP-C02 - English)',
    accessedAt: '2026-12-17',
    notes:
      'Checked 2026-12-17: full-length 75-question DOP-C02 practice exam with a 180-minute time limit, scaled scoring and answer feedback; subscription access required.',
  },
  {
    id: 'dop-skillbuilder-simulearn-domain-1',
    type: 'aws-official',
    url: 'https://skillbuilder.aws/learn/29KB9VXHB4/domain-1-practice-aws-simulearn--aws-certified-devops-engineer--professional-dopc02--english/CNAKX9P36Y',
    title: 'Domain 1 Practice: AWS SimuLearn - AWS Certified DevOps Engineer - Professional (DOP-C02 - English)',
    accessedAt: '2026-12-17',
    notes:
      'Checked 2026-12-17: one-hour DOP-C02 Domain 1 practice activity listed in the official Exam Prep Plan. Scenario includes an AI-guided customer conversation followed by a guided lab in a live AWS Management Console environment, building a pipeline with CodeCommit, CodeBuild, CodePipeline and CodeDeploy. Requires a Skill Builder subscription.',
  },
  {
    id: 'dop-skillbuilder-simulearn-domain-4',
    type: 'aws-official',
    url: 'https://skillbuilder.aws/learn/NWPN1RCM1J/domain-4-practice-aws-simulearn--aws-certified-devops-engineer--professional-dopc02--english/CVFNSTUHDF',
    title: 'Domain 4 Practice: AWS SimuLearn - AWS Certified DevOps Engineer - Professional (DOP-C02 - English)',
    accessedAt: '2026-12-17',
    notes:
      'Checked 2026-12-17: one-hour DOP-C02 Domain 4 practice activity listed in the official Exam Prep Plan. Scenario includes an AI-guided customer conversation followed by a guided lab in a live AWS Management Console environment using services such as CloudWatch, EventBridge, Lambda, SNS, S3 and CodePipeline. Requires a Skill Builder subscription.',
  },
  {
    id: 'dop-adrian-cantrill-course-pending',
    type: 'other',
    url: 'https://learn.cantrill.io/p/aws-certified-devops-engineer-professional',
    title: 'AWS Certified DevOps Engineer - Professional course by Adrian Cantrill',
    accessedAt: '2026-12-17',
    notes:
      'Held pending content-currency verification; removed from active Courses. Checked 2026-12-17: course is explicitly labelled DOP-C02 and Adrian Cantrill is its instructor, with relevant advanced DOP-C02 demonstrations. However, the public syllabus includes an explicit lesson label "SSM Documents [NEEDS UPDATE]", older shared refresher content and a CodeCommit walkthrough marked "JUST WATCH, DON\'T DO", and it provides no clear public course-wide last-updated date. Not described as obsolete or DOP-C01. Restore only if current syllabus and update status are established and six-domain coverage is checked against the current DOP-C02 guide.',
  },
  {
    id: 'dop-udemy-maarek-video',
    type: 'other',
    url: 'https://www.udemy.com/course/aws-certified-devops-engineer-professional-hands-on/',
    title: 'AWS Certified DevOps Engineer Professional 2027 - DOP-C02 - Udemy',
    accessedAt: '2026-12-17',
    notes:
      'Checked 2026-12-17 via live Udemy listing: created by Stephane Maarek, last updated 12/2026; 10 sections, 244 lectures, 17h 4m total length; hands-on AWS automation lessons, architecture discussions and downloadable slides. Paid Udemy course; temporary prices and ratings omitted.',
  },
  {
    id: 'dop-qa-path',
    type: 'other',
    url: 'https://platform.qa.com/learning-paths/aws-devops-engineer-professional-dop-c02-certification-preparation-for-aws-1-9637/',
    title: 'AWS DevOps Engineer - Professional (DOP-C02) Certification Preparation - QA',
    accessedAt: '2026-12-17',
    notes:
      'Checked 2026-12-17: QA learning path titled AWS DevOps Engineer - Professional (DOP-C02) Certification Preparation, Advanced level, up to 85h 44m on the live page (older task metadata cited 85h 22m), 12 courses, 14 exams, 28 hands-on labs and 3 resources. Subscription access required; bundled labs and exams are not duplicated as separate cards.',
  },
  {
    id: 'dop-tutorialsdojo-video-course',
    type: 'other',
    url: 'https://portal.tutorialsdojo.com/courses/aws-certified-devops-engineer-professional-dop-c02-video-course/',
    title: 'AWS Certified DevOps Engineer - Professional DOP-C02 Video Course - Tutorials Dojo',
    accessedAt: '2026-12-17',
    notes:
      'Checked 2026-12-17: 21.2+ hours of video, 200 lessons, 1,000+ downloadable slides, one bundled 65-question practice exam, 10+ PlayCloud hands-on labs, 13 quizzes and interactive flashcards; one-year access; paid direct. The bundled 65-question assessment is not a full-length DOP-C02 exam simulation because the actual exam has 75 questions.',
  },
  {
    id: 'dop-tutorialsdojo-study-guide',
    type: 'other',
    url: 'https://portal.tutorialsdojo.com/product/tutorials-dojo-study-guide-ebook-aws-certified-devops-engineer-professional/',
    title: 'Study Guide eBook - AWS Certified DevOps Engineer Professional DOP-C02 - Tutorials Dojo',
    accessedAt: '2026-12-17',
    notes:
      'Checked 2026-12-17: DOP-C02 study guide eBook described as 360+ pages with concepts, cheat sheets, study guides, tips, service comparisons and exam overview; live page advertised 370+ pages. Supplementary study material, not a video course; paid direct.',
  },
  {
    id: 'dop-pluralsight-path',
    type: 'other',
    url: 'https://www.pluralsight.com/paths/aws-certified-devops-engineer-professional',
    title: 'AWS Certified DevOps Engineer - Professional (DOP-C02) - Pluralsight',
    accessedAt: '2026-12-17',
    notes:
      'Checked 2026-12-17: optional Pluralsight path with 8 courses, 34h 30m total duration and a practice exam; subscription access. Visible component course dates were May and June 2024 on the checked page, so it is presented as optional and not freshly updated.',
  },
  {
    id: 'dop-udemy-maarek-singh-practice',
    type: 'other',
    url: 'https://www.udemy.com/course/aws-certified-devops-engineer-professional-practice-exam-dop/',
    title: 'Practice Exams | AWS Certified DevOps Engineer Professional - Udemy',
    accessedAt: '2026-12-17',
    notes:
      'Checked 2026-12-17 via live Udemy listing: created by Stephane Maarek and Abhishek Singh, updated 12/2026; 300 questions across four full-length 75-question practice tests with detailed explanations and AWS documentation references. Paid Udemy course; separate from Maarek video course; prices and ratings omitted.',
  },
  {
    id: 'dop-tutorialsdojo-practice',
    type: 'other',
    url: 'https://portal.tutorialsdojo.com/courses/aws-certified-devops-engineer-professional-practice-exams/',
    title: 'AWS Certified DevOps Engineer Professional Practice Exams DOP-C02 2026 - Tutorials Dojo',
    accessedAt: '2026-12-17',
    notes:
      'Checked 2026-12-17: one randomized 75-question final test drawn from the provider question bank; 4 timed-mode quizzes, 4 review-mode quizzes, 6 section-based quizzes, 15 quizzes, flashcards, detailed explanations and references; one-year access; paid direct. Timed, review and section modes reuse questions; the total unique bank size was not independently confirmed.',
  },
  {
    id: 'dop-udemy-neal-practice',
    type: 'other',
    url: 'https://www.udemy.com/course/aws-certified-devops-engineer-professional-practice-exams-course/',
    title: 'AWS Certified DevOps Engineer Professional Practice Exams - Udemy',
    accessedAt: '2026-12-17',
    notes:
      'Checked 2026-12-17 against live listing details: created by Neal Davis / Digital Cloud Training; six practice exams totaling 130 unique questions, using a 65-question and 130-minute timed format aligned to DOP-C02. This is supplementary and shorter than the actual 75-question, 180-minute DOP-C02 exam, so it is not described as an exact full-length exam simulator. Paid Udemy course; prices and ratings omitted.',
  },
  {
    id: 'dop-workshop-aws-sam',
    type: 'aws-official',
    url: 'https://catalog.workshops.aws/complete-aws-sam/en-US',
    title: 'The Complete AWS SAM Workshop',
    accessedAt: '2026-12-17',
    notes:
      'Checked 2026-12-17: official AWS workshop catalog page, session duration 2-4 hours, modules cover AWS SAM serverless applications, local testing, manual deployment, a self-updating CI/CD pipeline and safe deployments. The cleanup module at the end provides instructions to delete resources. Self-service workshop deploys resources in the learner\'s AWS account and may incur service charges.',
  },
  {
    id: 'dop-workshop-microservice-observability',
    type: 'aws-official',
    url: 'https://catalog.workshops.aws/microservice-observability/en-US',
    title: 'Microservice Observability with Amazon OpenSearch Service Workshop',
    accessedAt: '2026-12-17',
    notes:
      'Checked 2026-12-17: official AWS workshop catalog page, expected duration about 3 hours. Covers Amazon OpenSearch Service, AWS Distro for OpenTelemetry, Fluent Bit and Amazon OpenSearch Ingestion to collect and analyze metrics, traces and logs across a microservice architecture from frontend to backend. Runs in the learner\'s AWS account, may incur charges and requires cleanup.',
  },
  {
    id: 'aip-c01-official-page',
    type: 'aws-official',
    url: 'https://aws.amazon.com/certification/certified-generative-ai-developer-professional/',
    title: 'AWS Certified Generative AI Developer - Professional official page',
    accessedAt: '2026-12-17',
    notes:
      'Checked 2026-12-17: 180 minutes, 75 questions using multiple choice or multiple response, USD 300, Professional; Pearson VUE testing center or online proctored; English, Japanese, Korean and Simplified Chinese. Standard exam is current; beta ended 2026-03-31. Links the four-step Skill Builder Exam Prep Plan, Official Practice Question Set, Official Pretest, Official Practice Exam and free microcredentials including Agentic AI Demonstrated and Databases for Agentic AI Demonstrated.',
  },
  {
    id: 'aip-c01-exam-guide',
    type: 'aws-official',
    url: 'https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01.html',
    title: 'AWS Certified Generative AI Developer - Professional (AIP-C01) exam guide',
    accessedAt: '2026-12-17',
    notes:
      'Checked 2026-12-17: 75 questions presented, 65 scored and 10 unscored; minimum passing score 750; domains Foundation Model Integration, Data Management, and Compliance 31%, Implementation and Integration 26%, AI Safety, Security, and Governance 20%, Operational Efficiency and Optimization for GenAI Applications 12%, Testing, Validation, and Troubleshooting 11%; multiple choice and multiple response. Target candidate has at least two years building production-grade applications on AWS or open-source technologies, general AI/ML or data-engineering experience, and at least one year of hands-on generative AI implementation experience. Recommended knowledge includes compute, storage, networking, IAM and security, deployment and infrastructure as code, monitoring and observability, and cost optimization; these are recommendations, not formal eligibility requirements.',
  },
  {
    id: 'aip-exam-prep-plan',
    type: 'aws-official',
    url: 'https://skillbuilder.aws/learning-plan/9VXVGYT38G/exam-prep-plan-aws-certified-generative-ai-developer--professional-aipc01--english/4SCMN2659K',
    title: 'Exam Prep Plan: AWS Certified Generative AI Developer - Professional (AIP-C01)',
    accessedAt: '2026-12-17',
    notes:
      'Checked 2026-12-17 in browser: 18h 58m four-step plan with 17 trainings, 130+ exam-style questions, domain review videos, hands-on labs and flashcard activities; last updated 2026-09-25; some trainings require a Skill Builder subscription. Outline includes the Official Practice Question Set, Official Pretest, five domain review and practice activities, SimuLearn Domain 1 and Domain 2 activities, Official Practice Exam and Exam Prep Summary.',
  },
  {
    id: 'aip-advanced-learning-plan',
    type: 'aws-official',
    url: 'https://skillbuilder.aws/learning-plan/BGTH16YCTU/aws-generative-ai-developer-advanced-learning-plan-includes-labs/ZDN46CX881',
    title: 'AWS Generative AI Developer Advanced Learning Plan (includes Labs)',
    accessedAt: '2026-12-17',
    notes:
      'Checked 2026-12-17 in browser: 45h 20m five-part advanced learning plan with 22 trainings, last updated 2025-11-19; includes an AWS Builder Lab with Guardrails for Amazon Bedrock and other guided lab/digital course activities. Page states some trainings in this learning plan require a Skill Builder subscription, so access is Freemium. Distinct from the 17-training AIP-C01 Exam Prep Plan.',
  },
  {
    id: 'aip-generative-ai-lens',
    type: 'aws-official',
    url: 'https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/generative-ai-lens.html',
    title: 'AWS Well-Architected Generative AI Lens',
    accessedAt: '2026-12-17',
    notes:
      'Checked 2026-12-17: canonical official Well-Architected Generative AI Lens documentation covering responsible AI, generative AI lifecycle, security, reliability, performance, cost and sustainability considerations.',
  },
  {
    id: 'aip-in-scope-services',
    type: 'aws-official',
    url: 'https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/aip-01-in-scope-services.html',
    title: 'In-Scope AWS Services - AWS Certified Generative AI Developer - Professional',
    accessedAt: '2026-12-17',
    notes:
      'Checked 2026-12-17: official AIP-C01 in-scope AWS services list organized by service category. Inclusion defines exam scope and does not guarantee every listed service appears in a given exam form.',
  },
  {
    id: 'aip-out-of-scope-services',
    type: 'aws-official',
    url: 'https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/aip-01-out-of-scope-services.html',
    title: 'Out-of-Scope AWS Services - AWS Certified Generative AI Developer - Professional',
    accessedAt: '2026-12-17',
    notes:
      'Checked 2026-12-17: official AIP-C01 out-of-scope AWS services list. Supports scope checks when evaluating third-party course and practice-bank coverage.',
  },
  {
    id: 'aip-technologies-concepts',
    type: 'aws-official',
    url: 'https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01-technologies-concepts.html',
    title: 'Technologies and Concepts - AWS Certified Generative AI Developer - Professional',
    accessedAt: '2026-12-17',
    notes:
      'Checked 2026-12-17: official AIP-C01 technologies and concepts reference that supplements the exam guide task statements.',
  },
  {
    id: 'aip-official-question-set',
    type: 'aws-official',
    url: 'https://skillbuilder.aws/learn/HSEKTD11NX/official-practice-question-set-aws-certified--generative-ai-developer--professional-aipc01--english/ZDANP82P4V',
    title: 'Official Practice Question Set: AWS Certified Generative AI Developer - Professional (AIP-C01)',
    accessedAt: '2026-12-17',
    notes:
      'Official AIP-C01 practice question set with answer feedback and recommended resources; free access. Short question set, distinct from the full 75-question Official Practice Exam.',
  },
  {
    id: 'aip-official-pretest',
    type: 'aws-official',
    url: 'https://skillbuilder.aws/learn/24FDAZ9UKG/official-pretest-aws-certified--generative-ai-developer--professional-aipc01--english/VFBSB1C83U',
    title: 'Official Pretest: AWS Certified Generative AI Developer - Professional (AIP-C01)',
    accessedAt: '2026-12-17',
    notes:
      'Official AIP-C01 diagnostic pretest with scaled pass/fail scoring and answer feedback; requires a Skill Builder subscription. Distinct from the full Official Practice Exam.',
  },
  {
    id: 'aip-official-practice-exam',
    type: 'aws-official',
    url: 'https://skillbuilder.aws/learn/HNPB91W7JE/official-practice-exam-aws-certified-generative-ai-developer--professional-aipc01--english/WQAJK2UA19',
    title: 'Official Practice Exam: AWS Certified Generative AI Developer - Professional (AIP-C01)',
    accessedAt: '2026-12-17',
    notes:
      'Checked 2026-12-17 in browser: 75 questions with a 180-minute time limit, 3-hour listed course duration, scaled pass/fail scoring, detailed answer feedback with recommended resources, repeated attempts with the same questions reordered; updated 2026-09-25; subscription access required with Skill Builder sign-in. Temporary price not recorded.',
  },
  {
    id: 'aip-agentic-ai-microcredential',
    type: 'aws-official',
    url: 'https://skillbuilder.aws/learn/GTGKXBWUGU/aws-agentic-ai-demonstrated/SJK9ZKVCYU',
    title: 'AWS Agentic AI Demonstrated',
    accessedAt: '2026-12-17',
    notes:
      'Checked 2026-12-17 in browser: Microcredential titled AWS Agentic AI Demonstrated, 2h 10m, Access Free, last updated 2026-05-28. Timed hands-on assessment in a live AWS-provisioned environment covering Amazon Bedrock AgentCore, Guardrails, Cognito, Lambda and OpenSearch; no Skill Builder subscription required.',
  },
  {
    id: 'aip-securing-agent-identities-microcredential',
    type: 'aws-official',
    url: 'https://skillbuilder.aws/learn/Z8M87YZWXB/aws-securing-agent-identities-demonstrated/9ZRC3U51YT',
    title: 'AWS Securing Agent Identities Demonstrated',
    accessedAt: '2026-12-17',
    notes:
      'Checked 2026-12-17: Microcredential titled AWS Securing Agent Identities Demonstrated, 2h 15m, Access Free. Timed hands-on assessment in a live AWS-provisioned environment covering workload identities, tag-based access, JWT authorization, SigV4, CloudTrail and CloudWatch detection; services include Bedrock, Cognito, IAM, EC2, S3, Systems Manager, CloudTrail and CloudWatch. AWS announcement 2026-09-29 confirms free access with no Skill Builder subscription.',
  },
  {
    id: 'aip-databases-agentic-ai-microcredential',
    type: 'aws-official',
    url: 'https://skillbuilder.aws/learn/2MHE4K7STM/aws-databases-for-agentic-ai-demonstrated/NYCNC3CU6X',
    title: 'AWS Databases for Agentic AI Demonstrated',
    accessedAt: '2026-12-17',
    notes:
      'Checked 2026-12-17: Microcredential titled AWS Databases for Agentic AI Demonstrated, 2h 20m, Access Free. Timed hands-on assessment in a live AWS-provisioned environment covering Aurora PostgreSQL, pgvector, DynamoDB, Amazon Bedrock Knowledge Bases, Lambda, MCP servers, Secrets Manager and CloudWatch; AWS announcement 2026-09-29 confirms free access with no Skill Builder subscription.',
  },
  {
    id: 'aip-frank-kane-maarek-course',
    type: 'other',
    url: 'https://www.udemy.com/course/ultimate-aws-certified-generative-ai-developer-professional/',
    title: 'Ultimate AWS Certified Generative AI Developer Professional - Udemy',
    accessedAt: '2026-12-17',
    notes:
      'Checked 2026-12-17 via live Udemy listing: created by Frank Kane and Stephane Maarek; last updated 12/2026; 21 sections, 312 lectures, 25h 8m total. Includes two full 75-question practice exams, 50+ hands-on activities and labs, 120 section quiz questions; listing discloses AI used to assist drafting assessment questions and states no AI avatars or synthetic voices. Hands-on external AWS lab usage may require separate access or cost. Paid Udemy; prices and ratings omitted.',
  },
  {
    id: 'aip-tutorialsdojo-course',
    type: 'other',
    url: 'https://portal.tutorialsdojo.com/courses/aws-certified-generative-ai-developer-professional-aip-c01-video-course/',
    title: 'AWS Certified Generative AI Developer Professional AIP-C01 Video Course - Tutorials Dojo',
    accessedAt: '2026-12-17',
    notes:
      'Checked 2026-12-17 in browser: COURSE INCLUDES 27+ hours of video, 500+ downloadable slides, 1 full 75-question practice exam, 10+ PlayCloud hands-on labs, course certificate, interactive flashcards, 1 quiz and 277 lessons; paid direct. LinkedIn Learning lists the Tutorials Dojo AWS Certified Generative AI Developer - Professional (AIP-C01) Cert Prep course at 30h 16m, released 2026-03-03, as an alternate distribution platform; separate LinkedIn card removed.',
  },
  {
    id: 'aip-pluralsight-path',
    type: 'other',
    url: 'https://www.pluralsight.com/paths/aws-certified-generative-ai-developer-professional-aip-c01',
    title: 'AWS Certified Generative AI Developer - Professional (AIP-C01) - Pluralsight',
    accessedAt: '2026-12-17',
    notes:
      'Checked 2026-12-17: optional Pluralsight path with 6 courses, 20h 18m and a practice exam; subscription or business library plan required and a free trial is advertised.',
  },
  {
    id: 'aip-tutorialsdojo-study-guide',
    type: 'other',
    url: 'https://portal.tutorialsdojo.com/product/study-guide-ebook-aws-certified-generative-ai-developer-professional-aip-c01/',
    title: 'Study Guide eBook - AWS Certified Generative AI Developer Professional AIP-C01 - Tutorials Dojo',
    accessedAt: '2026-12-17',
    notes:
      'Checked 2026-12-17: AIP-C01 companion study guide eBook with domain discussions, topic explanations, service comparisons, study tips and exam-focused revision material. Live page advertised 300+ pages; note that the earlier 360+ estimate was not used. Supplementary material, not a video course; paid direct; download access and updates expire one year after purchase.',
  },
  {
    id: 'aip-tutorialsdojo-study-path-candidate',
    type: 'other',
    url: 'https://tutorialsdojo.com/aws-certified-generative-ai-developer-professional-study-path-aip-c01-exam-guide/',
    title: 'AWS Certified Generative AI Developer Professional Study Path AIP-C01 Exam Guide - Tutorials Dojo',
    accessedAt: '2026-12-17',
    notes:
      'Held out pending content refresh. Checked 2026-12-17: page returns 200 but says last updated 2026-01-15 and still describes beta registration from 2025-11-18, a 204-minute beta exam with 85 questions and USD 150, an unreleased official guide and an eBook as forthcoming while claiming no free official practice questions exist. Those claims conflict with the current official AIP-C01 guide and free Official Practice Question Set, so the page is not recommended.',
  },
  {
    id: 'aip-tutorialsdojo-sampler',
    type: 'other',
    url: 'https://portal.tutorialsdojo.com/product/free-aws-certified-generative-ai-developer-professional-practice-exams-aip-c01-sampler/',
    title: 'Tutorials Dojo AIP-C01 Free Sampler',
    accessedAt: '2026-12-17',
    notes:
      'Checked 2026-12-17: free sampler with 30 AIP-C01 practice questions in timed and review modes plus bonus flashcards; free access; separate from the paid full practice-exam bank.',
  },
  {
    id: 'aip-tutorialsdojo-practice',
    type: 'other',
    url: 'https://portal.tutorialsdojo.com/courses/aws-certified-generative-ai-developer-professional-aip-c01-practice-exams/',
    title: 'Tutorials Dojo AWS Certified Generative AI Developer Professional Practice Exams AIP-C01 2026',
    accessedAt: '2026-12-17',
    notes:
      'Checked 2026-12-17 in browser: one randomized test, five timed-mode sets, five review-mode sets, five section-based tests, 16 quizzes, interactive flashcards and one-year access; paid direct. Listing describes a randomized test drawing questions from the bank; no card claim is made that it is a full 75-question exam simulation without independent test-instruction confirmation.',
  },
  {
    id: 'aip-kodekloud-practice',
    type: 'other',
    url: 'https://kodekloud.com/practice-test/aws-certified-generative-ai-developer-professional-aip-c01',
    title: 'AWS Certified Generative AI Developer - Professional (AIP-C01) Exam Practice Questions by KodeKloud',
    accessedAt: '2026-12-17',
    notes:
      'Checked 2026-12-17: 25 free multiple-choice practice questions covering all five AIP-C01 domains in a browser-based format; no credit card required.',
  },
  {
    id: 'aip-udemy-frank-kane-practice',
    type: 'other',
    url: 'https://www.udemy.com/course/aws-generative-ai-developer-pro-practice-exam-pack-2026/',
    title: 'AWS Generative AI Developer Pro: Practice Exam 6-Pack [2026] - Udemy',
    accessedAt: '2026-12-17',
    notes:
      'Checked 2026-12-17 via live Udemy listing: listing discloses AI use. Newer marketing copy advertises six full-length 75-question tests (450 total), but other copy still describes three full-length exams. Internal count conflict unresolved, so no test or question count is published. Old slug aws-certified-generative-ai-developer-pro-3-practice-exams does not resolve; replaced by this URL.',
  },
  {
    id: 'aip-singh-maarek-practice',
    type: 'other',
    url: 'https://www.udemy.com/course/practice-exams-aws-certified-generative-ai-developer-pro/',
    title: 'Practice Exams: AWS Certified Generative AI Developer Pro (AIP-C01) - Udemy',
    accessedAt: '2026-12-17',
    notes:
      'Current listing identifies four full 75-question practice tests with 300 questions, detailed explanations and AWS-documentation-based learning support; updated November 2026 and revised December 2026. Separate paid Udemy product from the Singh and Maarek video course; prices and ratings omitted.',
  },
  {
    id: 'aip-exampro-practice',
    type: 'other',
    url: 'https://www.exampro.co/aip-c01',
    title: 'AWS Certified Generative AI Developer - Professional Practice Exam Sets - ExamPro',
    accessedAt: '2026-12-17',
    notes:
      'Checked 2026-12-17: ExamPro product with 1-year access, three practice exams and 210+ practice exam questions covering Amazon Bedrock, agents, RAG, evaluations and safety practices; paid direct. Temporary prices and ratings not recorded.',
  },
  {
    id: 'aip-skillbuilder-simulearn-domain-1',
    type: 'aws-official',
    url: 'https://skillbuilder.aws/learn/NC3GDYFK1H/domain-1-practice-aws-simulearn--aws-certified-generative-ai-developer--professional-aipc01--english/261CTRTY13',
    title: 'Domain 1 Practice: AWS SimuLearn - AWS Certified Generative AI Developer - Professional (AIP-C01 - English)',
    accessedAt: '2026-12-17',
    notes:
      'Checked 2026-12-17 in browser: one-hour AIP-C01 Domain 1 practice activity in the official Exam Prep Plan; subscription required. Guided scenario with an AI-guided customer conversation and live AWS console lab covering RAG grounding with Amazon Bedrock Knowledge Bases, OpenSearch Serverless and S3.',
  },
  {
    id: 'aip-skillbuilder-simulearn-domain-2',
    type: 'aws-official',
    url: 'https://skillbuilder.aws/learn/G9DCFD6UCB/domain-2-practice-aws-simulearn--aws-certified-generative-ai-developer--professional-aipc01--english/9FJJU2CTMS',
    title: 'Domain 2 Practice: AWS SimuLearn - AWS Certified Generative AI Developer - Professional (AIP-C01 - English)',
    accessedAt: '2026-12-17',
    notes:
      'Checked 2026-12-17 in browser: one-hour AIP-C01 Domain 2 practice activity in the official Exam Prep Plan; subscription required. Guided scenario with an AI-guided customer conversation and live AWS console lab covering event processing with AWS Lambda, Amazon Bedrock models, SQS, S3 and DynamoDB.',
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
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16. Retiring: last day to take the exam is 2026-12-31. Certifications earned before retirement remain active for the standard three-year period; new certifications will not be issued after retirement. AWS names no replacement certification and points to Skill Builder networking training.',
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
  // AIB-C01 preparation resources rechecked 2026-12-16. These records document
  // preparation resources; they do not verify or change official exam facts.
  {
    id: 'aib-skillbuilder-learning-plan',
    type: 'aws-official',
    url: 'https://skillbuilder.aws/learning-plan/TSP9R1XQ6P/aws-ai-business-strategist-learning-plan/BDE88AHVZN',
    title: 'AWS AI Business Strategist Learning Plan - AWS Skill Builder',
    accessedAt: '2026-12-16',
    notes: 'Checked 2026-12-16: Skill Builder lists 13 trainings, total duration 14 hours 30 minutes, last updated 2026-08-28; sign up or sign in to enroll. Mapped to the four AIB-C01 domains. No plan-level subscription warning was displayed; item-level access can vary.',
  },
  {
    id: 'aib-skillbuilder-exam-prep-plan',
    type: 'aws-official',
    url: 'https://skillbuilder.aws/learning-plan/B8J6KKJ45C/exam-prep-plan--aws-certified-ai-business-strategist-aibc01--english/KQ8WMK8CTE',
    title: 'Exam Prep Plan: AWS Certified AI Business Strategist (AIB-C01, English)',
    accessedAt: '2026-12-16',
    notes: 'Checked 2026-12-16: Skill Builder lists 14 trainings, total duration 11 hours 20 minutes, last updated 2026-10-06. Official four-step plan; the plan page states some trainings require a subscription and describes domain review videos, domain practice assessments with more than 100 exam-style questions, hands-on labs and 65 flashcards. The certification page and Builder Center article also list walkthrough questions and a Meeting Simulator.',
  },
  {
    id: 'aib-official-question-set',
    type: 'aws-official',
    url: 'https://skillbuilder.aws/learn/NN5MQE4G3M/official-practice-question-set-aws-certified-ai-business-strategist-aibc01--english/9TUSJ7NJ7N',
    title: 'Official Practice Question Set: AWS Certified AI Business Strategist (AIB-C01, English)',
    accessedAt: '2026-12-16',
    notes: 'Checked 2026-12-16: 20 AWS-authored questions, Skill Builder duration 30 minutes, Access Free, sign in to enroll, last updated 2026-09-01. Includes detailed feedback on answer choices and recommended resources; repeatable with the same questions in a different order. It is a question set, not the full Official Practice Exam.',
  },
  {
    id: 'aib-official-pretest',
    type: 'aws-official',
    url: 'https://skillbuilder.aws/learn/4RWJPR43TB/official-pretest-aws-certified-ai-business-strategist-aibc01--english/',
    title: 'Official Pretest: AWS Certified AI Business Strategist (AIB-C01 - English)',
    accessedAt: '2026-12-16',
    notes: 'Checked 2026-12-16: 45 questions, 90-minute time limit, Access Subscription Needed, last updated 2026-10-06. AWS describes exam-style scaled scoring with a pass/fail indication, feedback on answer choices with recommended resources, and multiple attempts with the same questions in a different order. The page boilerplate says the same number of questions and allowed time as the certification exam, which conflicts with the 85-question/170-minute beta format; 45 questions and 90 minutes are the figures listed on the Pretest page itself.',
  },
  {
    id: 'aib-skillbuilder-exam-prep-access',
    type: 'aws-official',
    url: 'https://aws.amazon.com/certification/certification-prep/',
    title: 'AWS Certification exam-preparation access and subscription overview',
    accessedAt: '2026-12-16',
    notes: 'Checked 2026-12-16: Official Practice Question Sets and 2-hour Exam Prep courses are listed as free; Official Practice Exams, labs and expanded exam-prep material are listed as subscription content. Individual subscription starts at USD 29/month; regional pricing and the catalog can vary.',
  },
  {
    id: 'aib-skillbuilder-exam-prep-faq',
    type: 'aws-official',
    url: 'https://skillbuilder.aws/support/faq/digital-training',
    title: 'AWS Skill Builder FAQ - Official Practice Question Sets, Pretests and Practice Exams',
    accessedAt: '2026-12-04',
    notes: 'Explains that official question sets contain 20 questions; AWS’s exam-preparation access page places full-length Official Pretests and Official Practice Exams behind a Skill Builder subscription.',
  },
  {
    id: 'aib-aws-cert-policies',
    type: 'aws-official',
    url: 'https://aws.amazon.com/certification/policies/before-testing/',
    title: 'AWS Certification Before Testing policies - beta exams, results and accommodations',
    accessedAt: '2026-12-16',
    notes: 'Checked 2026-12-16: beta exams can be taken once; all results, including beta results, are available within 5 business days; candidates who pass a beta earn a three-year certification. A non-native English speaker taking an exam in English can request the ESL +30-minute extension once, before registering; it applies to future registrations.',
  },
  {
    id: 'aib-aws-builder-preparation-article',
    type: 'other',
    url: 'https://builder.aws.com/content/3ImE9lJ2iYY80czblITDg2h3jAr/aws-certified-ai-business-strategist-who-its-for-and-how-to-prepare',
    title: 'AWS Builder Center: AWS Certified AI Business Strategist - Who It’s For and How to Prepare',
    accessedAt: '2026-12-16',
    publishedAt: '2026-09-02',
    notes: 'Checked 2026-12-16: published 2026-09-02 by community author Tobias Gonzalez (author opinions are their own). Lists the 13-module learning plan, exam-prep pathway, 20-question set, walkthrough questions and Meeting Simulator; states the full Official Practice Exam is unavailable during beta.',
  },
  {
    id: 'aib-aws-intro-video',
    type: 'aws-official',
    url: 'https://www.youtube.com/watch?v=VSsweS2VkPg',
    title: 'Getting Started: AWS Certified AI Business Strategist - Amazon Web Services',
    accessedAt: '2026-12-16',
    notes: 'Checked 2026-12-16 via YouTube oEmbed: title "Getting Started: AWS Certified AI Business Strategist | Amazon Web Services", author Amazon Web Services (@amazonwebservices). Official introductory video, not a practice assessment.',
  },
  {
    id: 'aib-coursera-professional-certificate',
    type: 'other',
    url: 'https://www.coursera.org/professional-certificates/aws-ai-business-strategist',
    title: 'AWS AI Business Strategist Professional Certificate - Coursera',
    accessedAt: '2026-12-16',
    notes: 'Checked 2026-12-16: offered by Amazon Web Services, instructor AWS Instructor; 13-course series, approximately 14 hours 30 minutes per the page FAQ (the page also displays 4 weeks at 10 hours a week), beginner level; page marked recently updated October 2026. Coursera shows free enrollment and Coursera Plus access. It is AWS-created learning distributed on Coursera and leads toward AIB-C01; not the AWS certification itself, and it may overlap AWS Skill Builder content.',
  },
  {
    id: 'aib-futurelearn-professional-certificate',
    type: 'other',
    url: 'https://www.futurelearn.com/professional-certificates/ai-business-strategist-professional-certificate',
    title: 'AWS AI Business Strategist, Professional Certificate - FutureLearn',
    accessedAt: '2026-12-16',
    notes: 'Checked 2026-12-16: created by Amazon Web Services (AWS); four courses, approximately 17 weeks at 1-3 hours per week, introductory level. Access starts with a 7-day free trial then a paid monthly subscription; regional pricing shown at retrieval is not hardcoded. Course 4 is the dedicated AIB-C01 Exam Prep Plan; content and activities are accessed through AWS alongside FutureLearn. AWS-created learning distributed on FutureLearn and may overlap AWS Skill Builder.',
  },
  {
    id: 'aib-futurelearn-exam-prep-plan',
    type: 'other',
    url: 'https://www.futurelearn.com/courses/aws-certified-ai-business-strategist-exam-prep-plan',
    title: 'AWS Certified AI Business Strategist (AIB-C01) Exam Prep Plan - FutureLearn',
    accessedAt: '2026-12-16',
    notes: 'Checked 2026-12-16: official AWS Exam Prep Plan, Course 4 of 4 in the FutureLearn Professional Certificate; four weeks at 3 hours per week. Domain reviews, practice assessments with more than 100 exam-style questions, 65 flashcards, hands-on labs and practical activities. Included with the Professional Certificate; check current trial/subscription terms.',
  },
  {
    id: 'aib-tutorialsdojo-free-sampler',
    type: 'other',
    url: 'https://portal.tutorialsdojo.com/courses/free-aws-certified-ai-business-strategist-practice-exams-aib-c01-sampler/',
    title: 'Tutorials Dojo - FREE AWS Certified AI Business Strategist Practice Exams AIB-C01 – Sampler',
    accessedAt: '2026-12-16',
    notes: 'Checked 2026-12-16: Price FREE; 20 free practice questions in timed and review modes with detailed explanations and bonus flashcards; covers the four domains. Sampler only; the full practice bank is a separate paid listing.',
  },
  {
    id: 'aib-tutorialsdojo-paid-tests',
    type: 'other',
    url: 'https://portal.tutorialsdojo.com/courses/aws-certified-ai-business-strategist-aib-c01-practice-exams/',
    title: 'Tutorials Dojo - AWS Certified AI Business Strategist AIB-C01 Practice Exams',
    accessedAt: '2026-12-16',
    notes: 'Checked 2026-12-16: Paid; 100+ questions in timed, review, section-based and randomized test modes; explanations, reference links, score tracking and bonus flashcards; listing shows 7 lessons, 4 topics, 13 quizzes, 1 randomized test, 4 timed, 4 review, 4 section-based and unlimited access for 1 year. Provider says the course is being actively developed against current AIB-C01 objectives. The provider page also states the full certification will become available on 2027-02-15; that is a provider statement, not an AWS-published general-availability date (AWS publishes an Early Adopter badge deadline for that date). Promotional prices are not copied.',
  },
  {
    id: 'aib-tutorialsdojo-video-course',
    type: 'other',
    url: 'https://portal.tutorialsdojo.com/courses/aws-certified-ai-business-strategist-aib-c01-video-course/',
    title: 'Tutorials Dojo - AWS Certified AI Business Strategist (AIB-C01) Video Course',
    accessedAt: '2026-12-16',
    notes: 'Checked 2026-12-16: Paid; instructor Jon Bonso; 12+ hours of video, 151 lessons, interactive flashcards, 1 full 65-question practice exam and unlimited access for 1 year; covers all four AIB-C01 domains. The included 65-question practice exam is not an 85-question/170-minute beta simulation. Promotional prices are not copied.',
  },
  {
    id: 'aib-tutorialsdojo-ebook',
    type: 'other',
    url: 'https://portal.tutorialsdojo.com/product/study-guide-ebook-aws-certified-ai-business-strategist/',
    title: 'Tutorials Dojo - Study Guide eBook - AWS Certified AI Business Strategist AIB-C01',
    accessedAt: '2026-12-16',
    notes: 'Checked 2026-12-16: Paid independent study guide covering the four domains, with exam tips, recommended reading and sample questions. Download link expires one year after purchase; up to three updated re-downloads are allowed within that year. Promotional prices are not copied.',
  },
  {
    id: 'aib-maarek-udemy-course',
    type: 'other',
    url: 'https://www.udemy.com/course/aws-certified-ai-business-strategist-aib/',
    title: '[NEW] Ultimate AWS Certified AI Business Strategist AIB-C01 - Stéphane Maarek (DataCumulus)',
    accessedAt: '2026-12-16',
    notes: 'Checked 2026-12-16: Udemy listing created by Stephane Maarek; last updated 12/2026; 8 sections, 72 lectures, 3h32m total; all four domains, CozyCo business case, role plays, slides, quizzes and a practice exam with explanations included. DataCumulus also lists the course on its own site (courses.datacumulus.com/aws-certified-ai-business-strategist/). Paid; Udemy regional pricing varies.',
  },
  {
    id: 'aib-udemy-maarek-practice-tests',
    type: 'other',
    url: 'https://www.udemy.com/course/aws-certified-ai-business-strategist-practice-exams/',
    title: 'Practice Exams: AWS Certified AI Business Strategist AIB-C01 - Abhishek Singh and Stéphane Maarek',
    accessedAt: '2026-12-16',
    notes: 'Checked 2026-12-16: created by Abhishek Singh and Stephane Maarek; last updated 9/2026; 4 practice tests of 85 questions each, 340 questions total, covering all four AIB-C01 domains; detailed explanations for correct and incorrect options with official AWS references. Test duration is not stated on the listing. Paid Udemy purchase, separate from the Maarek video course; price varies.',
  },
  {
    id: 'aib-neal-davis-udemy-practice-tests',
    type: 'other',
    url: 'https://www.udemy.com/course/aws-certified-ai-business-strategist-practice-exams-aib/',
    title: 'AWS Certified AI Business Strategist Practice Exams AIB-C01 - Neal Davis / Digital Cloud Training',
    accessedAt: '2026-12-16',
    notes: 'Checked 2026-12-16: Udemy listing created by Neal Davis | AWS Certified Solutions Architect & Developer; description attributes the product to Digital Cloud Training; last updated 11/2026; 6 practice tests of 65 questions each, 390 questions total, covering the four AIB-C01 domains; multiple-choice and multiple-response; timed practice, detailed answer explanations and test reports. The listing discloses use of artificial intelligence in the course content. Paid; price varies. The 65-question tests are standard-format practice, not an 85-question/170-minute beta simulation.',
  },
  {
    id: 'aib-neal-davis-dct-practice-tests',
    type: 'other',
    url: 'https://learn.digitalcloud.training/course/aws-certified-ai-business-strategist-practice-exams',
    title: 'AWS Certified AI Business Strategist Practice Exams - Digital Cloud Training (Neal Davis)',
    accessedAt: '2026-12-16',
    notes: 'Checked 2026-12-16: Digital Cloud Training own learning portal; instructor Neal Davis; 390 questions covering the four AIB-C01 domains; 6 exam sets of 65 questions with 130-minute limit and 70% pass mark, Training Mode, Knowledge Review, and a final 65-question simulator drawn from the 390-question pool; Access listed as Subscription. No dedicated AIB-C01 video course found on DCT own site. 65-question/130-minute format is standard-format practice, not an 85-question/170-minute beta simulation.',
  },
  {
    id: 'aib-frank-kane-sundog-practice-tests',
    type: 'other',
    url: 'https://www.udemy.com/course/aws-certified-ai-business-strategist-practice-exams-aib-c01/',
    title: 'AWS Certified AI Business Strategist Practice Exams AIB-C01 - Frank Kane / Sundog Education',
    accessedAt: '2026-12-16',
    notes: 'Checked 2026-12-16: Udemy listing created by Frank Kane; last updated 10/2026; 6 practice tests of 65 questions each, 390 questions total (3 easy mode, 3 challenge mode), covering the four AIB-C01 domains with detailed explanations and links to AWS documentation. Test duration is not stated on the listing. The listing discloses use of artificial intelligence in the course content. Paid; price varies. Linked from the Sundog Education site with a Udemy referral link; not sold directly through the Sundog site.',
  },
  {
    id: 'aib-sundog-education-catalogue',
    type: 'other',
    url: 'https://www.sundog-education.com/',
    title: 'Sundog Education - Frank Kane course catalogue',
    accessedAt: '2026-12-16',
    notes: 'Checked 2026-12-16: the Sundog Education homepage lists AWS Certified AI Business Strategist Practice Exams AIB-C01 under its AWS certifications section with a link to Udemy. No direct AIB-C01 purchase is offered on the Sundog site.',
  },
  {
    id: 'aib-whizlabs-tests',
    type: 'other',
    url: 'https://www.whizlabs.com/aws-certified-ai-business-strategist/',
    title: 'Whizlabs - AWS Certified AI Business Strategist (AIB-C01) - Beta',
    accessedAt: '2026-12-16',
    notes: 'Checked 2026-12-16: product page lists 4 quizzes total: Free Test 1 test and Practice Test 3 tests. Beta-focused course page aligned with the four AIB-C01 domains. Confirm checkout terms (individual course or subscription) and free allocation at sign-up. Only one quiz is free.',
  },
  {
    id: 'aib-pluralsight-path',
    type: 'other',
    url: 'https://www.pluralsight.com/paths/aws-certified-ai-business-strategist-aib-c01',
    title: 'AWS Certified AI Business Strategist (AIB-C01) - Pluralsight learning path',
    accessedAt: '2026-12-16',
    notes: 'Checked 2026-12-16: path page states it is actively in production; lists 3 courses totaling 5h 7m (Domains 1-3). Domain 4 course and Exam Preparation and Strategy course are not yet published. Path metadata shows a generic "Practice Exam" label, but no published AIB-C01 practice exam course is listed in the path; do not present as a full-length mock exam or complete preparation path.',
  },
  {
    id: 'aib-pluralsight-domain1',
    type: 'other',
    url: 'https://www.pluralsight.com/courses/aws-certified-ai-business-strategist--aib-c01---ai-fundamentals-',
    title: 'AWS Certified AI Business Strategist (AIB-C01): AI Fundamentals and Literacy - Pluralsight',
    accessedAt: '2026-12-16',
    notes: 'Checked 2026-12-16: instructor Faye Ellis; beginner; 1h 46m; last updated 2026-12-09. Covers Domain 1 topics including AI concepts, solution types and generative AI techniques. Subscription or free trial access.',
  },
  {
    id: 'aib-pluralsight-domain2',
    type: 'other',
    url: 'https://www.pluralsight.com/courses/aws-certified-ai-business-strategist--aib-c01---ai-strategy-and-',
    title: 'AWS Certified AI Business Strategist (AIB-C01): AI Strategy and Business Value Creation - Pluralsight',
    accessedAt: '2026-12-16',
    notes: 'Checked 2026-12-16: instructor David Blocher; beginner; 1h 26m; last updated 2026-12-07. Covers Domain 2 topics including AI strategy, build/buy/partner, measuring impact and portfolio review. Subscription or free trial access.',
  },
  {
    id: 'aib-pluralsight-domain3',
    type: 'other',
    url: 'https://www.pluralsight.com/courses/aws-certified-ai-business-strategist--aib-c01---ai-governance-an',
    title: 'AWS Certified AI Business Strategist (AIB-C01): AI Governance and Responsible AI Leadership - Pluralsight',
    accessedAt: '2026-12-16',
    notes: 'Checked 2026-12-16: instructor Andru Estes; beginner; 1h 54m; last updated 2026-12-15. Covers Domain 3 topics including responsible AI, governance/compliance and enterprise AI risks. Subscription or free trial access.',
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
    title: 'Passed AWS Certified AI Business Strategist (AIB-C01) with just 3 days of preparation - my experience',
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
  {
    id: 'aib-official-technologies-concepts',
    type: 'aws-official',
    url: 'https://docs.aws.amazon.com/aws-certification/latest/ai-business-strategist-01/aib-01-technologies-concepts.html',
    title: 'AIB-C01 technologies and concepts that might appear on the exam',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16: official AWS list of concepts, services and frameworks in scope for AIB-C01.',
  },
  {
    id: 'aib-aws-cloud-adoption-framework',
    type: 'aws-official',
    url: 'https://aws.amazon.com/cloud-adoption-framework/',
    title: 'AWS Cloud Adoption Framework',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16: official CAF landing page covering organizational perspectives and transformation planning.',
  },
  {
    id: 'aib-responsible-ai-lens',
    type: 'aws-official',
    url: 'https://docs.aws.amazon.com/wellarchitected/latest/responsible-ai-lens/responsible-ai-lens.html',
    title: 'AWS Well-Architected Responsible AI Lens',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16: official Responsible AI Lens covering responsible AI dimensions and governance considerations.',
  },
  {
    id: 'aib-generative-ai-lens',
    type: 'aws-official',
    url: 'https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/generative-ai-lens.html',
    title: 'AWS Well-Architected Generative AI Lens',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16: official Generative AI Lens covering design considerations and trade-offs for generative AI workloads.',
  },
  {
    id: 'aib-machine-learning-lens',
    type: 'aws-official',
    url: 'https://docs.aws.amazon.com/wellarchitected/latest/machine-learning-lens/machine-learning-lens.html',
    title: 'AWS Well-Architected Machine Learning Lens',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16: official Machine Learning Lens covering ML lifecycle, operational and responsible-ML considerations.',
  },
  // AIF-C01 preparation resources rechecked 2026-12-16. These records document
  // resource listings and access; they do not change official exam facts.
  {
    id: 'aif-c01-skillbuilder-exam-prep-category',
    type: 'aws-official',
    url: 'https://skillbuilder.aws/category/exam-prep/ai-practitioner-AIF-C01',
    title: 'AIF-C01 Exam Prep: AWS Skill Builder category',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16 in browser: lists the 22h 50m, 19-activity Exam Prep Plan, the 8h AWS Artificial Intelligence Practitioner Learning Plan, the free Official Practice Question Set, subscription-gated Official Pretest and Official Practice Exam, and references AWS SimuLearn and AWS Escape Room practice.',
  },
  {
    id: 'aif-skillbuilder-exam-prep-plan',
    type: 'aws-official',
    url: 'https://skillbuilder.aws/learning-plan/3NRN71QZR2/exam-prep-plan-aws-certified-ai-practitioner-aifc01--english/FBV4STG94B',
    title: 'Exam Prep Plan: AWS Certified AI Practitioner (AIF-C01 - English)',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16 in browser: 22 hours 50 minutes, 19 trainings, last updated 2025-06-24; sign up or sign in to enroll. Page states some trainings require a subscription and describes 175+ exam-style questions, domain review videos, hands-on labs, 65 flashcards and role-based training.',
  },
  {
    id: 'aif-skillbuilder-question-set',
    type: 'aws-official',
    url: 'https://skillbuilder.aws/learn/4URFGY63KV/official-practice-question-set-aws-certified-ai-practitioner--aifc01--english/FVG43Y1PAX',
    title: 'Official Practice Question Set: AWS Certified AI Practitioner (AIF-C01 - English)',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16 in browser: 20 questions, 1 hour 30 minutes, Access Free, last updated 2026-07-18; detailed answer feedback and recommended resources; repeatable with questions in a new order. Page explicitly distinguishes it from the full-length Official Pretest and Official Practice Exam.',
  },
  {
    id: 'aif-skillbuilder-pretest',
    type: 'aws-official',
    url: 'https://skillbuilder.aws/learn/W84113F8EE/official-pretest-aws-certified-ai-practitioner--aifc01--english/XWVNE9Z36F',
    title: 'Official Pretest: AWS Certified AI Practitioner (AIF-C01 - English)',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16 in browser: 65 questions, 90-minute time limit, Access Subscription Needed, last updated 2026-07-18; scaled score, per-domain feedback and answer explanations; repeatable with the same questions reordered. A pretest, not the Official Practice Exam.',
  },
  {
    id: 'aif-skillbuilder-practice-exam',
    type: 'aws-official',
    url: 'https://skillbuilder.aws/learn/PWGBM4E8ZM/official-practice-exam-aws-certified-ai-practitioner-aifc01--english/B1MF12M4GE',
    title: 'Official Practice Exam: AWS Certified AI Practitioner (AIF-C01 - English)',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16 in browser: 65 questions, 90-minute time limit, Access Subscription Needed, last updated 2026-07-17; scaled scoring, pass/fail feedback and answer explanations; repeatable with the same questions reordered.',
  },
  {
    id: 'aif-skillbuilder-ai-practitioner-learning-plan',
    type: 'aws-official',
    url: 'https://skillbuilder.aws/learning-plan/G8ENMJ5QBE/aws-artificial-intelligence-practitioner-learning-plan/SU2A1EJM1A',
    title: 'AWS Artificial Intelligence Practitioner Learning Plan',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16 in browser: 8 hours, 8 trainings, last updated 2025-04-30; sign up or sign in to enroll and no subscription warning or Access field shown. The AIF-C01 Exam Prep Plan and category page reference this plan for refreshing AWS and AI/ML knowledge.',
  },
  {
    id: 'aif-skillbuilder-prompt-engineering',
    type: 'aws-official',
    url: 'https://skillbuilder.aws/learn/VF6H4SZ1BU/foundations-of-prompt-engineering/7U8XFUVXDT',
    title: 'Foundations of Prompt Engineering',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16 in browser: 4 hours, Access Free, last updated 2026-09-02; official digital course on prompt engineering principles, techniques and guarding against prompt misuse.',
  },
  {
    id: 'aif-skillbuilder-bedrock-getting-started',
    type: 'aws-official',
    url: 'https://skillbuilder.aws/learn/63KTRM86DQ/amazon-bedrock-getting-started/SC2Y3HMAUE',
    title: 'Amazon Bedrock Getting Started',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16 in browser: 1 hour, Access Free, last updated 2026-08-05; official digital course introducing Amazon Bedrock, use cases, architecture and cost structure.',
  },
  {
    id: 'aif-skillbuilder-cloud-quest',
    type: 'aws-official',
    url: 'https://skillbuilder.aws/learn/5YB3FCEE1H/aws-cloud-quest-generative-ai-practitioner/26A81MG83V',
    title: 'AWS Cloud Quest: Generative AI Practitioner',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16 in browser: 10 hours, Access Free, last updated 2025-07-11; official game-based lab describing 10 free hands-on generative AI assignments.',
  },
  {
    id: 'aif-skillbuilder-simulearn',
    type: 'aws-official',
    url: 'https://skillbuilder.aws/learning-plan/3HCD821CNZ/aws-simulearn-ai-practitioner/BFKGA5VM8H',
    title: 'AWS SimuLearn: AI Practitioner',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16 in browser: 10 hours, 10 trainings, last updated 2025-05-13; sign up or sign in to enroll and no subscription warning or Access field shown. Scenario-based solution building across AWS AI services, with an optional learning-plan badge.',
  },
  {
    id: 'aif-skillbuilder-escape-room',
    type: 'aws-official',
    url: 'https://skillbuilder.aws/learn/NBGV3739VA/aws-escape-room-exam-prep-for-aws-certified-ai-practitioner-aifc01/NA3HJ1B3NS',
    title: 'AWS Escape Room: Exam Prep for AWS Certified AI Practitioner (AIF-C01) with Free Demo',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16 in browser: Access Subscription Needed, overview duration 6 hours, last updated 2026-10-22. Page presents the free account offering as a demo sample while the full game requires a subscription; its description calls the full game a 2 to 3-hour experience, which conflicts with the 6-hour overview duration, so the card makes no duration claim.',
  },
  {
    id: 'aif-skillbuilder-subscriptions',
    type: 'aws-official',
    url: 'https://skillbuilder.aws/subscriptions',
    title: 'AWS Skill Builder subscriptions and feature comparison',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-19: monthly USD 29 or annual USD 449. The current subscription page describes 900+ self-paced digital courses, learning plans and Exam Prep Review; Exam Prep Practice access is limited and the AWS Escape Room: Exam Prep page identifies its free offering as demo-only while full game access requires a subscription.',
  },
  {
    id: 'aif-maarek-udemy-course',
    type: 'other',
    url: 'https://www.udemy.com/course/aws-ai-practitioner-certified/',
    title: '[NEW] Ultimate AWS Certified AI Practitioner AIF-C01 2027 - Udemy',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16: created by Stephane Maarek, last updated 12/2026; 14 sections, 147 lectures, 10h 1m total length; practice exam with explanations; 200+ downloadable PDF slides; paid course. Rating, learner counts and promotional pricing are omitted from the wiki card.',
  },
  {
    id: 'aif-maarek-coursera-specialization',
    type: 'other',
    url: 'https://www.coursera.org/specializations/aws-certified-ai-practitioner-aif-c01-practice-exam',
    title: 'AWS Certified AI Practitioner AIF-C01 & Practice Exam Specialization - Coursera',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16: instructor Stephane Maarek; 5-course series; page estimates 4 weeks at 10 hours per week; free enrollment and Coursera Plus included shown. Alternative Coursera path that overlaps the Maarek Udemy course; no subscription or promotional price copied.',
  },
  {
    id: 'aif-frank-kane-udemy-course',
    type: 'other',
    url: 'https://www.udemy.com/course/aws-certified-ai-practitioner-aif-c01-hands-on-in-depth/',
    title: 'Mastering AWS Certified AI Practitioner AIF-C01 - Hands On! - Udemy',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16: created by Frank Kane; last updated 9/2026; 11 sections, 126 lectures, 11h 26m total length; includes a full 65-question and 20-question warm-up practice tests and 80 quiz questions; paid course. Requirements state that optional hands-on activities need an AWS account and incur AWS service fees; listing says the course targets exam guide v1.1 (current guide is v1.2).',
  },
  {
    id: 'aif-tutorialsdojo-video-course',
    type: 'other',
    url: 'https://portal.tutorialsdojo.com/courses/aws-certified-ai-practitioner-aif-c01-video-course-2026/',
    title: 'AWS Certified AI Practitioner AIF-C01 Video Course 2026 - Tutorials Dojo',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16: paid direct course by Jon Bonso; 9+ hours of video, 500+ downloadable PDF slides, 1 full 65-question practice exam, 10+ PlayCloud hands-on labs and interactive flashcards. Listing displays 142 lessons at retrieval (brief suggested 93; lesson count omitted from card) and states "No Reviews Found!" for this listing.',
  },
  {
    id: 'aif-tutorialsdojo-ebook',
    type: 'other',
    url: 'https://portal.tutorialsdojo.com/product/study-guide-ebook-aws-certified-ai-practitioner-aif-c01/',
    title: 'Study Guide eBook - AWS Certified AI Practitioner AIF-C01 - Tutorials Dojo',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16: paid direct eBook with 300+ pages of cheat sheets, study guides, exam tips and sample questions; download link expires after one year with up to three updated re-downloads. Public page states no edition or update date against AIF-C01 guide v1.2, so the card marks it supplementary rather than current-version preparation. Promotional price omitted.',
  },
  {
    id: 'aif-pluralsight-path',
    type: 'other',
    url: 'https://www.pluralsight.com/paths/aws-certified-ai-practitioner-aif-c01',
    title: 'AWS Certified AI Practitioner (AIF-C01) - Pluralsight path',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16: 6 courses, 6h 43m, includes Practice Exam; page says access is available with business plans. Course titles cover the five domains and exam introduction; individual module currency against the current AIF-C01 guide was not independently confirmed.',
  },
  {
    id: 'aif-freecodecamp-video',
    type: 'other',
    url: 'https://www.youtube.com/watch?v=WZeZZ8_W-M4',
    title: 'AWS Certified AI Practitioner (AIF-C01) – Full Course to PASS the Certification Exam',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16: YouTube title confirmed by page and oEmbed, channel freeCodeCamp.org; runtime 14:58:48 (about 15 hours). Published in 2024; retained as free supplementary fundamentals, not as a guarantee of current-guide coverage.',
  },
  {
    id: 'aif-tutorialsdojo-sampler',
    type: 'other',
    url: 'https://portal.tutorialsdojo.com/courses/free-aws-certified-ai-practitioner-practice-exams-aif-c01-sampler/',
    title: 'FREE AWS Certified AI Practitioner Practice Exams AIF-C01 – Sampler - Tutorials Dojo',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16: Price FREE; 20 free practice questions in timed and review modes with detailed answers, exam tips and bonus flashcards; 4 lessons and 2 topics listed. Separate third-party sampler, not the free Official Practice Question Set and not the full paid Tutorials Dojo bank.',
  },
  {
    id: 'aif-tutorialsdojo-practice-exams',
    type: 'other',
    url: 'https://portal.tutorialsdojo.com/courses/aws-certified-ai-practitioner-aif-c01-practice-exams/',
    title: 'AWS Certified AI Practitioner Practice Exams AIF-C01 2026 - Tutorials Dojo',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16: paid direct; 7 lessons, 4 topics; listing overview shows 5 Timed Mode, 5 Review Mode, 5 Section-Based and 1 Randomized Test, interactive flashcards, explanations and reference links. Provider text also advertises multiple-choice, multiple-answer, matching, ordering and case-study questions; those are provider formats and are not treated as official AWS formats. Promotional price omitted.',
  },
  {
    id: 'aif-singh-maarek-practice-exams',
    type: 'other',
    url: 'https://www.udemy.com/course/practice-exams-aws-certified-ai-practitioner/',
    title: '[Practice Exams] AWS Certified AI Practitioner - AIF-C01 - Udemy',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16: created by Stephane Maarek and Abhishek Singh; last updated 11/2026; 390 questions across six 65-question practice tests with detailed explanations; paid Udemy product separate from Maarek video course. Description still says four tests but the listing shows six; card follows the six listed tests.',
  },
  {
    id: 'aif-neal-davis-practice-exams',
    type: 'other',
    url: 'https://www.udemy.com/course/aws-certified-ai-practitioner-practice-exams-aif/',
    title: 'AWS Certified AI Practitioner Practice Exams AIF-C01 - Udemy',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16: created by Neal Davis / Digital Cloud Training; page says last updated 11/2026 (not December 2026); 390 questions across six 65-question practice tests with detailed answer explanations, timed practice and test reports; paid Udemy product. Listing is new and shows no ratings/reviews at retrieval and discloses AI use.',
  },
  // CLF-C02 preparation resources rechecked 2026-12-16. These records document
  // resource listings and access; they do not change official exam facts.
  {
    id: 'clf-c02-skillbuilder-exam-prep-hub',
    type: 'aws-official',
    url: 'https://skillbuilder.aws/category/exam-prep/cloud-practitioner-foundational-CLF-C02',
    title: 'Exam Prep: AWS Certified Cloud Practitioner - AWS Skill Builder',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16 in browser: official CLF-C02 exam-prep hub with a four-step plan and Exam Prep Plan (32h 20m, 19 activities). Lists the 30-minute free Official Practice Question Set, 13-hour updated AWS Cloud Practitioner Essentials, subscription-gated Official Pretest and Official Practice Exam (1h 30m each), domain reviews and free or subscription activities.',
  },
  {
    id: 'clf-c02-skillbuilder-cloud-practitioner-essentials',
    type: 'aws-official',
    url: 'https://skillbuilder.aws/learn/94T2BEN85A/aws-cloud-practitioner-essentials/8D79F3AVR7',
    title: 'AWS Cloud Practitioner Essentials - AWS Skill Builder',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16 in browser: exact course listing shows AWS Cloud Practitioner Essentials, 13 hours, Access Free, last updated 2026-12-09, marked UPDATED; sign up or sign in to enroll. No subscription label is shown on this course.',
  },
  {
    id: 'clf-c02-skillbuilder-question-set',
    type: 'aws-official',
    url: 'https://skillbuilder.aws/learn/E4W52ZKK6P/exam-prep-official-question-set-aws-certified-cloud-practitioner-clf-c02-english/RJSZKD3MG3',
    title: 'Official Practice Question Set: AWS Certified Cloud Practitioner (CLF-C02 - English)',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16 in browser: 20 questions, 30 minutes, Access Free, last updated 2026-07-18; aligns with CLF-C02; detailed feedback and recommended resources; repeatable with questions in a new order. Page explicitly directs candidates to the full-length Official Pretest or Official Practice Exam for an exam-length assessment.',
  },
  {
    id: 'clf-c02-skillbuilder-pretest',
    type: 'aws-official',
    url: 'https://skillbuilder.aws/learn/X19D6YZ5HY/official-pretest-aws-certified-cloud-practitioner-clfc02-english/GAGEDKHMET',
    title: 'Official Pretest: AWS Certified Cloud Practitioner (CLF-C02 - English)',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16 in browser: 65 questions, 90-minute time limit, Access Subscription Needed, last updated 2026-07-18; page asks users to get a Skill Builder subscription. Provides overall and per-domain scores plus answer feedback and recommended resources; repeatable with questions reordered. Part of the official four-step CLF-C02 preparation sequence.',
  },
  {
    id: 'clf-c02-skillbuilder-practice-exam',
    type: 'aws-official',
    url: 'https://skillbuilder.aws/learn/JSJ5VBDBRG/official-practice-exam-aws-certified-cloud-practitioner-clfc02-english/FHCY1FNYXJ',
    title: 'Official Practice Exam: AWS Certified Cloud Practitioner (CLF-C02 - English)',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16 in browser: 65 questions, 90-minute time limit, Access Subscription Needed, last updated 2026-07-18; subscription page displayed monthly/annual plans. Same question count, allowed time and scaled scoring method as the certification exam, with pass/fail result and answer feedback; repeatable with questions reordered.',
  },
  {
    id: 'clf-c02-well-architected-framework',
    type: 'aws-official',
    url: 'https://docs.aws.amazon.com/wellarchitected/latest/framework/framework.html',
    title: 'AWS Well-Architected Framework - AWS Documentation',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16 in browser: welcome.html resolves to framework.html; official framework overview last updated 2026-11-16 covering pillars, design principles and reliable, secure, efficient, cost-effective and sustainable workloads. The CLF-C02 exam guide names the Well-Architected Framework; this is reading, not a full course.',
  },
  {
    id: 'clf-c02-freecodecamp-2026',
    type: 'other',
    url: 'https://www.youtube.com/watch?v=7HKot-brXFE',
    title: 'AWS Certified Cloud Practitioner Certification Course 2026 (CLF-C02) - Pass the Exam! - freeCodeCamp.org',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16 in browser: title and channel freeCodeCamp.org confirmed; upload date 2026-05-14; runtime 49,587 seconds (about 13h 46m; published chapters end at 13:31:27). Description credits Andrew Brown of ExamPro and links ExamPro practice resources. Free.',
  },
  {
    id: 'clf-c02-maarek-udemy-course',
    type: 'other',
    url: 'https://www.udemy.com/course/aws-certified-cloud-practitioner-new/',
    title: '[NEW] Ultimate AWS Certified Cloud Practitioner CLF-C02 2027 - Udemy',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16 via direct page fetcher (Playwright returned 403 Cloudflare): created by Stephane Maarek; last updated 12/2026; 23 sections, 276 lectures, 14h 23m total length; one full practice exam with explanations and 300+ downloadable PDF slides; paid. Ratings, learner counts and promotional prices are omitted from the card. Separate product from the Maarek/Singh practice-exam listing.',
  },
  {
    id: 'clf-c02-neal-davis-udemy-course',
    type: 'other',
    url: 'https://www.udemy.com/course/aws-certified-cloud-practitioner-training-course/',
    title: 'AWS Certified Cloud Practitioner (CLF-C02) Exam Training - Udemy',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16 via direct page fetcher (Playwright returned 403 Cloudflare): created by Neal Davis and Digital Cloud Training; live page says last updated 12/2026 and datePublished 2026-12-04; 19 sections, 202 lectures, 14h 54m total length; one 65-question timed practice test, 120 unique quiz questions, hands-on demonstrations; paid. No update-date caveat or rating copied to the card.',
  },
  {
    id: 'clf-c02-coursera-essentials',
    type: 'other',
    url: 'https://www.coursera.org/learn/aws-cloud-practitioner-essentials',
    title: 'AWS Cloud Practitioner Essentials - Coursera',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16 in browser: offered by Amazon Web Services; 13 modules; 4.8 rating and 2,100 reviews displayed at audit; page says content was recently updated; 4 weeks at 10 hours per week; instructors Rudy Chetty and Morgan Willis. Join for Free, Enroll now, paid certificate option, subscription trial prompt and financial aid are shown, so access is Freemium with conditions varying by route.',
  },
  {
    id: 'clf-c02-kodekloud-course',
    type: 'other',
    url: 'https://kodekloud.com/courses/aws-cloud-practitioner-clf-c02',
    title: 'AWS Certified Cloud Practitioner (CLF-C02) - KodeKloud',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16 in browser: page shows 8 modules, 105 lessons, 15.00 hours of video, course certificate, quizzes, demos and interactive exercises/labs; structured JSON-LD marks isAccessibleForFree false. Course CTAs point to KodeKloud pricing/subscribe; no free-trial offer was displayed on the course page, so the card uses Subscription. Card states optional labs do not make implementation an exam requirement.',
  },
  {
    id: 'clf-c02-kodekloud-coursera',
    type: 'other',
    url: 'https://www.coursera.org/learn/aws-cloud-practitioner-clf-c02',
    title: 'AWS Cloud Practitioner (CLF-C02) - Coursera (offered by KodeKloud)',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16 in browser: offered by KodeKloud; instructors Michael Forrester and Sanjeev; 7 modules and 8 assignments; about 2 weeks at 10 hours per week; videos, demos, quizzes and exercises; Join for Free, Enroll now, paid certificate, subscription trial prompt and financial aid shown. Distinct Coursera platform edition and access route from the KodeKloud subscription course.',
  },
  {
    id: 'clf-c02-pluralsight-path',
    type: 'other',
    url: 'https://www.pluralsight.com/paths/aws-certified-cloud-practitioner-clf-c02',
    title: 'AWS Certified Cloud Practitioner (CLF-C02) - Pluralsight path',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16 in browser: path covers the four CLF-C02 domains; 5 courses, 6 labs, 17h 44m and a practice exam. Course dates show four courses from March 2024 and one from April 2025; labs date from 2026. Access is through Pluralsight business/individual plans, so the card uses Subscription and notes that some lessons date from 2024.',
  },
  {
    id: 'clf-c02-tutorialsdojo-cheatsheets',
    type: 'other',
    url: 'https://tutorialsdojo.com/aws-cheat-sheets-overview/',
    title: 'AWS Cheat Sheets – Overview - Tutorials Dojo',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16 in browser: AWS Overview cheat-sheet page covering global infrastructure, pricing, design principles, disaster recovery, Well-Architected Framework, AWS CAF, support plans and shared responsibility. Linked from the CLF-C02 sample-questions page as AWS Overview Cheat Sheets; retained as a free revision reference rather than a course.',
  },
  {
    id: 'clf-c02-dct-cheatsheets',
    type: 'other',
    url: 'https://digitalcloud.training/category/aws-cheat-sheets/aws-cloud-practitioner/',
    title: 'AWS Cloud Practitioner | Cheat Sheets - Digital Cloud Training',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16 in browser: page states it is a collection of cheat sheets relevant to the AWS Cloud Practitioner and AWS Certified Cloud Practitioner, covering analytics, monitoring/logging, CDN/DNS, cloud concepts, storage, security, networking, IAM, global infrastructure, databases, compute, billing/pricing, support and architecture. Free revision reference.',
  },
  {
    id: 'clf-c02-tutorialsdojo-practice-exams',
    type: 'other',
    url: 'https://portal.tutorialsdojo.com/courses/aws-certified-cloud-practitioner-practice-exams/',
    title: 'AWS Certified Cloud Practitioner Practice Exams CLF-C02 2026 - Tutorials Dojo',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16 in browser: paid direct course; course includes 1 randomized test, 7 timed-mode, 7 review-mode, 4 section-based tests, 19 quizzes, interactive flashcards and unlimited access for 1 year; explanations and references; updated to CLF-C02. Promotional price, sale countdown and rating/review counts are omitted from the card.',
  },
  {
    id: 'clf-c02-tutorialsdojo-sample-questions',
    type: 'other',
    url: 'https://tutorialsdojo.com/aws-certified-cloud-practitioner-clf-c02-sample-exam-questions/',
    title: 'AWS Certified Cloud Practitioner CLF-C02 Sample Exam Questions - Tutorials Dojo',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16 in browser: 10 free CLF-C02 sample questions, last updated 2026-04-23; opening an answer shows an explanation and reference links to official AWS documentation. Page directs readers to the separate paid Tutorials Dojo practice-exam course for more questions. Free and separate from the paid bank.',
  },
  {
    id: 'clf-c02-maarek-singh-practice-exams',
    type: 'other',
    url: 'https://www.udemy.com/course/practice-exams-aws-certified-cloud-practitioner/',
    title: '6 Practice Exams | AWS Certified Cloud Practitioner CLF-C02 - Udemy',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16 via direct page fetcher (Playwright returned 403 Cloudflare): created by Stephane Maarek and Abhishek Singh; last updated 11/2026; 390 questions across six 65-question practice tests with detailed explanations; paid Udemy. Rating and review figures are omitted. Separate listing from the Maarek video course.',
  },
  {
    id: 'clf-c02-exampro-practice',
    type: 'other',
    url: 'https://www.exampro.co/clf-c02',
    title: 'ExamPro AWS Certified Cloud Practitioner Practice Exams - ExamPro',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16 in browser: product page titled AWS Certified Cloud Practitioner (CLF-C02) states the course includes six practice exams, 235 flashcards, 265 lectures, 14 hours of video, follow-alongs and one year of access. Offers a free practice exam and free video previews alongside paid course and subscription options. Exact free-exam question count is not stated, so the card claims free practice access only. Separate from the freeCodeCamp video.',
  },
  {
    id: 'clf-c02-neal-davis-practice-exams',
    type: 'other',
    url: 'https://www.udemy.com/course/aws-certified-cloud-practitioner-practice-exams-c/',
    title: 'AWS Certified Cloud Practitioner Practice Exams CLF-C02 - Udemy',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16 via direct page fetcher (Playwright returned 403 Cloudflare): standalone practice-exam product from Neal Davis / Digital Cloud Training, separate from his video course; last updated 11/2026; six timed tests (listing shows 65+64+65+65+65+65 = 389 questions while the description says 390); detailed explanations, reference links, randomized questions; paid. Card reports six timed tests without repeating the conflicting total.',
  },
  {
    id: 'clf-c02-skillbuilder-cloud-quest',
    type: 'aws-official',
    url: 'https://skillbuilder.aws/learn/FU5WCYVGKY/aws-cloud-quest-cloud-practitioner/JF9TKU68GT',
    title: 'AWS Cloud Quest: Cloud Practitioner - AWS Skill Builder',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16 in browser: 12 hours, Access Free, last updated 2024-06-05; description states 12 FREE hands-on assignments, role-based gamified learning with virtual customers, instructional videos, architecture diagrams, quizzes and live-environment solution building. The page did not verify a Credly badge or completion credential, so no badge claim is published.',
  },
  {
    id: 'clf-c02-skillbuilder-escape-room',
    type: 'aws-official',
    url: 'https://skillbuilder.aws/learn/5GRU5D1264/aws-escape-room-exam-prep-for-aws-certified-cloud-practitioner-clfc02/GR8M397UAU',
    title: 'AWS Escape Room: Exam Prep for AWS Certified Cloud Practitioner (CLF-C02) with Free Demo - AWS Skill Builder',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16 in browser: Access Subscription Needed; live title includes with Free Demo and description identifies the free version as a sample/demo while full access requires a subscription. Overview duration shows 5 hours while the description calls the game 2 to 3 hours, so the card makes no duration claim. Covers CLF-C02 puzzles, exam-style questions and hands-on lab exercises; Freemium reflects the verified demo plus subscription distinction.',
  },
  // SOA-C03 preparation resources rechecked 2026-12-16. These records document
  // resource listings, access and provider caveats; official exam facts stay in exams.ts.
  {
    id: 'soa-skillbuilder-exam-prep-category',
    type: 'aws-official',
    url: 'https://skillbuilder.aws/category/exam-prep/cloudops-engineer-associate-SOA-C03',
    title: 'AWS Certified CloudOps Engineer - Associate (SOA-C03) - AWS Skill Builder exam-prep hub',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16 in browser: four-step preparation hub listing the 19h 40m, 20-activity Exam Prep Plan, free 40-minute Official Practice Question Set, subscription Official Pretest, optional 85h 10m advanced CloudOps Learning Plan (37 trainings, some subscription-gated) and subscription Official Practice Exam. Step 3 points to AWS SimuLearn and AWS Escape Room. No CloudOps-specific AWS Cloud Quest role was identified in the Skill Builder catalogue.',
  },
  {
    id: 'soa-skillbuilder-exam-prep-plan',
    type: 'aws-official',
    url: 'https://skillbuilder.aws/learning-plan/S427S3T7B5/exam-prep-plan-aws-certified-cloudops-engineer--associate-soac03--english/D46WYPBKRS',
    title: 'Exam Prep Plan: AWS Certified CloudOps Engineer - Associate (SOA-C03 - English)',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16 in browser: 19h 40m, 4 steps, 20 trainings, last updated 2026-01-09; sign in to enroll and some trainings require a subscription. Description states more than 135 exam-style questions, 60 flashcards, AWS SimuLearn activities and domain review courses. Outline includes Domain 1, 2, 4 and 5 AWS SimuLearn practice; no Domain 3 SimuLearn item is listed.',
  },
  {
    id: 'soa-skillbuilder-question-set',
    type: 'aws-official',
    url: 'https://skillbuilder.aws/learn/P9D6ZEQPZD/official-practice-question-set-aws-certified--cloudops-engineer--associate-soac03--english/GSPTRV2VHG',
    title: 'Official Practice Question Set: AWS Certified CloudOps Engineer - Associate (SOA-C03 - English)',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16 in browser: 20 questions, 40 minutes, Access Free, last updated 2026-07-18; aligns with SOA-C03, detailed answer feedback with recommended resources, repeatable with questions reordered. Page explicitly distinguishes it from the full-length Official Pretest and Official Practice Exam.',
  },
  {
    id: 'soa-skillbuilder-pretest',
    type: 'aws-official',
    url: 'https://skillbuilder.aws/learn/MSQ77TVTZK/official-pretest-aws-certified--cloudops-engineer--associate-soac03--english/9UZZ6GYDKF',
    title: 'Official Pretest: AWS Certified CloudOps Engineer - Associate (SOA-C03 - English)',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16 in browser: 65 questions, 130-minute time limit, Access Subscription Needed, last updated 2026-07-22; same question count, allowed time and scaled scoring method as the certification exam, with pass/fail indication and answer feedback. Repeatable with the same questions reordered.',
  },
  {
    id: 'soa-skillbuilder-practice-exam',
    type: 'aws-official',
    url: 'https://skillbuilder.aws/learn/8Y614Q46CP/official-practice-exam-aws-certified--cloudops-engineer--associate-soac03--english/FWBYJ55585',
    title: 'Official Practice Exam: AWS Certified CloudOps Engineer - Associate (SOA-C03 - English)',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16 in browser: 65 questions, 130-minute time limit, Access Subscription Needed, last updated 2026-08-19; scaled scoring, pass/fail feedback, answer feedback and recommended resources; repeatable with questions reordered. Direct SOA-C03 URL verified live.',
  },
  {
    id: 'soa-skillbuilder-cloudops-learning-plan',
    type: 'aws-official',
    url: 'https://skillbuilder.aws/learning-plan/BZJS8K916/aws-cloudops-engineer-learning-plan-includes-labs/8ZFKBMAMFH',
    title: 'AWS CloudOps Engineer Learning Plan (includes labs) - AWS Skill Builder',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16 in browser: 85h 10m, 37 trainings, Advanced, last updated 2025-08-27; sign in to enroll and page states some trainings require a subscription. Covers installing, configuring, automating, monitoring, securing, maintaining and troubleshooting AWS systems; outline includes AWS Builder Labs and digital courses. Separate from the 19h 40m SOA-C03 four-step Exam Prep Plan.',
  },
  {
    id: 'soa-freecodecamp-video',
    type: 'other',
    url: 'https://www.youtube.com/watch?v=5JTBS09e7ew',
    title: 'AWS CloudOps Engineer Associate (SOA-C03) Certification Course – Pass the Exam! - freeCodeCamp.org',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16 in browser: title confirmed, channel freeCodeCamp.org, upload date 2025-09-29, lengthSeconds 240624; description credits Andrew Brown / ExamPro, links the free ExamPro SOA-C03 practice page and lists a full chapter outline. Free; no claim of later updates.',
  },
  {
    id: 'soa-tutorialsdojo-video-course',
    type: 'other',
    url: 'https://portal.tutorialsdojo.com/courses/aws-certified-cloudops-engineer-associate-video-course/',
    title: 'AWS Certified CloudOps Engineer Associate SOA-C03 [Video Course] - Tutorials Dojo',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16 in browser: updated SOA-C03 course by Jon Bonso; page lists 13.8+ hours video, 179 lessons, 1,000+ downloadable slides, one full 65-question practice exam, 10+ PlayCloud hands-on labs, interactive flashcards and unlimited access for 1 year; curriculum lists 17 quizzes. Paid direct; promotional pricing and ratings omitted.',
  },
  {
    id: 'soa-tutorialsdojo-study-guide-ebook',
    type: 'other',
    url: 'https://portal.tutorialsdojo.com/product/tutorials-dojo-study-guide-ebook-aws-certified-cloudops-engineer-associate/',
    title: 'Study Guide eBook - AWS Certified CloudOps Engineer Associate SOA-C03 - Tutorials Dojo',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16 in browser: 270+ pages; exam overview, exam-specific tips, recommended reading, concise AWS service discussion and comparisons of similar services. Paid direct; download link expires one year after purchase with up to three updated re-downloads during that year. Prices and ratings omitted.',
  },
  {
    id: 'soa-tutorialsdojo-practice-exams',
    type: 'other',
    url: 'https://portal.tutorialsdojo.com/product/aws-certified-cloudops-engineer-associate-practice-exams/',
    title: 'AWS Certified CloudOps Engineer Associate SOA-C03 Practice Exams 2026 - Tutorials Dojo',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16 in browser: product page and linked course curriculum show 1 randomized test, 6 timed-mode sets, 6 review-mode sets, 5 section-based tests, 18 quizzes, interactive flashcards, detailed explanations and reference links, unlimited access for 1 year. Listing overview says 330 questions while sets are 65 questions each; card omits a total question count. Paid direct; prices omitted.',
  },
  {
    id: 'soa-udemy-maarek-singh-practice-exams',
    type: 'other',
    url: 'https://www.udemy.com/course/practice-exams-aws-certified-cloudops-engineer/',
    title: 'Practice Exams: AWS Certified CloudOps Engineer Associate - Udemy',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16 via direct page fetch: created by Stephane Maarek and Abhishek Singh; last updated 11/2026; included content lists six 65-question practice tests (390 questions) with detailed explanations and explicit SOA-C03 naming. Description says four exams while included content shows six, so the card follows the six listed tests. Paid Udemy product separate from Maarek video course; ratings omitted.',
  },
  {
    id: 'soa-digital-cloud-training-video-course',
    type: 'other',
    url: 'https://learn.digitalcloud.training/course/aws-certified-cloudops-engineer-associate-video-course',
    title: 'AWS Certified CloudOps Engineer Associate Training Course - Digital Cloud Training',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16 in browser: portal lists Duration 14 hours (landing page says 12 hours on-demand), guided hands-on exercises, architecture diagrams, exam scenarios and downloadable materials; outline covers all five SOA-C03 domains plus cost/performance and exam scenarios. Free account previews free lessons; full library requires monthly/yearly subscription. Card omits the conflicting hour figure and 21-day study-plan claim.',
  },
  {
    id: 'soa-digital-cloud-training-landing-page',
    type: 'other',
    url: 'https://digitalcloud.training/aws-certified-cloudops-engineer-associate/',
    title: 'AWS Certified CloudOps Engineer Associate Exam Training - Digital Cloud Training',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16 in browser: marketing page incorrectly says SOA-C03 has 50 multiple choice questions and 3 exam labs, lasts 180 minutes and groups the blueprint into "six domains" while listing five. These claims contradict AWS and are not reproduced. Also links to the direct video and practice-exam courses on learn.digitalcloud.training. Provider landing-page misinformation is recorded, not used as exam fact.',
  },
  {
    id: 'soa-digital-cloud-training-practice-exams',
    type: 'other',
    url: 'https://learn.digitalcloud.training/course/aws-certified-cloudops-engineer-associate-practice-exams',
    title: 'AWS Certified CloudOps Engineer Associate Practice Exams - Digital Cloud Training',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16 in browser: description lists Exam Mode 4 sets (65 questions, 130 minutes, provider pass mark 72%), Training Mode, Knowledge Review by topic and a 65-question randomized Final Exam Simulator. Curriculum lists Exam 1-5 while description says four sets, and page shows 260 questions; card avoids disputed totals. Free account offers sample practice questions; full access requires subscription. No lab/180-minute claims repeated.',
  },
  {
    id: 'soa-pluralsight-path',
    type: 'other',
    url: 'https://www.pluralsight.com/paths/aws-certified-cloudops-engineer-associate-soa-c03',
    title: 'AWS Certified CloudOps Engineer - Associate (SOA-C03) - Pluralsight path',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16 in browser: 5 courses (one per SOA-C03 domain, dated Dec 2025-Apr 2026), 4 labs (Mar-Jun 2026), 16h 32m total and a practice exam. Access via business or individual plans; card uses Subscription and labels it optional, not required for the exam.',
  },
  {
    id: 'soa-qa-assessment',
    type: 'other',
    url: 'https://platform.qa.com/exam/landing/43943/',
    title: 'Cert Prep: Certified CloudOps Engineer - Associate for AWS (SOA-C03) | QA Learning Platform',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16 in browser: timed assessment of up to 2 hours 10 minutes with domain-level feedback; page displays QA required scores (overall 72%, domain bars 35% and NR) which are provider thresholds, not AWS passing score. Available through QA subscription/trial routes; card uses Subscription and keeps it optional.',
  },
  {
    id: 'soa-simulearn-domain-1',
    type: 'aws-official',
    url: 'https://skillbuilder.aws/learn/JD3Z1RC4EG/domain-1-practice-aws-simulearn--aws-certified-cloudops-engineer--associate-soac03--english/5PYAEDPUHA',
    title: 'Domain 1 Practice: AWS SimuLearn - AWS Certified CloudOps Engineer - Associate (SOA-C03 - English)',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16 in browser: AWS SimuLearn, 1 hour, Access Subscription Needed, last updated 2025-09-06; aligns with Domain 1 and covers CloudWatch agent, metric filters, alarms, SNS notifications and EventBridge rules in a guided live-console lab.',
  },
  {
    id: 'soa-simulearn-domain-2',
    type: 'aws-official',
    url: 'https://skillbuilder.aws/learn/UU3KVH4K66/domain-2-practice-aws-simulearn--aws-certified-cloudops-engineer--associate-soac03--english/4HFWE691JH',
    title: 'Domain 2 Practice: AWS SimuLearn - AWS Certified CloudOps Engineer - Associate (SOA-C03 - English)',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16 in browser: AWS SimuLearn, 1 hour, Access Subscription Needed, last updated 2025-09-06; aligns with Domain 2 and covers Application Load Balancer, Auto Scaling group, CloudFront distribution and web-app deployment in a guided live-console lab.',
  },
  {
    id: 'soa-simulearn-domain-4',
    type: 'aws-official',
    url: 'https://skillbuilder.aws/learn/HZQE5KZA4Q/domain-4-practice-aws-simulearn--aws-certified-cloudops-engineer--associate-soac03--english/47U1CSG5TF',
    title: 'Domain 4 Practice: AWS SimuLearn - AWS Certified CloudOps Engineer - Associate (SOA-C03 - English)',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16 in browser: AWS SimuLearn, 1 hour, Access Subscription Needed, last updated 2025-10-14; aligns with Domain 4 and covers KMS customer managed keys, S3 encryption, AWS Config compliance and Systems Manager Automation remediation.',
  },
  {
    id: 'soa-simulearn-domain-5',
    type: 'aws-official',
    url: 'https://skillbuilder.aws/learn/3UFP4GBABD/domain-5-practice-aws-simulearn--aws-certified-cloudops-engineer--associate-soac03--english/P7Q58HDWW8',
    title: 'Domain 5 Practice: AWS SimuLearn - AWS Certified CloudOps Engineer - Associate (SOA-C03 - English)',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16 in browser: AWS SimuLearn, 1 hour, Access Subscription Needed, last updated 2025-09-06; aligns with Domain 5 and covers VPC networking, internet connectivity and routing, EC2 deployment and Transit Gateway in a guided live-console lab.',
  },
  {
    id: 'soa-builder-lab-cloudwatch-logs-insights',
    type: 'aws-official',
    url: 'https://skillbuilder.aws/learn/UKDQEXHW73/collecting-and-analyzing-logs-with-amazon-cloudwatch-logs-insights/CWM44FRTBU',
    title: 'Collecting and Analyzing Logs with Amazon CloudWatch Logs Insights - AWS Skill Builder',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16 in browser: AWS Builder Lab, 1h 30m, Intermediate, Access Subscription Needed, last updated 2024-06-05; covers CloudWatch Agent via Systems Manager, web/server logs, VPC Flow Logs, RDS logs and Logs Insights queries.',
  },
  {
    id: 'soa-builder-lab-iac',
    type: 'aws-official',
    url: 'https://skillbuilder.aws/learn/1YPZSDD36E/deploying-and-managing-infrastructure-as-code/HP5FC2TS8K',
    title: 'Deploying and managing Infrastructure as Code - AWS Skill Builder',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16 in browser: AWS Builder Lab, 1 hour, Advanced, Access Subscription Needed, last updated 2025-08-23; covers updating a CloudFormation template with Application Composer, resource groups and tags, and CloudFormation drift detection.',
  },
  {
    id: 'soa-builder-lab-vpc-logging',
    type: 'aws-official',
    url: 'https://skillbuilder.aws/learn/Q1P2AS81XZ/vpc-logging-and-troubleshooting/4QEJ7FMTKS',
    title: 'VPC Logging and Troubleshooting - AWS Skill Builder',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16 in browser: AWS Builder Lab, 2 hours, Intermediate, Access Subscription Needed, last updated 2025-08-23; covers VPC Flow Logs, CloudWatch and VPC Reachability Analyzer for network monitoring and troubleshooting.',
  },
  {
    id: 'soa-maarek-video-candidate',
    type: 'other',
    url: 'https://www.udemy.com/course/aws-certified-cloudops-engineer-associate/',
    title: 'Supplied Stéphane Maarek video-course candidate URL - Udemy',
    accessedAt: '2026-12-16',
    notes:
      'Held pending verification. Checked 2026-12-16 via direct page fetch: supplied URL resolves to "[Español] AWS Certified CloudOps Engineer Associate (2027)" created by Joan Amengual, not Stéphane Maarek; 22h 19m; learning outcomes retain SysOps wording. Do not publish under Maarek name.',
  },
  {
    id: 'soa-kodekloud-candidate',
    type: 'other',
    url: 'https://kodekloud.com/courses/aws-certified-sysops-administrator-associate',
    title: 'AWS Certified CloudOps Engineer - Associate Course - KodeKloud',
    accessedAt: '2026-12-16',
    notes:
      'Held pending availability. Checked 2026-12-16 in browser: page shows Subscribe Now and a curriculum, but hidden page HTML still contains "Fill this form to get a notification when course is released." Ordinary learner enrolment and release status not independently confirmed; keep out of published list.',
  },
  {
    id: 'soa-exampro-candidate',
    type: 'other',
    url: 'https://www.exampro.co/soa-c03',
    title: 'AWS CloudOps Engineer Associate (SOA-C03) - ExamPro',
    accessedAt: '2026-12-16',
    notes:
      'Held pending verification. Checked 2026-12-16 in browser: page shows SOA-C03 course with 3 practice exams, free practice exam and free videos, paid course/subscription options and SOA-C03 outline; public page does not show a last-update date or product-specific answer-explanation details, and the free practice exam was not entered. Keep out until all required verification fields are confirmed.',
  },
  // DEA-C01 preparation resources verified 2026-12-16. These records document
  // resource listings, access and provider caveats; official exam facts stay in exams.ts.
  {
    id: 'dea-skillbuilder-exam-prep-hub',
    type: 'aws-official',
    url: 'https://skillbuilder.aws/exam-prep/data-engineer-associate',
    title: 'Exam Prep: AWS Certified Data Engineer - Associate (DEA-C01) - AWS Skill Builder',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16 in browser: the supplied /exam-prep/data-engineer-associate URL resolves to the official DEA-C01 exam-prep category hub. It presents four preparation steps: Get to Know the Exam, Refresh AWS Knowledge and Skills, Review and Practice, and Assess Readiness. Lists the 17h 15m Exam Prep Plan, free 40-minute Official Practice Question Set, subscription-gated Official Pretest and Official Practice Exam, 20h 20m Data Engineering on AWS Learning Plans (includes labs) and domain reviews.',
  },
  {
    id: 'dea-skillbuilder-exam-prep-plan',
    type: 'aws-official',
    url: 'https://skillbuilder.aws/learning-plan/QYZWVSMX4B/exam-prep-plan-aws-certified-data-engineer--associate-deac01--english/YTMBK7R698',
    title: 'Exam Prep Plan: AWS Certified Data Engineer - Associate (DEA-C01 - English) - AWS Skill Builder',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16 in browser: Learning plan, 17 hours 15 minutes, 4.5 (34 reviews), English; sign up or sign in to enroll. Page states some trainings in this learning plan require a subscription. Reached from the official DEA-C01 exam-prep hub four-step plan; the hub lists it as Fundamental.',
  },
  {
    id: 'dea-skillbuilder-question-set',
    type: 'aws-official',
    url: 'https://skillbuilder.aws/learn/2JS5H1Z9KP/official-practice-question-set-aws-certified-data-engineer--associate-deac01--english/VX268Y5VBA',
    title: 'Official Practice Question Set: AWS Certified Data Engineer - Associate (DEA-C01 - English) - AWS Skill Builder',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16 in browser: 20 questions, 40 minutes, Access Free, last updated 2026-07-16. Description states 20 AWS-developed questions aligned with the DEA-C01 version and exam guide, detailed feedback for answer choices and recommended resources, repeatable with the same questions in a different order. Page directs candidates to the Official Pretest or Official Practice Exam for an exam-length assessment. Sign in to enroll.',
  },
  {
    id: 'dea-skillbuilder-pretest',
    type: 'aws-official',
    url: 'https://skillbuilder.aws/learn/R7AVJWGUQA/official-pretest-aws-certified-data-engineer--associate-deac01--english/PAS8QTU6NU',
    title: 'Official Pretest: AWS Certified Data Engineer - Associate (DEA-C01 - English) - AWS Skill Builder',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16 in browser: listing duration 2h 30m, Access Subscription Needed, last updated 2026-07-16; page shows Skill Builder subscription plans at USD 29/month or USD 449/year. Description states 65 questions and a 130-minute time limit, aligned with DEA-C01, same question style and rigor, allowed time and scaled scoring method as the exam, pass/fail indication, answer-choice feedback with recommended resources and repeatable attempts in a new order; objectives include assessing current knowledge and identifying knowledge gaps.',
  },
  {
    id: 'dea-skillbuilder-practice-exam',
    type: 'aws-official',
    url: 'https://skillbuilder.aws/learn/ZY6M72CRN3/official-practice-exam-aws-certified-data-engineer--associate-deac01--english/Q3TY1CAAX8',
    title: 'Official Practice Exam: AWS Certified Data Engineer - Associate (DEA-C01 - English) - AWS Skill Builder',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16 in browser: listing duration 2h 30m, Access Subscription Needed, last updated 2026-07-16; page shows Skill Builder subscription plans at USD 29/month or USD 449/year. Description states 65 questions and a 130-minute time limit, aligned with DEA-C01, same question style and rigor, allowed time and scaled scoring method as the exam, pass/fail result, answer feedback with recommended resources and repeatable attempts in a new order. Direct DEA-C01 URL verified live.',
  },
  {
    id: 'dea-skillbuilder-data-engineering-learning-plan',
    type: 'aws-official',
    url: 'https://skillbuilder.aws/learning-plan/FYGBWGX6QJ/data-engineering-on-aws-learning-plans-includes-labs/7UPVWWCC45',
    title: 'Data Engineering on AWS Learning Plans (includes labs) - AWS Skill Builder',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16 in browser: Learning plan, 20 hours 20 minutes, 5 trainings, Intermediate, last updated 2024-08-03; sign up or sign in to enroll. Page states some trainings in this learning plan require a subscription. Description covers videos, interactive elements, knowledge checks, hands-on labs within courses, implementing data pipelines, monitoring and troubleshooting, and cost and performance optimisation. Separate from the 17h 15m four-step DEA-C01 Exam Prep Plan; total duration is for the complete plan, not continuous lab time.',
  },
  {
    id: 'dea-skillbuilder-fundamentals-analytics-part-1',
    type: 'aws-official',
    url: 'https://skillbuilder.aws/learn/UBHK3M9YGK/fundamentals-of-analytics-on-aws--part-1/6W9DN7W5JG',
    title: 'Fundamentals of Analytics on AWS - Part 1 - AWS Skill Builder',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16 in browser: Digital course, 2 hours, Access Free, Fundamental, last updated 2026-09-18; sign up or sign in to enroll. Description covers analytics types and challenges, the 5 Vs of big data, ML on AWS, data storage, transport, processing, structures, ETL and ELT and business intelligence tools mapped to AWS services; includes lessons, videos, scenarios and knowledge checks.',
  },
  {
    id: 'dea-skillbuilder-fundamentals-analytics-part-2',
    type: 'aws-official',
    url: 'https://skillbuilder.aws/learn/3CYAKC9X7J/fundamentals-of-analytics-on-aws--part-2/PSWJMV61JC',
    title: 'Fundamentals of Analytics on AWS - Part 2 - AWS Skill Builder',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16 in browser: Digital course marked UPDATED, 1 hour 30 minutes, Access Free, Fundamental, last updated 2026-11-20; sign up or sign in to enroll. Description covers data lakes, AWS Lake Formation, data warehousing, modern data architecture, data mesh and common use cases on AWS; includes lessons, videos, scenarios and knowledge checks.',
  },
  {
    id: 'dea-skillbuilder-cloud-quest-data-analytics',
    type: 'aws-official',
    url: 'https://skillbuilder.aws/learn/ZZHVPSPF2S/aws-cloud-quest-data-analytics/YZYQPHY2VZ',
    title: 'AWS Cloud Quest: Data Analytics - AWS Skill Builder',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16 in browser: AWS Cloud Quest, 23 hours, Access Subscription Needed, Intermediate, last updated 2024-06-05; page shows Skill Builder subscription plans at USD 29/month or USD 449/year. Description states 23 hands-on assignments available with a subscription, role-based data analytics specialist scenarios, virtual customers, instructional videos, architecture diagrams, knowledge quizzes and tournament mode, covering data lakes, warehousing, streaming ingestion, big data analytics and business intelligence. No independently awarded badge or credential was confirmed on the listing.',
  },
  {
    id: 'dea-data-analytics-lens',
    type: 'aws-official',
    url: 'https://docs.aws.amazon.com/wellarchitected/latest/analytics-lens/analytics-lens.html',
    title: 'Data Analytics Lens - AWS Well-Architected Framework',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16: official AWS Well-Architected Data Analytics Lens, publication date 2023-12-22, available in the Well-Architected Tool Lens Catalog. Provides AWS best practices for designing and operating analytics workloads. Reference documentation only; not every section is an explicit DEA-C01 objective.',
  },
  {
    id: 'dea-workshop-immersion-day',
    type: 'aws-official',
    url: 'https://catalog.us-east-1.prod.workshops.aws/workshops/976050cc-0606-4b23-b49f-ca7b8ac4b153/en-US',
    title: 'Data Engineering Immersion Day - AWS Workshop Studio',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16 in browser: AWS Workshop Studio Data Engineering Immersion Day. Intro describes hands-on labs for ingestion, exploration and consumption of data in a data lake using Kinesis, DMS, Glue, Athena and QuickSight. Current linked version lists labs on Managed Service for Apache Flink, streaming ETL with Glue, Kinesis, MSK, DMS ingestion, Glue transformation and Hudi, Athena and QuickSight, Athena and SageMaker optional, Lake Formation with Hudi, Iceberg and Delta tables, and Glue DataBrew. Setup page describes bring-your-own-account with an administrator IAM user provisioning resources in the learner account; cleanup page says to dispose of the created environment to save cost. Redshift Spectrum was not listed in the current linked version, so it is not claimed on the card.',
  },
  {
    id: 'dea-tutorialsdojo-video-course',
    type: 'other',
    url: 'https://portal.tutorialsdojo.com/courses/aws-certified-data-engineer-associate-dea-c01-video-course/',
    title: 'AWS Certified Data Engineer - Associate DEA-C01 Video Course 2026 - Tutorials Dojo',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16 in browser: video course by Jon Bonso, Luisa Estaquio, Gaile Espinosa and Jodi Gabano; 16+ hours of video content, 193 lessons, 1 full 65-question practice exam, 10+ PlayCloud hands-on labs, course certificate and unlimited access for 1 year. Curriculum includes DEA-C01 exam overview, domain and service sections, quizzes, hands-on labs, exam labs, full practice test and flashcards. Listing copy in one paragraph references mastering the MLA-C01 exam objectives, a provider copy error; current-guide compatibility of every lesson was not independently audited. Promotional pricing, countdown and ratings omitted.',
  },
  {
    id: 'dea-tutorialsdojo-practice-exams',
    type: 'other',
    url: 'https://portal.tutorialsdojo.com/courses/aws-certified-data-engineer-associate-practice-exam-dea-c01/',
    title: 'AWS Certified Data Engineer Associate DEA-C01 Practice Exam 2026 - Tutorials Dojo',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16 in browser: paid direct practice-exam course; listing overview shows 1 randomized test (65 questions drawn from the bank), 4 timed-mode sets, 4 review-mode sets, 4 section-based sets, 13 quizzes overall, interactive flashcards, detailed explanations and reference links, and unlimited access for 1 year. The mode sets reuse the same question bank and no unique-question total is claimed. Promotional pricing and ratings omitted.',
  },
  {
    id: 'dea-tutorialsdojo-free-sampler',
    type: 'other',
    url: 'https://portal.tutorialsdojo.com/courses/free-aws-certified-data-engineer-associate-practice-exam-sampler/',
    title: 'FREE AWS Certified Data Engineer Associate Practice Exam - Sampler - Tutorials Dojo',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16 in browser: Price FREE; 20 free practice questions in timed and review modes with detailed explanations and bonus flashcards; listing shows 4 lessons, 2 topics and 2 quizzes. Sampler only; the full practice-exam bank is a separate paid course. Ratings section showed no reviews at retrieval.',
  },
  {
    id: 'dea-tutorialsdojo-study-guide-ebook',
    type: 'other',
    url: 'https://portal.tutorialsdojo.com/product/study-guide-ebook-aws-certified-data-engineer-associate-dea-c01/',
    title: 'Study Guide eBook - AWS Certified Data Engineer Associate DEA-C01 - Tutorials Dojo',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16 in browser: paid direct eBook with 500+ pages of cheat sheets, study guides, exam tips, sample questions and DEA-C01 resources; FAQ states the download link expires one year after purchase, downloaded content is retained and up to three updated re-downloads are allowed within that year. The public page does not state an edition or update date, so guide-version currency against DEA-C01 v1.2 is not confirmed. Prices omitted.',
  },
  {
    id: 'dea-digital-cloud-training-video-course',
    type: 'other',
    url: 'https://learn.digitalcloud.training/course/aws-certified-data-engineer-associate-video-course',
    title: 'AWS Certified Data Engineer Associate Video Course - Digital Cloud Training',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16 in browser: portal lists Video 12.5 hours and Access Subscription; combines theory with guided practical exercises backed by diagrams and references; covers all four DEA-C01 domains; curriculum includes free video lessons, hands-on practice, course slides download, course code download and challenge labs. Landing page links this direct course and states more than 12 hours of video. Promotional prices and ratings omitted.',
  },
  {
    id: 'dea-digital-cloud-training-practice-exams',
    type: 'other',
    url: 'https://learn.digitalcloud.training/course/aws-certified-data-engineer-associate-practice-exams',
    title: 'AWS Certified Data Engineer Associate Practice Exam - Digital Cloud Training',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16 in browser: portal lists Access Subscription and practice questions in four formats: Exam Mode with 6 sets of 25 questions each (50-minute limit, provider pass mark 72%), Training Mode with answers and explanations, Knowledge Review by domain (32, 56, 29 and 33 questions) and a Final Exam Simulator of 65 questions drawn randomly from the pool with a 130-minute limit and 72% provider pass mark. A separate 20-question free practice exam is linked. The six 25-question sets are shorter than the full exam; the 65-question simulator is the only full-length simulator.',
  },
  {
    id: 'dea-digital-cloud-training-hub',
    type: 'other',
    url: 'https://digitalcloud.training/aws-certified-data-engineer-associate/',
    title: 'AWS Certified Data Engineer Associate - Digital Cloud Training',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16: provider landing page for DEA-C01 with links to the direct video course and direct practice-exam course on learn.digitalcloud.training. Describes monthly or yearly subscription plans for the training library and advertises current DEA-C01 coverage. Promotional prices and provider exam statistics on the landing page were compared with the official page; only official AWS exam facts are used on the wiki.',
  },
  {
    id: 'dea-pluralsight-path',
    type: 'other',
    url: 'https://www.pluralsight.com/paths/aws-certified-data-engineer-associate-dea-c01',
    title: 'AWS Certified Data Engineer - Associate (DEA-C01) - Pluralsight path',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16 in browser: 6 courses, 1 lab, 16h 36m total and an included practice exam; covers the four DEA-C01 domains. Five courses are dated May to July 2024 and the Glue and Athena lab is dated May 2026. Page says access is through Pluralsight business plans; treated as an optional corporate-training alternative whose constituent courses need a current-guide audit.',
  },
  {
    id: 'dea-qa-path',
    type: 'other',
    url: 'https://platform.qa.com/learning-paths/aws-certified-data-engineer-associate-dea-c01-certification-preparation-for-aws-1-12529/',
    title: 'AWS Certified Data Engineer - Associate (DEA-C01) Certification Preparation for AWS - QA Learning Platform',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16 in browser: QA learning path, Intermediate, listed duration up to 55 hours 51 minutes, 33 steps with 11 lessons, 21 hands-on labs and 1 exam; content includes DEA-C01 course introduction, compute, storage and database lessons and hands-on AWS labs. Page offers pricing plans, login and a free trial; treated as subscription access. No last-updated date was stated on the public page.',
  },
  {
    id: 'dea-udemy-maarek-frank-kane-course',
    type: 'other',
    url: 'https://www.udemy.com/course/aws-data-engineer/',
    title: 'AWS Certified Data Engineer Associate 2027 - Hands On! - Udemy',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16 via direct page fetch: created by Frank Kane and Stephane Maarek; last updated 12/2026 and datePublished 2026-12-06; 17 sections, 317 lectures, 23h 59m total length; description states exercises and two full-length practice exams, with a listing note that it was updated for version 1.1 of the exam (2026) and adds a practice exam. Coverage includes AWS Glue, Amazon Redshift, Athena, Kinesis, EMR, Lambda and governance; course materials, slides and exercise downloads are referenced at sundog-education.com/aws-data-engineer. Promotional price, ratings and learner counts omitted.',
  },
  {
    id: 'dea-udemy-maarek-singh-practice-exams',
    type: 'other',
    url: 'https://www.udemy.com/course/practice-exams-aws-certified-data-engineer-associate-r/',
    title: 'Practice Exams | AWS Certified Data Engineer - Associate - Udemy',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16 via direct page fetch of the canonical Udemy listing: created by Stephane Maarek and Abhishek Singh; last updated 12/2026 and datePublished 2026-12-14; included content lists six practice tests of 65 questions each, 390 questions total, with detailed explanations. Description states updated December 2026 for DEA-C01 exam guide v1.1 with about 130 new or rewritten questions for topics such as Amazon Bedrock, vector indexes, Apache Iceberg, S3 Tables and SageMaker Unified Studio. This resolves the earlier indexed conflict between 260 questions (four tests) and 390 questions (six tests) in favour of the live canonical listing; the current guide is v1.2. Paid Udemy product; separate from the Maarek and Kane video course and not endorsed by AWS. Ratings omitted.',
  },
  {
    id: 'dea-kodekloud-practice-test',
    type: 'other',
    url: 'https://kodekloud.com/practice-test/aws-certified-data-engineer-associate-dea-c01',
    title: 'AWS Certified Data Engineer - Associate (DEA-C01) Exam Practice Questions by KodeKloud',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16 in browser: page title identifies the DEA-C01 practice test; offers 25 multiple-choice practice questions across all four DEA-C01 domains, including command-output scenarios, with answer explanations; browser-based with Start Free Practice and No Credit Card Required shown; no subscription prompt was required to start. Diagnostic sampler, not a full-length exam.',
  },
  // DVA-C03 preparation resources verified 2026-12-16. These records document
  // resource listings, access and provider caveats; official exam facts stay in exams.ts.
  {
    id: 'dva-skillbuilder-exam-prep-hub',
    type: 'aws-official',
    url: 'https://skillbuilder.aws/category/exam-prep/developer-associate-DVA-C03',
    title: 'AWS Certified Developer - Associate (DVA-C03) exam preparation hub - AWS Skill Builder',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16 in browser: four preparation steps. Option 1 lists the 16-training, 16h 30m Exam Prep Plan. Step 1 lists the free 1-hour Official Practice Question Set. Step 2 lists the 18-training, 22h 15m AWS Developer Learning Plan. Step 3 lists 13 activities including Exam Prep Overview, four Domain Review courses, Domain Practice courses, AWS SimuLearn and Exam Prep Summary. Step 4 lists the subscription Official Practice Exam and Exam Prep Summary; no separate DVA-C03 Official Pretest is listed.',
  },
  {
    id: 'dva-skillbuilder-question-set',
    type: 'aws-official',
    url: 'https://skillbuilder.aws/learn/4WRYWST71V/official-practice-question-set-aws-certified-developerassociate-dvac03--english/2KZERPHP4Y',
    title: 'Official Practice Question Set: AWS Certified Developer-Associate (DVA-C03 - English) - AWS Skill Builder',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16 in browser: 20 questions, listed duration 1 hour, Access Free, last updated 2026-10-24. Description states 20 AWS-developed questions aligned with the DVA-C03 version and exam guide, detailed feedback for answer choices with recommended resources, and repeatable attempts with the same questions in a different order. Sign in to enroll; part of the four-step Exam Prep Plan.',
  },
  {
    id: 'dva-skillbuilder-practice-exam',
    type: 'aws-official',
    url: 'https://skillbuilder.aws/learn/M4DPUE6UFT/official-practice-exam-aws-certified-developerassociate-dvac03--english/AFA7H6BRDK',
    title: 'Official Practice Exam: AWS Certified Developer-Associate (DVA-C03 - English) - AWS Skill Builder',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16 in browser: listing duration 2h 10m, Access Subscription Needed, last updated October 2026; page shows Skill Builder subscription plans at USD 29/month or USD 449/year. Description states 65 questions and a 130-minute time limit, aligned with DVA-C03, same question style, allowed time and scaled scoring method as the exam, pass/fail indication, answer feedback with recommended resources and repeatable attempts in a new order. Direct DVA-C03 URL verified live.',
  },
  {
    id: 'dva-skillbuilder-developer-learning-plan',
    type: 'aws-official',
    url: 'https://skillbuilder.aws/learning-plan/8ZTS6X8W2U/aws-developer-learning-plan/SRZMS3NVWC',
    title: 'AWS Developer Learning Plan - AWS Skill Builder',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16 in browser: learning plan, 22 hours 15 minutes, 18 trainings, Intermediate, last updated 2026-04-16; sign up or sign in to enroll; page states some trainings require a subscription. Description covers six phases from Foundation through API development, complexity, compute, security, infrastructure and deployment, and operations, using an evolving online store API; services include Lambda, API Gateway, DynamoDB, S3, ElastiCache, SQS, SNS, Kinesis, EventBridge, ECS, Fargate, EC2, CDK, CloudFormation, CodePipeline and CloudWatch. Separate from the 16h 30m four-step Exam Prep Plan; total duration covers the full plan, not continuous lab time.',
  },
  {
    id: 'dva-serverless-applications-lens',
    type: 'aws-official',
    url: 'https://docs.aws.amazon.com/wellarchitected/latest/serverless-applications-lens/welcome.html',
    title: 'Serverless Applications Lens - AWS Well-Architected Framework',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16: official AWS Well-Architected Serverless Applications Lens, publication date 2022-07-14. Covers serverless workload design, deployment and architecture best practices. Reference documentation only; not a DVA-C03 course and not every section is an explicit exam objective.',
  },
  {
    id: 'dva-udemy-maarek-course',
    type: 'other',
    url: 'https://www.udemy.com/course/aws-certified-developer-associate-dva-c01/',
    title: 'Ultimate AWS Certified Developer Associate 2027 DVA-C03 - Udemy',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16 via direct page fetch: supplied slug resolves to the current DVA-C03 product; created by Stephane Maarek; last updated 12/2026; 36 sections, 431 lectures, 29h 44m total length; listing advertises one included full practice exam, 700+ downloadable slides (description also says 800+ slides), hands-on AWS development labs, Amazon Bedrock, Guardrails and AgentCore, and Kiro AI-assisted development. The first lecture description still references preparing for DVA-C02. Promotional price, ratings and learner counts omitted.',
  },
  {
    id: 'dva-tutorialsdojo-study-path',
    type: 'other',
    url: 'https://tutorialsdojo.com/aws-certified-developer-associate-dva-c03-study-path/',
    title: 'AWS Certified Developer - Associate DVA-C03 Study Path - Tutorials Dojo',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16 in browser: free DVA-C03 study path covering exam domains and weights, DVA-C02 to DVA-C03 changes, AI-assisted coding, AI service integration and AI security, testing and deployment changes, and troubleshooting and optimisation; includes study materials and whitepapers. Third-party guide, not a video course. Its exam-detail table contains errors: it says 10 unscored questions instead of 15 and says registration opened 2026-12-01 instead of 2026-10-27; the official AWS guide and comparison control. Supplementary learning material only.',
  },
  {
    id: 'dva-tutorialsdojo-practice-exams',
    type: 'other',
    url: 'https://portal.tutorialsdojo.com/courses/aws-certified-developer-associate-practice-exams/',
    title: 'AWS Certified Developer Associate DVA-C03 Practice Exams 2026 - Tutorials Dojo',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16 in browser: public course page states the reviewer has been fully updated to the DVA-C03 exam version. Course includes 1 randomized test, 6 timed mode sets, 6 review mode sets, 4 section-based domain tests and 17 quizzes, interactive DVA-C03 flashcards, detailed explanations, reference links, cheat sheets, PlayCloud hands-on labs, Slack support and unlimited access for 1 year; instructor Jon Bonso. No total unique-question count is confirmed on the current page and vendor modes may reuse the same bank. The linked WooCommerce product page (/product/aws-certified-developer-associate-practice-exams/) still carries legacy DVA-C02 wording; card links the updated course page.',
  },
  {
    id: 'dva-udemy-maarek-singh-practice-exams',
    type: 'other',
    url: 'https://www.udemy.com/course/aws-certified-developer-associate-practice-tests-dva-c01/',
    title: 'Practice Exams | AWS Certified Developer Associate DVA-C03 - Udemy',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16 via direct page fetch: canonical live title Practice Exams | AWS Certified Developer Associate DVA-C03; created by Stephane Maarek and Abhishek Singh; last updated 12/2026; included content lists 6 practice tests of 65 questions each, 390 questions total; detailed explanations, screenshots of AWS documentation and links to official AWS docs and blogs. What you will learn explicitly includes DVA-C03 AI skills: Amazon Bedrock APIs, Guardrails, AgentCore agents, Kiro, and protecting AI inputs, outputs and logs. Separate product from the Maarek video course and not AWS-endorsed. Promotional price, ratings and learner counts omitted.',
  },
  {
    id: 'dva-simulearn-domain-1',
    type: 'aws-official',
    url: 'https://skillbuilder.aws/learn/N899F2JQNR/domain-1-practice-aws-simulearn--aws-certified-developer--associate-dvac03--english/96YJJKVKU2',
    title: 'Domain 1 Practice: AWS SimuLearn - AWS Certified Developer - Associate (DVA-C03 - English)',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16 in browser: direct page returns 200 with matching Domain 1 SimuLearn title; listed in the official Exam Prep Plan outline and category hub as a 1-hour subscription activity. Aligns with Domain 1 Development with AWS Services and uses a scenario-based guided lab in a live AWS Management Console environment.',
  },
  {
    id: 'dva-simulearn-domain-2',
    type: 'aws-official',
    url: 'https://skillbuilder.aws/learn/FFXM8QN4KH/domain-2-practice-aws-simulearn--aws-certified-developer--associate-dvac03--english/HT19ECS58F',
    title: 'Domain 2 Practice: AWS SimuLearn - AWS Certified Developer - Associate (DVA-C03 - English)',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16 in browser: AWS SimuLearn, 1 hour, Access Subscription Needed; aligns with Domain 2 Security; scenario-based guided lab in a live AWS Management Console environment. Objectives include a customer managed key in AWS KMS, an S3 bucket policy enforcing server-side encryption, an interface VPC endpoint to Amazon Bedrock and KMS encryption for CloudWatch Logs.',
  },
  {
    id: 'dva-simulearn-domain-3',
    type: 'aws-official',
    url: 'https://skillbuilder.aws/learn/RE2CEUQ6G4/domain-3-practice-aws-simulearn--aws-certified-developer--associate-dvac03--english/HVPCT9JN5H',
    title: 'Domain 3 Practice: AWS SimuLearn - AWS Certified Developer - Associate (DVA-C03 - English)',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16 in browser: direct page returns 200 with matching Domain 3 SimuLearn title, 1-hour duration and subscription access. Aligns with Domain 3 Testing and Deployment and uses a scenario-based guided lab in a live AWS Management Console environment.',
  },
  {
    id: 'dva-simulearn-domain-4',
    type: 'aws-official',
    url: 'https://skillbuilder.aws/learn/AJHGFJ51KM/domain-4-practice-aws-simulearn--aws-certified-developer--associate-dvac03--english/B3BR14SQRJ',
    title: 'Domain 4 Practice: AWS SimuLearn - AWS Certified Developer - Associate (DVA-C03 - English)',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16 in browser: AWS SimuLearn, 1 hour, Access Subscription Needed; aligns with Domain 4 Troubleshooting and Optimization; scenario-based guided lab in a live AWS Management Console environment. Objectives include creating and configuring an Amazon SNS topic, troubleshooting AWS Lambda functions, CloudWatch alarms, CloudWatch log streams and metric filters.',
  },
  {
    id: 'dva-skillbuilder-cloud-quest-serverless-developer',
    type: 'aws-official',
    url: 'https://skillbuilder.aws/learn/5EHN168DQA/aws-cloud-quest-serverless-developer/EHKXGX5TZQ',
    title: 'AWS Cloud Quest: Serverless Developer - AWS Skill Builder',
    accessedAt: '2026-12-16',
    notes:
      'Checked 2026-12-16 in browser: AWS Cloud Quest, 24 hours, Access Subscription Needed, Intermediate, last updated 2024-06-05; sign-in and subscription required. Description states 24 hands-on assignments with instructional videos, architecture diagrams, knowledge quizzes and tournament mode; role covers serverless computing, NoSQL databases, secure APIs, messaging, infrastructure automation and CI/CD. Objectives and AWS services include Lambda, AWS SAM, EventBridge, Step Functions, IAM, API Gateway, DynamoDB, CodePipeline, CodeBuild, CodeDeploy, CloudFormation, CloudWatch and X-Ray. Not a DVA-C03 exam simulator or DVA-C03-exclusive role.',
  },
  {
    id: 'dva-digital-cloud-training-candidate',
    type: 'other',
    url: 'https://digitalcloud.training/aws-certified-developer-associate/',
    title: 'AWS Certified Developer Associate - Digital Cloud Training',
    accessedAt: '2026-12-16',
    notes:
      'Held pending verification. Checked 2026-12-16: landing page promotes a 15-hour video course with guided hands-on exercises, 110 quiz questions, monthly/yearly subscription plans and claims coverage of the latest DVA-C03 exam topics, including the Domain 2 AI service security task. The linked course portal page (learn.digitalcloud.training/course/aws-certified-developer-associate-video-course/) shows 15 hours and Subscription access but no accessible course outline confirming refreshed DVA-C03 lessons or AI-assisted development coverage. Keep out of published recommendations until actual course contents confirm current DVA-C03 coverage.',
  },
  {
    id: 'dva-digital-cloud-training-practice-candidate',
    type: 'other',
    url: 'https://learn.digitalcloud.training/course/aws-certified-developer-associate-practice-exams/',
    title: 'AWS Certified Developer Associate Practice Exams - Digital Cloud Training',
    accessedAt: '2026-12-16',
    notes:
      'Held pending verification. Checked 2026-12-16: course portal lists Practice Exams, 390 questions, Subscription access, and four modes: 6 exam-mode sets of 65 questions with 130-minute limit and provider 72% pass mark, training mode, knowledge review and a 65-question randomized final simulator drawn from 390 questions. Landing page says materials cover the latest DVA-C03 blueprint, but the practice portal itself has no explicit DVA-C03 or AI question-bank migration statement; actual question coverage is not confirmed. The free practice-question page (digitalcloud.training/aws-developer-associate-free-practice-exam-questions/) shows DVA-C03 facts in a table but does not establish current question-bank coverage. Keep out.',
  },
  {
    id: 'dva-digital-cloud-training-udemy-candidate',
    type: 'other',
    url: 'https://www.udemy.com/course/aws-certified-developer-associate-exam-training/',
    title: 'AWS Certified Developer Associate Exam Training DVA-C03 - Udemy',
    accessedAt: '2026-12-16',
    notes:
      'Held pending verification with other Digital Cloud Training products. Checked 2026-12-16 via search listing: created by Neal Davis / Digital Cloud Training; last updated 12/2026; 17h 11m total length, 15 sections, 195 lectures, 1 practice test and 110+ quiz questions; title cites DVA-C03. Listing outcomes do not detail AI-assisted development or AI-service security coverage, and the official DCT portal course outline was not accessible; keep out until coverage and access are confirmed.',
  },
  {
    id: 'dva-tutorialsdojo-video-candidate',
    type: 'other',
    url: 'https://portal.tutorialsdojo.com/courses/aws-certified-developer-associate-video-course/',
    title: 'AWS Certified Developer Associate DVA-C03 [Video Course] - Tutorials Dojo',
    accessedAt: '2026-12-16',
    notes:
      'Held pending verification. Checked 2026-12-16 in browser: page title and catalog label say DVA-C03 and the outline adds Section 22 on Amazon Bedrock Application Integration and AgentCore Security, but the actual course content still lists Section 22: Other DVA-C02 Related AWS Services, Exam Tips and Strategies (DVA-C02), Exam Taking Strategies (DVA-C02), Sample DVA-C02 Exam Questions Walkthrough, Final Remarks and Tips for DVA-C02 exam, DVA-C02 Full Practice Test and DVA-C02 Flash Cards. Not published as a fully current DVA-C03 course.',
  },
  {
    id: 'dva-tutorialsdojo-sampler-candidate',
    type: 'other',
    url: 'https://portal.tutorialsdojo.com/courses/free-aws-certified-developer-associate-practice-exams-sampler/',
    title: 'FREE AWS Certified Developer Associate Practice Exams - Sampler - Tutorials Dojo',
    accessedAt: '2026-12-16',
    notes:
      'Held pending verification. Checked 2026-12-16 in browser: free sampler page still describes the DVA-C01 exam and lists DVA-C02 flash cards; course states 30 questions, 15 in Timed Mode and 15 in Review Mode, with Price FREE. It does not show DVA-C03 alignment, so no sampler card was published and the 30-question count is not used on the site.',
  },
  {
    id: 'dva-pluralsight-candidate',
    type: 'other',
    url: 'https://www.pluralsight.com/paths/aws-certified-developer-associate-dva-c01',
    title: 'AWS Certified Developer - Associate (DVA-C02) - Pluralsight',
    accessedAt: '2026-12-16',
    notes:
      'Held pending verification. Checked 2026-12-16 via search and web fetch: current path is still titled DVA-C02, lists 11 courses and 5 labs totalling 34h 11m with courses dated June 2024, and states Pluralsight has begun working on its successor DVA-C03. The non-code candidate path /paths/aws-certified-developer-associate returns 404. No current DVA-C03 path available.',
  },
  {
    id: 'dva-kodekloud-candidate',
    type: 'other',
    url: 'https://kodekloud.com/courses/aws-certified-developer-associate',
    title: 'AWS Certified Developer - Associate Course - KodeKloud',
    accessedAt: '2026-12-16',
    notes:
      'Held pending verification. Checked 2026-12-16 via search and web fetch: course titled AWS Certified Developer - Associate, instructor Sanjeev Thiyagarajan, 22 lessons and 32 hours of video; outline covers older fundamentals, serverless, security, monitoring and CI/CD topics including CodeGuru and CodeWhisperer, with no explicit coverage of DVA-C03 AI-assisted development or AI-service security changes (Bedrock, AgentCore, Kiro, guardrails). No DVA-C03 confirmation found.',
  },
  {
    id: 'dva-exampro-candidate',
    type: 'other',
    url: 'https://www.exampro.co/dva-c02',
    title: 'AWS Developer Associate (DVA-C02) - ExamPro',
    accessedAt: '2026-12-16',
    notes:
      'Held pending verification. Checked 2026-12-16: active ExamPro developer product is titled DVA-C02 with 81.8 hours of video, 743 lectures, 190 follow-alongs, 566 flashcards and 3 practice exams; /dva-c03 returned an error redirect and no dedicated DVA-C03 product was found. Do not republish the DVA-C02 product for DVA-C03.',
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
