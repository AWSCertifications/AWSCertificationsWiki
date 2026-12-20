#!/usr/bin/env node
/**
 * Generate static legacy-route redirect pages from migration-manifest.json.
 * Output goes to public/<legacy-path>/index.html so the files survive an
 * Astro build and work under the GitHub Pages base path.
 */
import { access, mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, isAbsolute, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const escapeHtml = (value) =>
  value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export const isWithin = (root, candidate) => {
  const rel = relative(resolve(root), resolve(candidate));
  return rel !== '' && !rel.startsWith('..') && !isAbsolute(rel);
};

const decodeSegment = (segment) => {
  try {
    return decodeURIComponent(segment);
  } catch {
    throw new Error(`Invalid percent-encoding in path segment: ${segment}`);
  }
};

export const parseLegacyPath = (legacyPath) => {
  if (typeof legacyPath !== 'string' || !legacyPath.startsWith('/') || legacyPath.startsWith('//')) {
    throw new Error(`${String(legacyPath)}: legacyPath must be a single absolute site path`);
  }
  if (/[\0\\]/.test(legacyPath)) {
    throw new Error(`${legacyPath}: legacyPath contains a forbidden character`);
  }
  const trimmed = legacyPath.endsWith('/') ? legacyPath.slice(0, -1) : legacyPath;
  const rawSegments = trimmed.split('/').filter((_, index) => index > 0);
  if (rawSegments.length === 0 || rawSegments.some((segment) => segment === '')) {
    throw new Error(`${legacyPath}: legacyPath contains an empty path segment`);
  }
  const segments = rawSegments.map((segment) => {
    const decoded = decodeSegment(segment);
    if (
      segment === '.' ||
      segment === '..' ||
      decoded === '.' ||
      decoded === '..' ||
      /[\/\\\0]/.test(decoded) ||
      /^[A-Za-z]:/.test(segment) ||
      /^[A-Za-z]:/.test(decoded) ||
      segment.includes(':') ||
      decoded.includes(':')
    ) {
      throw new Error(`${legacyPath}: legacyPath contains an unsafe path segment`);
    }
    return segment;
  });
  return segments;
};

export const parseTargetPath = (targetPath) => {
  if (typeof targetPath !== 'string' || !targetPath.startsWith('/') || targetPath.startsWith('//')) {
    throw new Error(`${String(targetPath)}: targetPath must be an absolute site path`);
  }
  if (/[\0\\]/.test(targetPath) || /(?:^|\/)\.{1,2}(?:\/|$)/.test(targetPath)) {
    throw new Error(`${targetPath}: targetPath contains an unsafe path segment`);
  }
  return targetPath;
};

export const publicNotFoundPage = (targetPath, { base, origin }) => {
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

export const planRedirects = (manifest) => {
  const base = String(manifest.basePath ?? '').replace(/\/+$/, '');
  const origin = new URL(manifest.productionUrl).origin;
  const redirects = manifest.routes.filter((route) => route.redirectRequired);
  const legacyPaths = new Set(redirects.map((route) => route.legacyPath));
  const outputs = new Set();
  const plan = [];
  for (const route of redirects) {
    const targetPath = parseTargetPath(route.targetPath);
    if (legacyPaths.has(targetPath)) {
      throw new Error(`${route.legacyPath}: redirect loop via ${targetPath}`);
    }
    if (
      typeof route.targetFile !== 'string' ||
      !route.targetFile ||
      isAbsolute(route.targetFile) ||
      /[\\\0]/.test(route.targetFile) ||
      route.targetFile.split('/').some((segment) => !segment || segment === '.' || segment === '..')
    ) {
      throw new Error(`${route.legacyPath}: targetFile must be a repository-relative path`);
    }
    const segments = parseLegacyPath(route.legacyPath);
    const outputKey = segments.join('/').toLowerCase();
    if (outputs.has(outputKey)) {
      throw new Error(`${route.legacyPath}: duplicate redirect destination`);
    }
    outputs.add(outputKey);
    plan.push({ ...route, targetPath, segments, key: outputKey });
  }
  return { base, origin, plan };
};

export const generateRedirects = async ({ root, manifest, publicRoot = resolve(root, 'public'), write = true }) => {
  const { base, origin, plan } = planRedirects(manifest);
  const rootResolved = resolve(root);
  const publicResolved = resolve(publicRoot);
  for (const route of plan) {
    const target = resolve(rootResolved, route.targetFile);
    if (!isWithin(rootResolved, target)) {
      throw new Error(`${route.legacyPath}: targetFile escapes the repository`);
    }
    await access(target).catch(() => {
      throw new Error(`${route.legacyPath}: target file not found: ${route.targetFile}`);
    });
    const output = resolve(publicResolved, ...route.segments, 'index.html');
    if (!isWithin(publicResolved, output)) {
      throw new Error(`${route.legacyPath}: redirect output escapes the public directory`);
    }
    if (write) {
      await mkdir(dirname(output), { recursive: true });
      await writeFile(output, publicNotFoundPage(route.targetPath, { base, origin }), 'utf8');
    }
  }
  return plan.length;
};

const main = async () => {
  const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
  const manifest = JSON.parse(await readFile(resolve(root, 'migration-manifest.json'), 'utf8'));
  const generated = await generateRedirects({ root, manifest });
  console.log(`Generated ${generated} legacy redirect pages under public/.`);
};

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  await main();
}
