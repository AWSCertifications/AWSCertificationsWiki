import type { ExamTier } from './exams';
import {
  evidenceByIds,
  isVerified,
  verifiedFact,
  type EvidenceSource,
  type VerificationStatus,
  type VerifiedFact,
} from './evidence';

/**
 * Availability is deliberately separate from verification.
 *
 * `redemption-open` and `closed-to-new-purchases` exist because a campaign can
 * stop selling vouchers while existing holders can still sit or retake an
 * exam. Neither state is ever presented as a purchasable/active offer.
 */
export const VOUCHER_AVAILABILITY_STATUSES = [
  'active',
  'upcoming',
  'closed-to-new-purchases',
  'redemption-open',
  'expired',
  'historical',
  'unverified',
] as const;

export type VoucherAvailabilityStatus = (typeof VOUCHER_AVAILABILITY_STATUSES)[number];

/**
 * Whether completing the stated steps actually awards a voucher.
 * `conditional` means eligibility depends on unconfirmed programme terms or
 * limited supply; registration alone is never presented as a guarantee.
 */
export const VOUCHER_AWARD_BASES = ['guaranteed', 'conditional', 'not-applicable'] as const;

export type VoucherAwardBasis = (typeof VOUCHER_AWARD_BASES)[number];

export interface VoucherEntry {
  id: string;
  title: string;
  availabilityStatus: VoucherAvailabilityStatus;
  discountLabel: string | null;
  eligibility: string | null;
  /** Who the offer is for. Kept separate from the conditions in `eligibility`. */
  eligibleAudience: string | null;
  countryOrRegion: string | null;
  /** Geographic limits, exclusions or "not separately restricted" statement. */
  geographicRestrictions: string | null;
  examLevels: ExamTier[];
  /** ISO date the offer window opens. */
  startsAt: string | null;
  /** ISO date the offer/purchase window ends, or the voucher expiry when no purchase applies. */
  expiresAt: string | null;
  /** Optional local deadline time (HH:mm) and IANA time zone for `expiresAt`. */
  expiresAtTime?: string;
  expiresAtTimeZone?: string;
  /** ISO deadline to buy the voucher. Null when the offer is not purchased. */
  purchaseDeadline: string | null;
  purchaseDeadlineTime?: string;
  purchaseDeadlineTimeZone?: string;
  /**
   * ISO date a non-purchase eligibility window closed, such as event attendance
   * or programme registration. Null when eligibility is not time-boxed this way.
   */
  participationDeadline: string | null;
  /** Human label for `participationDeadline`, for example "Event ended". */
  participationDeadlineLabel?: string;
  /** ISO deadline to claim or activate a voucher. Null when no separate claim step is stated. */
  claimDeadline: string | null;
  /** ISO deadline for the first exam attempt covered by the voucher. */
  initialExamDeadline: string | null;
  /** ISO deadline for an eligible retake covered by the voucher. */
  retakeDeadline: string | null;
  awardBasis: VoucherAwardBasis;
  officialSourceUrl: VerifiedFact<string>;
  evidence: EvidenceSource[];
  verificationStatus: VerificationStatus;
  notes?: string;
  sourceIds: string[];
}

export interface VoucherBuckets {
  active: VoucherEntry[];
  upcoming: VoucherEntry[];
  /** Purchase closed, but an existing holder still has an open exam/retake window. */
  redemption: VoucherEntry[];
  expired: VoucherEntry[];
  historical: VoucherEntry[];
  unverified: VoucherEntry[];
}

/**
 * Phase 2C verified the dated offers below. The standing 50% exam-pass benefit
 * has no fixed date window and is documented on /vouchers/exam-pass-benefit/,
 * not modelled as a dated voucher.
 */
export const VOUCHERS: VoucherEntry[] = [
  {
    id: 'reinvent-2026-in-person',
    title: 'AWS re:Invent 2026 in-person attendee voucher',
    availabilityStatus: 'redemption-open',
    discountLabel: '50% off one AWS Certification exam',
    eligibility:
      'Registered to attend AWS re:Invent 2026 in person. The event has ended; no new in-person registration or purchase is available. One voucher per individual; cannot be combined with other offers. Exams were not delivered onsite.',
    eligibleAudience:
      'People who registered to attend AWS re:Invent 2026 in person. Virtual attendees and new registrants are not eligible.',
    countryOrRegion: 'In-person AWS re:Invent 2026 attendees, Las Vegas, 30 November - 4 December 2026',
    geographicRestrictions:
      'No separate country restriction is stated. The offer is tied to in-person attendance in Las Vegas, Nevada. The event ended on 2026-12-04.',
    examLevels: ['Business', 'Foundational', 'Associate', 'Professional', 'Specialty'],
    startsAt: '2026-11-30',
    expiresAt: '2027-01-31',
    expiresAtTime: '23:59',
    expiresAtTimeZone: 'America/Los_Angeles',
    purchaseDeadline: null,
    participationDeadline: '2026-12-04',
    participationDeadlineLabel: 'Event ended',
    claimDeadline: null,
    initialExamDeadline: null,
    retakeDeadline: null,
    awardBasis: 'guaranteed',
    officialSourceUrl: verifiedFact(
      'https://aws.amazon.com/events/reinvent/experiences/certification/',
      evidenceByIds(['aws-reinvent-2026-experiences-certification', 'aws-reinvent-2026-apn-blog', 'aws-reinvent-2026-faq-archive'])
    ),
    evidence: evidenceByIds([
      'aws-reinvent-2026-experiences-certification',
      'aws-reinvent-2026-apn-blog',
      'aws-reinvent-2026-faq-archive',
      'aws-reinvent-2026-faq',
    ]),
    verificationStatus: 'verified',
    notes:
      'AWS removed the certification section from the live FAQ after the event (rechecked 2026-12-19). Current official sources are the certification experiences page and APN blog; detailed appointment, expiry, one-per-individual, no-combination and no-onsite-exam terms are preserved in the archived 2026-12-07 FAQ capture. Existing in-person attendees should confirm the code and exact deadline in the re:Invent Attendee Portal before booking.',
    sourceIds: ['aws-reinvent-2026-experiences-certification', 'aws-reinvent-2026-apn-blog', 'aws-reinvent-2026-faq-archive', 'aws-reinvent-2026-faq'],
  },
  {
    id: 'apcr-2026',
    title: 'AWS Partner Certification Readiness (APCR) 2026 voucher',
    availabilityStatus: 'active',
    discountLabel: 'Conditional certification exam voucher (amount not guaranteed in the 2026 terms)',
    eligibility:
      'Employees aged 18+ of an AWS Partner registered with the AWS Partner Network. AWS employees, immediate family members and household members are not eligible. Register for an APCR programme, complete more than 50% of the assigned self-paced learning plan, and attend more than one live session. One voucher per participant while supplies last.',
    eligibleAudience:
      'Employees of AWS Partner Network organisations. Registering for an APCR training cohort does not by itself guarantee a voucher.',
    countryOrRegion:
      'Global excluding Argentina, Brazil, France, Germany, Italy, Mexico, Quebec, Russia, Spain, Cuba, Iran, North Korea, Syria, and the Crimea region',
    geographicRestrictions:
      'Argentina, Brazil, France, Germany, Italy, Mexico, Quebec, Russia, Spain, Cuba, Iran, North Korea, Syria and the Crimea region are excluded.',
    examLevels: [],
    startsAt: '2026-01-01',
    expiresAt: '2026-12-31',
    expiresAtTime: '17:00',
    expiresAtTimeZone: 'America/Los_Angeles',
    purchaseDeadline: null,
    participationDeadline: null,
    claimDeadline: null,
    initialExamDeadline: null,
    retakeDeadline: null,
    awardBasis: 'conditional',
    officialSourceUrl: verifiedFact(
      'https://pages.awscloud.com/GLOBAL_TRAINCERT_LN_Terms-and-conditions-APCR.html',
      evidenceByIds(['aws-apcr-terms'])
    ),
    evidence: evidenceByIds(['aws-apcr-terms']),
    verificationStatus: 'verified',
    notes:
      'Published terms do not state a percentage or fixed discount amount, or an exam-level restriction. A voucher is awarded only after the learning and live-session conditions are met, while supplies last, and must be used within 30 days of receipt; unused vouchers may be revoked. The separate APCR voucher FAQ describes 100% primary vouchers and 50% secondary vouchers once the primary supply is exhausted, and says the voucher is tied to the cohort exam. The programme ends 2026-12-31 at 5:00 PM Pacific. The AWS partner-training schedule checked 2026-12-19 lists January-February 2027 cohorts; earlier December distribution dates are historical, so confirm with the programme whether new participants can complete requirements before the programme end.',
    sourceIds: ['aws-apcr-terms', 'aws-apcr-voucher-faq'],
  },
  {
    id: 'aif2cloud-2026',
    title: 'AWS AI & Cloud Foundational Certifications: 50% off AIF-C01 and free CLF-C02',
    availabilityStatus: 'expired',
    discountLabel: '50% off AIF-C01, then a free CLF-C02 attempt after passing AIF-C01',
    eligibility:
      'Individuals aged 18+ who registered for and took AIF-C01 through Pearson VUE during the expired AI/Cloud Foundational promotion. The AIF-C01 exam had to be passed by 2026-09-30 to qualify for the free CLF-C02 attempt.',
    eligibleAudience:
      'Individuals aged 18+ who registered for AIF-C01 through Pearson VUE during the expired AI/Cloud Foundational promotion.',
    countryOrRegion:
      'Global excluding Cuba, Iran, North Korea, Syria, the Crimea region, and Russia',
    geographicRestrictions:
      'Cuba, Iran, North Korea, Syria, the Crimea region and Russia are excluded.',
    examLevels: ['Foundational'],
    startsAt: '2026-05-26',
    expiresAt: '2026-11-30',
    purchaseDeadline: null,
    participationDeadline: null,
    claimDeadline: null,
    initialExamDeadline: '2026-09-30',
    retakeDeadline: null,
    awardBasis: 'not-applicable',
    officialSourceUrl: verifiedFact(
      'https://www.pearsonvue.com/us/en/aws/aif2cloud.html',
      evidenceByIds(['pearsonvue-aif2cloud', 'aws-voucher-campaign-terms'])
    ),
    evidence: evidenceByIds(['pearsonvue-aif2cloud', 'aws-voucher-campaign-terms']),
    verificationStatus: 'verified',
    notes:
      'Both deadlines passed before the 2026-12-06 reference date: AIF-C01 by 2026-09-30 and CLF-C02 by 2026-11-30. No voucher is issued for CLF-C02; the free attempt was applied at registration. No replacement programme is stated on the page.',
    sourceIds: ['pearsonvue-aif2cloud', 'aws-voucher-campaign-terms'],
  },
  {
    id: 'q2-2026-professional-specialty-retake',
    title: 'Q2 2026 Professional or Specialty exam voucher with free retake',
    availabilityStatus: 'redemption-open',
    discountLabel: 'Prepaid exam voucher covering 100% of the initial exam, plus one free retake',
    eligibility:
      'Voucher had to be purchased before 2026-06-30 16:00 UTC through the Pearson-AWS Mindhub voucher store. Initial exam must be completed by 2026-12-31; a failed first attempt may be retaken by 2027-04-30.',
    eligibleAudience:
      'Candidates who already purchased the Q2 2026 Professional or Specialty voucher. New purchases are closed.',
    countryOrRegion:
      'Global excluding Cuba, Iran, North Korea, Syria, Russia, and the Crimea region',
    geographicRestrictions:
      'Cuba, Iran, North Korea, Syria, Russia and the Crimea region are excluded.',
    examLevels: ['Professional', 'Specialty'],
    startsAt: '2026-04-15',
    expiresAt: '2026-12-31',
    purchaseDeadline: '2026-06-30',
    purchaseDeadlineTime: '16:00',
    purchaseDeadlineTimeZone: 'UTC',
    participationDeadline: null,
    claimDeadline: null,
    initialExamDeadline: '2026-12-31',
    retakeDeadline: '2027-04-30',
    awardBasis: 'guaranteed',
    officialSourceUrl: verifiedFact(
      'https://aws.amazon.com/certification/bulk-voucher/terms-and-conditions/',
      evidenceByIds(['aws-voucher-campaign-terms'])
    ),
    evidence: evidenceByIds(['aws-voucher-campaign-terms']),
    verificationStatus: 'verified',
    notes:
      'Purchases closed 2026-06-30 at 16:00 UTC. Buyers who already hold a voucher can still take the initial exam through 2026-12-31, and an eligible failed first attempt can be retaken through 2027-04-30. The free retake applies only to the first unsuccessful attempt of the same exam version after the 14-calendar-day retake wait. No new voucher can be acquired under these terms.',
    sourceIds: ['aws-voucher-campaign-terms'],
  },
  {
    id: 'cee-ai-get-certified-2026',
    title: 'AWS AI Get Certified Challenge for Central and Eastern Europe',
    availabilityStatus: 'closed-to-new-purchases',
    discountLabel:
      '50% off one eligible AI/ML certification exam (AIF-C01, Machine Learning Engineer - Associate, or AIP-C01) for eligible participants',
    eligibility:
      'Developers aged 18+ residing in the listed Central and Eastern European countries who registered by 2026-08-25, completed the learning period, and scored at least 80% on the exam pre-test. One voucher per customer and account, limited to the first 5,000 eligible participants and while supplies last. Registration is closed.',
    eligibleAudience:
      'Registered participants in the Central and Eastern Europe challenge who completed the learning programme and scored at least 80% on the pre-test. Registration is closed.',
    countryOrRegion:
      'Albania, Armenia, Azerbaijan, Bosnia and Herzegovina, Bulgaria, Croatia, Cyprus, Czechia, Greece, Hungary, Kosovo, Malta, Moldova, Mongolia, Montenegro, North Macedonia, Romania, Serbia, Slovakia, Slovenia, and Ukraine',
    geographicRestrictions:
      'Limited to residents of the listed Central and Eastern European countries and excludes residents located in Argentina, Brazil, France, Germany, Italy, Mexico, Quebec, Russia, Cuba, Iran, North Korea, Syria and the Crimea region.',
    examLevels: ['Foundational', 'Associate', 'Professional'],
    startsAt: '2026-06-30',
    expiresAt: '2027-01-30',
    purchaseDeadline: null,
    participationDeadline: '2026-08-25',
    participationDeadlineLabel: 'Registration closed',
    claimDeadline: null,
    initialExamDeadline: null,
    retakeDeadline: null,
    awardBasis: 'conditional',
    officialSourceUrl: verifiedFact(
      'https://builder.aws.com/content/3Er1Y5Olh0D4EuNKiyDAQbpyzQk/join-the-aws-ai-and-ml-get-certified-challenge-for-central-and-eastern-europe',
      evidenceByIds(['builder-aws-get-certified-cee'])
    ),
    evidence: evidenceByIds(['builder-aws-get-certified-cee']),
    verificationStatus: 'verified',
    notes:
      'Checked 2026-12-16. Registration opened 2026-06-30 and closed 2026-08-25 at 5:00 PM CEST. Limited to the first 5,000 eligible participants, one benefit per customer and account while supplies last. Registrants complete the September-November 2026 learning period and score at least 80% on the applicable exam pre-test to receive 3 months of premium Skill Builder access and a 50% discount voucher for one of AIF-C01, Machine Learning Engineer - Associate, or AIP-C01 (standard USD 100/150/300; discounted USD 50/75/150). Voucher must be used on or before 2027-01-30, cannot be used for beta exams, and may not be combined with other offers. Certification registration and exams were scheduled for November-December 2026. No new registrations; no replacement programme is stated.',
    sourceIds: ['builder-aws-get-certified-cee'],
  },
];

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

const parseDate = (value: string | null): Date | null => {
  if (!value || !ISO_DATE.test(value)) return null;
  const date = new Date(`${value}T00:00:00.000Z`);
  if (Number.isNaN(date.getTime())) return null;
  return date.toISOString().slice(0, 10) === value ? date : null;
};

const dayStart = (date: Date): number =>
  Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate());

const hasHttpUrl = (value: string | null): boolean =>
  value !== null && /^https?:\/\//i.test(value);

const hasExactTerms = (voucher: VoucherEntry): boolean =>
  Boolean(
    voucher.discountLabel?.trim() &&
      voucher.eligibility?.trim() &&
      voucher.eligibleAudience?.trim() &&
      voucher.countryOrRegion?.trim() &&
      voucher.geographicRestrictions?.trim() &&
      voucher.startsAt &&
      voucher.expiresAt &&
      voucher.evidence.some((source) => hasHttpUrl(source.url))
  );

const TIME_OF_DAY = /^([01]\d|2[0-3]):([0-5]\d)$/;
const DAY_MS = 86_400_000;

const timeZoneOffsetMs = (instant: Date, timeZone: string): number => {
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hourCycle: 'h23',
  });
  const parts = Object.fromEntries(
    formatter.formatToParts(instant).map((part) => [part.type, part.value])
  );
  const asUtc = Date.UTC(
    Number(parts['year']),
    Number(parts['month']) - 1,
    Number(parts['day']),
    Number(parts['hour']),
    Number(parts['minute']),
    Number(parts['second'])
  );
  return asUtc - Math.floor(instant.getTime() / 1000) * 1000;
};

export const zonedTimeToUtcMs = (dateValue: string, timeValue: string, timeZone: string): number | null => {
  const date = parseDate(dateValue);
  const match = TIME_OF_DAY.exec(timeValue);
  if (!date || !match) return null;
  const hour = Number(match[1]);
  const minute = Number(match[2]);
  const localAsUtc = Date.UTC(
    date.getUTCFullYear(),
    date.getUTCMonth(),
    date.getUTCDate(),
    hour,
    minute
  );
  try {
    let guess = localAsUtc - timeZoneOffsetMs(new Date(localAsUtc), timeZone);
    guess = localAsUtc - timeZoneOffsetMs(new Date(guess), timeZone);
    return guess;
  } catch {
    return null;
  }
};

const deadlineInstant = (
  dateValue: string | null,
  timeValue?: string,
  timeZone?: string
): number | null => {
  const date = parseDate(dateValue);
  if (!date) return null;
  if (timeValue !== undefined || timeZone !== undefined) {
    if (!timeValue || !timeZone) return null;
    return zonedTimeToUtcMs(dateValue ?? '', timeValue, timeZone);
  }
  return dayStart(date) + DAY_MS;
};

const isOpenOn = (
  dateValue: string | null,
  referenceMs: number,
  timeValue?: string,
  timeZone?: string
): boolean => {
  const instant = deadlineInstant(dateValue, timeValue, timeZone);
  return instant !== null && referenceMs < instant;
};

const hasOpenRedemptionWindow = (voucher: VoucherEntry, referenceMs: number): boolean =>
  isOpenOn(voucher.claimDeadline, referenceMs) ||
  isOpenOn(voucher.initialExamDeadline, referenceMs) ||
  isOpenOn(voucher.retakeDeadline, referenceMs) ||
  isOpenOn(voucher.expiresAt, referenceMs, voucher.expiresAtTime, voucher.expiresAtTimeZone);

/**
 * A campaign can close through a voucher purchase deadline or through a
 * non-purchase window such as event attendance. Both stop new eligibility;
 * neither necessarily ends an existing holder's redemption window.
 */
const eligibilityHasClosed = (voucher: VoucherEntry, referenceMs: number): boolean => {
  const instant = voucher.purchaseDeadline
    ? deadlineInstant(voucher.purchaseDeadline, voucher.purchaseDeadlineTime, voucher.purchaseDeadlineTimeZone)
    : deadlineInstant(voucher.participationDeadline);
  return instant !== null && referenceMs >= instant;
};

/**
 * Bucket vouchers by verification and availability.
 *
 * Only a verified entry with a verified official source, exact terms and an
 * open purchase window can be active. An entry whose purchase deadline has
 * passed is demoted out of active even if its stored status is stale, and an
 * expired entry is never active.
 */
export const splitVouchersByExpiry = (
  vouchers: readonly VoucherEntry[],
  referenceDate: Date
): VoucherBuckets => {
  const buckets: VoucherBuckets = {
    active: [],
    upcoming: [],
    redemption: [],
    expired: [],
    historical: [],
    unverified: [],
  };

  if (Number.isNaN(referenceDate.getTime())) {
    buckets.unverified.push(...vouchers);
    return buckets;
  }

  const referenceMs = referenceDate.getTime();
  const referenceDay = dayStart(referenceDate);

  for (const voucher of vouchers) {
    if (
      voucher.verificationStatus !== 'verified' ||
      !isVerified(voucher.officialSourceUrl) ||
      !hasHttpUrl(voucher.officialSourceUrl.value) ||
      !voucher.officialSourceUrl.evidence.some((source) => hasHttpUrl(source.url)) ||
      !hasExactTerms(voucher)
    ) {
      buckets.unverified.push(voucher);
      continue;
    }

    const startsAt = parseDate(voucher.startsAt);
    const expiresAt = parseDate(voucher.expiresAt);
    if (!startsAt || !expiresAt || expiresAt.getTime() < startsAt.getTime()) {
      buckets.unverified.push(voucher);
      continue;
    }

    const expiresAtInstant = deadlineInstant(voucher.expiresAt, voucher.expiresAtTime, voucher.expiresAtTimeZone);
    if (expiresAtInstant === null) {
      buckets.unverified.push(voucher);
      continue;
    }
    if (
      voucher.purchaseDeadline !== null &&
      deadlineInstant(voucher.purchaseDeadline, voucher.purchaseDeadlineTime, voucher.purchaseDeadlineTimeZone) === null
    ) {
      buckets.unverified.push(voucher);
      continue;
    }

    if (voucher.availabilityStatus === 'historical') {
      buckets.historical.push(voucher);
      continue;
    }

    if (voucher.availabilityStatus === 'unverified') {
      buckets.unverified.push(voucher);
      continue;
    }

    if (voucher.availabilityStatus === 'expired') {
      buckets.expired.push(voucher);
      continue;
    }

    if (
      voucher.availabilityStatus === 'redemption-open' ||
      voucher.availabilityStatus === 'closed-to-new-purchases'
    ) {
      if (hasOpenRedemptionWindow(voucher, referenceMs)) {
        buckets.redemption.push(voucher);
      } else {
        buckets.expired.push(voucher);
      }
      continue;
    }

    if (voucher.availabilityStatus === 'upcoming') {
      if (dayStart(startsAt) > referenceDay) {
        buckets.upcoming.push(voucher);
      } else if (referenceMs >= expiresAtInstant) {
        buckets.expired.push(voucher);
      } else {
        buckets.active.push(voucher);
      }
      continue;
    }

    // availabilityStatus === 'active'
    if (referenceMs >= expiresAtInstant) {
      buckets.expired.push(voucher);
      continue;
    }

    if (dayStart(startsAt) > referenceDay) {
      buckets.upcoming.push(voucher);
      continue;
    }

    if (eligibilityHasClosed(voucher, referenceMs)) {
      if (hasOpenRedemptionWindow(voucher, referenceMs)) {
        buckets.redemption.push(voucher);
      } else {
        buckets.expired.push(voucher);
      }
      continue;
    }

    buckets.active.push(voucher);
  }

  return buckets;
};
