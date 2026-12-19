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

const RESTRICTED_BADGE = ['badges', 'ai-business-strategist.png'];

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

export const removeRestrictedAsset = async (file, unlinkFile = unlink) => {
  try {
    await access(file);
  } catch (error) {
    if (error && typeof error === 'object' && 'code' in error && error.code === 'ENOENT') {
      return false;
    }
    throw error;
  }
  await unlinkFile(file);
  return true;
};

export const runPostbuild = async ({ root = join(dirname(fileURLToPath(import.meta.url)), '..') } = {}) => {
  const changed = await cleanup404Html(join(root, 'dist', '404.html'));
  console.log(`404 metadata cleanup removed ${changed} tag(s); noindex preserved.`);

  const output = join(root, 'dist', ...RESTRICTED_BADGE);
  const removed = await removeRestrictedAsset(output);
  if (removed) console.log('Removed unconfirmed-provenance AI Business Strategist badge from dist.');
  else console.log('Restricted AI Business Strategist badge already absent from dist.');
  return { changed, removed };
};

const isMain = process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1];

if (isMain) {
  runPostbuild().catch((error) => {
    console.error(`Postbuild cleanup failed: ${error instanceof Error ? error.message : String(error)}`);
    process.exitCode = 1;
  });
}
