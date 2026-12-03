import type { APIRoute } from 'astro';
import { renderLlmsTxt, type MarkdownExportContext } from '../lib/markdown-export';

export const prerender = true;

export const GET: APIRoute = async ({ site }) => {
  const context: MarkdownExportContext = {
    origin: (site ?? new URL('https://awscertifications.github.io')).origin,
    base: import.meta.env['BASE_URL'],
  };

  return new Response(renderLlmsTxt(context), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
