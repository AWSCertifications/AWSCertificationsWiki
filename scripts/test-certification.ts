import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

import {
  CERTIFICATION_RESOURCES,
  getCertificationResourcesByCategory,
  getResourceCategories,
  isOfficialAwsResource,
  type CertificationResource,
  type ResourceCategory,
} from '../src/data/certification-resources.ts';
import { CERTIFICATION_PROFILES } from '../src/data/certification-content.ts';
import { getEvidence } from '../src/data/evidence.ts';
import {
  EXAM_SEARCH_ALIASES,
  ROUTE_SEARCH_ALIASES,
  SEARCH_CORRECTION_ALIASES,
  getSearchAliases,
  getSearchCorrections,
  normalizeSearchPath,
} from '../src/data/search-aliases.ts';
import { EXAMS, RETIRED_EXAMS } from '../src/data/exams.ts';
import { CERTIFICATION_BADGE_FILES, getCertificationBadge } from '../src/data/certification-badges.ts';
import { getExamBadgeSrc } from '../src/lib/exam-badges.ts';
import { findTrackingParams, validateMdxSource, validateMdxSources, validateTrackingInDataUrls } from './mdx-safety.ts';

const root = fileURLToPath(new URL('../', import.meta.url));
const read = (path: string): string => readFileSync(join(root, path), 'utf8');
const errors: string[] = [];
const check = (condition: unknown, message: string): void => {
  if (!condition) errors.push(message);
};

const requireText = (source: string, needle: string, label: string): void => {
  if (!source.includes(needle)) errors.push(`${label}: missing ${JSON.stringify(needle)}`);
};

// ---- Resource regression checks -----------------------------------------
const curatedOfficialCodes = new Set(
  [...EXAMS, ...RETIRED_EXAMS]
    .filter((exam) =>
      CERTIFICATION_RESOURCES.some(
        (resource) => resource.examCode === exam.code && resource.featuredOfficial === true
      )
    )
    .map((exam) => exam.code)
);
const categoriesFor = (resource: CertificationResource): ResourceCategory[] =>
  getResourceCategories(resource, {
    curatedOfficial: curatedOfficialCodes.has(resource.examCode),
  });

const ids = new Set<string>();
const examCategoryIds = new Map<string, Set<string>>();
const examCategoryUrls = new Map<string, Set<string>>();
for (const resource of CERTIFICATION_RESOURCES) {
  check(!ids.has(resource.id), `duplicate resource id: ${resource.id}`);
  ids.add(resource.id);
  check(resource.evidenceIds.length > 0, `${resource.id}: missing evidence`);
  const categories = categoriesFor(resource);
  check(categories.length > 0, `${resource.id}: no categories derived`);
  const official = isOfficialAwsResource(resource);
  const curatedOfficial = curatedOfficialCodes.has(resource.examCode);
  if (resource.featuredOfficial === true) {
    check(official, `${resource.id}: featuredOfficial must be an official AWS resource`);
    check(categories.includes('official'), `${resource.id}: featuredOfficial must include Official AWS`);
  }
  if (official && !curatedOfficial) {
    check(categories.includes('official'), `${resource.id}: official must include Official AWS`);
  }
  if (resource.categories !== undefined) {
    check(resource.categories.length > 0, `${resource.id}: categories override must not be empty`);
    check(
      new Set(resource.categories).size === resource.categories.length,
      `${resource.id}: categories override contains duplicates`
    );
  } else if (resource.type === 'course' || resource.type === 'learning-plan') {
    check(categories.includes('course'), `${resource.id}: course-like resource must include Courses`);
  }
  if (resource.type === 'practice-test') {
    check(categories.includes('practice'), `${resource.id}: practice-test must include Practice Tests`);
  }
  if (resource.type === 'hands-on' || resource.type === 'workshop') {
    check(categories.includes('hands-on'), `${resource.id}: hands-on resource must include Hands-on`);
  }
  if (
    official &&
    resource.categories === undefined &&
    (resource.type === 'course' || resource.type === 'learning-plan')
  ) {
    check(categories.includes('course'), `${resource.id}: AWS course-like resource must be in Courses`);
  }
  if (official && resource.type === 'practice-test') {
    check(categories.includes('practice'), `${resource.id}: AWS practice test must be in Practice Tests`);
  }
  if (official && (resource.type === 'hands-on' || resource.type === 'workshop')) {
    check(categories.includes('hands-on'), `${resource.id}: AWS hands-on resource must be in Hands-on`);
  }

  for (const category of categories) {
    const key = `${resource.examCode}:${category}`;
    const memberIds = examCategoryIds.get(key) ?? new Set<string>();
    const memberUrls = examCategoryUrls.get(key) ?? new Set<string>();
    check(!memberIds.has(resource.id), `duplicate ${resource.id} in category ${key}`);
    check(!memberUrls.has(resource.url), `duplicate URL in category ${key}: ${resource.url}`);
    memberIds.add(resource.id);
    memberUrls.add(resource.url);
    examCategoryIds.set(key, memberIds);
    examCategoryUrls.set(key, memberUrls);
  }
}

// Category counts match filtered membership and never include empty groups.
for (const exam of [...EXAMS, ...RETIRED_EXAMS]) {
  const groups = getCertificationResourcesByCategory(exam.code);
  for (const group of groups) {
    check(group.resources.length > 0, `${exam.code}: empty ${group.category} group returned`);
    const expected = CERTIFICATION_RESOURCES.filter(
      (resource) => resource.examCode === exam.code && categoriesFor(resource).includes(group.category)
    );
    check(
      group.resources.length === expected.length,
      `${exam.code} ${group.category}: count ${group.resources.length} != filtered ${expected.length}`
    );
    const groupIds = new Set(group.resources.map((resource) => resource.id));
    const groupUrls = new Set(group.resources.map((resource) => resource.url));
    check(groupIds.size === group.resources.length, `${exam.code} ${group.category}: duplicate ids`);
    check(groupUrls.size === group.resources.length, `${exam.code} ${group.category}: duplicate URLs`);
  }
}

const categoryMap = (code: string): Record<string, string[]> =>
  Object.fromEntries(
    getCertificationResourcesByCategory(code).map((group) => [
      group.category,
      group.resources.map((resource) => resource.id),
    ])
  );

// Every current page renders official resources and hands-on resources; retired pages carry none.
for (const exam of EXAMS) {
  const groups = categoryMap(exam.code);
  check((groups.official?.length ?? 0) > 0, `${exam.code}: missing Official AWS category`);
  check((groups['hands-on']?.length ?? 0) > 0, `${exam.code}: missing Hands-on category`);
}
for (const exam of RETIRED_EXAMS) {
  check(CERTIFICATION_RESOURCES.every((resource) => resource.examCode !== exam.code), `${exam.code}: archived exam must not carry current resources`);
}

// Intended hidden categories are explicit and only where the source guide records no verified listings.
const expectedCategories: Record<string, ResourceCategory[]> = {
  'AIB-C01': ['official', 'course', 'practice', 'hands-on'],
  'CLF-C02': ['official', 'course', 'practice', 'hands-on'],
  'AIF-C01': ['official', 'course', 'practice', 'hands-on'],
  'SAA-C03': ['official', 'course', 'practice', 'hands-on'],
  'DVA-C03': ['official', 'course', 'practice', 'hands-on'],
  'SOA-C03': ['official', 'course', 'practice', 'hands-on'],
  'DEA-C01': ['official', 'course', 'practice', 'hands-on'],
  'MLA-C02': ['official', 'course', 'practice', 'hands-on'],
  'SAP-C03': ['official', 'course', 'hands-on'],
  'DOP-C02': ['official', 'course', 'practice', 'hands-on'],
  'AIP-C01': ['official', 'course', 'practice', 'hands-on'],
  'SCS-C03': ['official', 'course', 'practice', 'hands-on'],
  'ANS-C01': ['official', 'course', 'practice', 'hands-on'],
};
for (const exam of EXAMS) {
  const actual = getCertificationResourcesByCategory(exam.code).map((group) => group.category);
  assert.deepEqual(actual, expectedCategories[exam.code], `${exam.code}: unexpected visible categories`);
}

// AIF-C01 has a curated Official AWS Start Here collection.
const groupsAif = categoryMap('AIF-C01');
assert.deepEqual(groupsAif.official, [
  'aif-exam-prep-plan',
  'aif-official-question-set',
  'aif-official-pretest',
  'aif-official-practice-exam',
]);
assert.deepEqual(groupsAif.course, [
  'aif-exam-prep-plan',
  'aif-ai-practitioner-learning-plan',
  'aif-prompt-engineering-foundations',
  'aif-bedrock-getting-started',
  'aif-maarek-udemy-course',
  'aif-maarek-coursera-specialization',
  'aif-frank-kane-course',
  'aif-tutorialsdojo-video-course',
  'aif-tutorialsdojo-ebook',
  'aif-pluralsight-path',
  'aif-freecodecamp-brown',
]);
assert.deepEqual(groupsAif.practice, [
  'aif-official-question-set',
  'aif-tutorialsdojo-free-sampler',
  'aif-official-pretest',
  'aif-official-practice-exam',
  'aif-tutorialsdojo-practice',
  'aif-singh-maarek-practice-tests',
  'aif-neal-davis-practice-tests',
]);
assert.deepEqual(groupsAif['hands-on'], [
  'aif-cloud-quest-genai',
  'aif-simulearn-ai-practitioner',
  'aif-escape-room-exam-prep',
]);
for (const id of [
  'aif-card-clash',
  'aif-generative-ai-learning-plan',
  'aif-ai-language-service-plan',
  'aif-generative-ai-lens',
  'aif-exampro-practice',
  'aif-maarek-datacumulus',
  'aif-hands-on-skill-builder-labs',
  'aif-hands-on-builder-center-sandbox',
  'aif-hands-on-free-tier',
]) {
  check(
    !Object.values(groupsAif).some((list) => list.includes(id)),
    `AIF-C01 must not list removed resource ${id}`
  );
}
for (const id of [
  'aif-ai-practitioner-learning-plan',
  'aif-prompt-engineering-foundations',
  'aif-bedrock-getting-started',
  'aif-cloud-quest-genai',
  'aif-simulearn-ai-practitioner',
  'aif-escape-room-exam-prep',
]) {
  check(
    !groupsAif.official?.includes(id),
    `AIF-C01 Official AWS must not include non-Start-Here resource ${id}`
  );
}

// CLF-C02 has a curated Official AWS Start Here collection, focused Courses,
// full Practice Tests and two CLF-C02-specific Hands-on activities.
const groupsClf = categoryMap('CLF-C02');
assert.deepEqual(groupsClf.official, [
  'clf-exam-prep-category',
  'clf-cloud-practitioner-essentials',
  'clf-official-question-set',
  'clf-official-practice-exam',
  'clf-well-architected-framework',
]);
assert.deepEqual(groupsClf.course, [
  'clf-cloud-practitioner-essentials',
  'clf-cloud-practitioner-essentials-coursera',
  'clf-freecodecamp-brown',
  'clf-maarek-udemy-course',
  'clf-neal-davis-course',
  'clf-kodekloud-course',
  'clf-kodekloud-coursera',
  'clf-pluralsight-path',
  'clf-tutorialsdojo-cheatsheets',
  'clf-dct-cheatsheets',
]);
assert.deepEqual(groupsClf.practice, [
  'clf-official-question-set',
  'clf-official-pretest',
  'clf-official-practice-exam',
  'clf-tutorialsdojo-practice',
  'clf-tutorialsdojo-sample-questions',
  'clf-singh-maarek-practice-tests',
  'clf-exampro-practice',
  'clf-neal-davis-practice',
]);
assert.deepEqual(groupsClf['hands-on'], [
  'clf-cloud-quest-cloud-practitioner',
  'clf-escape-room-exam-prep',
]);
for (const id of [
  'clf-cloud-adoption-framework',
  'clf-cgreciano-notes',
  'clf-whizlabs-practice',
  'clf-immersive-learning',
  'clf-cloud-practitioner-essentials-search',
  'clf-practice-exam-search',
  'clf-maarek-datacumulus',
  'clf-hands-on-skill-builder-labs',
  'clf-hands-on-builder-center-sandbox',
  'clf-hands-on-free-tier',
]) {
  check(
    !Object.values(groupsClf).some((list) => list.includes(id)),
    `CLF-C02 must not list removed resource ${id}`
  );
}
for (const id of [
  'clf-official-pretest',
  'clf-cloud-practitioner-essentials-coursera',
  'clf-cloud-quest-cloud-practitioner',
  'clf-escape-room-exam-prep',
]) {
  check(
    !groupsClf.official?.includes(id),
    `CLF-C02 Official AWS must not include non-Start-Here resource ${id}`
  );
}

// SOA-C03 has one canonical official Exam Prep Plan, all three official
// assessments, current third-party courses, practice banks and targeted labs.
const groupsSoa = categoryMap('SOA-C03');
assert.deepEqual(groupsSoa.official, [
  'soa-exam-prep-plan',
  'soa-official-question-set',
  'soa-official-pretest',
  'soa-official-practice-exam',
]);
assert.deepEqual(groupsSoa.course, [
  'soa-freecodecamp-brown',
  'soa-tutorialsdojo-video-course',
  'soa-digital-cloud-training-video-course',
  'soa-pluralsight-path',
  'soa-cloudops-learning-plan',
  'soa-tutorialsdojo-study-guide-ebook',
]);
assert.deepEqual(groupsSoa.practice, [
  'soa-official-question-set',
  'soa-official-pretest',
  'soa-official-practice-exam',
  'soa-tutorialsdojo-practice',
  'soa-maarek-singh-practice',
  'soa-neal-davis-practice',
  'soa-qa-path',
]);
assert.deepEqual(groupsSoa['hands-on'], [
  'soa-cloudops-learning-plan',
  'soa-simulearn-domain-1',
  'soa-simulearn-domain-2',
  'soa-simulearn-domain-4',
  'soa-simulearn-domain-5',
  'soa-builder-lab-cloudwatch-logs-insights',
  'soa-builder-lab-iac',
  'soa-builder-lab-vpc-logging',
]);
for (const id of [
  'soa-exam-prep-category',
  'soa-curriculum-overview',
  'soa-rename-blog',
  'soa-cli-user-guide',
  'soa-tutorialsdojo-cheatsheets',
  'soa-dct-cheatsheets',
  'soa-exampro-practice',
  'soa-hands-on-skill-builder-labs',
  'soa-hands-on-builder-center-sandbox',
  'soa-hands-on-free-tier',
]) {
  check(
    !Object.values(groupsSoa).some((list) => list.includes(id)),
    `SOA-C03 must not list removed resource ${id}`
  );
}
check(
  !groupsSoa.official?.includes('soa-cloudops-learning-plan'),
  'SOA-C03 Official AWS must keep the optional CloudOps Learning Plan out of Start Here'
);
check(
  !groupsSoa.course?.includes('soa-exam-prep-plan'),
  'SOA-C03 Exam Prep Plan must not be duplicated in Courses'
);
const soaRecords = CERTIFICATION_RESOURCES.filter((resource) => resource.examCode === 'SOA-C03');
for (const resource of soaRecords) {
  const text = `${resource.title} ${resource.summary} ${resource.note ?? ''}`;
  check(
    !/Community guide calls|migrating coverage at thread time|older SysOps branding|Community-listed|confirm current outline|confirm current coverage|outline not re-verified/i.test(
      text
    ),
    `SOA-C03 resource ${resource.id}: contains removed migration caveat`
  );
  check(
    !/(180[- ]minute|three labs|3 labs|50 questions|50 multiple choice|exam[- ]lab|practical lab)/i.test(
      text
    ),
    `SOA-C03 resource ${resource.id}: repeats disputed exam-lab or format claim`
  );
  check(
    resource.id !== 'soa-exampro-practice' &&
      resource.id !== 'soa-kodekloud-course' &&
      resource.id !== 'soa-maarek-video-course',
    `SOA-C03 resource ${resource.id}: held candidate must not be published`
  );
  check(
    resource.verifiedAt === '2026-12-16',
    `SOA-C03 resource ${resource.id}: expected verifiedAt 2026-12-16`
  );
}
check(
  soaRecords.some(
    (resource) =>
      resource.id === 'soa-official-practice-exam' &&
      resource.url ===
        'https://skillbuilder.aws/learn/8Y614Q46CP/official-practice-exam-aws-certified--cloudops-engineer--associate-soac03--english/FWBYJ55585'
  ),
  'SOA-C03 Official Practice Exam must use the direct SOA-C03 Skill Builder URL'
);
check(
  soaRecords.every(
    (resource) => resource.url !== 'https://youtu.be/5JTBS09e7ew' && resource.url !== 'https://www.exampro.co/soa-c03'
  ),
  'SOA-C03 must not retain the old short YouTube URL or unverified ExamPro product'
);
const soaProfile = CERTIFICATION_PROFILES.find((profile) => profile.code === 'SOA-C03');
check(soaProfile?.showSharedHandsOnLinks === false, 'SOA-C03 must opt out of shared generic hands-on links');
check(soaProfile?.prepSteps?.length === 8, 'SOA-C03 preparation sequence must contain 8 steps');
check(
  !JSON.stringify(soaProfile).includes('SOA-C02'),
  'SOA-C03 preparation content must not make SOA-C02 comparison a study step'
);
check(
  !/(exam[- ]lab|three labs|180[- ]minute|50 multiple choice)/i.test(JSON.stringify(soaProfile)),
  'SOA-C03 preparation content must not repeat disputed exam-lab or format claims'
);

// DEA-C01 has a curated Official AWS collection, all three official assessments,
// current third-party courses, practice banks and targeted hands-on activities.
const groupsDea = categoryMap('DEA-C01');
assert.deepEqual(groupsDea.official, [
  'dea-exam-prep-category',
  'dea-official-question-set',
  'dea-official-pretest',
  'dea-official-practice-exam',
  'dea-data-engineering-learning-plan',
  'dea-fundamentals-analytics-part-1',
  'dea-fundamentals-analytics-part-2',
  'dea-data-analytics-lens',
]);
assert.deepEqual(groupsDea.course, [
  'dea-frank-kane-maarek-course',
  'dea-tutorialsdojo-video-course',
  'dea-digital-cloud-training-video-course',
  'dea-qa-path',
  'dea-pluralsight-path',
  'dea-data-engineering-learning-plan',
  'dea-fundamentals-analytics-part-1',
  'dea-fundamentals-analytics-part-2',
  'dea-tutorialsdojo-study-guide-ebook',
]);
assert.deepEqual(groupsDea.practice, [
  'dea-official-question-set',
  'dea-official-pretest',
  'dea-official-practice-exam',
  'dea-tutorialsdojo-sampler',
  'dea-tutorialsdojo-practice',
  'dea-maarek-practice',
  'dea-neal-davis-practice',
  'dea-kodekloud-practice-test',
]);
assert.deepEqual(groupsDea['hands-on'], [
  'dea-workshop-immersion-day',
  'dea-cloud-quest-data-analytics',
  'dea-data-engineering-learning-plan',
]);
for (const id of [
  'dea-well-architected-framework',
  'dea-analytics-search',
  'dea-hands-on-skill-builder-labs',
  'dea-hands-on-builder-center-sandbox',
  'dea-hands-on-free-tier',
]) {
  check(
    !Object.values(groupsDea).some((list) => list.includes(id)),
    `DEA-C01 must not list removed resource ${id}`
  );
}
const deaRecords = CERTIFICATION_RESOURCES.filter((resource) => resource.examCode === 'DEA-C01');
for (const resource of deaRecords) {
  const text = `${resource.title} ${resource.summary} ${resource.note ?? ''}`;
  check(
    !/\(search\)|Legacy deep links|Search by course name|Community-listed|confirm current|Per the community guide|Old guide linked|Old deep link/i.test(
      text
    ),
    `DEA-C01 resource ${resource.id}: contains removed boilerplate or search workaround`
  );
  check(!/\u2014/.test(text), `DEA-C01 resource ${resource.id}: contains an em dash`);
  check(
    resource.verifiedAt === '2026-12-16',
    `DEA-C01 resource ${resource.id}: expected verifiedAt 2026-12-16`
  );
}
for (const url of [
  'https://skillbuilder.aws/search?searchText=fundamentals%20of%20analytics%20on%20aws',
  'https://aws.amazon.com/architecture/well-architected/',
  'https://skillbuilder.aws/labs',
  'https://aws.amazon.com/about-aws/whats-new/2026/07/aws-builder-center-sandbox/',
  'https://aws.amazon.com/free/',
  'https://www.udemy.com/course/aws-certified-data-engineer-associate-practice-exams-dea',
]) {
  check(
    deaRecords.every((resource) => resource.url !== url),
    `DEA-C01 must not retain generic or outdated URL ${url}`
  );
}
check(
  deaRecords.some(
    (resource) =>
      resource.id === 'dea-official-practice-exam' &&
      resource.url ===
        'https://skillbuilder.aws/learn/ZY6M72CRN3/official-practice-exam-aws-certified-data-engineer--associate-deac01--english/Q3TY1CAAX8'
  ),
  'DEA-C01 Official Practice Exam must use the direct DEA-C01 Skill Builder URL'
);
check(
  deaRecords.some(
    (resource) =>
      resource.id === 'dea-data-engineering-learning-plan' &&
      resource.url ===
        'https://skillbuilder.aws/learning-plan/FYGBWGX6QJ/data-engineering-on-aws-learning-plans-includes-labs/7UPVWWCC45' &&
      resource.categories?.includes('hands-on') === true
  ),
  'DEA-C01 Data Engineering Learning Plan must use its direct URL in Courses and Hands-on'
);
const deaWorkshop = deaRecords.find((resource) => resource.id === 'dea-workshop-immersion-day');
check(
  Boolean(
    deaWorkshop &&
      /account/i.test(deaWorkshop.note ?? '') &&
      /charges/i.test(deaWorkshop.note ?? '') &&
      /cleanup/i.test(deaWorkshop.note ?? '') &&
      /remov/i.test(deaWorkshop.note ?? '')
  ),
  'DEA-C01 Immersion Day must carry own-account billing and cleanup warning'
);
const deaProfile = CERTIFICATION_PROFILES.find((profile) => profile.code === 'DEA-C01');
check(deaProfile?.showSharedHandsOnLinks === false, 'DEA-C01 must opt out of shared generic hands-on links');
check(deaProfile?.prepSteps?.length === 8, 'DEA-C01 preparation sequence must contain 8 steps');
check(
  Boolean(deaProfile?.versionChanges?.evidenceIds.includes('dea-c01-exam-guide-revisions')),
  'DEA-C01 must cite the exam-guide revision history'
);
check(
  Boolean(
    deaProfile?.versionChanges?.items.some(
      (item) => /version 1\.2/i.test(item) && /out-of-scope/i.test(item)
    )
  ),
  'DEA-C01 version changes must describe the version 1.2 service-list revision'
);
check(
  !/\u2014/.test(JSON.stringify(deaProfile)),
  'DEA-C01 preparation content must not contain em dashes'
);
// DVA-C03 has a curated Official AWS Start Here collection, restored Practice Tests,
// current third-party courses and practice banks, and DVA-specific hands-on activities.
const groupsDva = categoryMap('DVA-C03');
assert.deepEqual(groupsDva.official, [
  'dva-exam-prep-plan',
  'dva-official-question-set',
  'dva-official-practice-exam',
  'dva-developer-learning-plan',
  'dva-serverless-applications-lens',
]);
assert.deepEqual(groupsDva.course, [
  'dva-maarek-video-course',
  'dva-tutorialsdojo-study-path',
  'dva-developer-learning-plan',
]);
assert.deepEqual(groupsDva.practice, [
  'dva-official-question-set',
  'dva-official-practice-exam',
  'dva-tutorialsdojo-practice-exams',
  'dva-maarek-singh-practice-exams',
]);
assert.deepEqual(groupsDva['hands-on'], [
  'dva-simulearn-domain-practice',
  'dva-cloud-quest-serverless-developer',
]);
for (const id of [
  'dva-exam-prep-category',
  'dva-official-pretest',
  'dva-tutorialsdojo-sampler',
  'dva-tutorialsdojo-video-course',
  'dva-digital-cloud-training-video-course',
  'dva-digital-cloud-training-practice-exams',
  'dva-pluralsight-path',
  'dva-kodekloud-course',
  'dva-exampro-practice',
  'dva-c03-hands-on-skill-builder-labs',
  'dva-c03-hands-on-builder-center-sandbox',
  'dva-c03-hands-on-free-tier',
]) {
  check(
    !Object.values(groupsDva).some((list) => list.includes(id)),
    `DVA-C03 must not list removed or held resource ${id}`
  );
}
check(
  !groupsDva.official?.includes('dva-simulearn-domain-practice') &&
    !groupsDva.official?.includes('dva-cloud-quest-serverless-developer'),
  'DVA-C03 Official AWS must exclude non-Start-Here hands-on resources'
);
check(
  !groupsDva.course?.includes('dva-exam-prep-plan'),
  'DVA-C03 Exam Prep Plan must appear in Official AWS only'
);
check(
  groupsDva.official?.includes('dva-official-question-set') &&
    groupsDva.practice?.includes('dva-official-question-set') &&
    groupsDva.official?.includes('dva-official-practice-exam') &&
    groupsDva.practice?.includes('dva-official-practice-exam'),
  'DVA-C03 official assessments must appear in both Official AWS and Practice Tests'
);
const dvaRecords = CERTIFICATION_RESOURCES.filter((resource) => resource.examCode === 'DVA-C03');
for (const resource of dvaRecords) {
  const text = `${resource.title} ${resource.summary} ${resource.note ?? ''}`;
  check(
    !/Community-listed|Old link is dead|Search Skill Builder|Coverage not verified|Current outline may vary|check current edition/i.test(
      text
    ),
    `DVA-C03 resource ${resource.id}: contains removed boilerplate`
  );
  check(!/\u2014/.test(text), `DVA-C03 resource ${resource.id}: contains an em dash`);
  check(
    resource.verifiedAt === '2026-12-16',
    `DVA-C03 resource ${resource.id}: expected verifiedAt 2026-12-16`
  );
  check(
    !/official-pretest/i.test(resource.url),
    `DVA-C03 resource ${resource.id}: must not fabricate or reuse an Official Pretest URL`
  );
}
const expectedDvaUrls: Record<string, string> = {
  'dva-exam-prep-plan':
    'https://skillbuilder.aws/learning-plan/BWGJFP1FQQ/exam-prep-plan-aws-certified-developer--associate-dvac03--english/RU4YN92QSK',
  'dva-official-question-set':
    'https://skillbuilder.aws/learn/4WRYWST71V/official-practice-question-set-aws-certified-developerassociate-dvac03--english/2KZERPHP4Y',
  'dva-official-practice-exam':
    'https://skillbuilder.aws/learn/M4DPUE6UFT/official-practice-exam-aws-certified-developerassociate-dvac03--english/AFA7H6BRDK',
  'dva-developer-learning-plan':
    'https://skillbuilder.aws/learning-plan/8ZTS6X8W2U/aws-developer-learning-plan/SRZMS3NVWC',
  'dva-serverless-applications-lens':
    'https://docs.aws.amazon.com/wellarchitected/latest/serverless-applications-lens/welcome.html',
  'dva-maarek-video-course':
    'https://www.udemy.com/course/aws-certified-developer-associate-dva-c01/',
  'dva-tutorialsdojo-study-path':
    'https://tutorialsdojo.com/aws-certified-developer-associate-dva-c03-study-path/',
  'dva-tutorialsdojo-practice-exams':
    'https://portal.tutorialsdojo.com/courses/aws-certified-developer-associate-practice-exams/',
  'dva-maarek-singh-practice-exams':
    'https://www.udemy.com/course/aws-certified-developer-associate-practice-tests-dva-c01/',
  'dva-simulearn-domain-practice':
    'https://skillbuilder.aws/category/exam-prep/developer-associate-DVA-C03',
  'dva-cloud-quest-serverless-developer':
    'https://skillbuilder.aws/learn/5EHN168DQA/aws-cloud-quest-serverless-developer/EHKXGX5TZQ',
};
for (const [id, url] of Object.entries(expectedDvaUrls)) {
  check(
    dvaRecords.some((resource) => resource.id === id && resource.url === url),
    `DVA-C03 resource ${id}: expected direct URL ${url}`
  );
}
const dvaExam = EXAMS.find((exam) => exam.code === 'DVA-C03');
check(
  dvaExam?.lastVerified === '2026-12-16',
  'DVA-C03 official facts review date must be 2026-12-16'
);
const dvaProfile = CERTIFICATION_PROFILES.find((profile) => profile.code === 'DVA-C03');
check(dvaProfile?.showSharedHandsOnLinks === false, 'DVA-C03 must opt out of shared generic hands-on links');
check(dvaProfile?.prepSteps?.length === 9, 'DVA-C03 preparation sequence must contain 9 steps');
check(
  Boolean(dvaProfile?.versionChanges?.evidenceIds.includes('dva-c03-comparison')),
  'DVA-C03 must cite the official DVA-C02 to DVA-C03 comparison'
);
check(
  Boolean(
    dvaProfile?.versionChanges?.items.some(
      (item) => /Task 2\.3/i.test(item) && /AI service security/i.test(item)
    )
  ),
  'DVA-C03 version changes must describe the Task 2.3 AI service security additions'
);
check(
  Boolean(
    dvaProfile?.versionChanges?.items.some((item) => /AI-assisted development/i.test(item))
  ),
  'DVA-C03 version changes must describe AI-assisted development additions'
);
check(
  /formal eligibility requirements/i.test(dvaProfile?.background ?? ''),
  'DVA-C03 background must distinguish recommendations from formal eligibility requirements'
);
check(
  !/\u2014/.test(JSON.stringify(dvaProfile)),
  'DVA-C03 preparation content must not contain em dashes'
);
const clfRecords = CERTIFICATION_RESOURCES.filter((resource) => resource.examCode === 'CLF-C02');
check(
  !isOfficialAwsResource(
    clfRecords.find((resource) => resource.id === 'clf-cloud-practitioner-essentials-coursera')!
  ),
  'CLF-C02 Coursera Essentials is AWS-created but partner-hosted and must not carry the Official AWS badge'
);
for (const resource of clfRecords) {
  const text = `${resource.title} ${resource.summary} ${resource.note ?? ''}`;
  check(
    !/Old deep link|Search Skill Builder|Old guide linked|Community-listed|verify the update date|builder sandbox/i.test(text),
    `CLF-C02 resource ${resource.id}: contains removed migration boilerplate or generic filler`
  );
  check(
    resource.verifiedAt === '2026-12-16',
    `CLF-C02 resource ${resource.id}: expected verifiedAt 2026-12-16`
  );
}
const clfProfile = CERTIFICATION_PROFILES.find((profile) => profile.code === 'CLF-C02');
check(
  clfProfile?.showSharedHandsOnLinks === false,
  'CLF-C02 must opt out of shared generic hands-on links'
);
check(
  Boolean(clfProfile?.versionChanges?.evidenceIds.includes('clf-c02-exam-guide-revisions')),
  'CLF-C02 must cite the exam-guide revision history'
);
// MLA-C02 restores all four tabs with curated Official AWS, current courses,
// practice tests, MLA-specific hands-on labs and accurate beta facts.
const groupsMla = categoryMap('MLA-C02');
assert.deepEqual(groupsMla.official, [
  'mla-exam-prep-plan',
  'mla-official-question-set',
  'mla-official-pretest',
  'mla-learning-plan',
  'mla-machine-learning-lens',
  'mla-generative-ai-lens',
  'mla-agentic-ai-lens',
]);
assert.deepEqual(groupsMla.course, [
  'mla-learning-plan',
  'mla-maarek-frank-kane-course',
  'mla-tutorialsdojo-video-course',
  'mla-tutorialsdojo-study-guide',
]);
assert.deepEqual(groupsMla.practice, [
  'mla-official-question-set',
  'mla-official-pretest',
  'mla-singh-maarek-practice-tests',
  'mla-tutorialsdojo-practice-exams',
]);
assert.deepEqual(groupsMla['hands-on'], [
  'mla-learning-plan',
  'mla-mlops-workshop',
  'mla-cloud-quest-genai',
  'mla-builder-lab-pipelines',
  'mla-builder-lab-build-models',
  'mla-builder-lab-train-model',
  'mla-builder-lab-guardrails',
]);
for (const id of [
  'mla-exam-prep-category',
  'mla-hands-on-skill-builder-labs',
  'mla-hands-on-builder-center-sandbox',
  'mla-hands-on-free-tier',
  'mla-official-practice-exam',
  'mla-tutorialsdojo-free-sampler',
  'mla-digital-cloud-training-course',
  'mla-digital-cloud-training-practice',
]) {
  check(
    !Object.values(groupsMla).some((list) => list.includes(id)),
    `MLA-C02 must not list removed, pending or unverified resource ${id}`
  );
}
const mlaRecords = CERTIFICATION_RESOURCES.filter((resource) => resource.examCode === 'MLA-C02');
for (const resource of mlaRecords) {
  const text = `${resource.title} ${resource.summary} ${resource.note ?? ''}`;
  check(
    !/Community-listed|Search Skill Builder|Check AWS Skill Builder|confirm current outline|confirm current coverage|verify the update date/i.test(
      text
    ),
    `MLA-C02 resource ${resource.id}: contains removed boilerplate or search workaround`
  );
  check(!/\u2014/.test(text), `MLA-C02 resource ${resource.id}: contains an em dash`);
  check(
    resource.verifiedAt === '2026-12-17',
    `MLA-C02 resource ${resource.id}: expected verifiedAt 2026-12-17`
  );
}
const expectedMlaUrls: Record<string, string> = {
  'mla-exam-prep-plan':
    'https://skillbuilder.aws/learning-plan/XGYSGHMJD2/exam-prep-plan-aws-certified-machine-learning-engineer--associate-mlac02--english/5FD2DC27G1',
  'mla-official-question-set':
    'https://skillbuilder.aws/learn/FCCHUGZKPJ/official-practice-question-set-aws-certified-machine-learning--associate-mlac02--english/6HKC8HDE5C',
  'mla-official-pretest':
    'https://skillbuilder.aws/learn/PKHY9QH5PB/official-pretest-aws-certified-machine-learning--associate-mlac02--english/JHR83C3UDM',
  'mla-learning-plan':
    'https://skillbuilder.aws/learning-plan/AY5A6VN52B/aws-ml-engineer-associate-learning-plan-includes-labs/C21UPEK6R9',
  'mla-machine-learning-lens':
    'https://docs.aws.amazon.com/wellarchitected/latest/machine-learning-lens/machine-learning-lens.html',
  'mla-generative-ai-lens':
    'https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/generative-ai-lens.html',
  'mla-agentic-ai-lens':
    'https://docs.aws.amazon.com/wellarchitected/latest/agentic-ai-lens/agentic-ai-lens.html',
  'mla-maarek-frank-kane-course':
    'https://courses.datacumulus.com/aws-certified-machine-learning-engineer-associate/',
  'mla-tutorialsdojo-video-course':
    'https://portal.tutorialsdojo.com/courses/aws-certified-machine-learning-engineer-associate-mla-c02-video-course/',
  'mla-tutorialsdojo-study-guide':
    'https://portal.tutorialsdojo.com/product/study-guide-ebook-aws-certified-machine-learning-engineer-associate-mla-c02/',
  'mla-singh-maarek-practice-tests':
    'https://www.udemy.com/course/practice-exams-aws-certified-machine-learning-engineer-associate/',
  'mla-tutorialsdojo-practice-exams':
    'https://portal.tutorialsdojo.com/courses/aws-certified-machine-learning-engineer-associate-mla-c02-practice-exams/',
  'mla-mlops-workshop': 'https://catalog.workshops.aws/mlops-from-idea-to-production',
  'mla-cloud-quest-genai':
    'https://skillbuilder.aws/learn/5YB3FCEE1H/aws-cloud-quest-generative-ai-practitioner/26A81MG83V',
  'mla-builder-lab-pipelines':
    'https://skillbuilder.aws/learn/8CNHXTHBFX/orchestrate-ml-workflow-using-amazon-sagemaker-pipelines-and-model-registry/4MWGF8YG2J',
  'mla-builder-lab-build-models':
    'https://skillbuilder.aws/learn/V4N9X9XV6E/build-machine-learning-models-with-amazon-sagemaker/HTVY1DP1CH',
  'mla-builder-lab-train-model':
    'https://skillbuilder.aws/learn/WBJQJZ1N12/train-a-model-with-amazon-sagemaker/B95GE3S4AZ',
  'mla-builder-lab-guardrails':
    'https://skillbuilder.aws/learn/DEFW74BV18/building-secure-and-responsible-gen-ai-with-guardrails-for-amazon-bedrock/EWW6F5XMSH',
};
for (const [id, url] of Object.entries(expectedMlaUrls)) {
  check(
    mlaRecords.some((resource) => resource.id === id && resource.url === url),
    `MLA-C02 resource ${id}: expected direct URL ${url}`
  );
}
const mlaPretest = mlaRecords.find((resource) => resource.id === 'mla-official-pretest');
check(
  Boolean(
    mlaPretest &&
      /65 questions/i.test(mlaPretest.note ?? '') &&
      /130 minutes/i.test(mlaPretest.note ?? '') &&
      /not a replica of the 85-question beta/i.test(mlaPretest.note ?? '')
  ),
  'MLA-C02 Official Pretest must distinguish its 65-question, 130-minute format from the beta'
);
const mlaWorkshop = mlaRecords.find((resource) => resource.id === 'mla-mlops-workshop');
check(
  Boolean(
    mlaWorkshop &&
      mlaWorkshop.access !== 'free' &&
      /account/i.test(mlaWorkshop.note ?? '') &&
      /charges/i.test(mlaWorkshop.note ?? '') &&
      /cleanup/i.test(mlaWorkshop.note ?? '') &&
      /delete/i.test(mlaWorkshop.note ?? '')
  ),
  'MLA-C02 SageMaker MLOps workshop must carry account, billing and cleanup warning and must not be labelled Free'
);
const mlaExam = EXAMS.find((exam) => exam.code === 'MLA-C02');
check(
  mlaExam?.lifecycle.status === 'verified' && mlaExam.lifecycle.value === 'beta',
  'MLA-C02 lifecycle must stay beta'
);
check(
  mlaExam?.passingScore.status === 'pending' && mlaExam.passingScore.value === null,
  'MLA-C02 beta must not publish the standard 720 passing score as a beta value'
);
check(
  mlaExam?.durationMinutes.value === 170 && mlaExam?.questionCount.value === 85 && mlaExam?.feeUsd.value === 75,
  'MLA-C02 beta must keep 170 minutes, 85 questions and USD 75'
);
check(
  mlaExam?.lastVerified === '2026-12-17',
  'MLA-C02 official facts review date must be 2026-12-17 after the resource audit'
);
const mlaProfile = CERTIFICATION_PROFILES.find((profile) => profile.code === 'MLA-C02');
check(mlaProfile?.showSharedHandsOnLinks === false, 'MLA-C02 must opt out of shared generic hands-on links');
check(mlaProfile?.prepSteps?.length === 10, 'MLA-C02 preparation sequence must contain 10 steps');
check(
  Boolean(
    mlaProfile?.lifecycleNotice &&
      /ME1-C02/i.test(mlaProfile.lifecycleNotice) &&
      /does not use the standard 720 passing score/i.test(mlaProfile.lifecycleNotice) &&
      /Pearson VUE test center or online proctored/i.test(mlaProfile.lifecycleNotice) &&
      /14 January 2027/i.test(mlaProfile.lifecycleNotice) &&
      /28 September 2026/i.test(mlaProfile.lifecycleNotice)
  ),
  'MLA-C02 lifecycle notice must cover beta scoring and lifecycle dates'
);
check(
  Boolean(
    mlaProfile?.domainDetails &&
      Object.keys(mlaProfile.domainDetails).length === 4 &&
      mlaProfile.domainDetails['Data Preparation for ML and AI']?.topics.some((topic) =>
        /Collect and store data/i.test(topic)
      )
  ),
  'MLA-C02 must document all four official domains with task statements'
);
check(
  Boolean(mlaProfile?.versionChanges?.evidenceIds.includes('mla-c02-comparison')),
  'MLA-C02 must cite the official MLA-C01 to MLA-C02 comparison'
);
check(
  !/\u2014/.test(JSON.stringify(mlaProfile)),
  'MLA-C02 preparation content must not contain em dashes'
);
// SAA-C03 has a curated Official AWS Start Here collection, direct assessment links,
// current third-party courses and practice banks, and SAA-C03-specific hands-on activities.
const groupsSaa = categoryMap('SAA-C03');
assert.deepEqual(groupsSaa.official, [
  'saa-exam-prep-plan',
  'saa-official-question-set',
  'saa-official-practice-exam',
  'saa-learning-plan',
  'saa-well-architected-framework',
]);
assert.deepEqual(groupsSaa.course, [
  'saa-exam-prep-plan',
  'saa-maarek-video-course',
  'saa-neal-davis-course',
  'saa-learn-cantrill-course',
  'saa-tutorialsdojo-video-course',
  'saa-tutorialsdojo-study-guide',
  'saa-qa-path',
  'saa-kodekloud-path',
  'saa-pluralsight-path',
  'saa-freecodecamp-brown',
  'saa-learning-plan',
]);
assert.deepEqual(groupsSaa.practice, [
  'saa-official-question-set',
  'saa-official-practice-exam',
  'saa-tutorialsdojo-free-sampler',
  'saa-tutorialsdojo-practice-exams',
  'saa-singh-maarek-practice-tests',
  'saa-neal-davis-practice-tests',
  'saa-exampro-saa-c03',
]);
assert.deepEqual(groupsSaa['hands-on'], [
  'saa-learning-plan',
  'saa-cloud-quest-solutions-architect',
  'saa-escape-room-exam-prep',
  'saa-simulearn-domain-1',
  'saa-simulearn-domain-2',
  'saa-simulearn-domain-3',
  'saa-simulearn-domain-4',
]);
for (const id of [
  'saa-aws-whitepapers',
  'saa-exam-prep-category',
  'saa-practice-question-set-search',
  'saa-practice-exams-search',
  'saa-adrian-cantrill',
  'saa-maarek-datacumulus',
  'saa-tutorialsdojo-cheatsheets',
  'saa-dct-cheatsheets',
  'saa-tutorialsdojo-practice',
  'saa-whizlabs-practice',
  'saa-exampro-practice',
  'saa-hands-on-skill-builder-labs',
  'saa-hands-on-builder-center-sandbox',
  'saa-hands-on-free-tier',
]) {
  check(
    !Object.values(groupsSaa).some((list) => list.includes(id)),
    `SAA-C03 must not list removed resource ${id}`
  );
}
const saaRecords = CERTIFICATION_RESOURCES.filter((resource) => resource.examCode === 'SAA-C03');
check(!saaRecords.some((resource) => /pretest/i.test(resource.id)), 'SAA-C03 must not add an unverified Official Pretest');
const expectedSaaUrls: Record<string, string> = {
  'saa-exam-prep-plan':
    'https://skillbuilder.aws/learning-plan/UYRXS2DF85/exam-prep-plan-aws-certified-solutions-architect--associate-saac03--english/U991QUF9C3',
  'saa-official-question-set':
    'https://skillbuilder.aws/learn/6NV91XYP1P/official-practice-question-set-aws-certified-solutions-architect--associate-saac03--english/N1HSPV1K17',
  'saa-official-practice-exam':
    'https://skillbuilder.aws/learn/R3KVD4BBJY/official-practice-exam-aws-certified-solutions-architect--associate-saac03--english/W7GU3R1HCT',
  'saa-learning-plan':
    'https://skillbuilder.aws/learning-plan/EB6SVX4CTK/aws-solutions-architect-learning-plan-includes-labs/SAJSTUCC44',
  'saa-well-architected-framework':
    'https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html',
  'saa-maarek-video-course':
    'https://www.udemy.com/course/aws-certified-solutions-architect-associate-saa-c03/',
  'saa-neal-davis-course':
    'https://www.udemy.com/course/aws-certified-solutions-architect-associate-hands-on/',
  'saa-learn-cantrill-course':
    'https://learn.cantrill.io/p/aws-certified-solutions-architect-associate-saa-c031',
  'saa-tutorialsdojo-video-course':
    'https://portal.tutorialsdojo.com/courses/aws-certified-solutions-architect-associate-exam-video-course/',
  'saa-tutorialsdojo-study-guide':
    'https://portal.tutorialsdojo.com/product/tutorials-dojo-study-guide-ebook-aws-certified-solutions-architect-associate/',
  'saa-qa-path':
    'https://platform.qa.com/learning-paths/aws-solutions-architect-associate-saa-c03-certification-preparation-for-aws-1-7446/',
  'saa-kodekloud-path': 'https://kodekloud.com/learning-path/aws',
  'saa-pluralsight-path':
    'https://www.pluralsight.com/paths/aws-certified-solutions-architect-associate-saa-c03',
  'saa-freecodecamp-brown': 'https://youtu.be/c3Cn4xYfxJY',
  'saa-tutorialsdojo-free-sampler':
    'https://portal.tutorialsdojo.com/courses/free-aws-certified-solutions-architect-associate-practice-exams-sampler/',
  'saa-tutorialsdojo-practice-exams':
    'https://portal.tutorialsdojo.com/product/aws-certified-solutions-architect-associate-practice-exams/',
  'saa-singh-maarek-practice-tests':
    'https://www.udemy.com/course/practice-exams-aws-certified-solutions-architect-associate/',
  'saa-neal-davis-practice-tests':
    'https://www.udemy.com/course/aws-certified-solutions-architect-associate-practice-tests-k/',
  'saa-exampro-saa-c03': 'https://www.exampro.co/saa-c03',
  'saa-cloud-quest-solutions-architect':
    'https://skillbuilder.aws/learn/1KGYFXENMW/aws-cloud-quest-solutions-architect/K8MVTYUJFH',
  'saa-escape-room-exam-prep':
    'https://skillbuilder.aws/learn/YYGHZQP16M/aws-escape-room-exam-prep-for-aws-certified-solutions-architect--associate-saac03/3Y814YKXCB',
  'saa-simulearn-domain-1':
    'https://skillbuilder.aws/learn/JNQGXED1WQ/domain-1-practice-aws-simulearn--aws-certified-solutions-architect--associate-saac03--english/KCCEZ2NW6X',
  'saa-simulearn-domain-2':
    'https://skillbuilder.aws/learn/UHDFB5B7TE/domain-2-practice-aws-simulearn--aws-certified-solutions-architect--associate-saac03--english/B1ANHY7VA9',
  'saa-simulearn-domain-3':
    'https://skillbuilder.aws/learn/G97U1ZBM1Q/domain-3-practice-aws-simulearn--aws-certified-solutions-architect--associate-saac03--english/GS3TFZ89RT',
  'saa-simulearn-domain-4':
    'https://skillbuilder.aws/learn/XYVK3NGBWU/domain-4-practice-aws-simulearn--aws-certified-solutions-architect--associate-saac03--english/YA2JFKKM9W',
};
for (const [id, url] of Object.entries(expectedSaaUrls)) {
  check(
    saaRecords.some((resource) => resource.id === id && resource.url === url),
    `SAA-C03 resource ${id}: expected direct URL ${url}`
  );
}
for (const resource of saaRecords) {
  const text = `${resource.title} ${resource.summary} ${resource.note ?? ''}`;
  check(resource.verifiedAt === '2026-12-17', `SAA-C03 resource ${resource.id}: expected verifiedAt 2026-12-17`);
  check(
    !/Community-listed|Search results may change|Search Skill Builder|Old guide linked|Legacy guide|Community guide|check current edition|Verify before buying|verify the listing|choose the current|legacy guide says|Community-listed;/i.test(
      text
    ),
    `SAA-C03 resource ${resource.id}: contains removed community, search or boilerplate wording`
  );
  check(!/Adrian Cantrill/i.test(text), `SAA-C03 resource ${resource.id}: must not repeat the wrong Adrian Cantrill attribution`);
  check(!/\u2014/.test(text), `SAA-C03 resource ${resource.id}: must not contain em dashes`);
}
check(
  !saaRecords.some((resource) => resource.providerId === 'adrian-cantrill'),
  'SAA-C03 must not use the Adrian Cantrill provider record for the James Lee course'
);
const saaExamPrepPlan = saaRecords.find((resource) => resource.id === 'saa-exam-prep-plan');
const saaLearningPlan = saaRecords.find((resource) => resource.id === 'saa-learning-plan');
check(
  Boolean(
    saaExamPrepPlan &&
      saaExamPrepPlan.access === 'freemium' &&
      /18h 25m/i.test(saaExamPrepPlan.summary) &&
      /40 flashcards/i.test(saaExamPrepPlan.summary) &&
      saaLearningPlan &&
      saaLearningPlan.access === 'freemium' &&
      /66h 45m/i.test(saaLearningPlan.summary) &&
      /36-course/i.test(saaLearningPlan.summary) &&
      saaExamPrepPlan.url !== saaLearningPlan.url &&
      !groupsSaa['hands-on']?.includes(saaExamPrepPlan.id)
  ),
  'SAA-C03 Exam Prep Plan and Learning Plan must stay separate and accurately described'
);
const saaQuestionSet = saaRecords.find((resource) => resource.id === 'saa-official-question-set');
const saaPracticeExam = saaRecords.find((resource) => resource.id === 'saa-official-practice-exam');
check(
  Boolean(
    saaQuestionSet?.access === 'free' &&
      /20 AWS-authored questions/i.test(saaQuestionSet.summary) &&
      saaPracticeExam?.access === 'subscription' &&
      /65-question/i.test(saaPracticeExam.summary) &&
      /130-minute/i.test(saaPracticeExam.note ?? '') &&
      saaQuestionSet.url !== saaPracticeExam.url
  ),
  'SAA-C03 Official Practice Question Set and Official Practice Exam must remain distinct'
);
const saaCantrill = saaRecords.find((resource) => resource.id === 'saa-learn-cantrill-course');
check(
  Boolean(
    saaCantrill &&
      saaCantrill.providerId === 'learn-cantrill' &&
      /James Lee/i.test(saaCantrill.note ?? '') &&
      /Includes a full practice exam/i.test(saaCantrill.note ?? '')
  ),
  'SAA-C03 Learn Cantrill course must be attributed to provider Learn Cantrill and instructor James Lee'
);
check(
  Boolean(
    saaRecords.find((resource) => resource.id === 'saa-neal-davis-course')?.access === 'paid-udemy' &&
      saaRecords.find((resource) => resource.id === 'saa-neal-davis-practice-tests')?.access === 'paid-udemy' &&
      /standalone/i.test(saaRecords.find((resource) => resource.id === 'saa-neal-davis-practice-tests')?.note ?? '')
  ),
  'SAA-C03 Neal Davis video course and standalone practice bank must remain separate Udemy products'
);
const saaMaarekPractice = saaRecords.find((resource) => resource.id === 'saa-singh-maarek-practice-tests');
check(
  Boolean(
    saaMaarekPractice &&
      /390 original/i.test(saaMaarekPractice.summary) &&
      /six full-length/i.test(saaMaarekPractice.summary) &&
      /Separate product/i.test(saaMaarekPractice.note ?? '')
  ),
  'SAA-C03 Maarek and Abhishek practice must describe 390 questions across six full-length tests as a separate product'
);
const saaTutorialsDojoPractice = saaRecords.find(
  (resource) => resource.id === 'saa-tutorialsdojo-practice-exams'
);
check(
  Boolean(
    saaTutorialsDojoPractice &&
      !/\b(401|390)\b/.test(
        `${saaTutorialsDojoPractice.title} ${saaTutorialsDojoPractice.summary} ${saaTutorialsDojoPractice.note ?? ''}`
      ) &&
      /disagree on total question count/i.test(saaTutorialsDojoPractice.note ?? '') &&
      saaRecords.find((resource) => resource.id === 'saa-tutorialsdojo-free-sampler')?.access === 'free' &&
      /30 free/i.test(
        saaRecords.find((resource) => resource.id === 'saa-tutorialsdojo-free-sampler')?.summary ?? ''
      )
  ),
  'SAA-C03 Tutorials Dojo practice must omit disputed totals and keep the 30-question free sampler'
);
check(
  Boolean(
    saaRecords.find((resource) => resource.id === 'saa-qa-path')?.access === 'subscription' &&
      saaRecords.find((resource) => resource.id === 'saa-kodekloud-path')?.access === 'subscription' &&
      saaRecords.find((resource) => resource.id === 'saa-pluralsight-path')?.access === 'subscription' &&
      !/250/i.test(JSON.stringify(saaRecords.find((resource) => resource.id === 'saa-kodekloud-path'))) &&
      /2024 and 2025/i.test(saaRecords.find((resource) => resource.id === 'saa-pluralsight-path')?.note ?? '')
  ),
  'SAA-C03 subscription paths must use verified access and avoid unverified counts or freshness claims'
);
const saaFreeCodeCamp = saaRecords.find((resource) => resource.id === 'saa-freecodecamp-brown');
check(
  Boolean(
    saaFreeCodeCamp?.access === 'free' &&
      /Published May 2024/i.test(saaFreeCodeCamp.note ?? '') &&
      /older edition/i.test(saaFreeCodeCamp.note ?? '')
  ),
  'SAA-C03 Andrew Brown free course must carry the May 2024 older-edition note'
);
const saaExam = EXAMS.find((exam) => exam.code === 'SAA-C03');
check(
  Boolean(
    saaExam?.lifecycle.value === 'current' &&
      saaExam.lifecycle.notes?.includes('version 1.1') &&
      saaExam.lifecycle.notes?.includes('2026-10-29') &&
      saaExam.durationMinutes.value === 130 &&
      saaExam.questionCount.value === 65 &&
      /50 scored and 15 unscored/i.test(saaExam.questionCount.notes ?? '') &&
      saaExam.feeUsd.value === 150 &&
      saaExam.passingScore.value === 720 &&
      saaExam.lastVerified === '2026-12-17'
  ),
  'SAA-C03 exam facts must reflect current guide version 1.1 and 2026-12-17 verification'
);
assert.deepEqual(
  saaExam?.domains.map((domain) => [domain.name, domain.weight.value]),
  [
    ['Design Secure Architectures', 30],
    ['Design Resilient Architectures', 26],
    ['Design High-Performing Architectures', 24],
    ['Design Cost-Optimized Architectures', 20],
  ],
  'SAA-C03 domains and weights must match the official guide'
);
const saaProfile = CERTIFICATION_PROFILES.find((profile) => profile.code === 'SAA-C03');
check(saaProfile?.showSharedHandsOnLinks === false, 'SAA-C03 must opt out of shared generic hands-on links');
check(saaProfile?.prepSteps?.length === 9, 'SAA-C03 preparation sequence must contain 9 steps');
check(
  Boolean(
    saaProfile &&
      /At least one year of hands-on AWS solution-design experience is recommended/i.test(saaProfile.background ?? '') &&
      /not formal eligibility requirements/i.test(saaProfile.background ?? '') &&
      /Cloud engineers, systems administrators, developers and IT professionals/i.test(saaProfile.bestFor ?? '')
  ),
  'SAA-C03 preparation must distinguish recommended experience from formal eligibility'
);
check(
  Boolean(saaProfile?.versionChanges?.evidenceIds.includes('saa-c03-exam-guide-revisions')),
  'SAA-C03 version changes must cite the official revision history'
);
check(
  !saaProfile?.communityTakeaways?.['1d5kkuw'],
  'SAA-C03 preparation must not display the removed community takeaway boilerplate'
);
check(!/\u2014/.test(JSON.stringify(saaProfile)), 'SAA-C03 preparation content must not contain em dashes');

// DOP-C02 has five official Start Here resources, curated courses, direct practice
// banks and specific hands-on activities. Unverified products stay out actively.
const groupsDop = categoryMap('DOP-C02');
assert.deepEqual(groupsDop.official, [
  'dop-exam-prep-plan',
  'dop-well-architected-framework',
  'dop-operational-excellence-pillar',
  'dop-official-question-set',
  'dop-official-practice-exam',
]);
assert.deepEqual(groupsDop.course, [
  'dop-maarek-video-course',
  'dop-qa-path',
  'dop-tutorialsdojo-video-course',
  'dop-tutorialsdojo-study-guide',
  'dop-pluralsight-path',
]);
assert.deepEqual(groupsDop.practice, [
  'dop-official-question-set',
  'dop-official-practice-exam',
  'dop-singh-maarek-practice-tests',
  'dop-tutorialsdojo-practice',
  'dop-neal-davis-practice',
]);
assert.deepEqual(groupsDop['hands-on'], [
  'dop-aws-sam-workshop',
  'dop-microservice-observability-workshop',
  'dop-simulearn-domain-1',
  'dop-simulearn-domain-4',
]);
for (const id of [
  'dop-exam-prep-category',
  'dop-aws-whitepapers',
  'dop-adrian-cantrill',
  'dop-maarek-datacumulus',
  'dop-doc-codepipeline',
  'dop-doc-codebuild',
  'dop-doc-codedeploy',
  'dop-doc-codecommit',
  'dop-doc-cloudformation',
  'dop-doc-elastic-beanstalk',
  'dop-doc-cloudwatch',
  'dop-doc-cloudtrail',
  'dop-doc-config',
  'dop-doc-systems-manager',
  'dop-doc-iam',
  'dop-doc-kms',
  'dop-doc-secrets-manager',
  'dop-hands-on-skill-builder-labs',
  'dop-hands-on-builder-center-sandbox',
  'dop-hands-on-free-tier',
]) {
  check(
    !Object.values(groupsDop).some((list) => list.includes(id)),
    `DOP-C02 must not list removed resource ${id}`
  );
}
const dopRecords = CERTIFICATION_RESOURCES.filter((resource) => resource.examCode === 'DOP-C02');
check(dopRecords.length === 17, 'DOP-C02 must have 17 curated unique resources');
check(
  !dopRecords.some(
    (resource) =>
      resource.providerId === 'adrian-cantrill' ||
      resource.url.includes('learn.cantrill.io') ||
      /sampler|exampro|learning plan with labs/i.test(`${resource.id} ${resource.title}`)
  ),
  'DOP-C02 must not actively list Cantrill, a DOP-C01 sampler, ExamPro or an unverified learning plan'
);
const expectedDopUrls: Record<string, string> = {
  'dop-exam-prep-plan':
    'https://skillbuilder.aws/learning-plan/2PTQME1CCS/exam-prep-plan-aws-certified-devops-engineer--professional-dopc02--english/724EJD3G8X',
  'dop-well-architected-framework':
    'https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html',
  'dop-operational-excellence-pillar':
    'https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/welcome.html',
  'dop-official-question-set':
    'https://skillbuilder.aws/learn/KE7KPXG5TV/official-practice-question-set-aws-certified-devops-engineer--professional-dopc02--english/B1S6SB2JP6',
  'dop-official-practice-exam':
    'https://skillbuilder.aws/learn/DBEXDDQGYJ/official-practice-exam-aws-certified-devops-engineer--professional-dopc02--english/KGEYZ2NSZS',
  'dop-maarek-video-course':
    'https://www.udemy.com/course/aws-certified-devops-engineer-professional-hands-on/',
  'dop-qa-path':
    'https://platform.qa.com/learning-paths/aws-devops-engineer-professional-dop-c02-certification-preparation-for-aws-1-9637/',
  'dop-tutorialsdojo-video-course':
    'https://portal.tutorialsdojo.com/courses/aws-certified-devops-engineer-professional-dop-c02-video-course/',
  'dop-tutorialsdojo-study-guide':
    'https://portal.tutorialsdojo.com/product/tutorials-dojo-study-guide-ebook-aws-certified-devops-engineer-professional/',
  'dop-pluralsight-path':
    'https://www.pluralsight.com/paths/aws-certified-devops-engineer-professional',
  'dop-singh-maarek-practice-tests':
    'https://www.udemy.com/course/aws-certified-devops-engineer-professional-practice-exam-dop/',
  'dop-tutorialsdojo-practice':
    'https://portal.tutorialsdojo.com/courses/aws-certified-devops-engineer-professional-practice-exams/',
  'dop-neal-davis-practice':
    'https://www.udemy.com/course/aws-certified-devops-engineer-professional-practice-exams-course/',
  'dop-aws-sam-workshop': 'https://catalog.workshops.aws/complete-aws-sam/en-US',
  'dop-microservice-observability-workshop':
    'https://catalog.workshops.aws/microservice-observability/en-US',
  'dop-simulearn-domain-1':
    'https://skillbuilder.aws/learn/29KB9VXHB4/domain-1-practice-aws-simulearn--aws-certified-devops-engineer--professional-dopc02--english/CNAKX9P36Y',
  'dop-simulearn-domain-4':
    'https://skillbuilder.aws/learn/NWPN1RCM1J/domain-4-practice-aws-simulearn--aws-certified-devops-engineer--professional-dopc02--english/CVFNSTUHDF',
};
for (const [id, url] of Object.entries(expectedDopUrls)) {
  check(
    dopRecords.some((resource) => resource.id === id && resource.url === url),
    `DOP-C02 resource ${id}: expected direct URL ${url}`
  );
}
for (const resource of dopRecords) {
  const text = `${resource.title} ${resource.summary} ${resource.note ?? ''}`;
  check(resource.verifiedAt === '2026-12-17', `DOP-C02 resource ${resource.id}: expected verifiedAt 2026-12-17`);
  check(
    !/Community-listed|legacy guide|community guide|whitepapers|Search Skill Builder|verify before buying/i.test(
      text
    ),
    `DOP-C02 resource ${resource.id}: contains removed boilerplate or generic documentation wording`
  );
  check(!/\u2014/.test(text), `DOP-C02 resource ${resource.id}: must not contain em dashes`);
}
const pendingCantrill = getEvidence('dop-adrian-cantrill-course-pending');
check(
  Boolean(
    pendingCantrill &&
      pendingCantrill.url === 'https://learn.cantrill.io/p/aws-certified-devops-engineer-professional' &&
      /pending content-currency/i.test(pendingCantrill.notes ?? '') &&
      /SSM Documents \[NEEDS UPDATE\]/i.test(pendingCantrill.notes ?? '') &&
      /JUST WATCH, DON'T DO/i.test(pendingCantrill.notes ?? '') &&
      /not described as obsolete or DOP-C01/i.test(pendingCantrill.notes ?? '')
  ),
  'DOP-C02 must preserve the Cantrill direct URL and caveats as pending evidence only'
);
const dopPlan = dopRecords.find((resource) => resource.id === 'dop-exam-prep-plan');
check(
  Boolean(
    dopPlan &&
      dopPlan.access === 'freemium' &&
      /13h 50m/i.test(dopPlan.summary) &&
      /140\+/i.test(dopPlan.summary) &&
      /50 flashcards/i.test(dopPlan.summary) &&
      /Some activities require a Skill Builder subscription/i.test(dopPlan.note ?? '') &&
      !groupsDop.course?.includes(dopPlan.id)
  ),
  'DOP-C02 Exam Prep Plan must be official only with verified duration and access caveat'
);
const dopQuestionSet = dopRecords.find((resource) => resource.id === 'dop-official-question-set');
const dopPracticeExam = dopRecords.find((resource) => resource.id === 'dop-official-practice-exam');
check(
  Boolean(
    dopQuestionSet?.access === 'free' &&
      /20 AWS-authored questions/i.test(dopQuestionSet.summary) &&
      dopPracticeExam?.access === 'subscription' &&
      /75-question/i.test(dopPracticeExam.summary) &&
      /180-minute/i.test(dopPracticeExam.summary) &&
      /180-minute/i.test(dopPracticeExam.note ?? '') &&
      dopQuestionSet.url !== dopPracticeExam.url
  ),
  'DOP-C02 official assessments must distinguish the 20-question set from the 75-question, 180-minute exam'
);
const dopMaarekVideo = dopRecords.find((resource) => resource.id === 'dop-maarek-video-course');
check(
  Boolean(
    dopMaarekVideo?.access === 'paid-udemy' &&
      /17h 4m/i.test(dopMaarekVideo.note ?? '') &&
      /244 lectures/i.test(dopMaarekVideo.note ?? '') &&
      /December 2026/i.test(dopMaarekVideo.note ?? '')
  ),
  'DOP-C02 Maarek video course must use verified Udemy metadata'
);
const dopQa = dopRecords.find((resource) => resource.id === 'dop-qa-path');
check(
  Boolean(
    dopQa?.access === 'subscription' &&
      /12 courses/i.test(dopQa.summary) &&
      /14 exams/i.test(dopQa.summary) &&
      /28 labs/i.test(dopQa.summary) &&
      /85h 44m/i.test(dopQa.note ?? '')
  ),
  'DOP-C02 QA learning path must use the current subscription listing and verified duration'
);
const dopTdVideo = dopRecords.find((resource) => resource.id === 'dop-tutorialsdojo-video-course');
check(
  Boolean(
    dopTdVideo?.access === 'paid-direct' &&
      /21\.2\+ hours/i.test(dopTdVideo.summary) &&
      /200 lessons/i.test(dopTdVideo.summary) &&
      /not a full-length DOP-C02 simulation/i.test(dopTdVideo.note ?? '')
  ),
  'DOP-C02 Tutorials Dojo video course must not treat its bundled 65-question assessment as a full-length simulation'
);
const dopTdStudyGuide = dopRecords.find((resource) => resource.id === 'dop-tutorialsdojo-study-guide');
check(
  Boolean(
    dopTdStudyGuide?.type === 'documentation' &&
      dopTdStudyGuide.access === 'paid-direct' &&
      /360\+ pages/i.test(dopTdStudyGuide.summary) &&
      /not a video course/i.test(dopTdStudyGuide.note ?? '')
  ),
  'DOP-C02 Tutorials Dojo eBook must be supplementary documentation'
);
const dopPluralsight = dopRecords.find((resource) => resource.id === 'dop-pluralsight-path');
check(
  Boolean(
    dopPluralsight?.access === 'subscription' &&
      /eight courses/i.test(dopPluralsight.summary) &&
      /2024 component courses/i.test(dopPluralsight.note ?? '') &&
      /not freshly updated/i.test(dopPluralsight.note ?? '')
  ),
  'DOP-C02 Pluralsight path must remain optional with its 2024 component caveat'
);
const dopMaarekPractice = dopRecords.find(
  (resource) => resource.id === 'dop-singh-maarek-practice-tests'
);
check(
  Boolean(
    dopMaarekPractice?.access === 'paid-udemy' &&
      /300 original DOP-C02 questions/i.test(dopMaarekPractice.summary) &&
      /four 75-question/i.test(dopMaarekPractice.summary) &&
      /Separate product/i.test(dopMaarekPractice.note ?? '')
  ),
  'DOP-C02 Maarek and Abhishek practice exams must keep the verified 300-question, four-test listing'
);
const dopTdPractice = dopRecords.find((resource) => resource.id === 'dop-tutorialsdojo-practice');
check(
  Boolean(
    dopTdPractice?.access === 'paid-direct' &&
      /150-question bank/i.test(dopTdPractice.summary) &&
      /randomized 75-question final test/i.test(dopTdPractice.summary) &&
      /4 timed, 4 review and 6 section quizzes/i.test(dopTdPractice.note ?? '') &&
      /flashcards/i.test(dopTdPractice.note ?? '') &&
      !/unique|350|401|390/i.test(`${dopTdPractice.summary} ${dopTdPractice.note ?? ''}`)
  ),
  'DOP-C02 Tutorials Dojo practice bank must avoid summing quiz modes into a unique-question total'
);
const dopNealPractice = dopRecords.find((resource) => resource.id === 'dop-neal-davis-practice');
check(
  Boolean(
    dopNealPractice?.access === 'paid-udemy' &&
      /130 unique questions/i.test(dopNealPractice.summary) &&
      /65-question, 130-minute/i.test(dopNealPractice.summary) &&
      /Shorter than the 75-question, 180-minute DOP-C02 exam/i.test(dopNealPractice.note ?? '') &&
      /not an exact full-length simulator/i.test(dopNealPractice.note ?? '')
  ),
  'DOP-C02 Neal Davis practice exams must be described as shorter supplementary tests'
);
const dopSam = dopRecords.find((resource) => resource.id === 'dop-aws-sam-workshop');
const dopObservability = dopRecords.find(
  (resource) => resource.id === 'dop-microservice-observability-workshop'
);
check(
  Boolean(
    dopSam?.access === 'free' &&
      /AWS SAM workshop/i.test(dopSam.summary) &&
      /charges/i.test(dopSam.note ?? '') &&
      /cleanup module/i.test(dopSam.note ?? '') &&
      dopObservability?.access === 'free' &&
      /OpenTelemetry/i.test(dopObservability.summary) &&
      /charges/i.test(dopObservability.note ?? '') &&
      /cleanup/i.test(dopObservability.note ?? '')
  ),
  'DOP-C02 workshops must carry AWS account charge and cleanup caveats without paid access badges'
);
const dopSimu1 = dopRecords.find((resource) => resource.id === 'dop-simulearn-domain-1');
const dopSimu4 = dopRecords.find((resource) => resource.id === 'dop-simulearn-domain-4');
check(
  Boolean(
    dopSimu1?.access === 'subscription' &&
      dopSimu1.flags?.includes('subscription-required') &&
      /Exam Prep Plan activity/i.test(dopSimu1.note ?? '') &&
      dopSimu4?.access === 'subscription' &&
      dopSimu4.flags?.includes('subscription-required') &&
      /Exam Prep Plan activity/i.test(dopSimu4.note ?? '')
  ),
  'DOP-C02 SimuLearn Domain 1 and Domain 4 cards must be specific official-plan activities with subscription access'
);
const dopExam = EXAMS.find((exam) => exam.code === 'DOP-C02');
check(
  Boolean(
    dopExam?.lastVerified === '2026-12-17' &&
      dopExam.durationMinutes.value === 180 &&
      dopExam.questionCount.value === 75 &&
      dopExam.feeUsd.value === 300 &&
      dopExam.passingScore.value === 750
  ),
  'DOP-C02 official facts must keep 180 minutes, 75 questions, USD 300 and passing score 750'
);
assert.deepEqual(
  dopExam?.domains.map((domain) => [domain.name, domain.weight.value]),
  [
    ['SDLC Automation', 22],
    ['Configuration Management and IaC', 17],
    ['Resilient Cloud Solutions', 15],
    ['Monitoring and Logging', 15],
    ['Incident and Event Response', 14],
    ['Security and Compliance', 17],
  ],
  'DOP-C02 domains and weights must match the official exam guide'
);
const dopProfile = CERTIFICATION_PROFILES.find((profile) => profile.code === 'DOP-C02');
check(dopProfile?.showSharedHandsOnLinks === false, 'DOP-C02 must opt out of shared generic hands-on links');
check(dopProfile?.prepSteps?.length === 8, 'DOP-C02 preparation sequence must contain 8 steps');
check(
  Boolean(
    dopProfile &&
      /At least two years of hands-on experience/i.test(dopProfile.background ?? '') &&
      /not formal eligibility requirements/i.test(dopProfile.background ?? '') &&
      !dopProfile.communityTakeaways?.['1hpk48l']
  ),
  'DOP-C02 preparation must distinguish recommended experience and remove community boilerplate'
);
check(
  Boolean(
    dopProfile?.examTips?.some(
      (tip) => /75 questions in 180 minutes/i.test(tip) && /65-question, 130-minute/i.test(tip)
    )
  ),
  'DOP-C02 preparation must flag the shorter supplementary 65-question format'
);
check(!/\u2014/.test(JSON.stringify(dopProfile)), 'DOP-C02 preparation content must not contain em dashes');

// AIP-C01 has a curated official set, consolidated Exam Prep Plan, free microcredentials,
// verified courses and practice banks, and specific SimuLearn hands-on activities.
const groupsAip = categoryMap('AIP-C01');
assert.deepEqual(groupsAip.official, [
  'aip-exam-prep-plan',
  'aip-official-question-set',
  'aip-official-pretest',
  'aip-official-practice-exam',
  'aip-advanced-learning-plan',
  'aip-generative-ai-lens',
  'aip-in-scope-services',
  'aip-out-of-scope-services',
  'aip-technologies-concepts',
  'aip-agentic-ai-microcredential',
  'aip-securing-agent-identities-microcredential',
  'aip-databases-agentic-ai-microcredential',
]);
assert.deepEqual(groupsAip.course, [
  'aip-exam-prep-plan',
  'aip-advanced-learning-plan',
  'aip-frank-kane-maarek-course',
  'aip-tutorialsdojo-course',
  'aip-pluralsight-path',
  'aip-tutorialsdojo-study-guide',
]);
assert.deepEqual(groupsAip.practice, [
  'aip-official-question-set',
  'aip-official-pretest',
  'aip-official-practice-exam',
  'aip-tutorialsdojo-sampler',
  'aip-tutorialsdojo-practice',
  'aip-kodekloud-practice',
  'aip-frank-kane-practice',
  'aip-singh-maarek-practice',
  'aip-exampro-practice',
]);
assert.deepEqual(groupsAip['hands-on'], [
  'aip-advanced-learning-plan',
  'aip-agentic-ai-microcredential',
  'aip-securing-agent-identities-microcredential',
  'aip-databases-agentic-ai-microcredential',
  'aip-simulearn-domain-1',
  'aip-simulearn-domain-2',
]);
for (const id of [
  'aip-domain-1-review',
  'aip-domain-2-review',
  'aip-domain-3-review',
  'aip-domain-4-review',
  'aip-domain-5-review',
  'aip-generative-ai-app-builder',
  'aip-linkedin-learning-course',
  'aip-tutorialsdojo-study-path',
  'aip-hands-on-skill-builder-labs',
  'aip-hands-on-builder-center-sandbox',
  'aip-hands-on-free-tier',
]) {
  check(
    !Object.values(groupsAip).some((list) => list.includes(id)),
    `AIP-C01 must not list removed resource ${id}`
  );
}
const aipRecords = CERTIFICATION_RESOURCES.filter((resource) => resource.examCode === 'AIP-C01');
check(aipRecords.length === 24, 'AIP-C01 must have 24 curated unique resources');
check(
  !aipRecords.some(
    (resource) =>
      resource.url.includes('generative-ai-developer-pro-3-practice-exams') ||
      resource.url.includes('tutorials-dojo-study-guide-ebook-aws-certified-generative-ai-developer') ||
      resource.url.includes('generative-ai-developer-professional-AIP-C01') ||
      resource.title.includes('Generative AI Application Builder')
  ),
  'AIP-C01 must not list broken, old or unsuitable URLs'
);
const expectedAipUrls: Record<string, string> = {
  'aip-exam-prep-plan':
    'https://skillbuilder.aws/learning-plan/9VXVGYT38G/exam-prep-plan-aws-certified-generative-ai-developer--professional-aipc01--english/4SCMN2659K',
  'aip-official-question-set':
    'https://skillbuilder.aws/learn/HSEKTD11NX/official-practice-question-set-aws-certified--generative-ai-developer--professional-aipc01--english/ZDANP82P4V',
  'aip-official-pretest':
    'https://skillbuilder.aws/learn/24FDAZ9UKG/official-pretest-aws-certified--generative-ai-developer--professional-aipc01--english/VFBSB1C83U',
  'aip-official-practice-exam':
    'https://skillbuilder.aws/learn/HNPB91W7JE/official-practice-exam-aws-certified-generative-ai-developer--professional-aipc01--english/WQAJK2UA19',
  'aip-advanced-learning-plan':
    'https://skillbuilder.aws/learning-plan/BGTH16YCTU/aws-generative-ai-developer-advanced-learning-plan-includes-labs/ZDN46CX881',
  'aip-generative-ai-lens':
    'https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/generative-ai-lens.html',
  'aip-in-scope-services':
    'https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/aip-01-in-scope-services.html',
  'aip-out-of-scope-services':
    'https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/aip-01-out-of-scope-services.html',
  'aip-technologies-concepts':
    'https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01-technologies-concepts.html',
  'aip-agentic-ai-microcredential':
    'https://skillbuilder.aws/learn/GTGKXBWUGU/aws-agentic-ai-demonstrated/SJK9ZKVCYU',
  'aip-securing-agent-identities-microcredential':
    'https://skillbuilder.aws/learn/Z8M87YZWXB/aws-securing-agent-identities-demonstrated/9ZRC3U51YT',
  'aip-databases-agentic-ai-microcredential':
    'https://skillbuilder.aws/learn/2MHE4K7STM/aws-databases-for-agentic-ai-demonstrated/NYCNC3CU6X',
  'aip-frank-kane-maarek-course':
    'https://www.udemy.com/course/ultimate-aws-certified-generative-ai-developer-professional/',
  'aip-tutorialsdojo-course':
    'https://portal.tutorialsdojo.com/courses/aws-certified-generative-ai-developer-professional-aip-c01-video-course/',
  'aip-pluralsight-path':
    'https://www.pluralsight.com/paths/aws-certified-generative-ai-developer-professional-aip-c01',
  'aip-tutorialsdojo-study-guide':
    'https://portal.tutorialsdojo.com/product/study-guide-ebook-aws-certified-generative-ai-developer-professional-aip-c01/',
  'aip-tutorialsdojo-sampler':
    'https://portal.tutorialsdojo.com/product/free-aws-certified-generative-ai-developer-professional-practice-exams-aip-c01-sampler/',
  'aip-tutorialsdojo-practice':
    'https://portal.tutorialsdojo.com/courses/aws-certified-generative-ai-developer-professional-aip-c01-practice-exams/',
  'aip-kodekloud-practice':
    'https://kodekloud.com/practice-test/aws-certified-generative-ai-developer-professional-aip-c01',
  'aip-frank-kane-practice':
    'https://www.udemy.com/course/aws-generative-ai-developer-pro-practice-exam-pack-2026/',
  'aip-singh-maarek-practice':
    'https://www.udemy.com/course/practice-exams-aws-certified-generative-ai-developer-pro/',
  'aip-exampro-practice': 'https://www.exampro.co/aip-c01',
  'aip-simulearn-domain-1':
    'https://skillbuilder.aws/learn/NC3GDYFK1H/domain-1-practice-aws-simulearn--aws-certified-generative-ai-developer--professional-aipc01--english/261CTRTY13',
  'aip-simulearn-domain-2':
    'https://skillbuilder.aws/learn/G9DCFD6UCB/domain-2-practice-aws-simulearn--aws-certified-generative-ai-developer--professional-aipc01--english/9FJJU2CTMS',
};
for (const [id, url] of Object.entries(expectedAipUrls)) {
  check(
    aipRecords.some((resource) => resource.id === id && resource.url === url),
    `AIP-C01 resource ${id}: expected direct URL ${url}`
  );
}
for (const resource of aipRecords) {
  const text = `${resource.title} ${resource.summary} ${resource.note ?? ''}`;
  check(resource.verifiedAt === '2026-12-17', `AIP-C01 resource ${resource.id}: expected verifiedAt 2026-12-17`);
  check(
    !/Community-listed|legacy guide|community guide|whitepapers|Search Skill Builder|confirm current coverage|most updated popular set/i.test(
      text
    ),
    `AIP-C01 resource ${resource.id}: contains removed boilerplate or unsupported wording`
  );
  check(!/\u2014/.test(text), `AIP-C01 resource ${resource.id}: must not contain em dashes`);
}
const aipPlan = aipRecords.find((resource) => resource.id === 'aip-exam-prep-plan');
const aipAdvancedPlan = aipRecords.find((resource) => resource.id === 'aip-advanced-learning-plan');
check(
  Boolean(
    aipPlan &&
      aipPlan.access === 'freemium' &&
      /18h 58m/i.test(aipPlan.summary) &&
      /17 trainings/i.test(aipPlan.summary) &&
      /130\+/i.test(aipPlan.summary) &&
      /Some trainings require a Skill Builder subscription/i.test(aipPlan.note ?? '') &&
      aipAdvancedPlan &&
      aipAdvancedPlan.access === 'freemium' &&
      /45h 20m/i.test(aipAdvancedPlan.summary) &&
      /22 trainings/i.test(aipAdvancedPlan.summary) &&
      /labs/i.test(aipAdvancedPlan.summary) &&
      aipPlan.url !== aipAdvancedPlan.url &&
      !groupsAip['hands-on']?.includes(aipPlan.id) &&
      groupsAip['hands-on']?.includes(aipAdvancedPlan.id)
  ),
  'AIP-C01 Exam Prep Plan and Advanced Learning Plan must be distinct and correctly placed'
);
const aipQuestionSet = aipRecords.find((resource) => resource.id === 'aip-official-question-set');
const aipPretest = aipRecords.find((resource) => resource.id === 'aip-official-pretest');
const aipPracticeExam = aipRecords.find((resource) => resource.id === 'aip-official-practice-exam');
check(
  Boolean(
    aipQuestionSet?.access === 'free' &&
      aipQuestionSet.featuredOfficial === true &&
      aipPretest?.access === 'subscription' &&
      aipPracticeExam?.access === 'subscription' &&
      aipPracticeExam.flags?.includes('subscription-required') &&
      /75-question/i.test(aipPracticeExam.summary) &&
      /180-minute/i.test(aipPracticeExam.summary) &&
      new Set([aipQuestionSet.url, aipPretest.url, aipPracticeExam.url]).size === 3
  ),
  'AIP-C01 official assessments must remain distinct with 75-question/180-minute full practice exam metadata'
);
for (const id of [
  'aip-agentic-ai-microcredential',
  'aip-securing-agent-identities-microcredential',
  'aip-databases-agentic-ai-microcredential',
]) {
  const microcredential = aipRecords.find((resource) => resource.id === id);
  check(
    Boolean(
      microcredential &&
        microcredential.access === 'free' &&
        !microcredential.flags?.includes('subscription-required') &&
        microcredential.featuredOfficial === true &&
        groupsAip.official?.includes(id) &&
        groupsAip['hands-on']?.includes(id)
    ),
    `AIP-C01 free microcredential ${id} must appear in Official AWS and Hands-on without subscription gating`
  );
}
check(
  Boolean(
    !aipRecords.some((resource) => resource.providerId === 'adrian-cantrill') &&
      aipRecords.find((resource) => resource.id === 'aip-generative-ai-lens')?.url ===
        expectedAipUrls['aip-generative-ai-lens'] &&
      aipRecords.filter((resource) => resource.featuredOfficial === true).length === 12
  ),
  'AIP-C01 official curated collection must contain twelve resources and no unverified Cantrill course'
);
const aipFrankCourse = aipRecords.find((resource) => resource.id === 'aip-frank-kane-maarek-course');
check(
  Boolean(
    aipFrankCourse?.access === 'paid-udemy' &&
      aipFrankCourse.flags?.includes('ai-use-disclosed') &&
      /25h 8m/i.test(aipFrankCourse.summary) &&
      /312 lectures/i.test(aipFrankCourse.summary) &&
      /two 75-question/i.test(aipFrankCourse.summary) &&
      /50\+/i.test(aipFrankCourse.note ?? '') &&
      /120 quiz questions/i.test(aipFrankCourse.note ?? '') &&
      /extra AWS lab access may cost/i.test(aipFrankCourse.note ?? '')
  ),
  'AIP-C01 Frank Kane and Maarek course must use the current 25h 8m, 312-lecture listing with AI disclosure and lab-cost caveat'
);
const aipTdCourse = aipRecords.find((resource) => resource.id === 'aip-tutorialsdojo-course');
check(
  Boolean(
    aipTdCourse?.access === 'paid-direct' &&
      /27\+ hour/i.test(aipTdCourse.summary) &&
      /500\+ slides/i.test(aipTdCourse.summary) &&
      /one 75-question exam/i.test(aipTdCourse.summary) &&
      /277 lessons/i.test(aipTdCourse.summary) &&
      /LinkedIn Learning/i.test(aipTdCourse.note ?? '')
  ),
  'AIP-C01 Tutorials Dojo video course must use verified details and mention LinkedIn Learning distribution'
);
const aipPluralsight = aipRecords.find((resource) => resource.id === 'aip-pluralsight-path');
check(
  Boolean(
    aipPluralsight?.access === 'subscription' &&
      /six courses/i.test(aipPluralsight.summary) &&
      /about 20 hours/i.test(aipPluralsight.summary) &&
      /practice exam/i.test(aipPluralsight.summary) &&
      /free trial is advertised/i.test(aipPluralsight.note ?? '')
  ),
  'AIP-C01 Pluralsight path must remain optional subscription access'
);
const aipStudyGuide = aipRecords.find((resource) => resource.id === 'aip-tutorialsdojo-study-guide');
check(
  Boolean(
    aipStudyGuide?.type === 'documentation' &&
      aipStudyGuide.access === 'paid-direct' &&
      /300\+ page/i.test(aipStudyGuide.summary) &&
      /Supplementary revision material/i.test(aipStudyGuide.note ?? '')
  ),
  'AIP-C01 Tutorials Dojo study guide must be verified 300+ page supplementary documentation'
);
const aipStalePath = getEvidence('aip-tutorialsdojo-study-path-candidate');
check(
  Boolean(
    aipStalePath &&
      aipStalePath.url ===
        'https://tutorialsdojo.com/aws-certified-generative-ai-developer-professional-study-path-aip-c01-exam-guide/' &&
      /2026-01-15/i.test(aipStalePath.notes ?? '') &&
      /not recommended/i.test(aipStalePath.notes ?? '')
  ),
  'AIP-C01 must record the outdated Tutorials Dojo study path as evidence-only and not publish it'
);
const aipTdSampler = aipRecords.find((resource) => resource.id === 'aip-tutorialsdojo-sampler');
const aipTdPractice = aipRecords.find((resource) => resource.id === 'aip-tutorialsdojo-practice');
check(
  Boolean(
    aipTdSampler?.access === 'free' &&
      /30 free/i.test(aipTdSampler.summary) &&
      /timed and review/i.test(aipTdSampler.summary) &&
      aipTdSampler.flags?.includes('sampler') &&
      aipTdPractice?.access === 'paid-direct' &&
      /five timed, five review and five section-based/i.test(aipTdPractice.summary) &&
      /16 quizzes/i.test(aipTdPractice.summary) &&
      /one-year access/i.test(aipTdPractice.note ?? '') &&
      !/75-question|150-question/i.test(`${aipTdPractice.summary} ${aipTdPractice.note ?? ''}`)
  ),
  'AIP-C01 Tutorials Dojo sampler and practice bank must keep verified mode details without a full-length claim'
);
const aipKodeKloud = aipRecords.find((resource) => resource.id === 'aip-kodekloud-practice');
check(
  Boolean(
    aipKodeKloud?.access === 'free' &&
      aipKodeKloud.providerId === 'kodekloud' &&
      /25 free multiple-choice questions/i.test(aipKodeKloud.summary) &&
      /No credit card required/i.test(aipKodeKloud.note ?? '')
  ),
  'AIP-C01 KodeKloud free practice test must record 25 questions and free access'
);
const aipFrankPractice = aipRecords.find((resource) => resource.id === 'aip-frank-kane-practice');
check(
  Boolean(
    aipFrankPractice?.access === 'paid-udemy' &&
      aipFrankPractice.flags?.includes('ai-use-disclosed') &&
      /conflict/i.test(aipFrankPractice.note ?? '') &&
      /counts withheld/i.test(aipFrankPractice.note ?? '') &&
      !/\b(three|six|75|450)\b/i.test(aipFrankPractice.summary)
  ),
  'AIP-C01 Frank Kane practice exams must report the test-count conflict without publishing a count'
);
const aipSinghPractice = aipRecords.find((resource) => resource.id === 'aip-singh-maarek-practice');
const aipExamPro = aipRecords.find((resource) => resource.id === 'aip-exampro-practice');
check(
  Boolean(
    aipSinghPractice?.access === 'paid-udemy' &&
      /300 original AIP-C01 questions/i.test(aipSinghPractice.summary) &&
      /four full-length 75-question/i.test(aipSinghPractice.summary) &&
      /November and December 2026/i.test(aipSinghPractice.note ?? '') &&
      aipExamPro?.access === 'paid-direct' &&
      /Three practice exams/i.test(aipExamPro.summary) &&
      /210\+ questions/i.test(aipExamPro.summary)
  ),
  'AIP-C01 third-party practice banks must keep current verified counts and access types'
);
const aipSimu1 = aipRecords.find((resource) => resource.id === 'aip-simulearn-domain-1');
const aipSimu2 = aipRecords.find((resource) => resource.id === 'aip-simulearn-domain-2');
check(
  Boolean(
    aipSimu1?.access === 'subscription' &&
      aipSimu1.flags?.includes('subscription-required') &&
      /Official Exam Prep Plan activity/i.test(aipSimu1.note ?? '') &&
      aipSimu2?.access === 'subscription' &&
      aipSimu2.flags?.includes('subscription-required') &&
      /Official Exam Prep Plan activity/i.test(aipSimu2.note ?? '')
  ),
  'AIP-C01 SimuLearn Domain 1 and Domain 2 must be specific subscription plan activities'
);
const aipExam = EXAMS.find((exam) => exam.code === 'AIP-C01');
check(
  Boolean(
    aipExam?.lastVerified === '2026-12-17' &&
      aipExam.durationMinutes.value === 180 &&
      aipExam.questionCount.value === 75 &&
      /65 scored questions.*10 are unscored/i.test(aipExam.questionCount.notes ?? '') &&
      aipExam.feeUsd.value === 300 &&
      aipExam.passingScore.value === 750
  ),
  'AIP-C01 official facts must keep 180 minutes, 75 questions (65 scored, 10 unscored), USD 300 and passing score 750'
);
assert.deepEqual(
  aipExam?.domains.map((domain) => [domain.name, domain.weight.value]),
  [
    ['Foundation Model Integration, Data Management, and Compliance', 31],
    ['Implementation and Integration', 26],
    ['AI Safety, Security, and Governance', 20],
    ['Operational Efficiency and Optimization for GenAI Applications', 12],
    ['Testing, Validation, and Troubleshooting', 11],
  ],
  'AIP-C01 domains and weights must remain unchanged'
);
const aipProfile = CERTIFICATION_PROFILES.find((profile) => profile.code === 'AIP-C01');
check(aipProfile?.showSharedHandsOnLinks === false, 'AIP-C01 must opt out of shared generic hands-on links');
check(aipProfile?.prepSteps?.length === 7, 'AIP-C01 preparation sequence must contain 7 steps');
check(
  Boolean(
    aipProfile &&
      /at least two years/i.test(aipProfile.background ?? '') &&
      /at least one year/i.test(aipProfile.background ?? '') &&
      /not formal eligibility requirements/i.test(aipProfile.background ?? '') &&
      /one commenter/i.test(aipProfile.communityTakeaways?.['1ovzn53'] ?? '') &&
      /not consensus/i.test(aipProfile.communityTakeaways?.['1ovzn53'] ?? '')
  ),
  'AIP-C01 preparation must state recommended background vs formal eligibility and frame the Reddit thread as one commenter'
);
check(
  Boolean(
    aipProfile?.examTips?.some((tip) => /embeddings/i.test(tip) && /Knowledge Bases/i.test(tip)) &&
      aipProfile.examTips.some((tip) => /AgentCore/i.test(tip)) &&
      aipProfile.examTips.some((tip) => /Guardrails/i.test(tip) && /KMS/i.test(tip)) &&
      aipProfile.examTips.some((tip) => /hallucination measurement/i.test(tip) && /CI\/CD/i.test(tip))
  ),
  'AIP-C01 preparation tips must cover RAG, AgentCore, security and evaluation/operations scenarios'
);
check(!/\u2014/.test(JSON.stringify(aipProfile)), 'AIP-C01 preparation content must not contain em dashes');

// SAP-C03 explanatory profile, verified exam metadata and retiring related-exam label.
// Resource listing changes remain a Council review proposal and are not tested as active.
const sapProfile = CERTIFICATION_PROFILES.find((profile) => profile.code === 'SAP-C03');
assert.deepEqual(Object.keys(sapProfile?.domainDetails ?? {}), [
  'Architecture Design and Implementation Built for the Cloud',
  'Security, Compliance, and Governance',
  'Cost-Optimized Architecture Design',
  'Resilience, Migration, and Business Continuity',
  'Operational Excellence and Automation',
]);
for (const [domain, detail] of Object.entries(sapProfile?.domainDetails ?? {})) {
  check(detail.explanation.length > 20, `SAP-C03 ${domain}: explanation too short`);
  check(
    detail.topics.length >= 3 && detail.topics.length <= 5,
    `SAP-C03 ${domain}: expected 3-5 topics`
  );
}
const sapDomainText = JSON.stringify(sapProfile?.domainDetails ?? {});
for (const keyword of [
  'Bedrock',
  'AgentCore',
  'RAG',
  'service mesh',
  'multi-Region',
  'Lakehouse',
  'Step Functions',
  'OIDC',
  'SAML',
  'IAM Identity Center',
  'Roles Anywhere',
  'SCPs',
  'RCPs',
  'KMS',
  'CloudHSM',
  'ML-DSA',
  'ML-KEM',
  'Guardrails',
  'Savings Plans',
  'Reserved Instances',
  'Graviton',
  'Compute Optimizer',
  'chargeback',
  'showback',
  'AWS Transform',
  'DataSync',
  'Vault Lock',
  'Fault Injection',
  'CloudFormation',
  'CDK',
  'StackSets',
  'DevSecOps',
  'Bedrock Evaluations',
  'X-Ray',
  'OpenTelemetry',
  'runbooks',
]) {
  check(sapDomainText.includes(keyword), `SAP-C03 domain details missing ${keyword}`);
}
check(
  Boolean(
    sapProfile?.background?.includes('There are no formal certification prerequisites.') &&
      /at least two years of experience designing and implementing AWS solutions/i.test(
        sapProfile.background
      ) &&
      /cloud-native, serverless, multi-account and AI-integrated environments/i.test(
        sapProfile.background
      ) &&
      /not formal eligibility requirements/i.test(sapProfile.background)
  ),
  'SAP-C03 background must state official recommended experience separately from formal prerequisites'
);
check(sapProfile?.prepSteps?.length === 7, 'SAP-C03 preparation sequence must contain 7 steps');
const sapPrepText = (sapProfile?.prepSteps ?? []).join(' ');
for (const phrase of [
  /official SAP-C03 exam guide and five domains/i,
  /Official Practice Question Set \(20 questions\)/i,
  /official SAP-C03 Exam Prep Plan/i,
  /Advanced Learning Plan/i,
  /SAP-C02 and SAP-C03/i,
  /scenario-based practice exams/i,
  /error log organized by domain/i,
]) {
  check(phrase.test(sapPrepText), `SAP-C03 preparation sequence missing ${phrase}`);
}
check(sapProfile?.examTips?.length === 5, 'SAP-C03 must keep five exam tips');
const sapTips = (sapProfile?.examTips ?? []).join(' ');
for (const phrase of [
  /Bedrock/,
  /SageMaker AI/,
  /AgentCore/,
  /RAG/,
  /invocation logging/,
  /RCPs/,
  /SCPs/,
  /ML-DSA/,
  /ML-KEM/,
  /post-quantum/,
  /observability/,
  /cost, performance, latency, resilience and security/i,
]) {
  check(phrase.test(sapTips), `SAP-C03 exam tips missing ${phrase}`);
}
check(
  !/language accommodations|test-centre logistics|test center logistics|before booking/i.test(
    sapTips
  ),
  'SAP-C03 technical exam tips must not include language or test-centre logistics'
);
check(!/\u2014/.test(JSON.stringify(sapProfile)), 'SAP-C03 preparation content must not contain em dashes');
const sapExam = EXAMS.find((exam) => exam.code === 'SAP-C03');
check(
  Boolean(
    sapExam?.lastVerified === '2026-12-17' &&
      sapExam.durationMinutes.value === 180 &&
      sapExam.questionCount.value === 75 &&
      /65 scored questions/.test(sapExam.questionCount.notes ?? '') &&
      /10 questions are unscored/.test(sapExam.questionCount.notes ?? '') &&
      sapExam.feeUsd.value === 300 &&
      sapExam.passingScore.value === 750 &&
      sapExam.releaseDate.value === '2026-11-17'
  ),
  'SAP-C03 verified exam facts must remain 180 minutes, 75 questions, USD 300 and 750'
);
assert.deepEqual(
  sapExam?.domains.map((domain) => [domain.name, domain.weight.value]),
  [
    ['Architecture Design and Implementation Built for the Cloud', 25],
    ['Security, Compliance, and Governance', 25],
    ['Cost-Optimized Architecture Design', 15],
    ['Resilience, Migration, and Business Continuity', 15],
    ['Operational Excellence and Automation', 20],
  ],
  'SAP-C03 domain weights must remain unchanged'
);
check(
  getEvidence('sap-c03-exam-guide')?.accessedAt === '2026-12-17' &&
    getEvidence('sap-c03-official-page')?.accessedAt === '2026-12-17',
  'SAP-C03 official exam evidence should record the 2026-12-17 verification'
);
const nextStepsSource = read('src/components/certification/CertificationNextSteps.astro');
for (const needle of [
  'getPublicLifecycle',
  'retirementDate',
  'Retiring',
  'cert-related__status',
]) {
  requireText(nextStepsSource, needle, 'CertificationNextSteps.astro');
}
check(
  !nextStepsSource.includes('2026-12-31'),
  'CertificationNextSteps.astro must derive retirement dates from metadata, not hardcode them'
);
for (const [code, id] of [
  ['AIB-C01', 'aib-official-learning-plan'],
  ['AIB-C01', 'aib-coursera-professional-certificate'],
  ['AIB-C01', 'aib-tutorialsdojo-video-course'],
  ['CLF-C02', 'clf-freecodecamp-brown'],
  ['SAA-C03', 'saa-exam-prep-plan'],
  ['SAA-C03', 'saa-freecodecamp-brown'],
  ['SOA-C03', 'soa-exam-prep-plan'],
  ['DEA-C01', 'dea-frank-kane-maarek-course'],
  ['DOP-C02', 'dop-tutorialsdojo-practice'],
  ['AIP-C01', 'aip-tutorialsdojo-practice'],
  ['SCS-C03', 'scs-security-fundamentals'],
  ['ANS-C01', 'ans-neal-davis-practice'],
  ['MLA-C02', 'mla-machine-learning-lens'],
] as const) {
  const groups = categoryMap(code);
  check(
    Object.values(groups).some((list) => list.includes(id)),
    `${code}: restored resource fixture ${id} is missing`
  );
}
for (const [code, id, category] of [
  ['AIB-C01', 'aib-official-question-set', 'official'],
  ['AIB-C01', 'aib-official-question-set', 'practice'],
  ['AIF-C01', 'aif-official-question-set', 'official'],
  ['AIF-C01', 'aif-official-question-set', 'practice'],
] as const) {
  const groups = categoryMap(code);
  check(groups[category]?.includes(id), `${code} ${category} missing cross-category ${id}`);
}
for (const resource of CERTIFICATION_RESOURCES.filter((item) => item.providerId === 'aws')) {
  const groups = categoryMap(resource.examCode);
  if (curatedOfficialCodes.has(resource.examCode)) {
    check(
      groups.official?.includes(resource.id) === Boolean(resource.featuredOfficial),
      `${resource.id}: curated Official AWS membership must follow featuredOfficial`
    );
  } else {
    check(groups.official?.includes(resource.id), `${resource.id}: AWS resource missing from Official AWS`);
  }
  if (resource.categories !== undefined) continue;
  if (resource.type === 'course' || resource.type === 'learning-plan') {
    check(groups.course?.includes(resource.id), `${resource.id}: AWS course missing from Courses`);
  }
  if (resource.type === 'practice-test') {
    check(groups.practice?.includes(resource.id), `${resource.id}: AWS practice test missing from Practice Tests`);
  }
  if (resource.type === 'hands-on' || resource.type === 'workshop') {
    check(groups['hands-on']?.includes(resource.id), `${resource.id}: AWS hands-on missing from Hands-on`);
  }
}

// ---- Markup / component integrity checks --------------------------------
const certDocs: string[] = [];
const walk = (dir: string): void => {
  for (const entry of readdirSync(join(root, dir))) {
    const rel = join(dir, entry).replace(/\\/g, '/');
    if (statSync(join(root, rel)).isDirectory()) walk(rel);
    else if (rel.endsWith('.mdx') && !rel.endsWith('/index.mdx')) certDocs.push(rel);
  }
};
walk('src/content/docs/certs');
check(certDocs.length === 19, `expected 19 individual certification pages, found ${certDocs.length}`);
for (const file of certDocs) {
  const source = read(file);
  requireText(source, "import CertificationPage from '../../../../components/CertificationPage.astro';", file);
  check((source.match(/<CertificationPage\b/g) ?? []).length === 1, `${file}: expected one shared CertificationPage`);
  check(!/<a\b/.test(source), `${file}: MDX wrapper should not contain raw anchors`);
}

const page = read('src/components/certification/CertificationPage.astro');
for (const component of [
  'CertificationHero',
  'CertificationStatus',
  'CertificationSnapshot',
  'CertificationDomains',
  'CertificationResourceTabs',
  'CertificationPreparation',
  'CertificationNextSteps',
  'CertificationSources',
  'CertificationHistoricalContext',
]) {
  requireText(page, component, 'CertificationPage.astro');
}

const snapshot = read('src/components/certification/CertificationSnapshot.astro');
requireText(snapshot, 'formatQuestionCountNote', 'CertificationSnapshot must use the question-note helper');
const { formatQuestionCountNote } = await import('../src/lib/question-note.ts');
check(formatQuestionCountNote('65 questions are presented; 50 questions affect the score.') === '65 questions are presented; 50 scored and 15 unscored.' || formatQuestionCountNote('65 questions are presented; 50 questions affect the score.') === '65 questions are presented; 50 affect the score.', 'semicolon question note formats');
check(formatQuestionCountNote('65 questions are presented: 50 scored and 15 unscored.') === '65 questions are presented; 50 scored and 15 unscored.', 'colon scored/unscored note formats');
check(formatQuestionCountNote('75 questions are presented: 65 scored questions affect the score and 10 questions are unscored.') === '75 questions are presented; 65 scored and 10 unscored.', 'mixed wording note formats');
check(formatQuestionCountNote('75 questions are presented; 65 questions affect the score.') === '75 questions are presented; 65 affect the score.', 'simple 75-question note formats');
check(formatQuestionCountNote('75 questions are presented; 65 scored questions affect the score and 10 are unscored.') === '75 questions are presented; 65 scored and 10 unscored.', 'scored phrasing note formats');
for (const examItem of [...EXAMS, ...RETIRED_EXAMS]) {
  if (typeof examItem.questionCount.notes === 'string' && /questions are presented/i.test(examItem.questionCount.notes)) {
    check(formatQuestionCountNote(examItem.questionCount.notes) !== null, `${examItem.code}: question count note must format`);
  }
}

const card = read('src/components/certification/CertificationResourceCard.astro');
check((card.match(/<a\b/g) ?? []).length === 1, 'resource card must have one anchor');
check((card.match(/<button\b/g) ?? []).length === 0, 'resource card must not have buttons');
check(!/<a\b[^>]*>[\s\S]*<a\b/.test(card), 'resource card must not nest anchors');
check(!/RESOURCE_FLAG_LABELS|flags\.map/.test(card), 'resource card must not render extra flag badges');
check(!/verifiedAt|getEvidence|Source/.test(card), 'resource card must not repeat per-row verification stamps');
requireText(card, 'Official AWS', 'resource card official badge');
requireText(card, 'cert-resource__badges', 'resource card badge group');
requireText(card, 'cert-resource__card', 'resource card single anchor');

const preparation = read('src/components/certification/CertificationPreparation.astro');
requireText(
  preparation,
  'profile.showSharedHandsOnLinks !== false',
  'CertificationPreparation.astro backward-compatible shared hands-on guard'
);

const tabs = read('src/components/certification/CertificationResourceTabs.astro');
for (const needle of [
  'role="tablist"',
  'role="tab"',
  'role="tabpanel"',
  'aria-selected=',
  'aria-controls=',
  'aria-labelledby=',
  'data-cert-tab=',
  'data-cert-panel=',
  '<noscript>',
  "key === 'ArrowRight'",
  "key === 'ArrowLeft'",
  "key === 'Home'",
  "key === 'End'",
  'panel.hidden =',
  'tab.tabIndex =',
  'Resource listings reviewed',
]) {
  requireText(tabs, needle, 'CertificationResourceTabs.astro');
}

const domains = read('src/components/certification/CertificationDomains.astro');
check((domains.match(/cert-domain__chevron/g) ?? []).length === 1, 'domain component should render one explicit chevron');
check((domains.match(/cert-domain__weight/g) ?? []).length === 2, 'domain component should render a percentage for editable and static rows');
check((domains.match(/<summary\b/g) ?? []).length === 1, 'expandable domain rows should keep native summary');

const certCss = read('src/styles/certification.css');
for (const needle of [
  '.cert-page .cert-related__status',
  '.cert-page .cert-domain__summary::-webkit-details-marker',
  '.cert-page .cert-domain__summary::marker',
  '.cert-page .cert-domain__summary::before',
  '.cert-page .cert-domain__summary::after',
  "grid-template-areas: 'number name track weight chevron'",
  'grid-template-columns: 1.6rem minmax(0, 1fr) 7.5rem 3.25rem 1.05rem',
  'min-width: 0',
  'max-width: none',
]) {
  requireText(certCss, needle, 'certification.css');
}
check(!/^\s*(summary|details)\b/m.test(certCss), 'certification.css: disclosure selectors must stay scoped');
check(!/\.cert-page\s*\{[^}]*overflow-x:\s*(hidden|clip)/s.test(certCss), 'certification.css: do not hide page overflow');
check(!/\.cert-resource\s*\{[^}]*grid-template-columns/s.test(certCss), 'certification.css: resource rows must stack instead of a grid');
check(!/\.cert-page[^}]*\.cert-resource__card[^}]*display:\s*grid/s.test(certCss), 'certification.css: resource cards should not be grids');

const customCss = read('src/styles/custom.css');
for (const needle of [
  '.right-sidebar-panel starlight-toc nav a',
  'text-decoration: none;',
  "a[aria-current='true']",
  'a:hover',
  'a:focus-visible',
]) {
  requireText(customCss, needle, 'custom.css right TOC');
}
check(
  !/\.right-sidebar-panel\s*:where\(a\)\s*\{[^}]*text-decoration:\s*underline/s.test(customCss),
  'custom.css: right TOC must not keep permanent underlines'
);
check(
  !/\.right-sidebar-panel\s*:where\(a\)\s*\{[^}]*font-size:\s*0\.9375rem/s.test(customCss),
  'custom.css: right TOC type should stay compact'
);

// ---- Source attribution disclosure checks --------------------------------
const sourceAttribution = read('src/components/SourceAttribution.astro');
requireText(sourceAttribution, '<details', 'SourceAttribution.astro');
requireText(sourceAttribution, '<summary', 'SourceAttribution.astro');
requireText(sourceAttribution, '<slot />', 'SourceAttribution.astro');
check(
  !/<details\b[^>]*\bopen\b/.test(sourceAttribution),
  'SourceAttribution.astro: disclosures must be collapsed by default'
);
requireText(customCss, '.source-attribution', 'custom.css source attribution styles');
requireText(
  customCss,
  '.source-attribution > .source-attribution__summary::-webkit-details-marker',
  'custom.css source attribution marker suppression'
);
check(
  !/^\s*(summary|details)\b/m.test(customCss),
  'custom.css: source disclosure selectors must stay scoped'
);

const sourcesComponent = read('src/components/certification/CertificationSources.astro');
requireText(sourcesComponent, "import SourceAttribution from '../SourceAttribution.astro';", 'CertificationSources.astro');
requireText(sourcesComponent, 'id="sources"', 'CertificationSources.astro Sources heading id');
requireText(sourcesComponent, 'View official sources and verification', 'CertificationSources.astro official disclosure');
check(
  !/<details\b|<summary\b/.test(sourcesComponent),
  'CertificationSources.astro: use the shared SourceAttribution disclosure'
);
check(
  !/<SourceAttribution\b[^>]*\bopen\b/.test(sourcesComponent),
  'CertificationSources.astro: disclosures must not open by default'
);

for (const [file, label] of [
  ['src/components/certification/CertificationDomains.astro', 'CertificationDomains.astro'],
  ['src/components/UpdatesLog.astro', 'UpdatesLog.astro'],
  ['src/components/VoucherTable.astro', 'VoucherTable.astro'],
  ['src/components/ExamStatusBanner.astro', 'ExamStatusBanner.astro'],
]) {
  const source = read(file);
  requireText(source, 'SourceAttribution', label);
  check(
    !/<SourceAttribution\b[^>]*\bopen\b/.test(source),
    `${label}: disclosures must not open by default`
  );
}

const docsDir = join(root, 'src/content/docs');
const sourceDocs: string[] = [];
const walkDocs = (dir: string): void => {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) walkDocs(full);
    else if (entry.endsWith('.mdx')) {
      const source = readFileSync(full, 'utf8');
      if (/^## Sources(?: and (?:attribution|verification))?$/m.test(source)) sourceDocs.push(full);
    }
  }
};
walkDocs(docsDir);
check(sourceDocs.length === 40, `expected 40 MDX source sections, found ${sourceDocs.length}`);
for (const full of sourceDocs) {
  const file = full.slice(root.length).replace(/\\/g, '/');
  const source = readFileSync(full, 'utf8');
  requireText(source, "import SourceAttribution from '../../../components/SourceAttribution.astro';", file);
  check(
    /^## Sources(?: and (?:attribution|verification))?\r?\n\r?\n<SourceAttribution\b[^>]*label="View sources and verification"/m.test(source),
    `${file}: Sources heading must be followed by the shared disclosure`
  );
  check(
    !/<SourceAttribution\b[^>]*\bopen\b/.test(source),
    `${file}: source disclosure must not open by default`
  );
  check(
    (source.match(/<SourceAttribution\b/g) ?? []).length === 1,
    `${file}: expected exactly one SourceAttribution disclosure`
  );
}

// ---- Search alias and Pagefind indexing checks -------------------------
check(normalizeSearchPath('/AWSCertificationsWiki/guide/') === '/guide', 'search aliases: base-path normalization failed');
check(normalizeSearchPath('/guide/getting-started/?q=1') === '/guide/getting-started', 'search aliases: query normalization failed');
for (const exam of [...EXAMS, ...RETIRED_EXAMS]) {
  const aliases = EXAM_SEARCH_ALIASES[exam.code];
  check(Boolean(aliases && aliases.length > 0), `search aliases: missing aliases for ${exam.code}`);
  if (aliases) {
    check(
      aliases.every((alias) => alias.trim().length > 0),
      `search aliases: empty alias for ${exam.code}`
    );
    check(
      new Set(aliases.map((alias) => alias.toLowerCase())).size === aliases.length,
      `search aliases: duplicate aliases for ${exam.code}`
    );
    check(
      getSearchAliases(`/certs/associate/${exam.slug}/`).length === aliases.length,
      `search aliases: route lookup failed for ${exam.code}`
    );
  }
}
for (const route of [
  '/guide',
  '/guide/getting-started',
  '/guide/exam-experience',
  '/guide/exam-rescheduling',
  '/guide/exam-retakes',
  '/guide/exam-accommodations',
  '/prepare/tutorials-dojo',
  '/prepare/practice-exams',
  '/prepare/study-strategy',
  '/vouchers',
  '/vouchers/exam-pass-benefit',
]) {
  check((ROUTE_SEARCH_ALIASES[route]?.length ?? 0) > 0, `search aliases: missing aliases for ${route}`);
  check(
    getSearchAliases(`/AWSCertificationsWiki${route}/`).length > 0,
    `search aliases: base-path lookup failed for ${route}`
  );
}
for (const [key, aliases] of [...Object.entries(EXAM_SEARCH_ALIASES), ...Object.entries(ROUTE_SEARCH_ALIASES)]) {
  check(!/\u2014/.test(aliases.join(' ')), `search aliases: ${key} contains an em dash`);
  check(aliases.length <= 20, `search aliases: ${key} is too broad`);
}
const searchAliasesComponent = read('src/components/SearchAliases.astro');
requireText(searchAliasesComponent, 'Also known as:', 'SearchAliases.astro');
requireText(searchAliasesComponent, 'getSearchCorrections', 'SearchAliases.astro');
requireText(searchAliasesComponent, 'search-aliases__corrections', 'SearchAliases.astro');
check(
  (searchAliasesComponent.match(/data-pagefind-weight="1\.0"/g) ?? []).length >= 2,
  'SearchAliases.astro: visible aliases and hidden corrections should use normal body weight'
);
requireText(searchAliasesComponent, 'aria-hidden="true"', 'SearchAliases.astro');
requireText(searchAliasesComponent, 'data-pagefind-ignore', 'SearchAliases.astro');
check(
  getSearchCorrections('/AWSCertificationsWiki/prepare/practice-exams/').includes('maerek'),
  'search corrections: maerek should resolve to the practice exams page'
);
check(
  getSearchCorrections('/guide/exam-rescheduling/').includes('aws rescedule'),
  'search corrections: aws rescedule should resolve to the rescheduling page'
);
for (const [route, terms] of Object.entries(SEARCH_CORRECTION_ALIASES)) {
  check(route.startsWith('/'), `search corrections: route must start with slash: ${route}`);
  check(terms.length > 0 && terms.length <= 3, `search corrections: ${route} should stay tiny`);
  check(
    terms.every((term) => term.trim().length > 0 && !/[\u2014]/.test(term)),
    `search corrections: ${route} has an empty or em-dash term`
  );
  check(
    ROUTE_SEARCH_ALIASES[route]?.some((term) => term.toLowerCase() === 'maerek') !== true,
    `search corrections: ${route} must not expose misspellings as visible route aliases`
  );
}
requireText(
  read('src/styles/custom.css'),
  '.search-aliases__corrections',
  'custom.css search corrections style'
);
const resourceCardSource = read('src/components/certification/CertificationResourceCard.astro');
check(
  (resourceCardSource.match(/data-pagefind-ignore/g) ?? []).length >= 2,
  'CertificationResourceCard.astro: badges and external arrow should be ignored by Pagefind'
);
const resourceTabsSource = read('src/components/certification/CertificationResourceTabs.astro');
requireText(resourceTabsSource, 'cert-resources__review" data-pagefind-ignore', 'CertificationResourceTabs.astro');
requireText(resourceTabsSource, 'cert-tabs__count" aria-hidden="true" data-pagefind-ignore', 'CertificationResourceTabs.astro');
const sourcesSource = read('src/components/certification/CertificationSources.astro');
check(
  (sourcesSource.match(/data-pagefind-ignore/g) ?? []).length >= 2,
  'CertificationSources.astro: repeated verification footer and disclaimer should be ignored by Pagefind'
);
requireText(read('src/components/SourceAttribution.astro'), 'source-attribution__summary" data-pagefind-ignore', 'SourceAttribution.astro');
requireText(read('src/components/PageTitle.astro'), '<SearchAliases />', 'PageTitle.astro');
requireText(read('src/components/certification/CertificationPage.astro'), '<SearchAliases />', 'CertificationPage.astro');
const astroConfigSource = read('astro.config.mjs');
requireText(astroConfigSource, 'pagefind:', 'astro.config.mjs');
requireText(astroConfigSource, 'excludeSelectors:', 'astro.config.mjs');
requireText(read('README.md'), 'Pagefind', 'README.md');
check(
  getSearchCorrections('/AWSCertificationsWiki/prepare/practice-exams/').includes('maerek') &&
    getSearchCorrections('/AWSCertificationsWiki/guide/exam-rescheduling/').includes('aws rescedule'),
  'search corrections: curated misspellings must resolve to the intended pages'
);
requireText(read('README.md'), 'pnpm test:search', 'README.md');
requireText(read('package.json'), '"test:search": "tsx scripts/test-search.ts"', 'package.json');


// ---- Independent pre-PR review regression checks -------------------------
const futurelearnRecords = ['aib-futurelearn-professional-certificate', 'aib-futurelearn-exam-prep-plan'].map((id) =>
  CERTIFICATION_RESOURCES.find((resource) => resource.id === id)
);
check(
  futurelearnRecords.every((resource) => resource && resource.isOfficialAws === false),
  'FutureLearn partner-hosted courses must not carry the Official AWS badge flag'
);
const ansResources = CERTIFICATION_RESOURCES.filter((resource) => resource.examCode === 'ANS-C01');
check(ansResources.length === 13, `ANS-C01 resource count changed unexpectedly: ${ansResources.length}`);
for (const resource of ansResources) {
  check(
    /2026-12-31/.test(resource.note ?? '') && /ANS-C01/.test(resource.note ?? '') && /separate|availability|retire/.test(resource.note ?? ''),
    `ANS-C01 ${resource.id}: missing exam-retirement caveat in note`
  );
}

const cloudInstitute = read('src/content/docs/archive/cloud-institute.mdx');
check(cloudInstitute.includes('total programme cost for a learner who completes the programme'), 'Cloud Institute total must be described as completion total');
check(cloudInstitute.includes('| Full-time | 3 | USD 630 per month |'), 'Cloud Institute monthly rate row must not carry the total completion cost');
check(!/Full-time \| 3 \| USD 630 \| USD 5,670/.test(cloudInstitute), 'Cloud Institute total must not be attached only to Full-time row');
check(cloudInstitute.includes('aboutamazon.com/news/aws/aws-cloud-institute-virtual-training-for-cloud-developers'), 'Cloud Institute Amazon source citation missing');

for (const sourceFile of [
  'sources/exam-verification-report.md',
  'sources/unresolved-claims.md',
  'sources/site-wide-audit-remediation-2026-12-18.md',
]) {
  check(!read(sourceFile).includes('sources/site-wide-audit-remediation-2026-12-19.md'), `${sourceFile}: references a nonexistent remediation file`);
}

const footerSource = read('src/components/SiteFooter.astro');
check(!/Zero affiliate links/.test(footerSource), 'SiteFooter must not make an unenforceable absolute affiliate-free claim');
check(/No paid placements accepted/.test(footerSource) && /not sponsorship or endorsement/.test(footerSource), 'SiteFooter must state qualified independence wording');
const activePage = read('src/content/docs/vouchers/active.mdx');
check(!activePage.includes('heading="Open now"'), 'Active voucher table must not label conditional entries as Open now');
const voucherIndex = read('src/content/docs/vouchers/index.mdx');
for (const forbidden of ['Status on 16 December 2026', '5:00 PM PDT', '11:59 PM PDT', 'Job Board retired;']) {
  check(!voucherIndex.includes(forbidden), `vouchers/index.mdx retains stale wording: ${forbidden}`);
}
const voucherArchive = read('src/content/docs/vouchers/archive.mdx');
check(!voucherArchive.includes('were withdrawn; they are not a current offer'), 'archive.mdx must qualify historical ETC withdrawal wording');
const agentsSource = read('AGENTS.md');
check(!agentsSource.includes('Work only on branch `v2-astro-starlight`'), 'AGENTS.md retains obsolete branch-only instruction');
check(agentsSource.includes('Work on `main` or a documented branch'), 'AGENTS.md must identify main as current');
check(!agentsSource.includes('Never let it override richer or newer Reddit material'), 'AGENTS.md legacy hierarchy must not override official/current sources');

// MDX/frontmatter safety validator: positive and negative fixtures.
const safeMdx = `---\ntitle: Safe\ndescription: Safe page\ntableOfContents: false\nhead:\n  - tag: meta\n    attrs:\n      name: robots\n      content: noindex\nbanner:\n  content: 'Read the <a href="https://example.com/">guide</a>'\n---\n\n<Aside type="note">Safe text with <a href="https://example.com/path?x=1">link</a>.</Aside>\n`;
check(validateMdxSource('fixture-safe.mdx', safeMdx).length === 0, 'mdx-safety: valid frontmatter/head/banner fixture must pass');
check(validateMdxSource('fixture-script.mdx', '---\ntitle: T\ndescription: D\n---\n<script>alert(1)</script>').some((error) => error.includes('dangerous HTML tag')), 'mdx-safety: script tag must fail');
check(validateMdxSource('fixture-event.mdx', '---\ntitle: T\ndescription: D\n---\n<img src="x" onerror="alert(1)">').some((error) => error.includes('event handler attribute')), 'mdx-safety: event handler must fail');
check(validateMdxSource('fixture-scheme.mdx', '---\ntitle: T\ndescription: D\n---\n[click](javascript:alert(1))').some((error) => error.includes('unsafe Markdown URL scheme')), 'mdx-safety: javascript link must fail');
check(validateMdxSource('fixture-head.mdx', '---\ntitle: T\ndescription: D\nhead:\n  - tag: script\n    attrs:\n      src: https://evil.example/x.js\n---\nBody').some((error) => error.includes('head tag')), 'mdx-safety: script head tag must fail');
check(validateMdxSource('fixture-key.mdx', '---\ntitle: T\ndescription: D\nevil: value\n---\nBody').some((error) => error.includes('not allowlisted')), 'mdx-safety: unknown frontmatter key must fail');
check(validateMdxSource('fixture-banner.mdx', '---\ntitle: T\ndescription: D\nbanner:\n  content: "<script>alert(1)</script>"\n---\nBody').some((error) => error.includes('dangerous HTML tag')), 'mdx-safety: dangerous banner content must fail');
check(validateMdxSource('fixture-set-html.mdx', '---\ntitle: T\ndescription: D\n---\n<Aside set:html={html} />').some((error) => error.includes('raw HTML injection')), 'mdx-safety: set:html must fail');
check(findTrackingParams('https://example.com/?utm_source=x&ref=abc&id=1').join(',') === 'ref,utm_source', 'tracking query parameter detector must identify utm_source and ref');
check(validateTrackingInDataUrls([{ label: 'fixture', url: 'https://example.com/?affiliate=1' }]).length === 1, 'tracking parameter validator must reject affiliate params');
const allMdxErrors = validateMdxSources(root);
check(allMdxErrors.length === 0, `mdx-safety: current docs must pass validation (first error: ${allMdxErrors[0] ?? 'none'})`);
const dataTrackingErrors = validateTrackingInDataUrls(
  CERTIFICATION_RESOURCES.map((resource) => ({ label: `resource ${resource.id}`, url: resource.url }))
);
check(dataTrackingErrors.length === 0, `tracking parameters must not appear in certification resource URLs (first: ${dataTrackingErrors[0] ?? 'none'})`);

// AIB-C01 artwork is included in the production badge maps.
const AIB_BADGE_HASH = '42648a5fe2f788e68835d364ff59167bb00e58974ef9c04fc755ad15d7ec7f40';
check(Object.hasOwn(CERTIFICATION_BADGE_FILES, 'AIB-C01'), 'AIB-C01 must be in the production certification badge map');
check(
  CERTIFICATION_BADGE_FILES['AIB-C01'] === 'ai-business-strategist.png',
  'AIB-C01 production badge file must be ai-business-strategist.png'
);
check(Object.keys(CERTIFICATION_BADGE_FILES).length === 13, 'certification badge map must contain 13 production entries');
check(
  getExamBadgeSrc('AIB-C01') === '/badges/ai-business-strategist.png',
  'AIB-C01 exam badge must resolve to the production asset path'
);
const aibCertificationBadge = getCertificationBadge({
  code: 'AIB-C01',
  title: 'AWS Certified AI Business Strategist',
});
check(aibCertificationBadge?.file === 'ai-business-strategist.png', 'AIB-C01 certification badge file must resolve');
check(
  aibCertificationBadge?.src === '/badges/ai-business-strategist.png',
  'AIB-C01 certification badge URL must resolve under the configured base'
);
for (const code of Object.keys(CERTIFICATION_BADGE_FILES)) {
  const file = CERTIFICATION_BADGE_FILES[code];
  check(getExamBadgeSrc(code) === `/badges/${file}`, `missing exam badge mapping for ${code}`);
  const assetPath = join(root, 'public', 'badges', file);
  check(existsSync(assetPath), `missing badge file ${file}`);
  if (code === 'AIB-C01') {
    const hash = createHash('sha256').update(readFileSync(assetPath)).digest('hex');
    check(hash === AIB_BADGE_HASH, 'AIB-C01 badge file must match the approved 600x600 asset hash');
  }
}
const examBadgesSource = read('src/lib/exam-badges.ts');
requireText(examBadgesSource, "'AIB-C01': 'ai-business-strategist'", 'exam-badges AIB production mapping');
check(
  !/dev-badges|isDevelopmentOnlyBadgeEnabled/.test(examBadgesSource),
  'exam-badges must not depend on the removed development-only helper'
);
const certificationBadgesSource = read('src/data/certification-badges.ts');
requireText(certificationBadgesSource, "'AIB-C01': 'ai-business-strategist.png'", 'certification-badges AIB mapping');
check(
  !/dev-badges|isDevelopmentOnlyBadgeEnabled/.test(certificationBadgesSource),
  'certification-badges must not depend on the removed development-only helper'
);
check(!existsSync(join(root, 'src', 'lib', 'dev-badges.ts')), 'development-only badge helper must be removed');
check(
  !/RESTRICTED_BADGE|removeRestrictedAsset/.test(read('scripts/fix-404.mjs')),
  'postbuild must not delete the approved production AIB badge'
);

// ---- Scheduled external link-check regressions --------------------------
const onvuePageUrl = 'https://www.pearsonvue.com/us/en/aws/onvue.html';
const examExperience = read('src/content/docs/guide/exam-experience.mdx');
check(examExperience.includes(onvuePageUrl), 'exam-experience.mdx must reference the Pearson AWS OnVUE page');
check(!examExperience.includes('system-test.onvue.com'), 'exam-experience.mdx must not reference the obsolete direct system-test endpoint');
check(!examExperience.includes('rechecked 2026-12-19'), 'exam-experience.mdx must not retain the stale system-test recheck claim');
check(
  examExperience.includes(
    "Open Pearson's [AWS OnVUE page](https://www.pearsonvue.com/us/en/aws/onvue.html) and select **Run system test**. Run and pass the test on the same computer and network you plan to use on exam day."
  ),
  'exam-experience.mdx must retain the current system-test instruction'
);
check(
  examExperience.includes('current online testing requirements and the Run system test action'),
  'exam-experience.mdx sources must describe the current Pearson AWS OnVUE page actions'
);

const programsIndex = read('src/content/docs/programs/index.mdx');
const military = read('src/content/docs/programs/military.mdx');
const voucherEligibility = read('src/content/docs/vouchers/eligibility.mdx');
const spouseWorksUrl = 'https://www.militaryonesource.mil/benefits/spouseworks-scholarship/';
const spouseWorksPattern = /https:\/\/www\.militaryonesource\.mil\/benefits\/spouseworks-scholarship\//g;
check((programsIndex.match(spouseWorksPattern) ?? []).length === 1, 'programs/index.mdx must use the canonical SpouseWorks URL once');
check((military.match(spouseWorksPattern) ?? []).length === 2, 'programs/military.mdx must use the canonical SpouseWorks URL twice');
check((voucherEligibility.match(spouseWorksPattern) ?? []).length === 1, 'vouchers/eligibility.mdx must use the canonical SpouseWorks URL once');
check(
  !/https:\/\/militaryonesource\.mil\/benefits\/spouseworks-scholarship/.test(
    [programsIndex, military, voucherEligibility].join('\n')
  ),
  'SpouseWorks references must not use the old non-canonical URL'
);
check(programsIndex.includes(spouseWorksUrl) && military.includes(spouseWorksUrl) && voucherEligibility.includes(spouseWorksUrl), 'SpouseWorks canonical URL must be present in all three documents');

check((programsIndex.match(/https:\/\/www\.skillbridge\.mil\//g) ?? []).length >= 1, 'programs/index.mdx must retain the official SkillBridge link');
check((military.match(/https:\/\/www\.skillbridge\.mil\//g) ?? []).length >= 2, 'programs/military.mdx must retain both official SkillBridge links');

const lycheeConfig = read('.lychee.toml');
const lycheeValues = new Map(
  [...lycheeConfig.matchAll(/^([a-z_]+)\s*=\s*(.+)$/gm)].map((match) => [match[1], match[2]?.trim() ?? ''])
);
for (const [key, expectedValue] of [
  ['max_retries', '3'],
  ['retry_wait_time', '5'],
  ['timeout', '45'],
  ['max_concurrency', '16'],
  ['host_concurrency', '1'],
  ['host_request_interval', '"500ms"'],
  ['accept', '["200..=204"]'],
] as const) {
  check(lycheeValues.get(key) === expectedValue, `.lychee.toml ${key} must be ${expectedValue}`);
}
const lycheeIgnore = read('.lycheeignore');
check(!/militaryonesource|skillbridge/i.test(lycheeIgnore), '.lycheeignore must not hide Military OneSource or SkillBridge timeouts');

const linkCheckWorkflow = read('.github/workflows/link-check.yml');
check(linkCheckWorkflow.includes('exit_code: ${{ steps.lychee.outputs.exit_code }}'), 'link-check workflow must retain the Lychee exit_code output');
check(linkCheckWorkflow.includes('name: Close resolved link-check issue'), 'link-check workflow must include the resolved-issue success job');
const closeJobStart = linkCheckWorkflow.indexOf('  close-resolved:');
const reportJobStart = linkCheckWorkflow.indexOf('  report:');
const closeJob = closeJobStart >= 0 ? linkCheckWorkflow.slice(closeJobStart) : '';
const reportJob = reportJobStart >= 0 ? linkCheckWorkflow.slice(reportJobStart, closeJobStart >= 0 ? closeJobStart : undefined) : '';
check(closeJob.includes('needs: lychee'), 'close-resolved job must depend on Lychee');
check(closeJob.includes("if: needs.lychee.outputs.exit_code == '0'"), 'close-resolved job must run only after a clean Lychee result');
check(/permissions:\s*\n\s+issues: write/.test(closeJob), 'close-resolved job must have issues: write permission');
check(!closeJob.includes('github.rest.issues.create('), 'close-resolved job must not create issues');
check(closeJob.includes('const title = \'Scheduled link check found broken links\';'), 'close-resolved job must match the exact tracking issue title');
check(closeJob.includes("issue.title === title && !issue.pull_request"), 'close-resolved job must exclude pull requests from issue matches');
check(closeJob.includes('github.rest.issues.createComment'), 'close-resolved job must comment before closing');
check(closeJob.includes('subsequent scheduled link check completed without findings'), 'close-resolved comment must explain the clean run');
check(closeJob.includes("state: 'closed'") && closeJob.includes("state_reason: 'completed'"), 'close-resolved job must close the issue as completed');
check(reportJob.includes("if: needs.lychee.outputs.exit_code != '0'"), 'report job must retain its failure-only condition');
check(reportJob.includes('github.rest.issues.create') && reportJob.includes('github.rest.issues.update'), 'report job must retain issue creation and update behavior');
check(/run:\s*exit 1\b/.test(reportJob), 'report job must retain the intentional nonzero exit after reporting');

if (errors.length > 0) {
  console.error(`test:certification FAILED (${errors.length})`);
  for (const error of errors.slice(0, 40)) console.error(`  - ${error}`);
  process.exit(1);
}
console.log(
  `test:certification passed (${CERTIFICATION_RESOURCES.length} resources, ${certDocs.length} pages, component/CSS guards)`
);
