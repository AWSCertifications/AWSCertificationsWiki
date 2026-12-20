import assert from 'node:assert/strict';
import { validateMdxSources, validateTrackingInDataUrls } from './mdx-safety.ts';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

import {
  CERTIFICATION_PROFILES,
  validateCertificationProfiles,
} from '../src/data/certification-content.ts';
import {
  CERTIFICATION_RESOURCES,
  validateCertificationResources,
} from '../src/data/certification-resources.ts';
import {
  RESOURCE_PROVIDERS,
  validateResourceProviders,
} from '../src/data/resource-providers.ts';
import {
  CHANGELOG,
  type ChangelogCategory,
  type ChangelogEntry,
} from '../src/data/changelog.ts';
import {
  EVIDENCE_SOURCES,
  getEvidence,
  hasOfficialVerification,
  isVerified,
  publicValue,
  verifiedFact,
  type EvidenceSource,
  type EvidenceSourceType,
  type VerificationStatus,
  type VerifiedFact,
} from '../src/data/evidence.ts';
import {
  EXAMS,
  RETIRED_EXAMS,
  getPublicLifecycle,
  type ExamLifecycle,
  type ExamMeta,
  type ExamTier,
} from '../src/data/exams.ts';
import {
  VOUCHERS,
  VOUCHER_AVAILABILITY_STATUSES,
  VOUCHER_AWARD_BASES,
  splitVouchersByExpiry,
  type VoucherAvailabilityStatus,
  type VoucherAwardBasis,
  type VoucherEntry,
} from '../src/data/vouchers.ts';

const TIERS = [
  'Business',
  'Foundational',
  'Associate',
  'Professional',
  'Specialty',
] as const satisfies readonly ExamTier[];

const LIFECYCLES = [
  'current',
  'new',
  'beta',
  'retiring',
  'retired',
  'unknown',
] as const satisfies readonly ExamLifecycle[];

const VERIFICATION_STATUSES = [
  'verified',
  'pending',
  'conflicted',
  'historical',
] as const satisfies readonly VerificationStatus[];

const EVIDENCE_TYPES = [
  'aws-official',
  'exam-provider',
  'reddit-community',
  'legacy-wiki',
  'other',
] as const satisfies readonly EvidenceSourceType[];

const VOUCHER_STATUSES = [
  ...VOUCHER_AVAILABILITY_STATUSES,
] as const satisfies readonly VoucherAvailabilityStatus[];

const VOUCHER_AWARD_BASE_VALUES = [
  ...VOUCHER_AWARD_BASES,
] as const satisfies readonly VoucherAwardBasis[];

const CHANGELOG_CATEGORIES = [
  'certification',
  'exam-guide',
  'retirement',
  'voucher',
  'resource',
  'community',
] as const satisfies readonly ChangelogCategory[];

const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const ISO_DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

const REQUIRED_EXAM_CODES = [
  'AIB-C01',
  'CLF-C02',
  'AIF-C01',
  'SAA-C03',
  'DVA-C03',
  'SOA-C03',
  'DEA-C01',
  'MLA-C02',
  'SAP-C03',
  'DOP-C02',
  'AIP-C01',
  'SCS-C03',
  'ANS-C01',
] as const;

const REQUIRED_RETIRED_CODES = [
  'DVA-C02',
  'SAP-C02',
  'SOA-C02',
  'SCS-C02',
  'MLA-C01',
  'MLS-C01',
] as const;

/** Ledger generation date; callers must not silently use the build date. */
const VOUCHER_REFERENCE_ISO = '2026-12-16';
const VOUCHER_REFERENCE_DATE = new Date(`${VOUCHER_REFERENCE_ISO}T00:00:00.000Z`);

const isOneOf = <T extends string>(value: string, allowed: readonly T[]): value is T =>
  (allowed as readonly string[]).includes(value);

const isIsoDate = (value: string): boolean => {
  if (!ISO_DATE_PATTERN.test(value)) return false;
  const parsed = new Date(`${value}T00:00:00.000Z`);
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
};

const isHttpUrl = (value: string | null): boolean => {
  if (!value) return false;
  try {
    const url = new URL(value);
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch {
    return false;
  }
};

const push = (errors: string[], message: string): void => {
  errors.push(message);
};

const checkEvidenceSource = (
  source: EvidenceSource,
  label: string,
  errors: string[]
): void => {
  if (!source.id.trim()) push(errors, `${label}: evidence source has an empty id`);
  if (!isOneOf(source.type, EVIDENCE_TYPES)) {
    push(errors, `${label}: evidence source ${source.id} has invalid type ${source.type}`);
  }
  if (source.url !== null && !isHttpUrl(source.url)) {
    push(errors, `${label}: evidence source ${source.id} has a non-http URL`);
  }
  if (source.accessedAt !== null && !isIsoDate(source.accessedAt)) {
    push(errors, `${label}: evidence source ${source.id} has a non-ISO accessedAt`);
  }
  if (source.publishedAt != null && !isIsoDate(source.publishedAt)) {
    push(errors, `${label}: evidence source ${source.id} has a non-ISO publishedAt`);
  }

  const registered = getEvidence(source.id);
  if (!registered) {
    push(errors, `${label}: evidence reference ${source.id} is not in EVIDENCE_SOURCES`);
    return;
  }
  if (registered.url !== source.url) {
    push(errors, `${label}: evidence reference ${source.id} does not match the registry URL`);
  }
  if (registered.type !== source.type) {
    push(errors, `${label}: evidence reference ${source.id} does not match the registry type`);
  }
};

const validateFact = <T>(
  fact: VerifiedFact<T>,
  label: string,
  errors: string[]
): void => {
  if (!isOneOf(fact.status, VERIFICATION_STATUSES)) {
    push(errors, `${label}: invalid verification status ${String(fact.status)}`);
  }

  if (fact.status !== 'verified' && fact.value !== null) {
    push(errors, `${label}: ${fact.status} fact must not carry a value`);
  }

  if (fact.status === 'verified') {
    if (fact.value === null) push(errors, `${label}: verified fact has a null value`);
    if (fact.evidence.length === 0) {
      push(errors, `${label}: verified fact has no evidence source`);
    } else if (!fact.evidence.some((source) => isHttpUrl(source.url))) {
      push(errors, `${label}: verified fact needs at least one http(s) evidence URL`);
    }
    if (!hasOfficialVerification(fact)) {
      push(
        errors,
        `${label}: verified fact needs a resolved aws-official or exam-provider source with an http(s) URL`
      );
    }
  }

  if (fact.status === 'conflicted') {
    if (isVerified(fact)) push(errors, `${label}: conflicted fact is marked verified`);
    if (publicValue(fact) !== null) push(errors, `${label}: conflicted fact is public`);
  }

  for (const source of fact.evidence) {
    checkEvidenceSource(source, label, errors);
  }
};

const examFacts = (
  exam: ExamMeta
): Array<[string, VerifiedFact<unknown>]> => [
  ['lifecycle', exam.lifecycle],
  ['durationMinutes', exam.durationMinutes],
  ['questionCount', exam.questionCount],
  ['feeUsd', exam.feeUsd],
  ['passingScore', exam.passingScore],
  ['officialPageUrl', exam.officialPageUrl],
  ['officialGuideUrl', exam.officialGuideUrl],
  ['releaseDate', exam.releaseDate],
  ['retirementDate', exam.retirementDate],
];

const checkNumericFact = (
  fact: VerifiedFact<number>,
  label: string,
  errors: string[]
): void => {
  if (fact.status === 'verified' && typeof fact.value === 'number') {
    if (!Number.isFinite(fact.value) || fact.value <= 0) {
      push(errors, `${label}: verified number must be finite and positive`);
    }
  }
};

const validateExam = (exam: ExamMeta, label: string, errors: string[]): void => {
  if (!exam.id.trim()) push(errors, `${label}: empty id`);
  if (!exam.code.trim()) push(errors, `${label}: empty code`);
  if (!SLUG_PATTERN.test(exam.slug)) {
    push(errors, `${label}: slug does not match ${SLUG_PATTERN.source}`);
  }
  if (!isOneOf(exam.tier, TIERS)) {
    push(errors, `${label}: invalid tier ${String(exam.tier)}`);
  }
  if (!exam.description.trim()) push(errors, `${label}: empty description`);

  for (const [name, fact] of examFacts(exam)) {
    validateFact(fact, `${label}.${name}`, errors);
  }

  const seenFacts = new Set<VerifiedFact<unknown>>();
  const seenEvidenceArrays = new Set<EvidenceSource[]>();
  for (const [name, fact] of examFacts(exam)) {
    if (seenFacts.has(fact)) {
      push(errors, `${label}: ${name} shares a fact object with another field`);
    }
    seenFacts.add(fact);
    if (fact.evidence.length > 0) {
      if (seenEvidenceArrays.has(fact.evidence)) {
        push(errors, `${label}: ${name} shares evidence metadata with another field`);
      }
      seenEvidenceArrays.add(fact.evidence);
    }
  }

  checkNumericFact(exam.durationMinutes, `${label}.durationMinutes`, errors);
  checkNumericFact(exam.questionCount, `${label}.questionCount`, errors);
  checkNumericFact(exam.feeUsd, `${label}.feeUsd`, errors);
  checkNumericFact(exam.passingScore, `${label}.passingScore`, errors);

  if (exam.lifecycle.status === 'verified' && exam.lifecycle.value !== null) {
    if (!isOneOf(exam.lifecycle.value, LIFECYCLES)) {
      push(errors, `${label}.lifecycle: invalid lifecycle ${String(exam.lifecycle.value)}`);
    }
  }
  if (getPublicLifecycle(exam) !== null && exam.lifecycle.status !== 'verified') {
    push(errors, `${label}.lifecycle: unverified lifecycle is public`);
  }
  if (
    exam.lifecycle.status === 'verified' &&
    (exam.lifecycle.value === 'retired' || exam.lifecycle.value === 'retiring') &&
    !isVerified(exam.retirementDate)
  ) {
    push(
      errors,
      `${label}.retirementDate: a ${exam.lifecycle.value} lifecycle needs a verified retirement date`
    );
  }
  if (
    exam.lifecycle.status === 'verified' &&
    exam.lifecycle.value === 'current' &&
    isVerified(exam.retirementDate)
  ) {
    push(
      errors,
      `${label}.lifecycle: a current exam must not carry a verified retirement date`
    );
  }

  const releaseDate = publicValue(exam.releaseDate);
  if (releaseDate !== null && !isIsoDate(releaseDate)) {
    push(errors, `${label}.releaseDate: non-ISO date`);
  }
  const retirementDate = publicValue(exam.retirementDate);
  if (retirementDate !== null && !isIsoDate(retirementDate)) {
    push(errors, `${label}.retirementDate: non-ISO date`);
  }

  const pageUrl = publicValue(exam.officialPageUrl);
  if (pageUrl !== null && !isHttpUrl(pageUrl)) {
    push(errors, `${label}.officialPageUrl: non-http URL`);
  }
  const guideUrl = publicValue(exam.officialGuideUrl);
  if (guideUrl !== null && !isHttpUrl(guideUrl)) {
    push(errors, `${label}.officialGuideUrl: non-http URL`);
  }

  if (exam.domains.length > 0) {
    const verifiedWeights = exam.domains.filter((domain) => isVerified(domain.weight));
    if (verifiedWeights.length === exam.domains.length) {
      const sum = verifiedWeights.reduce((total, domain) => total + (domain.weight.value ?? 0), 0);
      if (sum !== 100) {
        push(errors, `${label}.domains: verified weights sum to ${sum}, expected 100`);
      }
    } else if (verifiedWeights.length > 0) {
      push(errors, `${label}.domains: verified and unverified weights are mixed`);
    }
    for (const [index, domain] of exam.domains.entries()) {
      if (!domain.name.trim()) push(errors, `${label}.domains[${index}]: empty name`);
      validateFact(domain.weight, `${label}.domains[${index}].weight`, errors);
    }
  }

  for (const sourceId of exam.redditSourceIds) {
    const source = getEvidence(sourceId);
    if (!source) {
      push(errors, `${label}: Reddit source ${sourceId} is not registered`);
    } else if (source.type !== 'reddit-community') {
      push(errors, `${label}: source ${sourceId} is not reddit-community`);
    }
  }

  for (const source of exam.evidence) {
    checkEvidenceSource(source, `${label}.evidence`, errors);
  }

  if (exam.lastVerified !== undefined && !isIsoDate(exam.lastVerified)) {
    push(errors, `${label}.lastVerified: non-ISO date`);
  }
};

const checkUniqueRecords = (
  records: readonly { id: string; code: string; slug: string }[],
  label: string,
  errors: string[]
): void => {
  const ids = new Set<string>();
  const codes = new Set<string>();
  const slugs = new Set<string>();

  for (const record of records) {
    if (ids.has(record.id)) push(errors, `${label}: duplicate id ${record.id}`);
    if (codes.has(record.code)) push(errors, `${label}: duplicate code ${record.code}`);
    if (slugs.has(record.slug)) push(errors, `${label}: duplicate slug ${record.slug}`);
    ids.add(record.id);
    codes.add(record.code);
    slugs.add(record.slug);
  }
};

const checkOptionalIsoDate = (
  value: string | null,
  label: string,
  errors: string[]
): void => {
  if (value !== null && !isIsoDate(value)) {
    push(errors, `${label} is not ISO`);
  }
};

const validateVoucher = (voucher: VoucherEntry, errors: string[]): void => {
  const label = `voucher ${voucher.id}`;
  if (!voucher.id.trim()) push(errors, `${label}: empty id`);
  if (!isOneOf(voucher.availabilityStatus, VOUCHER_STATUSES)) {
    push(errors, `${label}: invalid availability status ${String(voucher.availabilityStatus)}`);
  }
  if (!isOneOf(voucher.awardBasis, VOUCHER_AWARD_BASE_VALUES)) {
    push(errors, `${label}: invalid award basis ${String(voucher.awardBasis)}`);
  }
  if (!isOneOf(voucher.verificationStatus, VERIFICATION_STATUSES)) {
    push(errors, `${label}: invalid verification status`);
  }
  for (const tier of voucher.examLevels) {
    if (!isOneOf(tier, TIERS)) push(errors, `${label}: invalid exam tier ${String(tier)}`);
  }

  checkOptionalIsoDate(voucher.startsAt, `${label}: startsAt`, errors);
  checkOptionalIsoDate(voucher.expiresAt, `${label}: expiresAt`, errors);
  checkOptionalIsoDate(voucher.purchaseDeadline, `${label}: purchaseDeadline`, errors);
  checkOptionalIsoDate(voucher.participationDeadline, `${label}: participationDeadline`, errors);
  checkOptionalIsoDate(voucher.claimDeadline, `${label}: claimDeadline`, errors);
  checkOptionalIsoDate(voucher.initialExamDeadline, `${label}: initialExamDeadline`, errors);
  checkOptionalIsoDate(voucher.retakeDeadline, `${label}: retakeDeadline`, errors);

  if (voucher.startsAt && voucher.expiresAt && voucher.expiresAt < voucher.startsAt) {
    push(errors, `${label}: expiresAt is before startsAt`);
  }
  if (voucher.startsAt && voucher.purchaseDeadline && voucher.purchaseDeadline < voucher.startsAt) {
    push(errors, `${label}: purchaseDeadline is before startsAt`);
  }
  if (voucher.expiresAt && voucher.purchaseDeadline && voucher.purchaseDeadline > voucher.expiresAt) {
    push(errors, `${label}: purchaseDeadline is after expiresAt`);
  }
  if (
    voucher.startsAt &&
    voucher.participationDeadline &&
    voucher.participationDeadline < voucher.startsAt
  ) {
    push(errors, `${label}: participationDeadline is before startsAt`);
  }
  if (
    voucher.expiresAt &&
    voucher.participationDeadline &&
    voucher.participationDeadline > voucher.expiresAt
  ) {
    push(errors, `${label}: participationDeadline is after expiresAt`);
  }
  if (voucher.startsAt && voucher.claimDeadline && voucher.claimDeadline < voucher.startsAt) {
    push(errors, `${label}: claimDeadline is before startsAt`);
  }
  if (
    voucher.startsAt &&
    voucher.initialExamDeadline &&
    voucher.initialExamDeadline < voucher.startsAt
  ) {
    push(errors, `${label}: initialExamDeadline is before startsAt`);
  }
  if (
    voucher.initialExamDeadline &&
    voucher.retakeDeadline &&
    voucher.retakeDeadline < voucher.initialExamDeadline
  ) {
    push(errors, `${label}: retakeDeadline is before initialExamDeadline`);
  }

  if (voucher.availabilityStatus === 'active') {
    if (voucher.verificationStatus !== 'verified') {
      push(errors, `${label}: unverified voucher is marked active`);
    }
    if (
      !voucher.discountLabel?.trim() ||
      !voucher.eligibility?.trim() ||
      !voucher.eligibleAudience?.trim() ||
      !voucher.countryOrRegion?.trim() ||
      !voucher.geographicRestrictions?.trim() ||
      !voucher.startsAt ||
      !voucher.expiresAt ||
      voucher.evidence.length === 0
    ) {
      push(errors, `${label}: active voucher lacks exact terms`);
    }
    if (!voucher.expiresAt || voucher.expiresAt < VOUCHER_REFERENCE_ISO) {
      push(errors, `${label}: active voucher is expired`);
    }
    if (!voucher.startsAt || voucher.startsAt > VOUCHER_REFERENCE_ISO) {
      push(errors, `${label}: active voucher has not started`);
    }
    if (voucher.purchaseDeadline && voucher.purchaseDeadline < VOUCHER_REFERENCE_ISO) {
      push(errors, `${label}: active voucher purchase deadline has passed`);
    }
    if (
      voucher.participationDeadline &&
      voucher.participationDeadline < VOUCHER_REFERENCE_ISO
    ) {
      push(errors, `${label}: active voucher participation window has closed`);
    }
  }

  if (voucher.availabilityStatus === 'upcoming') {
    if (!voucher.startsAt || voucher.startsAt <= VOUCHER_REFERENCE_ISO) {
      push(errors, `${label}: upcoming voucher starts on or before the reference date`);
    }
  }

  if (voucher.availabilityStatus === 'redemption-open') {
    const closed =
      (voucher.purchaseDeadline && voucher.purchaseDeadline < VOUCHER_REFERENCE_ISO) ||
      (voucher.participationDeadline && voucher.participationDeadline < VOUCHER_REFERENCE_ISO);
    if (!closed) {
      push(
        errors,
        `${label}: redemption-open voucher must have a closed purchase or participation window`
      );
    }
    const openRedemption = [
      voucher.claimDeadline,
      voucher.initialExamDeadline,
      voucher.retakeDeadline,
      voucher.expiresAt,
    ].some((deadline) => deadline !== null && deadline >= VOUCHER_REFERENCE_ISO);
    if (!openRedemption) {
      push(errors, `${label}: redemption-open voucher has no open claim, exam or voucher window`);
    }
  }

  if (voucher.availabilityStatus === 'closed-to-new-purchases') {
    const closed =
      (voucher.purchaseDeadline && voucher.purchaseDeadline < VOUCHER_REFERENCE_ISO) ||
      (voucher.participationDeadline && voucher.participationDeadline < VOUCHER_REFERENCE_ISO);
    if (!closed) {
      push(
        errors,
        `${label}: closed-to-new-purchases voucher must have a closed purchase or participation window`
      );
    }
  }

  if (voucher.availabilityStatus === 'expired') {
    const openRedemption = [
      voucher.claimDeadline,
      voucher.initialExamDeadline,
      voucher.retakeDeadline,
      voucher.expiresAt,
    ].some((deadline) => deadline !== null && deadline >= VOUCHER_REFERENCE_ISO);
    if (openRedemption) {
      push(errors, `${label}: expired voucher still has an open redemption deadline`);
    }
  }

  validateFact(voucher.officialSourceUrl, `${label}.officialSourceUrl`, errors);
  for (const source of voucher.evidence) {
    checkEvidenceSource(source, `${label}.evidence`, errors);
  }
  for (const sourceId of voucher.sourceIds) {
    if (!getEvidence(sourceId)) push(errors, `${label}: unknown source id ${sourceId}`);
  }

  if (voucher.verificationStatus === 'verified') {
    if (!isVerified(voucher.officialSourceUrl)) {
      push(errors, `${label}: verified voucher has no verified official source`);
    } else if (!isHttpUrl(voucher.officialSourceUrl.value)) {
      push(errors, `${label}: verified voucher official source is not an http(s) URL`);
    }
  }
};

const validateChangelogEntry = (entry: ChangelogEntry, errors: string[]): void => {
  const label = `changelog ${entry.id}`;
  if (!entry.id.trim()) push(errors, `${label}: empty id`);
  if (!isIsoDate(entry.date)) push(errors, `${label}: date is not ISO`);
  if (!isOneOf(entry.category, CHANGELOG_CATEGORIES)) {
    push(errors, `${label}: invalid category ${String(entry.category)}`);
  }
  if (!isOneOf(entry.verificationStatus, VERIFICATION_STATUSES)) {
    push(errors, `${label}: invalid verification status`);
  }
  if (!entry.title.trim()) push(errors, `${label}: empty title`);
  if (!entry.summary.trim()) push(errors, `${label}: empty summary`);
  for (const source of entry.evidence) {
    checkEvidenceSource(source, `${label}.evidence`, errors);
  }
  for (const sourceId of entry.sourceIds) {
    if (!getEvidence(sourceId)) push(errors, `${label}: unknown source id ${sourceId}`);
  }
  if (entry.verificationStatus === 'verified') {
    if (entry.evidence.length === 0) {
      push(errors, `${label}: verified entry has no evidence`);
    } else if (!entry.evidence.some((source) => isHttpUrl(source.url))) {
      push(errors, `${label}: verified entry needs an http(s) evidence URL`);
    }
  }
};

const EM_DASH_EXTENSIONS = new Set([
  'md', 'mdx', 'astro', 'ts', 'tsx', 'js', 'mjs', 'cjs', 'json', 'css', 'scss',
  'html', 'yml', 'yaml', 'txt', 'sh', 'py',
]);
const EM_DASH_SKIP_DIRS = new Set(['node_modules', 'dist', '.astro', '.git', 'public']);
const repoRoot = fileURLToPath(new URL('../', import.meta.url));

const findEmDashes = (): string[] => {
  const matches: string[] = [];
  const walk = (dir: string): void => {
    for (const entry of readdirSync(dir)) {
      const full = join(dir, entry);
      const stats = statSync(full);
      if (stats.isDirectory()) {
        if (!EM_DASH_SKIP_DIRS.has(entry)) walk(full);
        continue;
      }
      const ext = entry.includes('.') ? entry.slice(entry.lastIndexOf('.') + 1).toLowerCase() : '';
      if (!EM_DASH_EXTENSIONS.has(ext)) continue;
      if (full === join(repoRoot, 'pnpm-lock.yaml')) continue;
      const content = readFileSync(full, 'utf8');
      if (!content.includes('\u2014')) continue;
      const relative = full.slice(repoRoot.length).replace(/\\/g, '/');
      const lines = content.split(/\r?\n/);
      lines.forEach((line, index) => {
        if (line.includes('\u2014')) matches.push(`${relative}:${index + 1}`);
      });
    }
  };
  walk(repoRoot);
  return matches;
};

const validateCatalog = (): string[] => {
  const errors: string[] = [];

  for (const match of findEmDashes()) {
    push(errors, `em dash (U+2014) found in ${match}`);
  }

  const sourceIds = new Set<string>();
  for (const source of EVIDENCE_SOURCES) {
    if (sourceIds.has(source.id)) {
      push(errors, `evidence: duplicate source id ${source.id}`);
    }
    sourceIds.add(source.id);
    checkEvidenceSource(source, 'evidence', errors);
  }

  checkUniqueRecords([...EXAMS, ...RETIRED_EXAMS], 'exams', errors);
  for (const code of REQUIRED_EXAM_CODES) {
    if (!EXAMS.some((exam) => exam.code === code)) {
      push(errors, `exams: missing required candidate code ${code}`);
    }
  }
  for (const code of REQUIRED_RETIRED_CODES) {
    if (!RETIRED_EXAMS.some((exam) => exam.code === code)) {
      push(errors, `retired: missing required code ${code}`);
    }
  }
  for (const exam of EXAMS) validateExam(exam, `exam ${exam.code}`, errors);
  for (const exam of RETIRED_EXAMS) validateExam(exam, `retired ${exam.code}`, errors);

  validateResourceProviders(errors);
  validateCertificationResources(errors);
  validateCertificationProfiles(
    EXAMS.map((exam) => exam.code),
    RETIRED_EXAMS.map((exam) => exam.code),
    new Map(
      [...EXAMS, ...RETIRED_EXAMS].map((exam) => [
        exam.code,
        exam.domains.map((domain) => domain.name),
      ])
    ),
    errors
  );
  for (const profile of CERTIFICATION_PROFILES) {
    for (const evidenceId of profile.versionChanges?.evidenceIds ?? []) {
      if (!getEvidence(evidenceId)) {
        errors.push(
          `certification profile ${profile.code}: unknown versionChanges evidence id ${evidenceId}`
        );
      }
    }
  }

  checkUniqueRecords(
    VOUCHERS.map((voucher) => ({ id: voucher.id, code: voucher.id, slug: voucher.id })),
    'vouchers',
    errors
  );
  for (const voucher of VOUCHERS) validateVoucher(voucher, errors);

  const buckets = splitVouchersByExpiry(VOUCHERS, VOUCHER_REFERENCE_DATE);
  for (const voucher of buckets.active) {
    if (voucher.verificationStatus !== 'verified') {
      push(errors, `voucher ${voucher.id}: active bucket contains an unverified offer`);
    }
    if (voucher.availabilityStatus !== 'active') {
      push(errors, `voucher ${voucher.id}: active bucket contains a non-active status`);
    }
    if (!voucher.expiresAt || voucher.expiresAt < VOUCHER_REFERENCE_ISO) {
      push(errors, `voucher ${voucher.id}: active bucket contains an expired offer`);
    }
    if (voucher.purchaseDeadline && voucher.purchaseDeadline < VOUCHER_REFERENCE_ISO) {
      push(errors, `voucher ${voucher.id}: active bucket contains a closed purchase window`);
    }
    if (
      voucher.participationDeadline &&
      voucher.participationDeadline < VOUCHER_REFERENCE_ISO
    ) {
      push(errors, `voucher ${voucher.id}: active bucket contains a closed participation window`);
    }
  }
  for (const voucher of buckets.redemption) {
    if (
      voucher.availabilityStatus !== 'redemption-open' &&
      voucher.availabilityStatus !== 'closed-to-new-purchases'
    ) {
      push(errors, `voucher ${voucher.id}: redemption bucket contains an unexpected status`);
    }
  }
  for (const voucher of [...buckets.expired, ...buckets.historical]) {
    if (buckets.active.some((activeVoucher) => activeVoucher.id === voucher.id)) {
      push(errors, `voucher ${voucher.id}: expired/historical offer is also active`);
    }
  }

  const changelogIds = new Set<string>();
  for (const entry of CHANGELOG) {
    if (changelogIds.has(entry.id)) push(errors, `changelog: duplicate id ${entry.id}`);
    changelogIds.add(entry.id);
    validateChangelogEntry(entry, errors);
  }

  for (const error of validateMdxSources()) errors.push(error);
  const trackingTargets = [
    ...CERTIFICATION_RESOURCES.map((resource) => ({ label: `resource ${resource.id}`, url: resource.url })),
    ...EVIDENCE_SOURCES.map((source) => ({ label: `evidence ${source.id}`, url: source.url })),
    ...VOUCHERS.map((voucher) => ({ label: `voucher ${voucher.id}`, url: voucher.officialSourceUrl.value })),
  ];
  for (const error of validateTrackingInDataUrls(trackingTargets)) errors.push(error);

  return errors;
};

const runSelfTest = (): void => {
  const pendingErrors: string[] = [];
  validateFact<number>(
    { value: 10, status: 'pending', evidence: [] },
    'fixture.pending',
    pendingErrors
  );
  assert.ok(
    pendingErrors.some((error) => error.includes('must not carry a value')),
    'pending fact with a value must fail'
  );

  const noEvidenceErrors: string[] = [];
  validateFact<number>(
    { value: 70, status: 'verified', evidence: [] },
    'fixture.verified',
    noEvidenceErrors
  );
  assert.ok(
    noEvidenceErrors.some((error) => error.includes('no evidence source')),
    'verified fact without evidence must fail'
  );

  const redditSource = getEvidence('1d1xg1p');
  assert.ok(redditSource, 'fixture Reddit evidence source must exist');
  const redditOnlyErrors: string[] = [];
  validateFact<string>(
    { value: 'fixture claim', status: 'verified', evidence: [redditSource] },
    'fixture.reddit-only',
    redditOnlyErrors
  );
  assert.ok(
    redditOnlyErrors.some((error) => error.includes('aws-official or exam-provider')),
    'verified fact supported only by Reddit must fail'
  );

  const officialSource = getEvidence('aws-exam-guide-index');
  assert.ok(officialSource, 'fixture official evidence source must exist');
  const officialErrors: string[] = [];
  validateFact<string>(
    { value: 'fixture claim', status: 'verified', evidence: [officialSource] },
    'fixture.official',
    officialErrors
  );
  assert.equal(officialErrors.length, 0, 'verified fact with official evidence must pass');

  const conflicted: VerifiedFact<number> = {
    value: 130,
    status: 'conflicted',
    evidence: [],
  };
  assert.equal(publicValue(conflicted), null, 'conflicted value must not be public');
  assert.equal(isVerified(conflicted), false, 'conflicted fact must not be verified');

  const duplicateErrors: string[] = [];
  checkUniqueRecords(
    [
      { id: 'a', code: 'X-01', slug: 'x-one' },
      { id: 'a', code: 'X-01', slug: 'x-one' },
    ],
    'fixture',
    duplicateErrors
  );
  assert.ok(duplicateErrors.some((error) => error.includes('duplicate id')));

  const source: EvidenceSource = {
    id: 'fixture-source',
    type: 'aws-official',
    url: 'https://example.com/offer',
    title: 'Fixture source',
    accessedAt: '2026-12-02',
  };
  const base: VoucherEntry = {
    id: 'fixture-voucher',
    title: 'Fixture offer',
    availabilityStatus: 'active',
    discountLabel: '50%',
    eligibility: 'Fixture eligibility',
    eligibleAudience: 'Fixture audience',
    countryOrRegion: 'Global',
    geographicRestrictions: 'No restriction stated',
    examLevels: ['Foundational'],
    startsAt: '2026-01-01',
    expiresAt: '2026-11-30',
    purchaseDeadline: null,
    participationDeadline: null,
    claimDeadline: null,
    initialExamDeadline: null,
    retakeDeadline: null,
    awardBasis: 'guaranteed',
    officialSourceUrl: verifiedFact('https://example.com/offer', [source]),
    evidence: [source],
    verificationStatus: 'verified',
    sourceIds: [source.id],
  };
  const buckets = splitVouchersByExpiry(
    [
      base,
      { ...base, id: 'fixture-unverified', verificationStatus: 'pending' },
    ],
    VOUCHER_REFERENCE_DATE
  );
  assert.equal(buckets.active.length, 0, 'expired offer must not be active');
  assert.equal(buckets.expired.length, 1, 'expired verified offer moves to expired');
  assert.equal(buckets.unverified.length, 1, 'unverified offer stays unverified');

  const earlier = splitVouchersByExpiry([base], new Date('2026-10-01T00:00:00.000Z'));
  assert.equal(earlier.active.length, 1, 'same offer is active before its expiry');

  const redemptionFixture: VoucherEntry = {
    ...base,
    id: 'fixture-redemption',
    availabilityStatus: 'redemption-open',
    startsAt: '2026-04-15',
    expiresAt: '2026-06-30',
    purchaseDeadline: '2026-06-30',
    initialExamDeadline: '2026-12-31',
    retakeDeadline: '2027-04-30',
  };
  const redemptionBuckets = splitVouchersByExpiry(
    [redemptionFixture],
    VOUCHER_REFERENCE_DATE
  );
  assert.equal(
    redemptionBuckets.active.length,
    0,
    'redemption-only offer must never be active'
  );
  assert.equal(
    redemptionBuckets.redemption.length,
    1,
    'closed purchase with an open exam window moves to redemption'
  );

  const eventFixture: VoucherEntry = {
    ...base,
    id: 'fixture-event',
    availabilityStatus: 'redemption-open',
    startsAt: '2026-11-30',
    expiresAt: '2027-01-31',
    participationDeadline: '2026-12-04',
    participationDeadlineLabel: 'Event ended',
  };
  const eventBuckets = splitVouchersByExpiry([eventFixture], VOUCHER_REFERENCE_DATE);
  assert.equal(eventBuckets.active.length, 0, 'ended event must not be active');
  assert.equal(
    eventBuckets.redemption.length,
    1,
    'ended event with an open voucher expiry moves to redemption'
  );

  const closedFixture: VoucherEntry = {
    ...base,
    id: 'fixture-closed',
    availabilityStatus: 'closed-to-new-purchases',
    purchaseDeadline: '2026-06-30',
    expiresAt: '2026-06-30',
  };
  const closedBuckets = splitVouchersByExpiry([closedFixture], VOUCHER_REFERENCE_DATE);
  assert.equal(closedBuckets.active.length, 0, 'closed offer must not be active');
  assert.equal(closedBuckets.expired.length, 1, 'closed offer with no redemption goes to past');

  console.log('self-test: OK (16 assertions)');
};

const main = (): void => {
  const errors = validateCatalog();
  const voucherBuckets = splitVouchersByExpiry(VOUCHERS, VOUCHER_REFERENCE_DATE);
  const counts = [
    `${EXAMS.length} candidate exams`,
    `${RETIRED_EXAMS.length} retired/transition records`,
    `${VOUCHERS.length} vouchers (${voucherBuckets.active.length} active, ${voucherBuckets.redemption.length} redemption-open, ${voucherBuckets.expired.length} expired/closed)`,
    `${CHANGELOG.length} changelog entries`,
    `${EVIDENCE_SOURCES.length} evidence sources`,
    `${RESOURCE_PROVIDERS.length} resource providers`,
    `${CERTIFICATION_RESOURCES.length} certification resources`,
    `${CERTIFICATION_PROFILES.length} certification profiles`,
  ].join(', ');

  if (errors.length > 0) {
    console.error(`validate: FAILED: ${counts}`);
    for (const error of errors.slice(0, 25)) console.error(`  - ${error}`);
    if (errors.length > 25) console.error(`  ... and ${errors.length - 25} more`);
    process.exitCode = 1;
    return;
  }

  console.log(`validate: OK: ${counts}`);

  if (process.argv.includes('--self-test')) {
    try {
      runSelfTest();
    } catch (error) {
      console.error('self-test: FAILED');
      console.error(error);
      process.exitCode = 1;
    }
  }
};

main();
