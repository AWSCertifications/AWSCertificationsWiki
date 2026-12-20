import assert from 'node:assert/strict';
import { mkdtemp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { cleanup404Html, runPostbuild } from './fix-404.mjs';

let checks = 0;
const check = (assertion: () => void) => {
  assertion();
  checks += 1;
};

const temp = await mkdtemp(join(tmpdir(), 'wiki-postbuild-'));
try {
  const dist = join(temp, 'dist');
  const badges = join(dist, 'badges');
  await mkdir(badges, { recursive: true });
  const htmlFile = join(dist, '404.html');
  const badgeFile = join(badges, 'ai-business-strategist.png');

  // Removes only fictitious /404/ canonical and og:url; preserves noindex and badge assets.
  await writeFile(
    htmlFile,
    '<head><link rel="canonical" href="https://example.org/AWSCertificationsWiki/404/"><meta property="og:url" content="https://example.org/AWSCertificationsWiki/404/"><meta name="robots" content="noindex"><link rel="canonical" href="https://example.org/AWSCertificationsWiki/"></head>',
    'utf8'
  );
  await writeFile(badgeFile, 'approved-production-badge', 'utf8');
  const result = await runPostbuild({ root: temp });
  check(() => assert.equal(result.changed, 2));
  const cleaned = await readFile(htmlFile, 'utf8');
  check(() => assert.doesNotMatch(cleaned, /AWSCertificationsWiki\/404\//));
  check(() => assert.match(cleaned, /name="robots" content="noindex"/));
  check(() => assert.match(cleaned, /rel="canonical" href="https:\/\/example\.org\/AWSCertificationsWiki\/"/));
  check(() => assert.equal(existsSync(badgeFile), true));
  const badgeContents = await readFile(badgeFile, 'utf8');
  check(() => assert.equal(badgeContents, 'approved-production-badge'));

  // A missing noindex marker fails cleanup rather than writing an unsafe 404 page.
  await writeFile(htmlFile, '<head><meta name="robots" content="index"></head>', 'utf8');
  await assert.rejects(() => cleanup404Html(htmlFile), /missing its noindex/);
  check(() => assert.equal(existsSync(badgeFile), true));
} finally {
  await rm(temp, { recursive: true, force: true });
}

console.log(`postbuild tests passed (${checks} assertions)`);
