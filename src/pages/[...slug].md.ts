import type { APIRoute, GetStaticPaths } from 'astro';
import { getCollection, getEntry } from 'astro:content';
import {
  getDocMarkdownRoute,
  getDocRoute,
  getExamMarkdownAliases,
  renderDocMarkdown,
  renderUpdatesMarkdown,
  type MarkdownExportContext,
} from '../lib/markdown-export';

export const prerender = true;

const stripSlashes = (value: string): string => value.replace(/^\/+|\/+$/g, '');

export const getStaticPaths: GetStaticPaths = async () => {
  const entries = await getCollection('docs', (entry) => entry.data.draft !== true);
  const seen = new Set<string>();
  const paths: Array<{ params: { slug: string }; props: { id: string } }> = [];

  const add = (slug: string, id: string) => {
    // Astro appends the `.md` file suffix from the route filename.
    const normalized = stripSlashes(slug).replace(/\.md$/, '');
    if (!normalized || seen.has(normalized)) return;
    seen.add(normalized);
    paths.push({ params: { slug: normalized }, props: { id } });
  };

  for (const entry of entries) {
    const route = getDocMarkdownRoute(entry.id);
    add(route, entry.id);
  }

  for (const alias of getExamMarkdownAliases()) {
    add(alias.route, alias.id);
  }

  return paths;
};

export const GET: APIRoute = async ({ props, site }) => {
  const entry = await getEntry('docs', props.id as string);
  if (!entry || entry.data.draft === true) {
    return new Response('Not found', { status: 404 });
  }

  const allEntries = await getCollection('docs', (item) => item.data.draft !== true);
  const context: MarkdownExportContext = {
    origin: (site ?? new URL('https://awscertifications.github.io')).origin,
    base: import.meta.env['BASE_URL'],
    routes: new Set(allEntries.map((item) => getDocRoute(item.id))),
  };

  const markdown = renderDocMarkdown(entry, context);
  const updates = props.id === 'updates' ? `\n\n${renderUpdatesMarkdown()}\n` : '';

  return new Response(`${markdown}${updates}`, {
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
    },
  });
};
