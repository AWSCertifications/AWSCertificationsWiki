/**
 * Official AWS certification badge artwork.
 *
 * Files are copied unchanged into `public/badges/`. The mapping is by exam
 * code because AWS reuses one certification badge across exam versions
 * (for example DVA-C02 and DVA-C03 share the Developer - Associate artwork).
 * Codes with no published badge return `null` so the UI can show a neutral
 * fallback instead of inventing artwork.
 */

import {
  DEVELOPMENT_ONLY_AIB_BADGE_FILE,
  isDevelopmentOnlyBadgeEnabled,
} from './dev-badges';

const BADGE_FILES = {
  'advanced-networking-specialty': 'advanced-networking-specialty.png',
  'ai-practitioner': 'ai-practitioner.png',
  'cloud-practitioner': 'cloud-practitioner.png',
  'cloudops-engineer-associate': 'cloudops-engineer-associate.png',
  'data-engineer-associate': 'data-engineer-associate.png',
  'developer-associate': 'developer-associate.png',
  'devops-engineer-professional': 'devops-engineer-professional.png',
  'generative-ai-developer-professional': 'generative-ai-developer-professional.png',
  'machine-learning-engineer-associate': 'machine-learning-engineer-associate.png',
  'security-specialty': 'security-specialty.png',
  'solutions-architect-associate': 'solutions-architect-associate.png',
  'solutions-architect-professional': 'solutions-architect-professional.png',
} as const;

type BadgeKey = keyof typeof BADGE_FILES;

const CODE_TO_BADGE: Readonly<Record<string, BadgeKey>> = {
  'AIF-C01': 'ai-practitioner',
  'AIP-C01': 'generative-ai-developer-professional',
  'ANS-C01': 'advanced-networking-specialty',
  'CLF-C02': 'cloud-practitioner',
  'DEA-C01': 'data-engineer-associate',
  'DOP-C02': 'devops-engineer-professional',
  'DVA-C02': 'developer-associate',
  'DVA-C03': 'developer-associate',
  'MLA-C01': 'machine-learning-engineer-associate',
  'MLA-C02': 'machine-learning-engineer-associate',
  'SAA-C03': 'solutions-architect-associate',
  'SAP-C02': 'solutions-architect-professional',
  'SAP-C03': 'solutions-architect-professional',
  'SCS-C02': 'security-specialty',
  'SCS-C03': 'security-specialty',
  'SOA-C02': 'cloudops-engineer-associate',
  'SOA-C03': 'cloudops-engineer-associate',
};

/** Public badge image path (relative to the site base), or null when AWS has no badge for the code. */
export const getExamBadgeSrc = (code: string): string | null => {
  const normalized = code.trim().toUpperCase();
  if (normalized === 'AIB-C01' && isDevelopmentOnlyBadgeEnabled()) {
    return `/badges/${DEVELOPMENT_ONLY_AIB_BADGE_FILE}`;
  }
  const key = CODE_TO_BADGE[normalized];
  return key ? `/badges/${BADGE_FILES[key]}` : null;
};
