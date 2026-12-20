import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { getVerifiedChangelog, type ChangelogEntry } from '../data/changelog';
import { getExamByCode } from '../data/exams';
import { getExamRoute } from '../lib/exam-links';
import { withBase } from '../lib/paths';

export const prerender = true;

const entryLink = (entry: ChangelogEntry, origin: string, base: string): string => {
  const examCode = `${entry.title} ${entry.summary}`.match(/[A-Z]{2,4}-C\d{2}/)?.[0];
  const exam = examCode ? getExamByCode(examCode) : undefined;
  const path =
    exam !== undefined
      ? getExamRoute(exam)
      : entry.category === 'voucher'
        ? '/vouchers/'
        : entry.category === 'retirement'
          ? '/certs/archive/'
          : '/certs/';
  return new URL(withBase(path, base), origin).href;
};

export const GET: APIRoute = async ({ site }) => {
  const origin = (site ?? new URL('https://awscertifications.github.io')).origin;
  const base = import.meta.env['BASE_URL'];
  const feedUrl = new URL(withBase('/rss.xml', base), origin).href;
  const homeUrl = new URL(withBase('/', base), origin).href;
  const items = getVerifiedChangelog().filter((entry) => entry.category !== 'community').map((entry) => ({
    title: entry.title,
    link: entryLink(entry, origin, base),
    pubDate: new Date(`${entry.date}T00:00:00Z`),
    description: [
      entry.summary,
      ...entry.evidence
        .filter((source) => source.url !== null && /^https?:\/\//i.test(source.url))
        .map((source) => `${source.title}: ${source.url}`),
    ].join('\n\n'),
    categories: [entry.category],
  }));

  return rss({
    title: 'AWS Certifications Wiki - verified changes',
    description:
      'Dated certification, exam-guide, retirement and voucher changes confirmed against official AWS or Pearson VUE sources.',
    site: homeUrl,
    items,
    xmlns: { atom: 'http://www.w3.org/2005/Atom' },
    customData: `<language>en</language><atom:link href="${feedUrl}" rel="self" type="application/rss+xml"/>`,
  });
};
