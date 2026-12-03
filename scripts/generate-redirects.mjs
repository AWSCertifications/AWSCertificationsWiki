#!/usr/bin/env node
/**
 * Generate static legacy-route redirect pages from migration-manifest.json.
 * Output goes to public/<legacy-path>/index.html so the files survive an
 * Astro build and work under the GitHub Pages base path.
 */
import { access, mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const manifest = JSON.parse(await readFile(join(root, 'migration-manifest.json'), 'utf8'));
const base = manifest.basePath.replace(/\/+$/, '');
const origin = new URL(manifest.productionUrl).origin;
const redirects = manifest.routes.filter((route) => route.redirectRequired);
const legacyPaths = new Set(redirects.map((route) => route.legacyPath));

const escapeHtml = (value) =>
  value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const page = (targetPath) => {
  const target = `${base}${targetPath}`;
  const canonical = `${origin}${target}`;
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Page moved: ${escapeHtml(targetPath)}</title>
  <link rel="icon" href="${escapeHtml(`${base}/favicon.svg`)}" type="image/svg+xml">
  <link rel="canonical" href="${escapeHtml(canonical)}">
  <meta http-equiv="refresh" content="0; url=${escapeHtml(target)}">
  <meta name="robots" content="noindex">
</head>
<body data-pagefind-ignore>
  <h1>Page moved</h1>
  <p>This page has moved to <a href="${escapeHtml(target)}">${escapeHtml(target)}</a>.</p>
</body>
</html>
`;
};

let generated = 0;
for (const route of redirects) {
  const { legacyPath, targetPath, targetFile } = route;

  if (!targetPath || !targetPath.startsWith('/')) {
    throw new Error(`${legacyPath}: targetPath must be an absolute site path`);
  }
  if (legacyPaths.has(targetPath)) {
    throw new Error(`${legacyPath}: redirect loop via ${targetPath}`);
  }
  await access(join(root, targetFile)).catch(() => {
    throw new Error(`${legacyPath}: target file not found: ${targetFile}`);
  });

  const output = join(root, 'public', ...legacyPath.split('/').filter(Boolean), 'index.html');
  await mkdir(dirname(output), { recursive: true });
  await writeFile(output, page(targetPath), 'utf8');
  generated += 1;
}

console.log(`Generated ${generated} legacy redirect pages under public/.`);
