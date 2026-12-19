#!/usr/bin/env node
/**
 * Post-build cleanup for static output:
 * 1. Remove the fictitious /404/ canonical and og:url from dist/404.html while
 *    keeping the page noindex.
 * 2. Keep the unconfirmed-provenance AI Business Strategist badge out of the
 *    production artifact until the owner confirms redistribution rights.
 */
import { access, readFile, unlink, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const file = join(root, 'dist', '404.html');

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
console.log(`404 metadata cleanup removed ${changed} tag(s); noindex preserved.`);

const embargoedOutput = join(root, 'dist', 'badges', 'ai-business-strategist.png');
try {
  await access(embargoedOutput);
  await unlink(embargoedOutput);
  console.log('Removed unconfirmed-provenance AI Business Strategist badge from dist.');
} catch {
  // Not present; nothing to remove.
}
