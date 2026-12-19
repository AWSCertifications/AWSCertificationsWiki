import assert from 'node:assert/strict';
import { mkdtemp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import {
  generateRedirects,
  isWithin,
  parseLegacyPath,
  parseTargetPath,
  planRedirects,
  publicNotFoundPage,
} from './generate-redirects.mjs';

let checks = 0;
const check = (assertion: () => void) => {
  assertion();
  checks += 1;
};
const expectThrow = (fn: () => unknown, pattern: RegExp) => {
  check(() => assert.throws(fn, pattern));
};

check(() => assert.deepEqual(parseLegacyPath('/old-certification/'), ['old-certification']));
check(() => assert.deepEqual(parseLegacyPath('/archive/old-guide/'), ['archive', 'old-guide']));
expectThrow(() => parseLegacyPath('../secret/'), /absolute site path/);
expectThrow(() => parseLegacyPath('/../secret/'), /unsafe/);
expectThrow(() => parseLegacyPath('/a/../../b/'), /unsafe/);
expectThrow(() => parseLegacyPath('/a/%2e%2e/b/'), /unsafe/);
expectThrow(() => parseLegacyPath('/C:/Windows/system32/'), /unsafe/);
expectThrow(() => parseLegacyPath('/a\\b/'), /forbidden/);
expectThrow(() => parseLegacyPath('relative/path/'), /absolute site path/);
expectThrow(() => parseLegacyPath('//evil.example/path/'), /absolute site path/);
expectThrow(() => parseLegacyPath('/a//b/'), /empty path segment/);
expectThrow(() => parseLegacyPath('/'), /empty path segment/);
expectThrow(() => parseLegacyPath('/bad%zz/'), /Invalid percent-encoding/);
expectThrow(() => parseLegacyPath(''), /absolute site path/);

check(() => assert.equal(parseTargetPath('/certs/associate/example/'), '/certs/associate/example/'));
expectThrow(() => parseTargetPath('certs/relative/'), /absolute site path/);
expectThrow(() => parseTargetPath('/../outside/'), /unsafe/);
expectThrow(() => parseTargetPath('//evil.example/'), /absolute site path/);
expectThrow(() => parseTargetPath('/a\\b/'), /unsafe/);

check(() => assert.equal(isWithin('/tmp/public', '/tmp/public/a/index.html'), true));
check(() => assert.equal(isWithin('/tmp/public', '/tmp/public'), false));
check(() => assert.equal(isWithin('/tmp/public', '/tmp/publicity/a/index.html'), false));
check(() => assert.equal(isWithin('/tmp/public', '/tmp/other/index.html'), false));

const manifest = {
  basePath: '/AWSCertificationsWiki',
  productionUrl: 'https://awscertifications.github.io/AWSCertificationsWiki/',
  routes: [
    {
      legacyPath: '/old/',
      targetPath: '/certs/associate/example/',
      targetFile: 'src/pages/index.astro',
      redirectRequired: true,
    },
    {
      legacyPath: '/nested/old-route/',
      targetPath: '/vouchers/',
      targetFile: 'src/pages/index.astro',
      redirectRequired: true,
    },
    {
      legacyPath: '/ignored/',
      targetPath: '/ignored/',
      targetFile: 'missing.md',
      redirectRequired: false,
    },
  ],
};
const planned = planRedirects(manifest);
check(() => assert.equal(planned.plan.length, 2));
check(() => assert.deepEqual(planned.plan[0].segments, ['old']));
expectThrow(
  () =>
    planRedirects({
      ...manifest,
      routes: [{ ...manifest.routes[0], legacyPath: '/loop/', targetPath: '/loop/' }],
    }),
  /redirect loop/,
);
expectThrow(
  () =>
    planRedirects({
      ...manifest,
      routes: [
        manifest.routes[0],
        { ...manifest.routes[1], legacyPath: '/old/', targetPath: '/vouchers/' },
      ],
    }),
  /duplicate redirect destination/,
);
expectThrow(
  () =>
    planRedirects({
      ...manifest,
      routes: [{ ...manifest.routes[0], targetFile: '../outside.html' }],
    }),
  /repository-relative path/,
);
expectThrow(
  () =>
    planRedirects({
      ...manifest,
      routes: [{ ...manifest.routes[0], targetFile: '/absolute.html' }],
    }),
  /repository-relative path/,
);

const html = publicNotFoundPage('/certs/associate/example/', {
  base: '/AWSCertificationsWiki',
  origin: 'https://awscertifications.github.io',
});
check(() => assert.match(html, /rel="canonical" href="https:\/\/awscertifications\.github\.io\/AWSCertificationsWiki\/certs\/associate\/example\/"/));
check(() => assert.match(html, /http-equiv="refresh" content="0; url=\/AWSCertificationsWiki\/certs\/associate\/example\/"/));
check(() => assert.match(html, /name="robots" content="noindex"/));

const tempRoot = await mkdtemp(join(tmpdir(), 'wiki-redirects-'));
try {
  await mkdir(join(tempRoot, 'src/pages'), { recursive: true });
  await writeFile(join(tempRoot, 'src/pages/index.astro'), 'ok');
  const generated = await generateRedirects({
    root: tempRoot,
    manifest,
    publicRoot: join(tempRoot, 'public'),
  });
  check(() => assert.equal(generated, 2));
  const nested = await readFile(join(tempRoot, 'public/nested/old-route/index.html'), 'utf8');
  check(() => assert.match(nested, /href="https:\/\/awscertifications\.github\.io\/AWSCertificationsWiki\/vouchers\/"/));
  const old = await readFile(join(tempRoot, 'public/old/index.html'), 'utf8');
  check(() => assert.match(old, /url=\/AWSCertificationsWiki\/certs\/associate\/example\//));
  const generatedAgain = await generateRedirects({
    root: tempRoot,
    manifest,
    publicRoot: join(tempRoot, 'public'),
  });
  check(() => assert.equal(generatedAgain, 2));
  await assert.rejects(
    generateRedirects({
      root: tempRoot,
      manifest: {
        ...manifest,
        routes: [manifest.routes[0], { ...manifest.routes[1], legacyPath: '../escape/' }],
      },
      publicRoot: join(tempRoot, 'public'),
    }),
    /absolute site path/,
  );
  checks += 1;
} finally {
  await rm(tempRoot, { recursive: true, force: true });
}

console.log(`redirect generator tests passed (${checks} assertions)`);
