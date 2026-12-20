import {
  evidenceByIds,
  pendingFact,
  publicValue,
  verifiedFact,
  type EvidenceSource,
  type VerifiedFact,
} from './evidence';

export type ExamTier = 'Business' | 'Foundational' | 'Associate' | 'Professional' | 'Specialty';

export type ExamLifecycle = 'current' | 'new' | 'beta' | 'retiring' | 'retired' | 'unknown';

export interface ExamDomain {
  name: string;
  weight: VerifiedFact<number>;
}

export interface ExamMeta {
  id: string;
  slug: string;
  code: string;
  title: string;
  shortTitle?: string;
  tier: ExamTier;
  description: string;
  lifecycle: VerifiedFact<ExamLifecycle>;
  durationMinutes: VerifiedFact<number>;
  questionCount: VerifiedFact<number>;
  feeUsd: VerifiedFact<number>;
  passingScore: VerifiedFact<number>;
  officialPageUrl: VerifiedFact<string>;
  officialGuideUrl: VerifiedFact<string>;
  releaseDate: VerifiedFact<string>;
  retirementDate: VerifiedFact<string>;
  domains: ExamDomain[];
  redditSourceIds: string[];
  evidence: EvidenceSource[];
  lastVerified?: string;
}

/** A fresh evidence array per fact keeps verification metadata independent. */
const verified = <T>(
  value: T,
  sourceIds: readonly string[],
  notes?: string
): VerifiedFact<T> => verifiedFact(value, evidenceByIds(sourceIds), notes);

const domainWeights = (
  guideId: string,
  entries: ReadonlyArray<readonly [string, number]>
): ExamDomain[] =>
  entries.map(([name, weight]) => ({
    name,
    weight: verified(
      weight,
      [guideId],
      `Domain weight published in the official ${guideId} exam guide.`
    ),
  }));

const LAST_VERIFIED = '2026-12-02';

export const EXAMS: readonly ExamMeta[] = [
  {
    id: 'exam-aib-c01',
    slug: 'ai-business-strategist',
    code: 'AIB-C01',
    title: 'AWS Certified AI Business Strategist',
    tier: 'Business',
    description:
      'Business-tier certification for professionals who evaluate, champion, or scale AI initiatives. It covers AI strategy, governance, responsible AI, and organizational adoption rather than technical implementation.',
    lifecycle: verified(
      'beta',
      ['aib-c01-official-page', 'aws-aib-c01-beta-announcement'],
      'Beta delivery began 2026-09-29. Still beta on 2026-12-16; AWS has not announced a general-availability date.'
    ),
    durationMinutes: verified(
      170,
      ['aib-c01-official-page'],
      'Beta exam duration. The AIB-C01 exam guide states 130 minutes for the standard format; the beta uses 85 questions and 170 minutes.'
    ),
    questionCount: verified(
      85,
      ['aib-c01-official-page'],
      'Beta exam question count. The standard format will use fewer questions under the AWS beta-exam policy.'
    ),
    feeUsd: verified(
      50,
      ['aib-c01-official-page'],
      'Beta price. The same AWS page states the standard exam price is USD 100.'
    ),
    passingScore: pendingFact(
      'The standard-format guide states a minimum scaled passing score of 700 for the standard exam. The AWS certification page does not publish a separate beta passing score; confirm beta scoring with AWS rather than inferring it.'
    ),
    officialPageUrl: verified(
      'https://aws.amazon.com/certification/certified-ai-business-strategist/',
      ['aib-c01-official-page']
    ),
    officialGuideUrl: verified(
      'https://docs.aws.amazon.com/aws-certification/latest/ai-business-strategist-01/ai-business-strategist-01.html',
      ['aib-c01-exam-guide'],
      'The AWS certification page links the short ai-business-strategist-01.html path, which redirects to this guide.'
    ),
    releaseDate: verified(
      '2026-09-29',
      ['aws-aib-c01-beta-announcement'],
      'First day of beta exam delivery.'
    ),
    retirementDate: pendingFact('No retirement date. The exam is in beta.'),
    domains: domainWeights('aib-c01-exam-guide', [
      ['AI Fundamentals and Literacy', 24],
      ['AI Strategy and Business Value Creation', 28],
      ['AI Governance and Responsible AI Leadership', 24],
      ['Business Readiness, Leadership, and AI Transformation', 24],
    ]),
    redditSourceIds: [
      '1wtz7gu',
      '1wu3e1w',
      '1wwsvrp',
      '1x6d3n9',
      '1x6fin2',
      '1xhqc2i',
      '1y5dg8s',
      '1yb1e1i',
    ],
    evidence: evidenceByIds([
      'aib-c01-official-page',
      'aib-c01-exam-guide',
      'aws-aib-c01-beta-announcement',
      'aib-skillbuilder-learning-plan',
      'aib-skillbuilder-exam-prep-plan',
      'aib-official-question-set',
      'aib-skillbuilder-exam-prep-access',
      'aib-skillbuilder-exam-prep-faq',
      'aib-aws-builder-preparation-article',
      'aib-aws-cert-policies',
      '1wtz7gu',
      '1wu3e1w',
      '1wwsvrp',
      '1x6d3n9',
      '1x6fin2',
      '1xhqc2i',
      '1y5dg8s',
      '1yb1e1i',
    ]),
    lastVerified: '2026-12-16',
  },
  {
    id: 'exam-clf-c02',
    slug: 'cloud-practitioner',
    code: 'CLF-C02',
    title: 'AWS Certified Cloud Practitioner',
    tier: 'Foundational',
    description:
      'Foundational certification validating a high-level understanding of AWS Cloud, services, and terminology. It is intended as an entry point for candidates without a technical background.',
    lifecycle: verified(
      'current',
      ['clf-c02-official-page'],
      'The exam remains current. The Italian and German language versions retire after 2026-12-31; the exam itself is not retiring.'
    ),
    durationMinutes: verified(90, ['clf-c02-official-page']),
    questionCount: verified(
      65,
      ['clf-c02-official-page', 'clf-c02-exam-guide'],
      '65 questions are presented; 50 questions affect the score.'
    ),
    feeUsd: verified(100, ['clf-c02-official-page']),
    passingScore: verified(700, ['clf-c02-exam-guide']),
    officialPageUrl: verified(
      'https://aws.amazon.com/certification/certified-cloud-practitioner/',
      ['clf-c02-official-page']
    ),
    officialGuideUrl: verified(
      'https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02.html',
      ['clf-c02-exam-guide']
    ),
    releaseDate: verified(
      '2023-09-19',
      ['aws-clf-c02-announcement'],
      'First day the CLF-C02 exam was available.'
    ),
    retirementDate: pendingFact('No exam retirement announced.'),
    domains: domainWeights('clf-c02-exam-guide', [
      ['Cloud Concepts', 24],
      ['Security and Compliance', 30],
      ['Cloud Technology and Services', 34],
      ['Billing, Pricing, and Support', 12],
    ]),
    redditSourceIds: ['1d1xg1p'],
    evidence: evidenceByIds([
      'clf-c02-official-page',
      'clf-c02-exam-guide',
      'aws-clf-c02-announcement',
      '1d1xg1p',
    ]),
    lastVerified: '2026-12-16',
  },
  {
    id: 'exam-aif-c01',
    slug: 'ai-practitioner',
    code: 'AIF-C01',
    title: 'AWS Certified AI Practitioner',
    tier: 'Foundational',
    description:
      'Foundational certification validating AI, machine learning, and generative AI knowledge for business professionals, including responsible AI and security fundamentals.',
    lifecycle: verified(
      'current',
      ['aif-c01-official-page'],
      'The exam remains current. The Italian and German language versions retired after 2026-10-15; the exam itself is not retiring.'
    ),
    durationMinutes: verified(90, ['aif-c01-official-page']),
    questionCount: verified(
      65,
      ['aif-c01-official-page', 'aif-c01-exam-guide'],
      '65 questions are presented; 50 questions affect the score.'
    ),
    feeUsd: verified(100, ['aif-c01-official-page']),
    passingScore: verified(700, ['aif-c01-exam-guide']),
    officialPageUrl: verified(
      'https://aws.amazon.com/certification/certified-ai-practitioner/',
      ['aif-c01-official-page']
    ),
    officialGuideUrl: verified(
      'https://docs.aws.amazon.com/aws-certification/latest/ai-practitioner-01/ai-practitioner-01.html',
      ['aif-c01-exam-guide']
    ),
    releaseDate: pendingFact('No primary AWS release-date statement was retrieved.'),
    retirementDate: pendingFact('No exam retirement announced.'),
    domains: domainWeights('aif-c01-exam-guide', [
      ['Fundamentals of AI and ML', 20],
      ['Fundamentals of GenAI', 24],
      ['Applications of Foundation Models', 28],
      ['Guidelines for Responsible AI', 14],
      ['Security, Compliance, and Governance for AI Solutions', 14],
    ]),
    redditSourceIds: ['1eazhs2'],
    evidence: evidenceByIds(['aif-c01-official-page', 'aif-c01-exam-guide', '1eazhs2']),
    lastVerified: '2026-12-04',
  },
  {
    id: 'exam-saa-c03',
    slug: 'solutions-architect-associate',
    code: 'SAA-C03',
    title: 'AWS Certified Solutions Architect - Associate',
    tier: 'Associate',
    description:
      'Associate certification for cloud engineers, systems administrators, developers and IT professionals designing secure, resilient, high-performing and cost-optimized AWS architectures.',
    lifecycle: verified(
      'current',
      ['saa-c03-official-page', 'saa-c03-exam-guide'],
      'SAA-C03 remains current under exam guide version 1.1 (published 2026-10-29). The Italian language version retires after 2026-12-31; the exam itself is not retiring.'
    ),
    durationMinutes: verified(130, ['saa-c03-official-page', 'saa-c03-exam-guide']),
    questionCount: verified(
      65,
      ['saa-c03-official-page', 'saa-c03-exam-guide'],
      '65 questions are presented: 50 scored and 15 unscored.'
    ),
    feeUsd: verified(150, ['saa-c03-official-page']),
    passingScore: verified(720, ['saa-c03-exam-guide']),
    officialPageUrl: verified(
      'https://aws.amazon.com/certification/certified-solutions-architect-associate/',
      ['saa-c03-official-page']
    ),
    officialGuideUrl: verified(
      'https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03.html',
      ['saa-c03-exam-guide']
    ),
    releaseDate: pendingFact('No primary AWS release-date statement was retrieved.'),
    retirementDate: pendingFact('No exam retirement announced.'),
    domains: domainWeights('saa-c03-exam-guide', [
      ['Design Secure Architectures', 30],
      ['Design Resilient Architectures', 26],
      ['Design High-Performing Architectures', 24],
      ['Design Cost-Optimized Architectures', 20],
    ]),
    redditSourceIds: ['1d5kkuw'],
    evidence: evidenceByIds([
      'saa-c03-official-page',
      'saa-c03-exam-guide',
      'saa-c03-exam-guide-revisions',
      '1d5kkuw',
    ]),
    lastVerified: '2026-12-17',
  },
  {
    id: 'exam-dva-c03',
    slug: 'developer-associate',
    code: 'DVA-C03',
    title: 'AWS Certified Developer - Associate',
    tier: 'Associate',
    description:
      'Associate certification for developing, testing, deploying, and debugging cloud applications on AWS, including AI-assisted development and modern CI/CD workflows.',
    lifecycle: verified(
      'current',
      ['dva-c03-official-page', 'aws-september-2026-offerings'],
      'GA delivery began 2026-12-01; DVA-C02 was last available on 2026-11-30.'
    ),
    durationMinutes: verified(130, ['dva-c03-official-page']),
    questionCount: verified(
      65,
      ['dva-c03-official-page', 'dva-c03-exam-guide'],
      '65 questions are presented; 50 questions affect the score.'
    ),
    feeUsd: verified(150, ['dva-c03-official-page']),
    passingScore: verified(720, ['dva-c03-exam-guide']),
    officialPageUrl: verified(
      'https://aws.amazon.com/certification/certified-developer-associate/',
      ['dva-c03-official-page']
    ),
    officialGuideUrl: verified(
      'https://docs.aws.amazon.com/aws-certification/latest/developer-associate-03/developer-associate-03.html',
      ['dva-c03-exam-guide']
    ),
    releaseDate: verified(
      '2026-12-01',
      ['aws-september-2026-offerings'],
      'First day of DVA-C03 GA delivery.'
    ),
    retirementDate: pendingFact('No retirement announced for DVA-C03.'),
    domains: domainWeights('dva-c03-exam-guide', [
      ['Development with AWS Services', 30],
      ['Security', 26],
      ['Testing and Deployment', 22],
      ['Troubleshooting and Optimization', 22],
    ]),
    redditSourceIds: [],
    evidence: evidenceByIds([
      'dva-c03-official-page',
      'dva-c03-exam-guide',
      'dva-c03-comparison',
      'aws-september-2026-offerings',
    ]),
    lastVerified: '2026-12-16',
  },
  {
    id: 'exam-soa-c03',
    slug: 'cloudops-engineer-associate',
    code: 'SOA-C03',
    title: 'AWS Certified CloudOps Engineer - Associate',
    tier: 'Associate',
    description:
      'Associate certification, formerly AWS Certified SysOps Administrator - Associate, for deploying, managing, and operating workloads on AWS.',
    lifecycle: verified(
      'current',
      ['soa-c03-official-page'],
      'SOA-C03 is the current exam. Its Simplified Chinese and Korean versions were retired after 2026-11-19. SOA-C02 was last available on 2025-09-29.'
    ),
    durationMinutes: verified(130, ['soa-c03-official-page']),
    questionCount: verified(
      65,
      ['soa-c03-official-page', 'soa-c03-exam-guide'],
      '65 questions are presented; 50 questions affect the score.'
    ),
    feeUsd: verified(150, ['soa-c03-official-page']),
    passingScore: verified(720, ['soa-c03-exam-guide']),
    officialPageUrl: verified(
      'https://aws.amazon.com/certification/certified-cloudops-engineer-associate/',
      ['soa-c03-official-page']
    ),
    officialGuideUrl: verified(
      'https://docs.aws.amazon.com/aws-certification/latest/sysops-administrator-associate-03/sysops-administrator-associate-03.html',
      ['soa-c03-exam-guide']
    ),
    releaseDate: verified(
      '2025-09-30',
      ['soa-c03-comparison'],
      'SOA-C03 was in use beginning 2025-09-30; SOA-C02 was in use until 2025-09-29.'
    ),
    retirementDate: pendingFact('No retirement announced for SOA-C03.'),
    domains: domainWeights('soa-c03-exam-guide', [
      ['Monitoring, Logging, Analysis, Remediation, and Performance Optimization', 22],
      ['Reliability and Business Continuity', 22],
      ['Deployment, Provisioning, and Automation', 22],
      ['Security and Compliance', 16],
      ['Networking and Content Delivery', 18],
    ]),
    redditSourceIds: ['1ncudf1'],
    evidence: evidenceByIds([
      'soa-c03-official-page',
      'soa-c03-exam-guide',
      'soa-c03-comparison',
      '1ncudf1',
    ]),
    lastVerified: '2026-12-18',
  },
  {
    id: 'exam-dea-c01',
    slug: 'data-engineer-associate',
    code: 'DEA-C01',
    title: 'AWS Certified Data Engineer - Associate',
    tier: 'Associate',
    description:
      'Associate certification for implementing data pipelines and data stores on AWS, including ingestion, transformation, operations, security, and governance.',
    lifecycle: verified('current', ['dea-c01-official-page']),
    durationMinutes: verified(130, ['dea-c01-official-page']),
    questionCount: verified(
      65,
      ['dea-c01-official-page', 'dea-c01-exam-guide'],
      '65 questions are presented; 50 questions affect the score.'
    ),
    feeUsd: verified(150, ['dea-c01-official-page']),
    passingScore: verified(720, ['dea-c01-exam-guide']),
    officialPageUrl: verified(
      'https://aws.amazon.com/certification/certified-data-engineer-associate/',
      ['dea-c01-official-page']
    ),
    officialGuideUrl: verified(
      'https://docs.aws.amazon.com/aws-certification/latest/data-engineer-associate-01/data-engineer-associate-01.html',
      ['dea-c01-exam-guide']
    ),
    releaseDate: pendingFact('No primary AWS release-date statement was retrieved.'),
    retirementDate: pendingFact('No exam retirement announced.'),
    domains: domainWeights('dea-c01-exam-guide', [
      ['Data Ingestion and Transformation', 34],
      ['Data Store Management', 26],
      ['Data Operations and Support', 22],
      ['Data Security and Governance', 18],
    ]),
    redditSourceIds: ['195sbcj'],
    evidence: evidenceByIds(['dea-c01-official-page', 'dea-c01-exam-guide', '195sbcj']),
    lastVerified: LAST_VERIFIED,
  },
  {
    id: 'exam-mla-c02',
    slug: 'machine-learning-engineer-associate',
    code: 'MLA-C02',
    title: 'AWS Certified Machine Learning Engineer - Associate',
    tier: 'Associate',
    description:
      'Associate certification for building, deploying, maintaining, and monitoring machine learning and generative AI solutions on AWS, including foundation models and agentic workflows.',
    lifecycle: verified(
      'beta',
      ['mla-c02-official-page', 'aws-september-2026-offerings'],
      'Beta registration opened 2026-09-01; MLA-C01 English delivery ended 2026-09-28; beta delivery began 2026-09-29 in English. GA delivery begins 2027-01-14 per the AWS blog of 2026-09-01, and MLA-C01 retires in all languages that day; the last day to take MLA-C01 is 2027-01-13. The AWS certification page currently lists the GA dates as TBD.'
    ),
    durationMinutes: verified(170, ['mla-c02-official-page'], 'Beta exam duration.'),
    questionCount: verified(85, ['mla-c02-official-page'], 'Beta exam question count.'),
    feeUsd: verified(75, ['mla-c02-official-page'], 'Beta price USD 75; AWS has not published a post-beta standard price in the retrieved sources.'),
    passingScore: pendingFact(
      'The standard exam guide states a minimum scaled passing score of 720; its pass or fail threshold does not apply to the beta examination, and AWS does not publish a beta passing score.'
    ),
    officialPageUrl: verified(
      'https://aws.amazon.com/certification/certified-machine-learning-engineer-associate/',
      ['mla-c02-official-page']
    ),
    officialGuideUrl: verified(
      'https://docs.aws.amazon.com/aws-certification/latest/machine-learning-engineer-associate-02/machine-learning-engineer-associate-02.html',
      ['mla-c02-exam-guide']
    ),
    releaseDate: verified(
      '2026-09-29',
      ['aws-september-2026-offerings'],
      'First day of MLA-C02 beta delivery.'
    ),
    retirementDate: pendingFact('MLA-C02 is in beta; no retirement date applies.'),
    domains: domainWeights('mla-c02-exam-guide', [
      ['Data Preparation for ML and AI', 28],
      ['ML Model and Foundation Model (FM) Development', 24],
      ['Deployment and Orchestration of ML and AI Workflows', 24],
      ['Operating, Monitoring, and Securing ML and AI Solutions', 24],
    ]),
    redditSourceIds: ['1fn0hrw'],
    evidence: evidenceByIds([
      'mla-c02-official-page',
      'mla-c02-exam-guide',
      'mla-c02-update-blog',
      'mla-c02-comparison',
      'aws-september-2026-offerings',
      '1fn0hrw',
    ]),
    lastVerified: '2026-12-17',
  },
  {
    id: 'exam-sap-c03',
    slug: 'solutions-architect-professional',
    code: 'SAP-C03',
    title: 'AWS Certified Solutions Architect - Professional',
    tier: 'Professional',
    description:
      'Professional certification for designing complex, secure, cost-optimized, resilient, and automated AWS architectures across multi-account environments.',
    lifecycle: verified(
      'current',
      ['sap-c03-official-page', 'aws-september-2026-offerings'],
      'GA delivery began 2026-11-17; SAP-C02 was last available on 2026-11-16.'
    ),
    durationMinutes: verified(180, ['sap-c03-official-page']),
    questionCount: verified(
      75,
      ['sap-c03-official-page', 'sap-c03-exam-guide'],
      '75 questions are presented: 65 scored questions affect the score and 10 questions are unscored.'
    ),
    feeUsd: verified(300, ['sap-c03-official-page']),
    passingScore: verified(750, ['sap-c03-exam-guide']),
    officialPageUrl: verified(
      'https://aws.amazon.com/certification/certified-solutions-architect-professional/',
      ['sap-c03-official-page']
    ),
    officialGuideUrl: verified(
      'https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-professional-03/solutions-architect-professional-03.html',
      ['sap-c03-exam-guide']
    ),
    releaseDate: verified(
      '2026-11-17',
      ['aws-september-2026-offerings'],
      'First day of SAP-C03 GA delivery.'
    ),
    retirementDate: pendingFact('No retirement announced for SAP-C03.'),
    domains: domainWeights('sap-c03-exam-guide', [
      ['Architecture Design and Implementation Built for the Cloud', 25],
      ['Security, Compliance, and Governance', 25],
      ['Cost-Optimized Architecture Design', 15],
      ['Resilience, Migration, and Business Continuity', 15],
      ['Operational Excellence and Automation', 20],
    ]),
    redditSourceIds: [],
    evidence: evidenceByIds([
      'sap-c03-official-page',
      'sap-c03-exam-guide',
      'aws-september-2026-offerings',
    ]),
    lastVerified: '2026-12-17',
  },
  {
    id: 'exam-dop-c02',
    slug: 'devops-engineer-professional',
    code: 'DOP-C02',
    title: 'AWS Certified DevOps Engineer - Professional',
    tier: 'Professional',
    description:
      'Professional certification for provisioning, operating, and managing distributed application systems on AWS with secure, automated delivery practices.',
    lifecycle: verified('current', ['dop-c02-official-page'], 'The Korean version retires after 2026-12-31; the English exam remains current.'),
    durationMinutes: verified(180, ['dop-c02-official-page']),
    questionCount: verified(
      75,
      ['dop-c02-official-page', 'dop-c02-exam-guide'],
      '75 questions are presented; 65 questions affect the score.'
    ),
    feeUsd: verified(300, ['dop-c02-official-page']),
    passingScore: verified(750, ['dop-c02-exam-guide']),
    officialPageUrl: verified(
      'https://aws.amazon.com/certification/certified-devops-engineer-professional/',
      ['dop-c02-official-page']
    ),
    officialGuideUrl: verified(
      'https://docs.aws.amazon.com/aws-certification/latest/devops-engineer-professional-02/devops-engineer-professional-02.html',
      ['dop-c02-exam-guide']
    ),
    releaseDate: pendingFact('No primary AWS release-date statement was retrieved.'),
    retirementDate: pendingFact('No exam retirement announced.'),
    domains: domainWeights('dop-c02-exam-guide', [
      ['SDLC Automation', 22],
      ['Configuration Management and IaC', 17],
      ['Resilient Cloud Solutions', 15],
      ['Monitoring and Logging', 15],
      ['Incident and Event Response', 14],
      ['Security and Compliance', 17],
    ]),
    redditSourceIds: ['1hpk48l'],
    evidence: evidenceByIds(['dop-c02-official-page', 'dop-c02-exam-guide', '1hpk48l']),
    lastVerified: '2026-12-17',
  },
  {
    id: 'exam-aip-c01',
    slug: 'generative-ai-developer-professional',
    code: 'AIP-C01',
    title: 'AWS Certified Generative AI Developer - Professional',
    tier: 'Professional',
    description:
      'Professional certification for building production-ready generative AI solutions using foundation models, retrieval-augmented generation, vector databases, and AWS AI services.',
    lifecycle: verified(
      'current',
      ['aip-c01-official-page', 'aws-ai-security-expansion-2025'],
      'Standard exam is current; the beta version ended 2026-03-31.'
    ),
    durationMinutes: verified(180, ['aip-c01-official-page']),
    questionCount: verified(
      75,
      ['aip-c01-official-page', 'aip-c01-exam-guide'],
      '75 questions are presented; 65 scored questions affect the score and 10 are unscored.'
    ),
    feeUsd: verified(300, ['aip-c01-official-page']),
    passingScore: verified(750, ['aip-c01-exam-guide']),
    officialPageUrl: verified(
      'https://aws.amazon.com/certification/certified-generative-ai-developer-professional/',
      ['aip-c01-official-page']
    ),
    officialGuideUrl: verified(
      'https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01.html',
      ['aip-c01-exam-guide']
    ),
    releaseDate: pendingFact(
      'AWS announced standard registration on 2026-03-17; no separate first delivery date was retrieved.'
    ),
    retirementDate: pendingFact('No exam retirement announced.'),
    domains: domainWeights('aip-c01-exam-guide', [
      ['Foundation Model Integration, Data Management, and Compliance', 31],
      ['Implementation and Integration', 26],
      ['AI Safety, Security, and Governance', 20],
      ['Operational Efficiency and Optimization for GenAI Applications', 12],
      ['Testing, Validation, and Troubleshooting', 11],
    ]),
    redditSourceIds: ['1ovzn53'],
    evidence: evidenceByIds([
      'aip-c01-official-page',
      'aip-c01-exam-guide',
      'aws-ai-security-expansion-2025',
      '1ovzn53',
    ]),
    lastVerified: '2026-12-17',
  },
  {
    id: 'exam-scs-c03',
    slug: 'security-specialty',
    code: 'SCS-C03',
    title: 'AWS Certified Security - Specialty',
    tier: 'Specialty',
    description:
      'Specialty certification for creating and implementing security solutions in AWS, including detection, incident response, identity, infrastructure, data protection, and governance.',
    lifecycle: verified(
      'current',
      ['scs-c03-official-page', 'aws-ai-security-expansion-2025'],
      'SCS-C03 is current; SCS-C02 was last available on 2025-12-01. Simplified Chinese, Spanish (Latin America) and Portuguese (Brazil) versions retire after 2026-12-31.'
    ),
    durationMinutes: verified(170, ['scs-c03-official-page']),
    questionCount: verified(
      65,
      ['scs-c03-official-page', 'scs-c03-exam-guide'],
      '65 questions are presented; 50 questions affect the score.'
    ),
    feeUsd: verified(300, ['scs-c03-official-page']),
    passingScore: verified(750, ['scs-c03-exam-guide']),
    officialPageUrl: verified(
      'https://aws.amazon.com/certification/certified-security-specialty/',
      ['scs-c03-official-page']
    ),
    officialGuideUrl: verified(
      'https://docs.aws.amazon.com/aws-certification/latest/security-specialty-03/security-specialty-03.html',
      ['scs-c03-exam-guide']
    ),
    releaseDate: verified(
      '2025-12-02',
      ['scs-c03-exam-guide', 'aws-ai-security-expansion-2025'],
      'The SCS-C03 guide appendix states the exam was in use beginning 2025-12-02; AWS states SCS-C02 ended 2025-12-01.'
    ),
    retirementDate: pendingFact('No exam retirement announced.'),
    domains: domainWeights('scs-c03-exam-guide', [
      ['Detection', 16],
      ['Incident Response', 14],
      ['Infrastructure Security', 18],
      ['Identity and Access Management', 20],
      ['Data Protection', 18],
      ['Security Foundations and Governance', 14],
    ]),
    redditSourceIds: ['1pahzk0'],
    evidence: evidenceByIds([
      'scs-c03-official-page',
      'scs-c03-exam-guide',
      'aws-ai-security-expansion-2025',
      '1pahzk0',
    ]),
    lastVerified: LAST_VERIFIED,
  },
  {
    id: 'exam-ans-c01',
    slug: 'advanced-networking-specialty',
    code: 'ANS-C01',
    title: 'AWS Certified Advanced Networking - Specialty',
    tier: 'Specialty',
    description:
      'Specialty certification for advanced networking design, implementation, management, and security on AWS. The exam retires after 2026-12-31; AWS names no replacement certification, and certifications earned before retirement remain active for the standard three-year period.',
    lifecycle: verified(
      'retiring',
      ['ans-c01-exam-page'],
      'Last day to take the exam is 2026-12-31. Certifications earned before retirement remain active for the standard three-year period; new certifications will not be issued after retirement.'
    ),
    durationMinutes: verified(170, ['ans-c01-exam-page']),
    questionCount: verified(
      65,
      ['ans-c01-exam-page', 'ans-c01-exam-guide'],
      '65 questions are presented; 50 questions affect the score.'
    ),
    feeUsd: verified(300, ['ans-c01-exam-page']),
    passingScore: verified(750, ['ans-c01-exam-guide']),
    officialPageUrl: verified(
      'https://aws.amazon.com/certification/certified-advanced-networking-specialty/',
      ['ans-c01-exam-page']
    ),
    officialGuideUrl: verified(
      'https://docs.aws.amazon.com/aws-certification/latest/advanced-networking-specialty-01/advanced-networking-specialty-01.html',
      ['ans-c01-exam-guide']
    ),
    releaseDate: pendingFact('No primary AWS release-date statement was retrieved.'),
    retirementDate: verified(
      '2026-12-31',
      ['ans-c01-exam-page'],
      'Last day to take the exam. No replacement certification is named; AWS points to Skill Builder training.'
    ),
    domains: domainWeights('ans-c01-exam-guide', [
      ['Network Design', 30],
      ['Network Implementation', 26],
      ['Network Management and Operation', 20],
      ['Network Security, Compliance, and Governance', 24],
    ]),
    redditSourceIds: ['1iqaqck'],
    evidence: evidenceByIds([
      'ans-c01-exam-page',
      'ans-c01-exam-guide',
      'ans-c01-guide-revisions',
      '1iqaqck',
    ]),
    lastVerified: '2026-12-16',
  },
];

/** Retired or transition versions kept for historical context only. */
export const RETIRED_EXAMS: readonly ExamMeta[] = [
  {
    id: 'retired-dva-c02',
    slug: 'developer-associate-dva-c02',
    code: 'DVA-C02',
    title: 'AWS Certified Developer - Associate',
    tier: 'Associate',
    description:
      'Historical DVA-C02 version, retired after 2026-11-30 and replaced by DVA-C03.',
    lifecycle: verified(
      'retired',
      ['aws-september-2026-offerings', 'aws-dva-c03-sap-c03-announcement'],
      'Last day to take DVA-C02 was 2026-11-30.'
    ),
    durationMinutes: verified(130, ['dva-c02-exam-guide']),
    questionCount: pendingFact('The historical guide states 50 scored questions but not the total presented.'),
    feeUsd: pendingFact('No verified historical fee statement was retrieved.'),
    passingScore: verified(720, ['dva-c02-exam-guide']),
    officialPageUrl: pendingFact('The current AWS page describes DVA-C03, not DVA-C02.'),
    officialGuideUrl: verified(
      'https://docs.aws.amazon.com/aws-certification/latest/developer-associate-02/developer-associate-02.html',
      ['dva-c02-exam-guide'],
      'Historical exam guide still published by AWS Documentation.'
    ),
    releaseDate: pendingFact('No primary AWS DVA-C02 release-date statement was retrieved.'),
    retirementDate: verified(
      '2026-11-30',
      ['aws-september-2026-offerings', 'aws-dva-c03-sap-c03-announcement']
    ),
    domains: [],
    redditSourceIds: ['1db1vhf'],
    evidence: evidenceByIds([
      'aws-september-2026-offerings',
      'aws-dva-c03-sap-c03-announcement',
      'dva-c02-exam-guide',
      '1db1vhf',
    ]),
    lastVerified: LAST_VERIFIED,
  },
  {
    id: 'retired-sap-c02',
    slug: 'solutions-architect-professional-sap-c02',
    code: 'SAP-C02',
    title: 'AWS Certified Solutions Architect - Professional',
    tier: 'Professional',
    description:
      'Historical SAP-C02 version, retired after 2026-11-16 and replaced by SAP-C03.',
    lifecycle: verified(
      'retired',
      ['aws-september-2026-offerings', 'aws-dva-c03-sap-c03-announcement'],
      'Last day to take SAP-C02 was 2026-11-16.'
    ),
    durationMinutes: pendingFact('No verified historical duration statement was retrieved.'),
    questionCount: pendingFact('The historical guide states 65 scored questions but not the total presented.'),
    feeUsd: pendingFact('No verified historical fee statement was retrieved.'),
    passingScore: verified(750, ['sap-c02-exam-guide']),
    officialPageUrl: pendingFact('The current AWS page describes SAP-C03, not SAP-C02.'),
    officialGuideUrl: verified(
      'https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-professional-02/solutions-architect-professional-02.html',
      ['sap-c02-exam-guide'],
      'Historical exam guide still published by AWS Documentation.'
    ),
    releaseDate: pendingFact('No primary AWS SAP-C02 release-date statement was retrieved.'),
    retirementDate: verified(
      '2026-11-16',
      ['aws-september-2026-offerings', 'aws-dva-c03-sap-c03-announcement']
    ),
    domains: [],
    redditSourceIds: ['1go5tv9'],
    evidence: evidenceByIds([
      'aws-september-2026-offerings',
      'aws-dva-c03-sap-c03-announcement',
      'sap-c02-exam-guide',
      '1go5tv9',
    ]),
    lastVerified: LAST_VERIFIED,
  },
  {
    id: 'retired-soa-c02',
    slug: 'cloudops-engineer-associate-soa-c02',
    code: 'SOA-C02',
    title: 'AWS Certified SysOps Administrator - Associate',
    tier: 'Associate',
    description:
      'Historical SysOps Administrator - Associate version, retired after 2025-09-29. The certification was renamed AWS Certified CloudOps Engineer - Associate with SOA-C03.',
    lifecycle: verified(
      'retired',
      ['aws-operations-rename-2025'],
      'Last day to take SOA-C02 was 2025-09-29.'
    ),
    durationMinutes: pendingFact('The historical SOA-C02 guide is no longer published at its former URL.'),
    questionCount: pendingFact('The historical SOA-C02 guide is no longer published at its former URL.'),
    feeUsd: pendingFact('No verified historical fee statement was retrieved.'),
    passingScore: pendingFact('No verified historical passing-score statement was retrieved.'),
    officialPageUrl: pendingFact('The old SysOps page now redirects to the CloudOps Engineer page.'),
    officialGuideUrl: pendingFact('The former SOA-C02 guide URL returns HTTP 404.'),
    releaseDate: pendingFact('No primary AWS SOA-C02 release-date statement was retrieved.'),
    retirementDate: verified('2025-09-29', ['aws-operations-rename-2025']),
    domains: [],
    redditSourceIds: ['1ncudf1'],
    evidence: evidenceByIds(['aws-operations-rename-2025', '1ncudf1']),
    lastVerified: LAST_VERIFIED,
  },
  {
    id: 'retired-scs-c02',
    slug: 'security-specialty-scs-c02',
    code: 'SCS-C02',
    title: 'AWS Certified Security - Specialty',
    tier: 'Specialty',
    description:
      'Historical SCS-C02 version, retired after 2025-12-01 and replaced by SCS-C03.',
    lifecycle: verified(
      'retired',
      ['aws-ai-security-expansion-2025'],
      'Last day to take SCS-C02 was 2025-12-01.'
    ),
    durationMinutes: pendingFact('The historical SCS-C02 guide is no longer published at its former URL.'),
    questionCount: pendingFact('The historical SCS-C02 guide is no longer published at its former URL.'),
    feeUsd: pendingFact('No verified historical fee statement was retrieved.'),
    passingScore: pendingFact('No verified historical passing-score statement was retrieved.'),
    officialPageUrl: pendingFact('The current AWS page describes SCS-C03, not SCS-C02.'),
    officialGuideUrl: pendingFact('The former SCS-C02 guide URL returns HTTP 404.'),
    releaseDate: pendingFact('No primary AWS SCS-C02 release-date statement was retrieved.'),
    retirementDate: verified('2025-12-01', ['aws-ai-security-expansion-2025']),
    domains: [],
    redditSourceIds: ['1pahzk0'],
    evidence: evidenceByIds(['aws-ai-security-expansion-2025', '1pahzk0']),
    lastVerified: LAST_VERIFIED,
  },
  {
    id: 'retired-mla-c01',
    slug: 'machine-learning-engineer-associate-mla-c01',
    code: 'MLA-C01',
    title: 'AWS Certified Machine Learning Engineer - Associate',
    tier: 'Associate',
    description:
      'Historical MLA-C01 version. English delivery ended 2026-09-28; Japanese, Korean, and Simplified Chinese remain available through 2027-01-13, the last test day; MLA-C01 is retired on 2027-01-14, when MLA-C02 GA is planned.',
    lifecycle: verified(
      'retiring',
      ['aws-september-2026-offerings'],
      'English delivery ended 2026-09-28. The last day to take MLA-C01 in any language is 2027-01-13. It is retired on 2027-01-14, when MLA-C02 GA is planned; the AWS certification page currently lists the GA dates as TBD.'
    ),
    durationMinutes: pendingFact('The historical MLA-C01 guide is no longer published at its former URL.'),
    questionCount: pendingFact('The historical MLA-C01 guide is no longer published at its former URL.'),
    feeUsd: pendingFact('No verified historical fee statement was retrieved.'),
    passingScore: pendingFact('No verified historical passing-score statement was retrieved.'),
    officialPageUrl: pendingFact('The current AWS page describes MLA-C02 beta and MLA-C01 availability, not a standalone MLA-C01 page.'),
    officialGuideUrl: pendingFact('The former MLA-C01 guide URL returns HTTP 404.'),
    releaseDate: pendingFact('No primary AWS MLA-C01 release-date statement was retrieved.'),
    retirementDate: verified(
      '2027-01-14',
      ['aws-september-2026-offerings'],
      'Retirement date from the AWS blog of 2026-09-01: MLA-C01 retires in all languages on the day MLA-C02 GA delivery begins. The last day to take it is 2027-01-13 (AWS certification page).'
    ),
    domains: [],
    redditSourceIds: ['1fn0hrw'],
    evidence: evidenceByIds(['aws-september-2026-offerings', '1fn0hrw']),
    lastVerified: LAST_VERIFIED,
  },
  {
    id: 'retired-mls-c01',
    slug: 'machine-learning-specialty',
    code: 'MLS-C01',
    title: 'AWS Certified Machine Learning - Specialty',
    tier: 'Specialty',
    description:
      'Historical Machine Learning - Specialty certification, retired after 2026-03-31. AWS points candidates to its AI/ML certification portfolio rather than a single replacement.',
    lifecycle: verified('retired', ['mls-c01-official-page'], 'Last day to take the exam was 2026-03-31.'),
    durationMinutes: pendingFact('No verified historical duration statement was retrieved.'),
    questionCount: pendingFact('The historical guide states 50 scored questions but not the total presented.'),
    feeUsd: pendingFact('No verified historical fee statement was retrieved.'),
    passingScore: verified(750, ['mls-c01-exam-guide']),
    officialPageUrl: verified(
      'https://aws.amazon.com/certification/certified-machine-learning-specialty/',
      ['mls-c01-official-page']
    ),
    officialGuideUrl: verified(
      'https://docs.aws.amazon.com/aws-certification/latest/machine-learning-specialty-01/machine-learning-specialty-01.html',
      ['mls-c01-exam-guide']
    ),
    releaseDate: pendingFact('No primary AWS MLS-C01 release-date statement was retrieved.'),
    retirementDate: verified('2026-03-31', ['mls-c01-official-page']),
    domains: [],
    redditSourceIds: [],
    evidence: evidenceByIds([
      'mls-c01-official-page',
      'mls-c01-exam-guide',
      'aws-ai-security-expansion-2025',
    ]),
    lastVerified: LAST_VERIFIED,
  },
];

const allExams: readonly ExamMeta[] = [...EXAMS, ...RETIRED_EXAMS];

export const getExamBySlug = (slug: string): ExamMeta | undefined =>
  allExams.find((exam) => exam.slug === slug.trim().toLowerCase());

export const getExamByCode = (code: string): ExamMeta | undefined =>
  allExams.find((exam) => exam.code === code.trim().toUpperCase());

export const getExamsByTier = (tier: ExamTier): ExamMeta[] =>
  EXAMS.filter((exam) => exam.tier === tier);

/** Lifecycle is public only when officially verified. */
export const getPublicLifecycle = (exam: ExamMeta): ExamLifecycle | null =>
  publicValue(exam.lifecycle);

/** Link only to a verified official page; never to an unbuilt local route. */
export const getExamHref = (exam: ExamMeta): string | null => {
  const url = publicValue(exam.officialPageUrl);
  return url && /^https?:\/\//i.test(url) ? url : null;
};
