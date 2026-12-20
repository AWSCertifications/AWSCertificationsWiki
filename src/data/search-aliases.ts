import { EXAMS, RETIRED_EXAMS, type ExamMeta } from './exams';

/**
 * Curated search aliases for Pagefind. Keep entries limited to real exam
 * names, codes, abbreviations and terminology candidates use for a page.
 */
export const EXAM_SEARCH_ALIASES: Readonly<Record<string, readonly string[]>> = {
  'AIB-C01': ['AIB', 'AIB-C01', 'AI Business Strategist', 'AWS AI Business Strategist', 'AWS Certified AI Business Strategist'],
  'CLF-C02': ['CLF', 'CCP', 'Cloud Practitioner', 'AWS Cloud Practitioner'],
  'AIF-C01': ['AIF', 'AI Practitioner', 'AWS AI Practitioner'],
  'SAA-C03': ['SAA', 'Solutions Architect Associate', 'AWS Solutions Architect Associate'],
  'DVA-C03': ['DVA', 'Developer Associate', 'AWS Developer Associate'],
  'SOA-C03': ['SOA', 'CloudOps Engineer Associate', 'SysOps Administrator', 'SysOps'],
  'DEA-C01': ['DEA', 'Data Engineer Associate', 'AWS Data Engineer Associate'],
  'MLA-C02': ['MLA', 'ML Engineer Associate', 'Machine Learning Engineer Associate'],
  'SAP-C03': ['SAP', 'SAP-C03', 'Solutions Architect Professional', 'AWS Solutions Architect Professional'],
  'DOP-C02': ['DOP', 'DevOps Engineer Professional', 'AWS DevOps Engineer Professional'],
  'AIP-C01': ['AIP', 'Generative AI Developer Professional', 'AWS Generative AI Developer Professional'],
  'SCS-C03': ['SCS', 'Security Specialty', 'AWS Security Specialty'],
  'ANS-C01': ['ANS', 'Advanced Networking Specialty', 'AWS Advanced Networking Specialty'],
  'SAP-C02': ['SAP', 'Solutions Architect Professional previous version'],
  'SOA-C02': ['SOA', 'SysOps Administrator Associate', 'retired SysOps exam'],
  'DVA-C02': ['DVA', 'Developer Associate previous version'],
  'MLS-C01': ['MLS', 'Machine Learning Specialty', 'ML Specialty'],
  'SCS-C02': ['SCS', 'Security Specialty previous version'],
  'MLA-C01': ['MLA', 'Machine Learning Engineer Associate previous version'],
};

export const ROUTE_SEARCH_ALIASES: Readonly<Record<string, readonly string[]>> = {
  '/': ['AWS certifications wiki', 'AWS exam resources', 'AWS certification practice tests'],
  '/guide': ['certification guide', 'AWS exam guide', 'booking guide', 'exam policies'],
  '/guide/getting-started': [
    'how to book AWS exam',
    'AWS Certification account',
    'legal name match',
    'ESL +30',
    'English language accommodation',
    'disability accommodations',
    'Pearson VUE booking',
  ],
  '/guide/exam-experience': [
    'test day',
    'OnVUE',
    'online proctored exam',
    'test centre',
    'Aadhaar',
    'UIDAI PVC',
    'primary ID',
    'secondary ID',
    'power outage',
    'power cut',
    'electricity failure',
    'internet disconnect',
    'internet disconnection',
    'medical emergency',
    'exam incident',
    'digital whiteboard',
  ],
  '/guide/exam-rescheduling': [
    'reschedule AWS exam',
    'appointment change',
    'cancel exam',
    'cancellation refund',
    'medical emergency',
    'excused absence',
    'voucher expiry',
  ],
  '/guide/exam-retakes': [
    'exam retake',
    '14-day waiting period',
    'failed exam',
    'passed exam',
    'delivery appeal',
  ],
  '/guide/exam-accommodations': [
    'ESL +30',
    'English language accommodation',
    'disability accommodation',
    'medical accommodation',
    'comfort aid',
    'Pearson VUE accommodations',
  ],
  '/guide/exam-benefits': ['Exam Pass Benefit', '50% discount', 'recertification', 'digital badge'],
  '/prepare/tutorials-dojo': ['Tutorials Dojo', 'TD', 'Jon Bonso'],
  '/prepare/practice-exams': [
    'practice tests',
    'mock exam',
    'TD',
    'Tutorials Dojo',
    'Stephane Maarek',
    'Maarek',
    'Neal Davis',
    'Digital Cloud Training',
    'Digital Cloud Training practice exams',
    'AWS Skill Builder',
    'Practice Question Set',
  ],
  '/prepare/study-strategy': [
    'study strategy',
    'study loop',
    'CloudFormation',
    'AWS CDK',
    'infrastructure as code',
    'IaC',
    'AWS Control Tower',
    'AWS Organizations',
    'mistake log',
  ],
  '/prepare/microcredentials': [
    'microcredentials',
    'AWS Agentic AI Demonstrated',
    'demonstrated badges',
    'hands-on assessment',
  ],
  '/vouchers': ['AWS voucher', 'AWS certification voucher', 'AWS certification vouchers', 'AWS voucher discounts', 'exam voucher', 'discount voucher', 'certification coupon'],
  '/vouchers/active': ['active voucher', 'discount voucher', 'current offers'],
  '/vouchers/exam-pass-benefit': ['50% Exam Pass Benefit', 'half price exam', 'pass benefit'],
  '/programs/community-builder': [
    'AWS Community Builder',
    'AWS Community Builders',
    'AWS Community Builders program',
    'community builder program',
    'community builder',
  ],
  '/programs/students': ['AWS Educate', 'AWS Academy', 'student benefits', 'student discount'],
};

/**
 * Small, deliberate typo corrections for high-value navigation queries.
 * These are rendered visually hidden inside SearchAliases and are never
 * shown as alternative names or used to rewrite official terminology.
 */
export const SEARCH_CORRECTION_ALIASES: Readonly<Record<string, readonly string[]>> = {
  '/prepare/practice-exams': ['maerek'],
  '/guide/exam-rescheduling': ['aws rescedule', 'rescedule'],
};

export const normalizeSearchPath = (pathname: string): string => {
  let path = pathname.split(/[?#]/, 1)[0] ?? '/';
  path = path.replace(/^\/AWSCertificationsWiki(?=\/|$)/, '');
  path = path.replace(/\/{2,}/g, '/');
  if (!path.startsWith('/')) path = `/${path}`;
  if (path.length > 1) path = path.replace(/\/+$/, '');
  return path || '/';
};

const allExams: readonly ExamMeta[] = [...EXAMS, ...RETIRED_EXAMS];

export const getExamForSearchPath = (normalizedPath: string): ExamMeta | undefined =>
  allExams.find((exam) => normalizedPath.endsWith(`/${exam.slug}`));

export const getSearchAliases = (pathname: string): readonly string[] => {
  const normalized = normalizeSearchPath(pathname);
  const exam = getExamForSearchPath(normalized);
  if (exam) return EXAM_SEARCH_ALIASES[exam.code] ?? [];
  return ROUTE_SEARCH_ALIASES[normalized] ?? [];
};

export const getSearchCorrections = (pathname: string): readonly string[] =>
  SEARCH_CORRECTION_ALIASES[normalizeSearchPath(pathname)] ?? [];
