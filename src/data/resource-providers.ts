/**
 * Canonical learning-resource providers.
 *
 * Registry membership records editorial type and approval status only. It is
 * not blanket approval for every product a provider publishes; each resource
 * still needs its own verified record and evidence in certification-resources.ts.
 */
export type ResourceProviderType =
  | 'official-aws'
  | 'training-provider'
  | 'instructor'
  | 'learning-platform';

export type ProviderApprovalStatus = 'approved' | 'pending' | 'excluded';

export interface ResourceProvider {
  id: string;
  name: string;
  website: string;
  type: ResourceProviderType;
  approvalStatus: ProviderApprovalStatus;
  description: string;
}

export const PROVIDER_TYPES = [
  'official-aws',
  'training-provider',
  'instructor',
  'learning-platform',
] as const satisfies readonly ResourceProviderType[];

export const PROVIDER_APPROVAL_STATUSES = [
  'approved',
  'pending',
  'excluded',
] as const satisfies readonly ProviderApprovalStatus[];

export const RESOURCE_PROVIDERS: readonly ResourceProvider[] = [
  {
    id: 'aws',
    name: 'Amazon Web Services',
    website: 'https://aws.amazon.com/',
    type: 'official-aws',
    approvalStatus: 'approved',
    description:
      'Official AWS certification pages, exam guides, Skill Builder learning, labs and documentation.',
  },
  {
    id: 'tutorials-dojo',
    name: 'Tutorials Dojo',
    website: 'https://portal.tutorialsdojo.com/',
    type: 'training-provider',
    approvalStatus: 'approved',
    description:
      'Established AWS certification training, video-course, study-guide and practice-exam provider.',
  },
  {
    id: 'digital-cloud-training',
    name: 'Neal Davis / Digital Cloud Training',
    website: 'https://digitalcloud.training/',
    type: 'training-provider',
    approvalStatus: 'approved',
    description:
      'Established AWS certification practice-exam and learning-resource provider led by Neal Davis.',
  },
  {
    id: 'whizlabs',
    name: 'Whizlabs',
    website: 'https://www.whizlabs.com/',
    type: 'training-provider',
    approvalStatus: 'approved',
    description: 'Established cloud-certification practice-test and training provider.',
  },
  {
    id: 'pluralsight',
    name: 'Pluralsight',
    website: 'https://www.pluralsight.com/',
    type: 'learning-platform',
    approvalStatus: 'approved',
    description: 'Established technology-skills learning platform with authored video courses.',
  },
  {
    id: 'stephan-maarek-datacumulus',
    name: 'Stéphane Maarek · DataCumulus',
    website: 'https://courses.datacumulus.com/',
    type: 'instructor',
    approvalStatus: 'approved',
    description: 'Established AWS certification instructor and course publisher.',
  },
  {
    id: 'stephan-maarek',
    name: 'Stéphane Maarek',
    website: 'https://www.udemy.com/user/stephane-maarek/',
    type: 'instructor',
    approvalStatus: 'approved',
    description:
      'Established AWS certification instructor publishing Udemy video courses and practice exams.',
  },
  {
    id: 'frank-kane-sundog',
    name: 'Frank Kane · Sundog Education',
    website: 'https://www.sundog-education.com/',
    type: 'instructor',
    approvalStatus: 'approved',
    description: 'Established data and cloud instructor and course publisher.',
  },
  {
    id: 'abhishek-singh-stephane-maarek',
    name: 'Abhishek Singh · Stéphane Maarek',
    website: 'https://www.udemy.com/course/aws-certified-ai-business-strategist-practice-exams/',
    type: 'instructor',
    approvalStatus: 'approved',
    description: 'Established AWS certification instructors publishing practice exams.',
  },
  {
    id: 'coursera',
    name: 'Coursera',
    website: 'https://www.coursera.org/',
    type: 'learning-platform',
    approvalStatus: 'approved',
    description:
      'Learning platform that distributes AWS-created learning; access is not the AWS certification itself.',
  },
  {
    id: 'futurelearn',
    name: 'FutureLearn',
    website: 'https://www.futurelearn.com/',
    type: 'learning-platform',
    approvalStatus: 'approved',
    description:
      'Learning platform that distributes AWS-created learning; access is not the AWS certification itself.',
  },
  {
    id: 'andrew-brown-exampro',
    name: 'Andrew Brown · ExamPro',
    website: 'https://www.exampro.co/',
    type: 'training-provider',
    approvalStatus: 'approved',
    description:
      'Established AWS certification instructor and ExamPro training brand; freeCodeCamp courses and practice resources.',
  },
  {
    id: 'freecodecamp-exampro',
    name: 'freeCodeCamp / ExamPro',
    website: 'https://www.freecodecamp.org/',
    type: 'training-provider',
    approvalStatus: 'approved',
    description:
      'freeCodeCamp publishes free full-length certification courses developed by Andrew Brown of ExamPro.',
  },
  {
    id: 'qa',
    name: 'QA',
    website: 'https://platform.qa.com/',
    type: 'training-provider',
    approvalStatus: 'approved',
    description: 'Technology training provider offering self-paced certification learning paths.',
  },
  {
    id: 'adrian-cantrill',
    name: 'Adrian Cantrill',
    website: 'https://learn.cantrill.io/',
    type: 'instructor',
    approvalStatus: 'approved',
    description: 'Independent AWS instructor publishing in-depth certification courses.',
  },
  {
    id: 'stephan-maarek-frank-kane',
    name: 'Stéphane Maarek · Frank Kane',
    website: 'https://www.udemy.com/course/aws-data-engineer/',
    type: 'instructor',
    approvalStatus: 'approved',
    description: 'Established AWS certification instructors publishing co-authored video courses.',
  },
  {
    id: 'cybr',
    name: 'Cybr',
    website: 'https://cybr.com/',
    type: 'instructor',
    approvalStatus: 'approved',
    description: 'Cybersecurity training publisher with a free Security Specialty YouTube playlist.',
  },
  {
    id: 'kodekloud',
    name: 'KodeKloud',
    website: 'https://kodekloud.com/',
    type: 'training-provider',
    approvalStatus: 'approved',
    description:
      'Cloud and DevOps training provider publishing courses with quizzes, interactive labs and certificate options.',
  },
  {
    id: 'learn-cantrill',
    name: 'Learn Cantrill',
    website: 'https://learn.cantrill.io/',
    type: 'training-provider',
    approvalStatus: 'approved',
    description:
      'AWS training platform publishing scenario-based certification courses.',
  },
];

const providerIndex = new Map(RESOURCE_PROVIDERS.map((provider) => [provider.id, provider]));

export const getResourceProvider = (id: string): ResourceProvider | undefined =>
  providerIndex.get(id);

export const validateResourceProviders = (errors: string[]): void => {
  const seen = new Set<string>();
  const isHttpUrl = (value: string): boolean => {
    try {
      const url = new URL(value);
      return url.protocol === 'http:' || url.protocol === 'https:';
    } catch {
      return false;
    }
  };

  for (const provider of RESOURCE_PROVIDERS) {
    const label = `resource provider ${provider.id || '(empty id)'}`;
    if (seen.has(provider.id)) errors.push(`${label}: duplicate provider id`);
    seen.add(provider.id);
    if (!provider.id.trim()) errors.push(`${label}: empty id`);
    if (!provider.name.trim()) errors.push(`${label}: empty name`);
    if (!isHttpUrl(provider.website)) errors.push(`${label}: invalid website URL`);
    if (!PROVIDER_TYPES.includes(provider.type)) {
      errors.push(`${label}: invalid type ${String(provider.type)}`);
    }
    if (!PROVIDER_APPROVAL_STATUSES.includes(provider.approvalStatus)) {
      errors.push(`${label}: invalid approval status ${String(provider.approvalStatus)}`);
    }
    if (!provider.description.trim()) errors.push(`${label}: empty description`);
  }
};
