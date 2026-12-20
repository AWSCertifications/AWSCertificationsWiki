#!/usr/bin/env node
/**
 * Post-build cleanup for static output:
 * Remove the fictitious /404/ canonical and og:url from dist/404.html while
 * keeping the page noindex.
 */
import { readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

export const cleanup404Html = async (file) => {
  let html = await readFile(file, 'utf8');
  let changed = 0;

  const stripTag = (pattern) => {
    html = html.replace(pattern, () => {
      changed += 1;
      return '';
    });
  };

  stripTag(/<link\b[^>]*\brel=["']canonical["'][^>]*\bhref=["'][^"']*\/404\/?["'][^>]*>\s*/gi);
  stripTag(/<link\b[^>]*\bhref=["'][^"']*\/404\/?["'][^>]*\brel=["']canonical["'][^>]*>\s*/gi);
  stripTag(/<meta\b[^>]*\bproperty=["']og:url["'][^>]*\bcontent=["'][^"']*\/404\/?["'][^>]*>\s*/gi);
  stripTag(/<meta\b[^>]*\bcontent=["'][^"']*\/404\/?["'][^>]*\bproperty=["']og:url["'][^>]*>\s*/gi);

  if (!/<meta\b[^>]*\bname=["']robots["'][^>]*\bnoindex\b/i.test(html)) {
    throw new Error('404 page is missing its noindex robots meta tag');
  }

  await writeFile(file, html, 'utf8');
  return changed;
};

export const runPostbuild = async ({ root = join(dirname(fileURLToPath(import.meta.url)), '..') } = {}) => {
  const changed = await cleanup404Html(join(root, 'dist', '404.html'));
  console.log(`404 metadata cleanup removed ${changed} tag(s); noindex preserved.`);
  return { changed };
};

const isMain = process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1];

if (isMain) {
  runPostbuild().catch((error) => {
    console.error(`Postbuild cleanup failed: ${error instanceof Error ? error.message : String(error)}`);
    process.exitCode = 1;
  });
}
