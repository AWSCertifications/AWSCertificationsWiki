import { getCertificationProfile } from '../data/certification-content';
import { BUILD_REFERENCE_DATE } from '../data/build-reference';
import {
  getCertificationResources,
  getCertificationResourcesByCategory,
  getResourceEvidence,
  RESOURCE_ACCESS_LABELS,
  RESOURCE_CATEGORY_LABELS,
  RESOURCE_FLAG_LABELS,
  type CertificationResource,
} from '../data/certification-resources';
import { getVerifiedChangelog } from '../data/changelog';
import { publicValue, getEvidence } from '../data/evidence';
import { getResourceProvider } from '../data/resource-providers';
import {
  EXAMS,
  RETIRED_EXAMS,
  getExamByCode,
  getPublicLifecycle,
  type ExamLifecycle,
  type ExamMeta,
  type ExamTier,
} from '../data/exams';
import { splitVouchersByExpiry, VOUCHERS, type VoucherEntry } from '../data/vouchers';
import { getExamRoute, isArchivedExam } from './exam-links';
import { withBase } from './paths';

/** The subset of a content entry this exporter needs. */
export interface MarkdownDocEntry {
  id: string;
  body?: string;
  filePath?: string;
  data: {
    title: string;
    description?: string;
    draft?: boolean;
  };
}

export interface MarkdownExportContext {
  /** Site origin, e.g. https://awscertifications.github.io */
  origin: string;
  /** Configured base path, e.g. /AWSCertificationsWiki */
  base: string;
  /** Public docs routes, used to disambiguate page-relative and file-relative links. */
  routes?: ReadonlySet<string>;
}

const lifecycleLabels: Record<ExamLifecycle, string> = {
  current: 'Current exam',
  new: 'New exam',
  beta: 'Beta exam',
  retiring: 'Retiring exam',
  retired: 'Retired exam',
  unknown: 'Lifecycle unverified',
};

const statusLabels = {
  active: 'Active',
  upcoming: 'Upcoming',
  'closed-to-new-purchases': 'Closed to new purchases',
  'redemption-open': 'Redemption, existing holders only',
  expired: 'Expired',
  historical: 'Historical',
  unverified: 'Unverified',
} as const;

/** Public route for a docs entry id, e.g. `certs/associate/index` -> `/certs/associate/`. */
export const getDocRoute = (id: string): string => {
  const normalized = id.trim().replace(/^\/+|\/+$/g, '');
  if (!normalized || normalized === 'index') return '/';
  const withoutIndex = normalized.replace(/\/index$/, '');
  return `/${withoutIndex}/`;
};

/** Markdown endpoint route, e.g. `certs/associate/developer-associate` -> `/certs/associate/developer-associate.md`. */
export const getDocMarkdownRoute = (id: string): string => {
  const normalized = id.trim().replace(/^\/+|\/+$/g, '');
  if (!normalized || normalized === 'index') return '/index.md';
  return `/${normalized.replace(/\/index$/, '')}.md`;
};

const absolute = (path: string, { origin, base }: MarkdownExportContext): string =>
  new URL(withBase(path, base), origin).href;

const escapeCell = (value: string): string =>
  value.replace(/\r?\n+/g, ' ').replace(/\|/g, '\\|').trim();

const formatUsd = (value: number): string =>
  `${new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(value)} USD`;

const lifecycleLabel = (exam: ExamMeta): string => {
  const lifecycle = getPublicLifecycle(exam);
  return lifecycle ? lifecycleLabels[lifecycle] : 'Lifecycle unverified';
};

const examLink = (exam: ExamMeta, context: MarkdownExportContext): string =>
  `[${exam.title} (${exam.code})](${absolute(getExamRoute(exam), context)})`;

const examAliasRoute = (exam: ExamMeta): string =>
  `/certs/${exam.tier.toLowerCase()}/${exam.code.toLowerCase()}.md`;

/** Every exam-code Markdown alias and the page it mirrors. */
export const getExamMarkdownAliases = (): Array<{ id: string; route: string }> =>
  EXAMS.map((exam) => ({
    id: getExamRoute(exam).replace(/^\/+|\/+$/g, ''),
    route: examAliasRoute(exam),
  }));

const parseProps = (raw: string): string => raw.replace(/^<[A-Za-z]+/, '');

const getStringProp = (props: string, name: string): string | null =>
  props.match(new RegExp(`${name}="([^"]*)"`))?.[1] ?? null;

/** Read a JSX expression prop without trying to evaluate arbitrary code. */
const getBracedProp = (props: string, name: string): string | null => {
  const marker = `${name}={`;
  const start = props.indexOf(marker);
  if (start === -1) return null;
  const valueStart = start + marker.length;
  let depth = 1;
  for (let index = valueStart; index < props.length; index += 1) {
    if (props[index] === '{') depth += 1;
    else if (props[index] === '}') {
      depth -= 1;
      if (depth === 0) return props.slice(valueStart, index);
    }
  }
  return null;
};

const parseQuotedStrings = (value: string): string[] =>
  Array.from(value.matchAll(/'([^']*)'|"([^"]*)"/g), (match) => match[1] ?? match[2] ?? '').filter(
    Boolean
  );

const parsePathGroups = (value: string | null): string[][] => {
  if (!value) return [];
  return Array.from(value.matchAll(/\[([^\[\]]*)\]/g), (match) =>
    parseQuotedStrings(match[1])
  ).filter((group) => group.length > 0);
};

const parseOptionalEntry = (
  value: string | null
): { exams: string[]; alternatives: string[]; note: string | null } => {
  if (!value) return { exams: [], alternatives: [], note: null };
  const exams = value.match(/exams:\s*\[([^\]]*)\]/)?.[1];
  const alternatives = value.match(/alternatives:\s*\[([^\]]*)\]/)?.[1];
  if (exams !== undefined || alternatives !== undefined) {
    return {
      exams: exams ? parseQuotedStrings(exams) : [],
      alternatives: alternatives ? parseQuotedStrings(alternatives) : [],
      note: value.match(/note:\s*'([^']*)'/)?.[1] ?? null,
    };
  }
  return { exams: parseQuotedStrings(value), alternatives: [], note: null };
};

interface ThreadRef {
  id: string;
  author?: string;
  commentsReviewed?: number;
  commentsAvailable?: number;
}

const parseThreads = (props: string): ThreadRef[] => {
  const block = props.match(/threads=\{\[([\s\S]*?)\]\}/)?.[1];
  if (!block) return [];
  return Array.from(block.matchAll(/\{([^{}]*)\}/g)).flatMap((match) => {
    const object = match[1];
    const id = object.match(/id:\s*'([^']+)'/)?.[1];
    if (!id) return [];
    const commentsReviewed = object.match(/commentsReviewed:\s*(\d+)/)?.[1];
    const commentsAvailable = object.match(/commentsAvailable:\s*(\d+)/)?.[1];
    return [
      {
        id,
        author: object.match(/author:\s*'([^']+)'/)?.[1],
        commentsReviewed: commentsReviewed ? Number(commentsReviewed) : undefined,
        commentsAvailable: commentsAvailable ? Number(commentsAvailable) : undefined,
      },
    ];
  });
};

const renderResourceMarkdown = (resource: CertificationResource): string => {
  const provider = getResourceProvider(resource.providerId);
  const flags = resource.flags ?? [];
  const access =
    resource.access === 'free' && flags.includes('sampler')
      ? 'Free sampler'
      : RESOURCE_ACCESS_LABELS[resource.access];
  const labels = [
    ...(resource.providerId === 'aws' ? ['Official AWS'] : []),
    access,
    ...flags.map((flag) => RESOURCE_FLAG_LABELS[flag]),
  ];
  const evidence = getResourceEvidence(resource)[0];
  const source =
    evidence && evidence.url && /^https?:\/\//i.test(evidence.url)
      ? ` Source: [${evidence.title}](${evidence.url}).`
      : '';
  return `- **${provider?.name ?? resource.providerId}**: [${resource.title}](${resource.url}): ${labels.join(' · ')}. ${resource.summary}${
    resource.note ? ` ${resource.note}` : ''
  } Verified ${resource.verifiedAt}.${source}`;
};

const renderCertificationPage = (
  exam: ExamMeta,
  props: string,
  context: MarkdownExportContext
): { before: string[]; after: string[] } => {
  const lines: string[] = [];
  const after: string[] = [];
  const archived = isArchivedExam(exam);
  const profile = getCertificationProfile(exam.code);
  const lifecycle = getPublicLifecycle(exam);
  const officialPageUrl = publicValue(exam.officialPageUrl);
  const officialGuideUrl = publicValue(exam.officialGuideUrl);
  const releaseDate = publicValue(exam.releaseDate);
  const retirementDate = publicValue(exam.retirementDate);
  const domainRows = exam.domains
    .map((domain) => ({ name: domain.name, weight: publicValue(domain.weight) }))
    .filter((domain): domain is { name: string; weight: number } => domain.weight !== null);
  const totalWeight = domainRows.reduce((total, domain) => total + domain.weight, 0);

  lines.push(`**${exam.code} · ${exam.tier}**`, '');
  lines.push(profile.heroSummary, '');
  lines.push(`- **Lifecycle:** ${lifecycleLabel(exam)}`);
  if (releaseDate) lines.push(`- **Official release date:** ${releaseDate}`);
  if (retirementDate) lines.push(`- **Official retirement date:** ${retirementDate}`);
  lines.push('');
  if (profile.lifecycleNotice) lines.push(`> ${profile.lifecycleNotice}`, '');
  if (exam.lifecycle.notes) lines.push(`Lifecycle note: ${exam.lifecycle.notes}`, '');

  const officialActions: string[] = [];
  if (officialGuideUrl && /^https?:\/\//i.test(officialGuideUrl)) {
    officialActions.push(`[Official exam guide](${officialGuideUrl})`);
  }
  if (officialPageUrl && /^https?:\/\//i.test(officialPageUrl)) {
    officialActions.push(`[AWS certification page](${officialPageUrl})`);
  }
  if (officialActions.length > 0) {
    lines.push(`Official actions: ${officialActions.join(' · ')}`, '');
  }

  lines.push('## Exam snapshot', '');
  const facts: string[] = [];
  const duration = publicValue(exam.durationMinutes);
  const questionCount = publicValue(exam.questionCount);
  const feeUsd = publicValue(exam.feeUsd);
  const passingScore = publicValue(exam.passingScore);
  if (duration !== null) facts.push(`| Duration | ${duration} min |`);
  if (questionCount !== null) facts.push(`| Questions | ${questionCount} |`);
  if (feeUsd !== null) facts.push(`| Exam fee | ${formatUsd(feeUsd)} |`);
  if (passingScore !== null) facts.push(`| Passing score | ${passingScore} / 1000 |`);
  if (facts.length > 0) {
    lines.push('| Field | Value |', '| --- | --- |', ...facts, '');
    lines.push('Only details verified against an official source are shown.', '');
  } else {
    lines.push('Official exam details pending verification.', '');
  }
  if (lifecycle === 'beta') {
    lines.push(
      'Values reflect the current beta exam; standard-format fee and duration may differ.',
      ''
    );
  }

  if (!archived || domainRows.length > 0) {
    lines.push('## Exam blueprint', '');
    if (domainRows.length > 0) {
      lines.push('| Domain | Weight |', '| --- | --- |');
      lines.push(...domainRows.map((domain) => `| ${escapeCell(domain.name)} | ${domain.weight}% |`));
      lines.push('');
      lines.push(
        totalWeight === 100
          ? 'Weights are published in the official exam guide.'
          : `Published weights total ${totalWeight}%; no value has been adjusted.`,
        ''
      );
      for (const domain of domainRows) {
        const detail = profile.domainDetails?.[domain.name];
        if (!detail) continue;
        lines.push(`### Domain ${domainRows.indexOf(domain) + 1}: ${domain.name}`, '');
        lines.push(detail.explanation, '');
        lines.push(...detail.topics.map((topic) => `- ${topic}`), '');
        lines.push(`Source: official ${exam.code} exam guide.`, '');
      }
    } else {
      lines.push(
        "Domain weights for this historical version are not recorded in the wiki's verified data.",
        ''
      );
    }
  }
  if (profile.versionChanges) {
    lines.push('### Changes from the previous exam version', '');
    lines.push(...profile.versionChanges.items.map((item) => `- ${item}`), '');
    const sources = profile.versionChanges.evidenceIds
      .map((id) => getEvidence(id))
      .filter((source): source is NonNullable<typeof source> => source !== undefined && source.url !== null);
    if (sources.length > 0) {
      lines.push(
        `Sources: ${sources.map((source) => `[${source.title}](${source.url})`).join(' · ')}`,
        ''
      );
    }
  }

  if (archived) {
    lines.push('## Historical context', '');
    lines.push(...(profile.historicalContext ?? []).map((item) => `- ${item}`), '');
    const archivedResources = getCertificationResources(exam.code);
    if (archivedResources.length > 0) {
      lines.push('## Study resources', '');
      for (const group of getCertificationResourcesByCategory(exam.code)) {
        lines.push(`### ${RESOURCE_CATEGORY_LABELS[group.category]}`, '');
        lines.push(...group.resources.map(renderResourceMarkdown), '');
      }
    }
  } else {
    lines.push('## Study resources', '');
    const groups = getCertificationResourcesByCategory(exam.code);
    if (groups.length > 0) {
      for (const group of groups) {
        lines.push(`### ${RESOURCE_CATEGORY_LABELS[group.category]}`, '');
        if (group.category === 'practice') {
          const free = group.resources.filter((resource) => resource.access === 'free');
          const paid = group.resources.filter((resource) => resource.access !== 'free');
          if (free.length > 0) {
            lines.push('#### Free', '', ...free.map(renderResourceMarkdown), '');
          }
          if (paid.length > 0) {
            lines.push('#### Paid', '', ...paid.map(renderResourceMarkdown), '');
          }
        } else {
          lines.push(...group.resources.map(renderResourceMarkdown), '');
        }
      }
    } else {
      lines.push('No verified study resources are recorded for this exam yet.', '');
    }

    lines.push('## Preparation', '');
    if (profile.bestFor) lines.push('### Best suited for', '', profile.bestFor, '');
    if (profile.background) lines.push('### Recommended background', '', profile.background, '');
    if (profile.prepSteps) {
      lines.push('### Preparation sequence', '');
      lines.push(...profile.prepSteps.map((step, index) => `${index + 1}. ${step}`), '');
    }
    if (profile.examTips) {
      lines.push('### Exam tips', '');
      lines.push(...profile.examTips.map((tip) => `- ${tip}`), '');
    }
    if (profile.optionalHandsOnNote) {
      lines.push('### Optional hands-on', '', profile.optionalHandsOnNote, '');
      lines.push(
        `Shared practice pages: [Skill Builder labs](${absolute('/labs/aws-skill-builder/', context)}) · [Builder Center Sandbox](${absolute('/labs/builder-center-sandbox/', context)}) · [Free Tier](${absolute('/labs/free-tier/', context)}) · [Projects](${absolute('/labs/projects/', context)}).`,
        ''
      );
    }
    lines.push(
      `More guidance: [Study strategy](${absolute('/prepare/study-strategy/', context)}) · [Practice exams](${absolute('/prepare/practice-exams/', context)}) · [Practice exam scores](${absolute('/prepare/practice-exam-scores/', context)}) · [Exam guide](${absolute('/guide/', context)}).`,
      ''
    );
  }

  const relatedCodes = parseProps(props)
    .match(/related=\{\[([^\]]*)\]\}/)?.[1]
    ?.match(/[A-Z]{2,4}-C\d{2}/g);
  const relatedExams = (relatedCodes ?? [])
    .map((code) => getExamByCode(code))
    .filter((related): related is ExamMeta => related !== undefined);
  after.push('## Continue learning', '');
  after.push(profile.nextStep, '');
  if (relatedExams.length > 0) {
    after.push('### Related certifications', '');
    after.push(
      ...relatedExams.map(
        (related) => `- ${examLink(related, context)}: ${related.code} · ${related.tier}`
      ),
      ''
    );
  }
  after.push(
    `Browse [role-based certification pathways](${absolute('/pathways/', context)}) or [AWS microcredentials](${absolute('/prepare/microcredentials/', context)}).`,
    ''
  );

  after.push('## Sources', '');
  const threads = parseThreads(props);
  const threadRows = threads.flatMap((thread) => {
    const source = getEvidence(thread.id);
    if (!source || !source.url || !/^https?:\/\//i.test(source.url)) return [];
    const count =
      thread.commentsReviewed === undefined
        ? ''
        : ` (${thread.commentsReviewed}${
            thread.commentsAvailable === undefined ? '' : ` of ${thread.commentsAvailable}`
          } comments reviewed)`;
    const meta = [
      thread.author ?? 'Author not recorded',
      'r/AWSCertifications',
      source.publishedAt ?? null,
    ]
      .filter(Boolean)
      .join(', ');
    const takeaway = profile.communityTakeaways?.[thread.id];
    return [
      `- [${source.title}](${source.url}): ${meta}${count}${
        takeaway ? `\n  - Reported takeaway: ${takeaway}` : ''
      }`,
    ];
  });
  if (threadRows.length > 0) {
    after.push('### Community experiences and discussion', '');
    after.push(
      'Anecdotal candidate reports from r/AWSCertifications, not official AWS guidance or a representative sample.',
      ''
    );
    after.push(...threadRows, '');
    after.push(
      'Community views are not official AWS guidance. Threads were sampled, not read in full; comment coverage is stated above. Verify any recommendation against the current official guide before acting on it.',
      ''
    );
  }

  after.push('### Official sources and last verified', '');
  const officialSources = Array.from(
    new Map(
      exam.evidence
        .filter(
          (source) =>
            (source.type === 'aws-official' || source.type === 'exam-provider') &&
            source.url !== null &&
            /^https?:\/\//i.test(source.url)
        )
        .map((source) => [source.id, source])
    ).values()
  );
  if (officialSources.length > 0) {
    after.push(
      ...officialSources.map(
        (source) =>
          `- [${source.title}](${source.url})${source.accessedAt ? `: official source accessed ${source.accessedAt}` : ''}`
      ),
      ''
    );
  } else {
    after.push('No official source is recorded for this page yet.', '');
  }
  after.push(
    `Last verified: **${exam.lastVerified ?? 'not recorded'}**. Fields without a verified official source are hidden or marked pending.`,
    '',
    'AWS Certifications Wiki is an independent community project, not affiliated with or endorsed by Amazon Web Services.',
    ''
  );

  return { before: lines, after };
};

const renderExamHubGrid = (
  props: string,
  context: MarkdownExportContext
): string[] => {
  const heading = props.match(/heading="([^"]+)"/)?.[1];
  const examsExpression = props.match(/exams=\{([^}]+)\}/)?.[1] ?? 'EXAMS';
  let exams: readonly ExamMeta[] = EXAMS;
  if (examsExpression === 'RETIRED_EXAMS') {
    exams = RETIRED_EXAMS;
  } else {
    const tier = examsExpression.match(/getExamsByTier\('([^']+)'\)/)?.[1] as ExamTier | undefined;
    if (tier) exams = EXAMS.filter((exam) => exam.tier === tier);
  }
  const lines: string[] = [];
  if (heading) lines.push(`## ${heading}`, '');
  lines.push(
    ...exams.map((exam) => {
      const fee = publicValue(exam.feeUsd);
      const duration = publicValue(exam.durationMinutes);
      const details = [exam.tier, lifecycleLabel(exam)];
      if (fee !== null) details.push(formatUsd(fee));
      if (duration !== null) details.push(`${duration} minutes`);
      return `- ${examLink(exam, context)}: ${details.join(' · ')}`;
    }),
    ''
  );
  return lines;
};

const voucherSource = (voucher: VoucherEntry): { url: string | null; checkedAt: string | null } => {
  const url = publicValue(voucher.officialSourceUrl);
  return {
    url: url !== null && /^https?:\/\//i.test(url) ? url : null,
    checkedAt:
      voucher.officialSourceUrl.evidence.find(
        (source) => source.url && /^https?:\/\//i.test(source.url)
      )?.accessedAt ?? null,
  };
};

const offerWindow = (voucher: VoucherEntry): string =>
  `${voucher.startsAt ?? 'Not recorded'} to ${voucher.expiresAt ?? 'Not recorded'}`;

const examLevels = (voucher: VoucherEntry): string =>
  voucher.examLevels.length > 0 ? voucher.examLevels.join(', ') : 'Not specified';

const deadlineLines = (voucher: VoucherEntry): string[] => {
  const lines: string[] = [];
  if (voucher.purchaseDeadline) lines.push(`Purchases close: ${voucher.purchaseDeadline}`);
  if (voucher.participationDeadline) {
    lines.push(
      `${voucher.participationDeadlineLabel ?? 'Eligibility closed'}: ${voucher.participationDeadline}`
    );
  }
  if (voucher.claimDeadline) lines.push(`Claim by: ${voucher.claimDeadline}`);
  if (voucher.initialExamDeadline) lines.push(`Initial exam by: ${voucher.initialExamDeadline}`);
  if (voucher.retakeDeadline) lines.push(`Eligible retake by: ${voucher.retakeDeadline}`);
  return lines;
};

const renderVoucherTable = (props: string): string[] => {
  const heading = props.match(/heading="([^"]+)"/)?.[1] ?? 'Vouchers & benefits';
  const sectionsBlock = props.match(/sections=\{\[([^\]]*)\]\}/)?.[1] ?? '';
  const sections = sectionsBlock.match(/'([^']+)'/g)?.map((value) => value.replace(/'/g, '')) ?? [
    'active',
    'redemption',
    'past',
  ];
  const buckets = splitVouchersByExpiry(VOUCHERS, BUILD_REFERENCE_DATE);
  const past = [...buckets.expired, ...buckets.historical];
  const showActive = sections.includes('active');
  const showRedemption = sections.includes('redemption');
  const showPast = sections.includes('past');
  const lines: string[] = [`## ${heading}`, ''];

  const sourceCell = (voucher: VoucherEntry): string => {
    const source = voucherSource(voucher);
    if (!source.url) return 'Not recorded';
    return `[Official source](${source.url})${source.checkedAt ? `: checked ${source.checkedAt}` : ''}`;
  };

  if (showActive) {
    lines.push('### Active offers', '');
    if (buckets.active.length > 0) {
      lines.push(
        '| Offer | Discount | Eligibility | Region | Exam levels | Dates | Source |',
        '| --- | --- | --- | --- | --- | --- | --- |'
      );
      for (const voucher of buckets.active) {
        const eligibility = [
          voucher.awardBasis === 'conditional' ? 'Conditional award.' : '',
          voucher.eligibleAudience ?? voucher.eligibility ?? 'Not recorded',
          voucher.awardBasis === 'conditional'
            ? 'Meeting the training conditions does not guarantee a voucher; the award also depends on the published terms and availability.'
            : '',
          voucher.eligibility && voucher.eligibleAudience ? voucher.eligibility : '',
        ]
          .filter(Boolean)
          .join(' ');
        const dates = [
          `Offer window: ${offerWindow(voucher)}`,
          ...deadlineLines(voucher),
        ].join('; ');
        lines.push(
          `| ${escapeCell(
            voucher.notes ? `${voucher.title}: ${voucher.notes}` : voucher.title
          )} | ${escapeCell(voucher.discountLabel ?? 'Not recorded')} | ${escapeCell(
            eligibility
          )} | ${escapeCell(
            voucher.geographicRestrictions ?? voucher.countryOrRegion ?? 'Not recorded'
          )} | ${escapeCell(examLevels(voucher))} | ${escapeCell(dates)} | ${escapeCell(
            sourceCell(voucher)
          )} |`
        );
      }
      lines.push('');
    } else {
      lines.push(
        'No verified active voucher offers are listed. Offers appear here only when their terms, dates and official source are verified. Expired, closed and unverified offers are never shown as active.',
        ''
      );
    }
  }

  if (showRedemption && buckets.redemption.length > 0) {
    lines.push(
      '### Existing holders: redemption windows',
      '',
      'These campaigns are closed to new purchases. They are listed only so existing voucher holders can see the remaining exam and retake deadlines.',
      '',
      '| Offer | Status | Still available to holders | Region | Source |',
      '| --- | --- | --- | --- | --- |'
    );
    for (const voucher of buckets.redemption) {
      const closedLine = voucher.purchaseDeadline
        ? `Purchases closed: ${voucher.purchaseDeadline}`
        : voucher.participationDeadline
          ? `${voucher.participationDeadlineLabel ?? 'Eligibility closed'}: ${voucher.participationDeadline}`
          : 'Closed to new holders';
      const dates = [
        closedLine,
        ...deadlineLines(voucher).filter(
          (line) => !line.startsWith('Purchases close:') && line !== closedLine
        ),
      ].join('; ');
      lines.push(
        `| ${escapeCell(
          voucher.notes ? `${voucher.title}: ${voucher.notes}` : voucher.title
        )} | ${escapeCell(statusLabels[voucher.availabilityStatus])} | ${escapeCell(
          dates
        )} | ${escapeCell(
          voucher.geographicRestrictions ?? voucher.countryOrRegion ?? 'Not recorded'
        )} | ${escapeCell(sourceCell(voucher))} |`
      );
    }
    lines.push('');
  }

  if (buckets.upcoming.length > 0) {
    lines.push(
      `${buckets.upcoming.length} verified upcoming offer${
        buckets.upcoming.length === 1 ? ' is' : 's are'
      } not active yet and ${buckets.upcoming.length === 1 ? 'is' : 'are'} not listed as current.`,
      ''
    );
  }

  if (buckets.unverified.length > 0) {
    lines.push(
      `${buckets.unverified.length} unverified or incomplete offer record${
        buckets.unverified.length === 1 ? ' is' : 's are'
      } not shown. Unverified offers are never presented as active.`,
      ''
    );
  }

  if (showPast && past.length > 0) {
    lines.push(
      `### Past offers (${past.length})`,
      '',
      'Expired and historical offers. These are not active.',
      '',
      '| Offer | Status | Discount | Region | Dates | Source |',
      '| --- | --- | --- | --- | --- | --- |'
    );
    for (const voucher of past) {
      const dates = [
        `Offer window: ${offerWindow(voucher)}`,
        ...deadlineLines(voucher),
      ].join('; ');
      lines.push(
        `| ${escapeCell(
          voucher.notes ? `${voucher.title}: ${voucher.notes}` : voucher.title
        )} | ${escapeCell(statusLabels[voucher.availabilityStatus])} | ${escapeCell(
          voucher.discountLabel ?? 'Not recorded'
        )} | ${escapeCell(
          voucher.geographicRestrictions ?? voucher.countryOrRegion ?? 'Not recorded'
        )} | ${escapeCell(dates)} | ${escapeCell(sourceCell(voucher))} |`
      );
    }
    lines.push('');
  }

  return lines;
};

const renderHomePage = (context: MarkdownExportContext): string[] => {
  const lines: string[] = [];
  const verifiedChanges = getVerifiedChangelog();
  const verifiedLifecycles = EXAMS.filter((exam) => getPublicLifecycle(exam) !== null).length;
  const verifiedOfficialPages = EXAMS.filter(
    (exam) => publicValue(exam.officialPageUrl) !== null
  ).length;

  lines.push(
    'Community-maintained AWS certification knowledge, with every lifecycle, fee and date published only after official verification.',
    '',
    `- Verification coverage: ${verifiedLifecycles} of ${EXAMS.length} current records have a verified lifecycle; ${verifiedOfficialPages} of ${EXAMS.length} have a verified official page link.`,
    '- Counts come from this site\'s evidence records. They are not AWS statistics or pass rates.',
    ''
  );

  lines.push('## Quick access', '');
  for (const link of [
    ['Certifications', '/certs/', 'Browse current and retired exams by tier.'],
    ['Learning pathways', '/pathways/', 'Certification recommendations by job role.'],
    ['Exam guide', '/guide/', 'Choose, book and sit an AWS exam.'],
    ['Vouchers & benefits', '/vouchers/', 'Verified offers, eligibility and the exam-pass discount.'],
    ['Preparation', '/prepare/', 'Study plans, free learning and practice exams.'],
    ['Hands-on', '/labs/', 'Projects, labs and sandboxes with cost labels.'],
    ['Programs', '/programs/', 'AWS training, community and rewards programs.'],
    ['Community', '/community/', 'Rules, contribution guide and community resources.'],
  ] as const) {
    lines.push(`- [${link[0]}](${absolute(link[1], context)}): ${link[2]}`);
  }
  lines.push('');

  lines.push('## Start with three steps', '');
  lines.push(
    '1. **Shortlist a certification.** Browse by tier and exam code. Lifecycle and official details appear only where an AWS source has been recorded.',
    '2. **Check the official source.** A card links to an AWS page only after that URL is verified. Otherwise the record stays marked pending.',
    '3. **Plan study and practice.** Use the preparation and hands-on sections to find study material, practice tests and sandboxes with honest cost labels.',
    ''
  );

  lines.push('## Certification catalogue', '');
  lines.push(
    'Lifecycle, fee, duration, score and official links are tracked as separate facts; a missing verified value is hidden rather than guessed.',
    ''
  );
  for (const tier of ['Business', 'Foundational', 'Associate', 'Professional', 'Specialty'] as const) {
    const exams = EXAMS.filter((exam) => exam.tier === tier);
    if (exams.length === 0) continue;
    lines.push(`### ${tier}`, '');
    for (const exam of exams) {
      const fee = publicValue(exam.feeUsd);
      const duration = publicValue(exam.durationMinutes);
      const details = [lifecycleLabel(exam)];
      if (fee !== null) details.push(formatUsd(fee));
      if (duration !== null) details.push(`${duration} minutes`);
      lines.push(`- ${examLink(exam, context)}: ${details.join(' · ')}`);
    }
    lines.push('');
  }

  lines.push(...renderVoucherTable('heading="Vouchers and benefits"'), '');

  lines.push('## Study resources', '');
  for (const link of [
    ['Learning pathways', '/pathways/', 'Certification recommendations by job role.'],
    ['Free learning & documentation', '/prepare/free-learning/', 'Official documentation, free digital courses and exam-guide reading lists.'],
    ['Practice & exam prep', '/prepare/practice-exams/', 'Practice-test notes, score reports and study plans from the community wiki.'],
    ['Microcredentials', '/prepare/microcredentials/', 'AWS Skill Builder microcredentials, digital badges and other short-form learning.'],
  ] as const) {
    lines.push(`- [${link[0]}](${absolute(link[1], context)}): ${link[2]}`);
  }
  lines.push('');

  lines.push('## Hands-on practice', '');
  for (const link of [
    ['Projects & guided labs', '/labs/projects/', 'Step-by-step builds that connect certification objectives to real AWS services.'],
    ['Builder Center sandbox', '/labs/builder-center-sandbox/', 'Notes on using AWS Builder Center environments for safe, low-cost practice.'],
    ['AWS Skill Builder', '/labs/aws-skill-builder/', 'Official AWS courses and labs, and what the free tier does and does not include.'],
  ] as const) {
    lines.push(`- [${link[0]}](${absolute(link[1], context)}): ${link[2]}`);
  }
  lines.push('');

  lines.push('## Recent verified changes', '');
  if (verifiedChanges.length > 0) {
    for (const entry of verifiedChanges.slice(0, 6)) {
      lines.push(`- ${entry.date}: **${entry.title}** (${entry.category}): ${entry.summary}`);
    }
  } else {
    lines.push('No verified changes yet.');
  }
  lines.push('');

  lines.push('## Community', '');
  lines.push(
    `- [r/AWSCertifications](https://www.reddit.com/r/AWSCertifications/): discussions, exam experiences and study threads.`,
    `- [AWS Cloud Community on Discord](https://discord.com/servers/amazon-web-services-aws-cloud-423842546947457024): community-run discussions and study support; not AWS-endorsed.`,
    `- [GitHub repository](https://github.com/AWSCertifications/AWSCertificationsWiki): source, issues and the migration record.`,
    `- [Community hub](${absolute('/community/', context)}): what the subreddit is for and where the wiki fits.`,
    `- [Contribution guide](${absolute('/community/contributing/', context)}): how to add sources, verify facts and propose corrections.`,
    ''
  );
  lines.push(
    '**Independent community project.** AWS Certifications Wiki is not affiliated with, endorsed by, or sponsored by Amazon Web Services. AWS and all related marks are trademarks of Amazon.com, Inc. or its affiliates.',
    ''
  );
  return lines;
};

const renderRolePathwayCard = (
  props: string,
  context: MarkdownExportContext
): string[] => {
  const link = (code: string): string => {
    const exam = getExamByCode(code);
    if (!exam) return code;
    const lifecycle = getPublicLifecycle(exam);
    const suffix =
      lifecycle && lifecycle !== 'current' && lifecycle !== 'unknown'
        ? ` (${lifecycleLabels[lifecycle]})`
        : '';
    return `${examLink(exam, context)}${suffix}`;
  };
  const renderGroups = (groups: string[][]): string =>
    groups.map((group) => group.map(link).join(' → ')).join(' OR ');
  const optional = parseOptionalEntry(getBracedProp(props, 'optionalEntry'));
  const optionalParts: string[] = [];
  if (optional.exams.length > 0) {
    optionalParts.push(optional.exams.map(link).join(', '));
  }
  if (optional.alternatives.length > 0) {
    const prefix = optional.note ? `${optional.note}: ` : '';
    optionalParts.push(`${prefix}${optional.alternatives.map(link).join(' OR ')}`);
  }

  const lines: string[] = [];
  if (optionalParts.length > 0) {
    lines.push(`- **Optional foundation:** ${optionalParts.join('. ')}`);
  }
  for (const [label, prop] of [
    ['Core progression', 'corePaths'],
    ['Advanced/specialty', 'advancedPaths'],
    ['Alternative specialization', 'specializations'],
  ] as const) {
    const groups = parsePathGroups(getBracedProp(props, prop));
    if (groups.length > 0) lines.push(`- **${label}:** ${renderGroups(groups)}`);
  }
  const lifecycleNote = getStringProp(props, 'lifecycleNote');
  if (lifecycleNote) lines.push('', lifecycleNote);
  return [...lines, ''];
};

const localPath = (pathname: string, base: string): string => {
  const normalizedBase = base.replace(/\/+$/, '');
  if (!normalizedBase) return pathname || '/';
  if (pathname === normalizedBase) return '/';
  return pathname.startsWith(normalizedBase + '/')
    ? pathname.slice(normalizedBase.length)
    : pathname;
};

const resolveLink = (
  href: string,
  pageUrl: string,
  sourceUrl: string,
  context: MarkdownExportContext
): string => {
  const trimmed = href.trim();
  if (!trimmed || trimmed.startsWith('#') || /^(https?:|mailto:|tel:)/i.test(trimmed)) {
    return trimmed;
  }
  if (trimmed.startsWith('/')) {
    return new URL(withBase(trimmed, context.base), context.origin).href;
  }

  const candidates = [new URL(trimmed, pageUrl), new URL(trimmed, sourceUrl)];
  const matching = context.routes
    ? candidates.find((candidate) => {
        const path = localPath(candidate.pathname, context.base);
        const withSlash = path.endsWith('/') ? path : `${path}/`;
        return context.routes?.has(path) || context.routes?.has(withSlash);
      })
    : undefined;
  const resolved = matching ?? candidates[0];

  return new URL(
    withBase(`${resolved.pathname}${resolved.search}${resolved.hash}`, context.base),
    context.origin
  ).href;
};

const transformInline = (
  text: string,
  pageUrl: string,
  sourceUrl: string,
  context: MarkdownExportContext
): string => {
  let result = text;

  // <a href={withBase('/path/')}>label</a>
  result = result.replace(
    /<a\s+href=\{withBase\(\s*['"]([^'"]+)['"]\s*\)\}[^>]*>([\s\S]*?)<\/a>/g,
    (_match, href: string, label: string) =>
      `[${label}](${resolveLink(href, pageUrl, sourceUrl, context)})`
  );

  // <a href="https://...">label</a> and single-quoted variants.
  result = result.replace(
    /<a\s+href=(?:"([^"]+)"|'([^']+)')[^>]*>([\s\S]*?)<\/a>/g,
    (_match, doubleQuoted: string | undefined, singleQuoted: string | undefined, label: string) =>
      `[${label}](${resolveLink(doubleQuoted ?? singleQuoted ?? '', pageUrl, sourceUrl, context)})`
  );

  // The only layout JSX left in prose is a paragraph wrapper.
  result = result
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<p(?:\s[^>]*)?>/gi, '')
    .replace(/<\/p>/gi, '\n')
    .replace(/<[^>]+>/g, '');

  // Inline expressions used by catalogue index pages.
  result = result
    .replace(/\{EXAMS\.length\}/g, String(EXAMS.length))
    .replace(/\{RETIRED_EXAMS\.length\}/g, String(RETIRED_EXAMS.length))
    .replace(/\{' '\}/g, ' ');

  // Resolve Markdown links, leaving images and absolute URLs alone.
  result = result.replace(
    /(?<!!)\[([^\]\n]*)\]\(([^()\s]+)(\s+"[^"]*")?\)/g,
    (_match, label: string, href: string, title: string | undefined) =>
      `[${label}](${resolveLink(href, pageUrl, sourceUrl, context)}${title ?? ''})`
  );

  return result;
};

/** Convert an MDX docs entry to readable, portable Markdown. */
export const renderDocMarkdown = (
  entry: MarkdownDocEntry,
  context: MarkdownExportContext
): string => {
  const pageRoute = getDocRoute(entry.id);
  const pageUrl = absolute(pageRoute, context);
  // Markdown links in the source are authored relative to the content file,
  // even though Astro serves the page at a directory URL.
  const sourcePath = (
    entry.filePath?.replace(/^src[\\/]content[\\/]docs[\\/]/, '') ?? `${entry.id}.mdx`
  ).replace(/\\/g, '/');
  const sourceUrl = new URL(withBase(`/${sourcePath}`, context.base), context.origin).href;
  const body = entry.body ?? '';
  const lines = body.split(/\r?\n/);
  const output: string[] = [];
  let certificationFooter: string[] = [];
  let inFence = false;
  let inParagraph = false;

  const pushGenerated = (generated: string[]) => {
    output.push(...generated);
  };

  for (let index = 0; index < lines.length; index += 1) {
    const line = lines[index];

    if (/^\s*(```|~~~)/.test(line)) {
      inFence = !inFence;
      output.push(line);
      continue;
    }
    if (inFence) {
      output.push(line);
      continue;
    }
    if (/^\s*import\s/.test(line)) continue;

    const trimmed = line.trim();

    // The catalogue indexes wrap one paragraph in a <p class="..."> tag.
    // Drop the tag and the indentation that belongs to the MDX layout.
    if (inParagraph) {
      const closing = /<\/p>\s*$/.test(trimmed);
      output.push(
        transformInline(
          line.trimStart().replace(/<\/p>\s*$/, ''),
          pageUrl,
          sourceUrl,
          context
        )
      );
      if (closing) inParagraph = false;
      continue;
    }
    if (/^<p(?:\s[^>]*)?>/.test(trimmed)) {
      const remainder = line.replace(/^\s*<p(?:\s[^>]*)?>/, '');
      inParagraph = !/<\/p>\s*$/.test(remainder);
      output.push(
        transformInline(
          remainder.replace(/<\/p>\s*$/, ''),
          pageUrl,
          sourceUrl,
          context
        )
      );
      continue;
    }

    if (/^<CertificationPage\b/.test(trimmed)) {
      const start = index;
      while (index < lines.length && !/>\s*$/.test(lines[index])) index += 1;
      const props = lines.slice(start, index + 1).join('\n');
      const code = props.match(/code="([^"]+)"/)?.[1];
      const exam = code ? getExamByCode(code) : undefined;
      if (exam) {
        const rendered = renderCertificationPage(exam, props, context);
        pushGenerated(rendered.before);
        certificationFooter = rendered.after;
      }
      continue;
    }
    if (/^<\/CertificationPage>\s*$/.test(trimmed)) continue;

    if (/^<ExamHubGrid\b/.test(trimmed)) {
      const start = index;
      while (index < lines.length && !/\/>\s*$/.test(lines[index])) index += 1;
      pushGenerated(renderExamHubGrid(lines.slice(start, index + 1).join('\n'), context));
      continue;
    }

    if (/^<VoucherTable\b/.test(trimmed)) {
      const start = index;
      while (index < lines.length && !/\/>\s*$/.test(lines[index])) index += 1;
      pushGenerated(renderVoucherTable(lines.slice(start, index + 1).join('\n')));
      continue;
    }

    if (/^<RolePathwayCard\b/.test(trimmed)) {
      const start = index;
      while (index < lines.length && !/\/>\s*$/.test(lines[index])) index += 1;
      pushGenerated(
        renderRolePathwayCard(lines.slice(start, index + 1).join('\n'), context)
      );
      continue;
    }

    if (/^<HomePage\b/.test(trimmed)) {
      pushGenerated(renderHomePage(context));
      continue;
    }

    if (/^<Aside\b/.test(trimmed)) {
      const type = line.match(/type="([^"]+)"/)?.[1];
      const title = line.match(/title="([^"]+)"/)?.[1];
      const label = type
        ? `${type.charAt(0).toUpperCase()}${type.slice(1)}${title ? `: ${title}` : ''}`
        : title;
      const asideLines: string[] = [];
      index += 1;
      while (index < lines.length && !/^\s*<\/Aside>/.test(lines[index])) {
        asideLines.push(lines[index]);
        index += 1;
      }
      if (label) {
        output.push(`> **${label}**`, '>');
      }
      output.push(
        ...asideLines.map((asideLine) =>
          asideLine.trim()
            ? `> ${transformInline(asideLine, pageUrl, sourceUrl, context).trim()}`
            : '>'
        ),
        ''
      );
      continue;
    }

    output.push(transformInline(line, pageUrl, sourceUrl, context));
  }

  if (certificationFooter.length > 0) output.push('', ...certificationFooter);

  const title = entry.data.title;
  const description = entry.data.description;
  const header = [`# ${title}`, ''];
  if (description) header.push(description, '');
  header.push(
    `> Plain-Markdown version of the [canonical HTML page](${pageUrl}). Same content, attribution and evidence notes as the rendered page.`,
    ''
  );

  const cleaned = `${header.join('\n')}\n\n${output.join('\n')}`
    .replace(/\n{3,}/g, '\n\n')
    .replace(/[ \t]+$/gm, '')
    .trim();

  return `${cleaned}\n`;
};

export const renderUpdatesMarkdown = (): string => {
  const lines: string[] = ['## Verified changes', ''];

  for (const entry of getVerifiedChangelog()) {
    lines.push(`### ${entry.title}`, '', `- Date: ${entry.date}`, `- Category: ${entry.category}`, '', entry.summary, '');
    const sources = entry.evidence.filter(
      (source) => source.url !== null && /^https?:\/\//i.test(source.url)
    );
    if (sources.length > 0) {
      lines.push('Sources:', '');
      for (const source of sources) {
        lines.push(`- [${source.title}](${source.url})`);
      }
      lines.push('');
    }
  }

  return lines.join('\n');
};

export const renderLlmsTxt = (context: MarkdownExportContext): string => {
  const url = (path: string) => absolute(path, context);
  const lines: string[] = [];

  lines.push(
    '# AWS Certifications Wiki',
    '',
    '> Independent, community-maintained AWS certification guides, study resources, vouchers and exam information for r/AWSCertifications.',
    '',
    'AWS Certifications Wiki is a static, searchable reference for choosing an AWS certification, checking official exam facts and finding community preparation material. It is not affiliated with or endorsed by Amazon Web Services. Exam codes, lifecycle, fees, durations, domains and passing scores are published only after verification against an official AWS or Pearson VUE source; unverified fields are hidden or marked pending.',
    '',
    `Canonical site: ${url('/')}`,
    `Language: English`,
    `Source repository: https://github.com/AWSCertifications/AWSCertificationsWiki`,
    ''
  );

  lines.push('## Documentation structure', '');
  for (const link of [
    ['Home', '/', 'Entry point, verification coverage and quick links.'],
    ['Updates', '/updates/', 'Dated, verified certification, exam-guide, retirement and voucher changes.'],
    ['Certifications', '/certs/', 'Current AWS certification catalogue by tier and exam code.'],
    ['Exam guide', '/guide/', 'Getting started, exam-day experience, retakes, accommodations and benefits.'],
    ['Learning pathways', '/pathways/', 'Certification recommendations by job role.'],
    ['Vouchers & benefits', '/vouchers/', 'Verified offers, eligibility routes and the standing exam-pass benefit.'],
    ['Preparation', '/prepare/', 'Study strategy, free learning, practice exams and score interpretation.'],
    ['Hands-on', '/labs/', 'Projects, labs, sandboxes and AWS Skill Builder.'],
    ['Programs', '/programs/', 'AWS training, community, student, military and rewards programs.'],
    ['Community', '/community/', 'Subreddit context, rules, contribution guide and resources.'],
    ['Archive', '/archive/', 'Dated historical records for retired exams, expired vouchers and closed programs.'],
  ] as const) {
    lines.push(`- [${link[0]}](${url(link[1])}): ${link[2]}`);
  }
  lines.push(
    `- [Markdown source endpoint](${url('/index.md')}): Plain-Markdown representation of the home page.`
  );
  lines.push('');

  lines.push('## Certification catalogue', '');
  lines.push(
    'All links below are current public certification pages. Lifecycle, fee and duration values are shown only when verified; a missing value is not estimated.',
    ''
  );
  for (const tier of ['Business', 'Foundational', 'Associate', 'Professional', 'Specialty'] as const) {
    const exams = EXAMS.filter((exam) => exam.tier === tier);
    if (exams.length === 0) continue;
    lines.push(`### ${tier}`, '');
    for (const exam of exams) {
      const meta = [lifecycleLabel(exam)];
      const fee = publicValue(exam.feeUsd);
      const duration = publicValue(exam.durationMinutes);
      if (fee !== null) meta.push(formatUsd(fee));
      if (duration !== null) meta.push(`${duration} minutes`);
      lines.push(
        `- [${exam.title} (${exam.code})](${url(getExamRoute(exam))}): ${meta.join(' · ')}. ${exam.description}`
      );
    }
    lines.push('');
  }

  lines.push('## Certification levels', '');
  lines.push(
    '- **Business**: AI strategy, governance, adoption and business-value roles.',
    '- **Foundational**: entry-level cloud and AI literacy for candidates starting out.',
    '- **Associate**: hands-on architecture, development, data and operations roles.',
    '- **Professional**: senior architecture, DevOps and generative AI roles.',
    '- **Specialty**: deep security and advanced networking practice.',
    '- **Retired and transition versions**: historical records kept for context, not current study plans.',
    ''
  );

  lines.push('## Learning pathways', '');
  lines.push(
    `- [Learning pathways](${url('/pathways/')}): certification recommendations by job role; ordering is not a mandatory prerequisite.`,
    ''
  );

  lines.push('## Vouchers and benefits', '');
  lines.push(
    `- [Vouchers and exam discounts](${url('/vouchers/')}): verified offers, classification of active/closed/expired states and source links.`,
    `- [Active offers](${url('/vouchers/active/')}): only offers open at build time with verified terms.`,
    `- [Voucher eligibility](${url('/vouchers/eligibility/')}): employer, partner, student, event and exam-pass routes.`,
    `- [Exam Pass Benefit](${url('/vouchers/exam-pass-benefit/')}): the standing 50% benefit after passing an AWS exam.`,
    `- [Voucher archive](${url('/vouchers/archive/')}): closed campaigns and redemption windows for existing holders.`,
    '',
    'Expired or unverified offers are never presented as active. Community-reported codes are not published as verified offers.',
    ''
  );

  lines.push('## Preparation', '');
  for (const [title, path] of [
    ['Preparation overview', '/prepare/'],
    ['Study strategy', '/prepare/study-strategy/'],
    ['Free learning', '/prepare/free-learning/'],
    ['Practice exams', '/prepare/practice-exams/'],
    ['Practice exam scores', '/prepare/practice-exam-scores/'],
    ['Microcredentials', '/prepare/microcredentials/'],
    ['Digital badges', '/prepare/digital-badges/'],
  ] as const) {
    lines.push(`- [${title}](${url(path)})`);
  }
  lines.push('');

  lines.push('## Hands-on practice', '');
  for (const [title, path] of [
    ['Hands-on overview', '/labs/'],
    ['Projects and labs', '/labs/projects/'],
    ['Builder Center sandbox', '/labs/builder-center-sandbox/'],
    ['AWS Free Tier', '/labs/free-tier/'],
    ['AWS Skill Builder', '/labs/aws-skill-builder/'],
  ] as const) {
    lines.push(`- [${title}](${url(path)})`);
  }
  lines.push('');

  lines.push('## Community and contribution', '');
  lines.push(
    `- [Community overview](${url('/community/')}): how the subreddit and this wiki fit together.`,
    `- [Community rules](${url('/community/rules/')}): posting standards, academic integrity and voucher-transfer rules.`,
    `- [Contributing](${url('/community/contributing/')}): evidence requirements, review and correction workflow.`,
    `- [Community resources](${url('/community/resources/')}): official starting points and selected threads.`,
    `- [AWS Cloud Community on Discord](https://discord.com/servers/amazon-web-services-aws-cloud-423842546947457024): community-run discussions and study support; not AWS-endorsed.`,
    `- [GitHub repository](https://github.com/AWSCertifications/AWSCertificationsWiki): source and issue tracker.`,
    ''
  );

  lines.push('## Updates', '');
  lines.push(
    `- [Verified changes](${url('/#changes')}): dated certification, exam-guide, retirement, voucher and program-directory changes confirmed against official sources.`,
    `- [RSS feed](${url('/rss.xml')}): the same verified changelog entries.`,
    `- [Sitemap](${url('/sitemap-index.xml')}): generated public route index.`,
    ''
  );

  lines.push('## Plain Markdown endpoints', '');
  lines.push(
    'Every public documentation page has a `.md` endpoint with the same content as the HTML page. Leaf pages replace the trailing slash with `.md`; section indexes use `/section.md`; the home page is `/index.md`. Examples:',
    '',
    `- ${url('/certs/associate/developer-associate.md')}`,
    `- ${url('/certs/professional/solutions-architect-professional.md')}`,
    `- ${url('/pathways.md')}`,
    `- ${url('/prepare/study-strategy.md')}`,
    '',
    `Exam-code aliases are also available, such as [DVA-C03](${url('/certs/associate/dva-c03.md')}) and [SAP-C03](${url('/certs/professional/sap-c03.md')}). Raw JSON, internal research notes, extraction files and drafts are not published.`,
    ''
  );

  lines.push('## Archive and history', '');
  lines.push(
    `- [Archive overview](${url('/archive/')})`,
    `- [Retired certifications](${url('/certs/archive/')})`,
    `- [Expired vouchers](${url('/vouchers/archive/')})`,
    `- [Discontinued programs](${url('/archive/discontinued-programs/')})`,
    `- [ETC rewards archive](${url('/archive/etc-rewards/')})`,
    `- [Cloud Institute (historical)](${url('/archive/cloud-institute/')})`,
    ''
  );

  lines.push('## Evidence and reuse', '');
  lines.push(
    'Material facts carry an official source URL and a last-verified date. Community advice is attributed to its author and thread, and is not official AWS guidance. Exam details can change; check the linked official page before booking. The site is an independent community project under the repository license.',
    ''
  );

  return lines.join('\n');
};
