import { createReadStream, existsSync, statSync } from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const dist = path.join(root, 'dist');
const pagefindPath = path.join(dist, 'pagefind', 'pagefind.js');
const pagefindEntry = path.join(dist, 'pagefind', 'pagefind-entry.json');

if (!existsSync(pagefindPath) || !existsSync(pagefindEntry)) {
  console.error('test:search requires a production build. Run `pnpm build` first.');
  process.exit(1);
}

const BASE = '/AWSCertificationsWiki';
const MIME: Record<string, string> = {
  '.js': 'text/javascript',
  '.json': 'application/json',
  '.wasm': 'application/wasm',
  '.css': 'text/css',
};

const server = http.createServer((request, response) => {
  const rawUrl = request.url ?? '/';
  let pathname: string;
  try {
    pathname = decodeURIComponent(new URL(rawUrl, 'http://localhost').pathname);
  } catch {
    response.statusCode = 400;
    response.end('bad request');
    return;
  }
  if (!pathname.startsWith(`${BASE}/`)) {
    response.statusCode = 404;
    response.end('not found');
    return;
  }
  const relative = pathname.slice(BASE.length);
  const file = path.resolve(dist, `.${relative}`);
  const relativeFile = path.relative(dist, file);
  if (
    relativeFile.startsWith('..') ||
    path.isAbsolute(relativeFile) ||
    !existsSync(file) ||
    !statSync(file).isFile()
  ) {
    response.statusCode = 404;
    response.end('not found');
    return;
  }
  response.setHeader('content-type', MIME[path.extname(file)] ?? 'application/octet-stream');
  createReadStream(file).pipe(response);
});

await new Promise<void>((resolve) => server.listen(0, 'localhost', resolve));
const address = server.address();
if (!address || typeof address === 'string') {
  server.close();
  throw new Error('test:search could not allocate a local port.');
}
const origin = `http://localhost:${address.port}`;

interface PagefindModule {
  options: (config: Record<string, unknown>) => Promise<void>;
  search: (query: string) => Promise<{
    results: Array<{ data: () => Promise<{ url: string }> }>;
  }>;
}

const pagefind = (await import(pathToFileURL(pagefindPath).href)) as PagefindModule;
await pagefind.options({
  basePath: `${origin}${BASE}/pagefind/`,
  language: 'en',
});

const expected = (route: string): string => (route === '/' ? '/' : `/${route.replace(/^\/+|\/+$/g, '')}`);

const normalize = (url: string): string | null => {
  let pathname: string;
  try {
    pathname = new URL(url, `${origin}${BASE}/`).pathname;
  } catch {
    return null;
  }
  if (!pathname.startsWith(`${BASE}/`)) return null;
  const stripped = pathname.slice(BASE.length);
  return stripped.length > 1 ? stripped.replace(/\/+$/, '') : stripped || '/';
};

interface SearchCase {
  query: string;
  first?: string;
  topPrefix?: readonly string[];
  includes?: readonly { path: string; within: number }[];
}

const cases: readonly SearchCase[] = [
  // Exact current examination codes.
  // AIB-C01 category page can precede the detail page; require the detail page in the top two.
  {
    query: 'AIB-C01',
    includes: [{ path: expected('/certs/business/ai-business-strategist/'), within: 2 }],
  },
  ...([
    ['CLF-C02', '/certs/foundational/cloud-practitioner/'],
    ['AIF-C01', '/certs/foundational/ai-practitioner/'],
    ['SAA-C03', '/certs/associate/solutions-architect-associate/'],
    ['DVA-C03', '/certs/associate/developer-associate/'],
    ['SOA-C03', '/certs/associate/cloudops-engineer-associate/'],
    ['DEA-C01', '/certs/associate/data-engineer-associate/'],
    ['MLA-C02', '/certs/associate/machine-learning-engineer-associate/'],
    ['SAP-C03', '/certs/professional/solutions-architect-professional/'],
    ['DOP-C02', '/certs/professional/devops-engineer-professional/'],
    ['AIP-C01', '/certs/professional/generative-ai-developer-professional/'],
    ['SCS-C03', '/certs/specialty/security-specialty/'],
    ['ANS-C01', '/certs/specialty/advanced-networking-specialty/'],
  ] as const).map(([query, route]) => ({ query, first: expected(route) })),
  // Historical versions remain the first result for their own codes and names.
  ...([
    ['SAP-C02', '/certs/archive/solutions-architect-professional-sap-c02/'],
    ['SOA-C02', '/certs/archive/cloudops-engineer-associate-soa-c02/'],
    ['DVA-C02', '/certs/archive/developer-associate-dva-c02/'],
    ['MLS-C01', '/certs/archive/machine-learning-specialty/'],
    ['SCS-C02', '/certs/archive/security-specialty-scs-c02/'],
    ['MLA-C01', '/certs/archive/machine-learning-engineer-associate-mla-c01/'],
    ['SysOps Administrator', '/certs/archive/cloudops-engineer-associate-soa-c02/'],
    ['Machine Learning Specialty', '/certs/archive/machine-learning-specialty/'],
  ] as const).map(([query, route]) => ({ query, first: expected(route) })),
  // Current names, abbreviations and role aliases.
  { query: 'SAA', first: expected('/certs/associate/solutions-architect-associate/') },
  { query: 'CloudOps', first: expected('/certs/associate/cloudops-engineer-associate/') },
  {
    query: 'SAP',
    includes: [{ path: expected('/certs/professional/solutions-architect-professional/'), within: 3 }],
  },
  // Candidate logistics and policy guides.
  { query: 'ESL +30', first: expected('/guide/exam-accommodations/') },
  { query: 'Aadhaar', first: expected('/guide/exam-experience/') },
  { query: 'UIDAI PVC', first: expected('/guide/exam-experience/') },
  { query: 'OnVUE', first: expected('/guide/exam-experience/') },
  { query: 'Power outage', first: expected('/guide/exam-experience/') },
  { query: 'exam power cut', first: expected('/guide/exam-experience/') },
  { query: 'Medical emergency', first: expected('/guide/exam-rescheduling/') },
  { query: 'Excused absence', first: expected('/guide/exam-rescheduling/') },
  { query: 'Reschedule AWS exam', first: expected('/guide/exam-rescheduling/') },
  { query: 'Cancellation refund', first: expected('/guide/exam-rescheduling/') },
  { query: 'Exam retake', first: expected('/guide/exam-retakes/') },
  { query: '14-day waiting period', first: expected('/guide/exam-retakes/') },
  { query: 'Identification requirements', first: expected('/guide/exam-experience/') },
  // Vouchers and programme pages.
  { query: '50% Exam Pass Benefit', first: expected('/vouchers/exam-pass-benefit/') },
  { query: 'AWS voucher', first: expected('/vouchers/') },
  { query: 'Active voucher', first: expected('/vouchers/active/') },
  { query: 'Expired voucher', first: expected('/archive/expired-vouchers/') },
  { query: 'AWS Community Builder', first: expected('/programs/community-builder/') },
  { query: 'AWS Educate', first: expected('/programs/students/') },
  // Providers and resource aliases.
  { query: 'TD', topPrefix: [expected('/prepare/tutorials-dojo/'), expected('/prepare/practice-exams/')] },
  { query: 'Tutorials Dojo', first: expected('/prepare/tutorials-dojo/') },
  { query: 'Stephane Maarek', first: expected('/prepare/practice-exams/') },
  { query: 'Neal Davis', first: expected('/prepare/practice-exams/') },
  { query: 'AWS Skill Builder', first: expected('/labs/aws-skill-builder/') },
  { query: 'Free practice questions', first: expected('/prepare/practice-exams/') },
  {
    query: 'AWS Agentic AI Demonstrated',
    topPrefix: [expected('/certs/professional/generative-ai-developer-professional/'), expected('/prepare/microcredentials/')],
  },
  // Hardening regressions: curated misspellings and official architecture/guardrail topics.
  { query: 'maerek', first: expected('/prepare/practice-exams/') },
  { query: 'aws rescedule', first: expected('/guide/exam-rescheduling/') },
  { query: 'rescedule', first: expected('/guide/exam-rescheduling/') },
  { query: 'CloudFormation', first: expected('/prepare/study-strategy/') },
  { query: 'AWS Control Tower', first: expected('/prepare/study-strategy/') },
  {
    query: 'Digital Cloud Training',
    includes: [{ path: expected('/prepare/practice-exams/'), within: 3 }],
  },
];

let passed = 0;
let failed = 0;

for (const test of cases) {
  const result = await pagefind.search(test.query);
  const data = await Promise.all(result.results.slice(0, 5).map((item) => item.data()));
  const rawPaths = data.map((item) => {
    try {
      return new URL(item.url, `${origin}${BASE}/`).pathname;
    } catch {
      return '';
    }
  });
  const basePathOk = rawPaths.every((pathname) => pathname.startsWith(`${BASE}/`));
  const paths = data.map((item) => normalize(item.url) ?? '(outside base)');
  const problems: string[] = [];

  if (!basePathOk) problems.push('a result URL is outside the GitHub Pages base path');
  if (test.topPrefix) {
    test.topPrefix.forEach((wanted, index) => {
      if (paths[index] !== wanted) problems.push(`position ${index + 1}: expected ${wanted}, got ${paths[index] ?? '(missing)'}`);
    });
  }
  if (test.first !== undefined && paths[0] !== test.first) {
    problems.push(`expected first result ${test.first}, got ${paths[0] ?? '(none)'}`);
  }
  for (const expectedResult of test.includes ?? []) {
    if (!paths.slice(0, expectedResult.within).includes(expectedResult.path)) {
      problems.push(`expected ${expectedResult.path} within top ${expectedResult.within}`);
    }
  }

  if (problems.length === 0) {
    passed += 1;
    console.log(`PASS ${test.query}: ${paths.slice(0, 3).join(', ')}`);
  } else {
    failed += 1;
    console.error(`FAIL ${test.query}: ${problems.join('; ')} | top: ${paths.join(', ')}`);
  }
}

server.close();

if (failed > 0) {
  console.error(`test:search FAILED (${passed}/${cases.length} passed)`);
  process.exitCode = 1;
} else {
  console.log(`test:search passed (${passed}/${cases.length} queries, base ${BASE}/)`);
}
