import { evidenceByIds, type EvidenceSource, type VerificationStatus } from './evidence';

export type ChangelogCategory =
  | 'certification'
  | 'exam-guide'
  | 'retirement'
  | 'voucher'
  | 'resource'
  | 'community';

export interface ChangelogEntry {
  id: string;
  /** ISO date, YYYY-MM-DD. */
  date: string;
  category: ChangelogCategory;
  title: string;
  summary: string;
  sourceIds: string[];
  evidence: EvidenceSource[];
  verificationStatus: VerificationStatus;
}

/**
 * Lifecycle, guide, retirement and voucher changes are confirmed against an
 * official AWS or Pearson VUE source. The 2026-12-05 program directory refresh
 * is included because it changes public route and program status information.
 */
export const CHANGELOG: ChangelogEntry[] = [
  {
    id: 'recertification-options-2026-12-16',
    date: '2026-12-16',
    category: 'certification',
    title: 'Recertification rechecked: DEA-C01, MLA-C02, SCS-C03 and ANS-C01 list Skill Builder maintenance',
    summary:
      'AWS Recertification on 16 December 2026 lists one-year Skill Builder maintenance (active certification within 90 days of expiry and an active paid subscription) for DEA-C01, MLA-C02, SCS-C03 and ANS-C01, alongside SAA-C03, DVA-C03, SOA-C03, SAP-C03 and DOP-C02. AIB-C01, CLF-C02, AIF-C01 and AIP-C01 do not list maintenance; Cloud Practitioner’s free Cloud Quest option remains separate.',
    sourceIds: ['aws-recertification-page'],
    evidence: evidenceByIds(['aws-recertification-page']),
    verificationStatus: 'verified',
  },
  {
    id: 'voucher-windows-2026-12-16',
    date: '2026-12-16',
    category: 'voucher',
    title: 'Voucher and campaign windows refreshed for 16 December 2026',
    summary:
      'APCR 2026 remains the only active dated voucher and ends 31 December 2026. The re:Invent attendee voucher and Q2 2026 Professional/Specialty voucher are redemption-only; Pearson VUE Global Retake runs 4 January-7 April 2027; and the closed Central and Eastern Europe challenge’s 50% voucher can be used through 30 January 2027. Student Rewards, ETC and AWS Academy notes were also checked.',
    sourceIds: [
      'aws-voucher-campaign-terms',
      'aws-reinvent-2026-faq',
      'pearsonvue-global-retake-2026',
      'aws-apcr-terms',
      'builder-aws-get-certified-cee',
      'aws-student-rewards-faq',
      'aws-educate-learner-faq',
    ],
    evidence: evidenceByIds([
      'aws-voucher-campaign-terms',
      'aws-reinvent-2026-faq',
      'pearsonvue-global-retake-2026',
      'aws-apcr-terms',
      'builder-aws-get-certified-cee',
      'aws-student-rewards-faq',
      'aws-educate-learner-faq',
    ]),
    verificationStatus: 'verified',
  },
  {
    id: 'link-check-reliability-2026-12-16',
    date: '2026-12-16',
    category: 'community',
    title: 'Link checker reliability improved after December failure',
    summary:
      'The retired dodskillbridge.defense.gov link was replaced with the official skillbridge.mil site, localhost examples in README and the contribution guide were converted to inline code, and narrow .lycheeignore entries were added for the bot-blocked Reddit Help and About Udemy hosts. Both Reddit Help articles and the Udemy announcement were loaded in a browser; no broad AWS domain exclusion was added.',
    sourceIds: [
      'dow-skillbridge-official',
      'reddithelp-modmail',
      'reddithelp-automoderator',
      'udemy-aws-voucher-news',
    ],
    evidence: evidenceByIds([
      'dow-skillbridge-official',
      'reddithelp-modmail',
      'reddithelp-automoderator',
      'udemy-aws-voucher-news',
    ]),
    verificationStatus: 'verified',
  },
  {
    id: 'builder-center-badges-2026-12-11',
    date: '2026-12-11',
    category: 'community',
    title: 'AWS Builder Center replaces six badges; earned badges and rewards remain',
    summary:
      'The 11 December 2026 announcement names six new badges (45-Day Login Streak, Read 20 Articles, First Mobile Login, 45-Day Like Streak, First Vote on Featured Poll and 4 Votes in 4 Weeks) and six retired badges (7-day, 30-day and 90-day comment streaks, 10 likes on 5 articles, 10 likes on 5 comments and replies on 10 comments). Earned badges and already earned rewards remain; in-progress retired-badge progress ended and does not carry over. Student Rewards milestones are unchanged.',
    sourceIds: [
      'builder-center-new-badges-2026-12-11',
      'builder-center-badges-faq',
      'aws-student-rewards-faq',
    ],
    evidence: evidenceByIds([
      'builder-center-new-badges-2026-12-11',
      'builder-center-badges-faq',
      'aws-student-rewards-faq',
    ]),
    verificationStatus: 'verified',
  },
  {
    id: 'etc-retired-2026-12-09',
    date: '2026-12-09',
    category: 'community',
    title: 'Emerging Talent Community and AWS Educate Job Board retired on 9 December 2026',
    summary:
      'The AWS Educate learner FAQ now states the Emerging Talent Community was retired on 9 December 2026 in favour of AWS Builder Center, and the AWS Educate Job Board retired on the same date. ETC activity, points and rewards did not transfer; AWS Student Rewards remains a separate programme.',
    sourceIds: ['aws-educate-learner-faq'],
    evidence: evidenceByIds(['aws-educate-learner-faq']),
    verificationStatus: 'verified',
  },
  {
    id: 'programs-directory-follow-up-2026-12-05',
    date: '2026-12-05',
    category: 'community',
    title: 'Programs directory refreshes student, military, community and startup routes',
    summary:
      'The directory now separates AWS, Amazon, VA, Military OneSource, IVMF and DoD ownership; adds VET TEC 2.0 and current Activate tiers; updates Student Rewards limits and Student Builder Group deadlines; and moves Cloud Institute to the Archive. Closed cohorts and the Community Builders waitlist keep explicit next-cycle uncertainty.',
    sourceIds: ['aws-student-rewards-faq', 'aws-student-builder-groups-2026', 'va-vet-tec-2', 'aws-activate-credits'],
    evidence: evidenceByIds([
      'aws-student-rewards-faq',
      'aws-student-builder-groups-2026',
      'va-vet-tec-2',
      'aws-activate-credits',
    ]),
    verificationStatus: 'verified',
  },
  {
    id: 'dva-c03-ga-2026-12-01',
    date: '2026-12-01',
    category: 'certification',
    title: 'DVA-C03 becomes the current Developer - Associate exam',
    summary:
      'AWS began DVA-C03 general-availability delivery on 1 December 2026. DVA-C02 was last available on 30 November 2026.',
    sourceIds: [
      'aws-september-2026-offerings',
      'aws-dva-c03-sap-c03-announcement',
      'dva-c03-official-page',
    ],
    evidence: evidenceByIds([
      'aws-september-2026-offerings',
      'aws-dva-c03-sap-c03-announcement',
      'dva-c03-official-page',
    ]),
    verificationStatus: 'verified',
  },
  {
    id: 'reinvent-2026-voucher-2026-11-30',
    date: '2026-11-30',
    category: 'voucher',
    title: 'AWS re:Invent 2026 in-person attendee voucher is active',
    summary:
      'In-person re:Invent 2026 registrants receive one 50% discount voucher for any AWS Certification exam. The exam appointment must be before 31 January 2027, when the voucher expires at 11:59 PM PDT. Virtual attendees are not eligible.',
    sourceIds: ['aws-reinvent-2026-faq'],
    evidence: evidenceByIds(['aws-reinvent-2026-faq']),
    verificationStatus: 'verified',
  },
  {
    id: 'sap-c03-ga-2026-11-17',
    date: '2026-11-17',
    category: 'certification',
    title: 'SAP-C03 becomes the current Solutions Architect - Professional exam',
    summary:
      'AWS began SAP-C03 general-availability delivery on 17 November 2026. SAP-C02 was last available on 16 November 2026.',
    sourceIds: [
      'aws-september-2026-offerings',
      'aws-dva-c03-sap-c03-announcement',
      'sap-c03-official-page',
    ],
    evidence: evidenceByIds([
      'aws-september-2026-offerings',
      'aws-dva-c03-sap-c03-announcement',
      'sap-c03-official-page',
    ]),
    verificationStatus: 'verified',
  },
  {
    id: 'mla-c02-beta-2026-09-29',
    date: '2026-09-29',
    category: 'certification',
    title: 'MLA-C02 beta delivery begins; MLA-C01 English delivery ends',
    summary:
      'The MLA-C02 beta is available in English only: 170 minutes, 85 questions and USD 75. MLA-C01 ended in English on 28 September 2026 and remains available in Japanese, Korean and Simplified Chinese through 13 January 2027, its last test day, ahead of MLA-C02 GA on 14 January 2027 (date from the AWS blog; the certification page lists GA as TBD).',
    sourceIds: ['aws-september-2026-offerings', 'mla-c02-official-page'],
    evidence: evidenceByIds(['aws-september-2026-offerings', 'mla-c02-official-page']),
    verificationStatus: 'verified',
  },
  {
    id: 'aib-c01-beta-2026-09-29',
    date: '2026-09-29',
    category: 'certification',
    title: 'AIB-C01 beta delivery begins',
    summary:
      'AWS began beta delivery of the new Business-tier AWS Certified AI Business Strategist exam in English and Japanese. The beta exam is 170 minutes with 85 questions and costs USD 50; the standard price is USD 100. An early-adopter badge is available for certifications earned by 15 February 2027.',
    sourceIds: ['aws-aib-c01-beta-announcement', 'aib-c01-official-page'],
    evidence: evidenceByIds(['aws-aib-c01-beta-announcement', 'aib-c01-official-page']),
    verificationStatus: 'verified',
  },
  {
    id: 'aip-c01-standard-2026-03-31',
    date: '2026-03-31',
    category: 'certification',
    title: 'AIP-C01 beta ends; standard Generative AI Developer exam is current',
    summary:
      'The AWS Certified Generative AI Developer - Professional beta ended on 31 March 2026. The standard exam is 180 minutes with 75 questions, costs USD 300, and requires a passing score of 750.',
    sourceIds: ['aws-ai-security-expansion-2025', 'aip-c01-official-page', 'aip-c01-exam-guide'],
    evidence: evidenceByIds([
      'aws-ai-security-expansion-2025',
      'aip-c01-official-page',
      'aip-c01-exam-guide',
    ]),
    verificationStatus: 'verified',
  },
  {
    id: 'mls-c01-retired-2026-03-31',
    date: '2026-03-31',
    category: 'retirement',
    title: 'MLS-C01 Machine Learning - Specialty retired',
    summary:
      'The last day to take AWS Certified Machine Learning - Specialty was 31 March 2026. Certifications already earned remain active for three years; AWS points candidates to its AI/ML certification portfolio rather than a single replacement.',
    sourceIds: ['mls-c01-official-page', 'aws-ai-security-expansion-2025'],
    evidence: evidenceByIds(['mls-c01-official-page', 'aws-ai-security-expansion-2025']),
    verificationStatus: 'verified',
  },
  {
    id: 'scs-c03-current-2025-12-02',
    date: '2025-12-02',
    category: 'certification',
    title: 'SCS-C03 becomes the current Security - Specialty exam',
    summary:
      'SCS-C03 replaced SCS-C02 on 2 December 2025. SCS-C02 was last available on 1 December 2025; existing certifications remain valid for their original three-year term.',
    sourceIds: ['scs-c03-exam-guide', 'aws-ai-security-expansion-2025', 'scs-c03-official-page'],
    evidence: evidenceByIds([
      'scs-c03-exam-guide',
      'aws-ai-security-expansion-2025',
      'scs-c03-official-page',
    ]),
    verificationStatus: 'verified',
  },
];

export const getVerifiedChangelog = (
  entries: readonly ChangelogEntry[] = CHANGELOG
): ChangelogEntry[] =>
  entries
    .filter((entry) => entry.verificationStatus === 'verified')
    .sort((a, b) => b.date.localeCompare(a.date));
