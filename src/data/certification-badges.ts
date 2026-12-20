import type { ExamMeta } from './exams';
import { withBase } from '../lib/paths';
import {
  DEVELOPMENT_ONLY_AIB_BADGE_FILE,
  isDevelopmentOnlyBadgeEnabled,
} from '../lib/dev-badges';

export interface CertificationBadgeAsset {
  code: string;
  file: string;
  src: string;
  alt: string;
}

/**
 * Local badge artwork stored in public/badges and served under the GitHub Pages base path.
 * Exam identity and titles come from the authoritative exam registry.
 */
export const CERTIFICATION_BADGE_FILES: Readonly<Record<string, string>> = {
  'AIF-C01': 'ai-practitioner.png',
  'CLF-C02': 'cloud-practitioner.png',
  'DEA-C01': 'data-engineer-associate.png',
  'DVA-C03': 'developer-associate.png',
  'MLA-C02': 'machine-learning-engineer-associate.png',
  'SAA-C03': 'solutions-architect-associate.png',
  'SOA-C03': 'cloudops-engineer-associate.png',
  'AIP-C01': 'generative-ai-developer-professional.png',
  'DOP-C02': 'devops-engineer-professional.png',
  'SAP-C03': 'solutions-architect-professional.png',
  'ANS-C01': 'advanced-networking-specialty.png',
  'SCS-C03': 'security-specialty.png',
};

export const getCertificationBadge = (
  exam: Pick<ExamMeta, 'code' | 'title'>
): CertificationBadgeAsset | null => {
  const file =
    exam.code === 'AIB-C01' && isDevelopmentOnlyBadgeEnabled()
      ? DEVELOPMENT_ONLY_AIB_BADGE_FILE
      : CERTIFICATION_BADGE_FILES[exam.code];
  if (!file) return null;

  return {
    code: exam.code,
    file,
    src: withBase(`/badges/${file}`),
    alt: `${exam.title} certification badge`,
  };
};
