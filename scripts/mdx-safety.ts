import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const DEFAULT_ROOT = fileURLToPath(new URL('../', import.meta.url));

export const ALLOWED_FRONTMATTER_KEYS = new Set([
  'title',
  'description',
  'template',
  'tableOfContents',
  'sidebar',
  'draft',
  'pagefind',
  'head',
  'banner',
  'slug',
  'editUrl',
  'lastUpdated',
]);

const DANGEROUS_TAGS =
  /<\s*\/?\s*(script|iframe|object|embed|applet|form|input|button|textarea|select|style|base|link|meta|svg|math|template|img)\b/gi;
const EVENT_HANDLER = /<[^>]*?\s(on[a-z]+)\s*=/gi;
const UNSAFE_ATTRIBUTE_SCHEME =
  /\b(href|src|action|formaction|xlink:href)\s*=\s*["']?\s*(javascript|data|vbscript|file)\s*:/gi;
const UNSAFE_MARKDOWN_SCHEME =
  /\]\(\s*<?\s*(javascript|data|vbscript|file)\s*:/gi;
const HEAD_ALLOWED_TAGS = new Set(['meta', 'link', 'title']);
const HEAD_FORBIDDEN_DECLARATION =
  /\btag\s*:\s*['"]?(script|iframe|object|embed|style|base|form|svg|math|template)\b/i;

// Query parameters used for affiliate, referral or campaign tracking.
// Deliberately does not include ordinary identifiers such as YouTube v/list.
const TRACKING_PARAM =
  /^(?:utm_[a-z0-9_]+|ref|ref_|referrer|aff|affiliate|aff_id|affid|coupon|couponcode|promo|promocode|tag|gclid|fbclid|mc_cid|mc_eid|igshid|s_kwcid|irclickid|irgwc|clickref|tracking|trk|via|partner|partnerid|campaign)$/i;

const stripCode = (text: string): string =>
  text
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/~~~[\s\S]*?~~~/g, ' ')
    .replace(/`[^`\n]*`/g, ' ');

const extractFrontmatter = (content: string): { block: string | null; body: string } => {
  const match = /^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/.exec(content);
  if (!match) return { block: null, body: content };
  return { block: match[1], body: content.slice(match[0].length) };
};

export const findTrackingParams = (url: string): string[] => {
  try {
    const parsed = new URL(url);
    return [...new Set([...parsed.searchParams.keys()].filter((key) => TRACKING_PARAM.test(key)))].sort();
  } catch {
    return [];
  }
};

const checkLinkTracking = (text: string, location: string, errors: string[]): void => {
  const urls: string[] = [];
  for (const match of text.matchAll(/\]\(\s*<?([^)\s>]+)/g)) urls.push(match[1] ?? '');
  for (const match of text.matchAll(/\b(?:href|src)\s*=\s*["']([^"']+)["']/gi)) urls.push(match[1] ?? '');
  for (const url of urls) {
    const params = findTrackingParams(url);
    if (params.length > 0) {
      errors.push(`${location}: tracking or affiliate query parameter(s) ${params.join(', ')} not allowed`);
    }
  }
};

const checkDangerousMarkup = (text: string, location: string, errors: string[]): void => {
  for (const match of text.matchAll(DANGEROUS_TAGS)) {
    errors.push(`${location}: dangerous HTML tag <${match[1]?.toLowerCase()}> is not allowed`);
  }
  for (const match of text.matchAll(EVENT_HANDLER)) {
    errors.push(`${location}: event handler attribute ${match[1]?.toLowerCase()} is not allowed`);
  }
  for (const match of text.matchAll(UNSAFE_ATTRIBUTE_SCHEME)) {
    errors.push(`${location}: unsafe URL scheme in ${match[1]?.toLowerCase()} is not allowed`);
  }
  for (const match of text.matchAll(UNSAFE_MARKDOWN_SCHEME)) {
    errors.push(`${location}: unsafe Markdown URL scheme ${match[1]?.toLowerCase()} is not allowed`);
  }
  if (/dangerouslySetInnerHTML|set:html\s*=/i.test(text)) {
    errors.push(`${location}: raw HTML injection prop is not allowed`);
  }
  if (/\beval\s*\(|\bnew\s+Function\s*\(/.test(text)) {
    errors.push(`${location}: executable JavaScript expression is not allowed`);
  }
  checkLinkTracking(text, location, errors);
};

export const validateMdxSource = (filePath: string, content: string): string[] => {
  const errors: string[] = [];
  const { block, body } = extractFrontmatter(content);

  if (!block) {
    errors.push(`${filePath}: frontmatter is required and must contain only safe fields`);
  } else {
    const lines = block.split(/\r?\n/);
    for (let index = 0; index < lines.length; index += 1) {
      const keyMatch = /^([A-Za-z][A-Za-z0-9_-]*):(.*)$/.exec(lines[index] ?? '');
      if (!keyMatch) continue;
      const key = keyMatch[1] ?? '';
      if (!ALLOWED_FRONTMATTER_KEYS.has(key)) {
        errors.push(`${filePath}: frontmatter field "${key}" is not allowlisted`);
        continue;
      }
      if (key !== 'head' && key !== 'banner') continue;

      const section: string[] = [keyMatch[2] ?? ''];
      let next = index + 1;
      while (next < lines.length && !/^[A-Za-z][A-Za-z0-9_-]*:/.test(lines[next] ?? '')) {
        section.push(lines[next] ?? '');
        next += 1;
      }
      const sectionText = section.join('\n');
      const fieldLocation = `${filePath}: frontmatter.${key}`;
      checkDangerousMarkup(sectionText, fieldLocation, errors);
      if (key === 'head') {
        if (HEAD_FORBIDDEN_DECLARATION.test(sectionText)) {
          errors.push(`${fieldLocation}: head tag declaration is not allowed`);
        }
        for (const tagMatch of sectionText.matchAll(/\btag\s*:\s*['"]?([A-Za-z][A-Za-z0-9-]*)/g)) {
          const tag = (tagMatch[1] ?? '').toLowerCase();
          if (!HEAD_ALLOWED_TAGS.has(tag)) {
            errors.push(`${fieldLocation}: head tag "${tag}" is not allowlisted`);
          }
        }
      }
      index = next - 1;
    }
  }

  const cleanBody = stripCode(body);
  checkDangerousMarkup(cleanBody, `${filePath}: body`, errors);
  return errors;
};

const walkMdx = (root: string, dir: string, results: string[]): void => {
  for (const entry of readdirSync(join(root, dir))) {
    const rel = join(dir, entry).replace(/\\/g, '/');
    const full = join(root, rel);
    if (statSync(full).isDirectory()) walkMdx(root, rel, results);
    else if (rel.endsWith('.mdx')) results.push(rel);
  }
};

export const validateMdxSources = (root = DEFAULT_ROOT): string[] => {
  const errors: string[] = [];
  const files: string[] = [];
  walkMdx(root, 'src/content/docs', files);
  for (const file of files.sort()) {
    const content = readFileSync(join(root, file), 'utf8');
    errors.push(...validateMdxSource(file, content));
  }
  return errors;
};

export const validateTrackingInDataUrls = (
  entries: ReadonlyArray<{ label: string; url: string | null }>
): string[] => {
  const errors: string[] = [];
  for (const entry of entries) {
    if (!entry.url) continue;
    const params = findTrackingParams(entry.url);
    if (params.length > 0) {
      errors.push(`${entry.label}: tracking or affiliate query parameter(s) ${params.join(', ')} not allowed`);
    }
  }
  return errors;
};

export const relativeTo = (root: string, file: string): string => relative(root, file).replace(/\\/g, '/');
