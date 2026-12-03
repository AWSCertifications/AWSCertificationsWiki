# Broken-link audit — 2026-12-03

Scope: the built site at `https://awscertifications.github.io/AWSCertificationsWiki/` (local static build served under the same base), the 30 legacy redirect pages, the 404 page, the 90 Markdown endpoints, `llms.txt`, `rss.xml`, `sitemap-index.xml` and every external URL in `src/content/docs/**/*.mdx` and `README.md`.

Tools: Node 24.23.0, Playwright 1.65.2 with Chromium 1243, Lychee 0.24.2, axe-core 4.10.2. External checks used the repository `.lychee.toml` and `.lycheeignore`; no broad AWS ignore was added.

## Result summary

| Check | Result |
| --- | --- |
| Built HTML files crawled | 108 |
| Broken internal links | 0 |
| Root-relative base leaks | 0 |
| Missing local assets referenced from HTML/CSS | 0 |
| Manifest routes present | 32 / 32 |
| Legacy redirect targets present | 30 / 30 |
| Markdown endpoints returning 200 `text/markdown` | 90 / 90 |
| Links inside Markdown, llms and RSS files | 794 / 794 resolve |
| External URLs checked by Lychee | 294 successful, 0 errors, 0 timeouts (two TutorialsDojo portal-root 404s were repaired) |
| Lychee redirects | 12 |
| Lychee exclusions | 321 (bot-protected hosts and file-local links) |
| Reddit spot check with browser user agent | 44 / 44 returned 200 |
| Udemy / MoreThanCertified browser-UA check | 25 URLs | 23 returned 200; one Udemy URL returned 403 to curl but loaded 200 in Chrome; MoreThanCertified returned 403 in Chrome too | Access-protected/rate-limited, not deleted. |
| Discord and GitHub | 200 |
| axe WCAG 2.1 A/AA violations | 0 on 77 content routes (390 light, 1440 dark) |

## Internal links

The crawler parsed every `href` and `src` in `dist/**/*.html`, resolved each `/AWSCertificationsWiki/...` path against the built output, and checked local anchors against the target page IDs.

- 0 missing pages, assets or fragments.
- 0 links beginning with `/` that bypass the GitHub Pages base.
- All 32 entries in `migration-manifest.json` exist. The 30 redirect pages point to existing targets.
- Breadcrumb, header, sidebar, footer, catalogue card, certification, voucher, pathway and archive links are included in the crawl.
- `/404.html` now contains its own H1 and `_top` skip target; the previous `#_top` fragment failure is fixed.

Markdown endpoints were fetched from the local server: 90/90 returned 200 with `text/markdown`. Absolute links inside `.md`, `llms.txt`, `rss.xml` and `sitemap` files were resolved against the built output: 794/794 exist.

## Repaired 404s

Two generic TutorialsDojo portal-root links returned 404 during the final pass. Both were replaced with a verified 200 destination, without changing the recommendation.

| Old URL | Verified replacement | Where |
| --- | --- | --- |
| `https://portal.tutorialsdojo.com/` | `https://portal.tutorialsdojo.com/courses/aws-certified-devops-engineer-professional-practice-exams/` (DOP-C02, 200) | DevOps Engineer - Professional page |
| `https://portal.tutorialsdojo.com/` | `https://tutorialsdojo.com/` (provider home, 200) | Archived SAP-C02 page; the current SAP course is not a like-for-like replacement for the archived exam |

## Repaired redirects

These were verified by following the redirect to a stable final URL and checking the final response before editing the source.

| Old URL | Verified replacement | Where |
| --- | --- | --- |
| `portal.tutorialsdojo.com/courses/aws-certified-ai-practitioner-practice-exams-aif-c01-2024/` | `.../aws-certified-ai-practitioner-aif-c01-practice-exams/` | AIF-C01 page |
| `portal.tutorialsdojo.com/courses/aws-certified-generative-ai-developer-professional-practice-exams-aip-c01-2025/` | `.../aws-certified-generative-ai-developer-professional-aip-c01-practice-exams/` | AIP-C01 page |
| `portal.tutorialsdojo.com/product/free-aws-certified-generative-ai-developer-professional-practice-exams-sampler/` | `.../free-aws-certified-generative-ai-developer-professional-practice-exams-aip-c01-sampler/` | AIP-C01 page |
| `aws.amazon.com/awstv/watch/ddf9d60cbf2/` | `aws.amazon.com/video/watch/ddf9d60cbf2/` | SCS-C03 and SCS-C02 pages |
| `aws.amazon.com/blogs/security` | `aws.amazon.com/blogs/security/` | SCS-C03 and SCS-C02 pages |
| `aws.amazon.com/migration-hub/` | `aws.amazon.com/transform/` | SAP-C03 and SAP-C02 pages |
| `digitalcloud.training/.../aws-sysops-administrator-associate/` | `digitalcloud.training/.../aws-cloudops-engineer-associate/` | SOA-C03 page |
| `http://exampro.co` | `https://www.exampro.co/` | SAA-C03, free-learning, practice-exams, labs |
| `engineer.kodekloud.com/curriculum` | `engineer.kodekloud.com/` | Labs |
| `workshops.aws/` | `builder.aws.com/build/workshops` | Labs, free-learning |
| `www.amazon.jobs/content/en/career-programs/military` | `atoz.amazon/en-us/jobs/career-programs/military` | Military programs |
| `www.amazon.jobs/content/en/teams/amazon-web-services/technical-apprenticeships` | `atoz.amazon/en-us/jobs/teams/amazon-web-services/technical-apprenticeships` | Military programs |
| `amazon.jobs/content/en/career-programs/rekindle` | `atoz.amazon/en-us/jobs/career-programs/rekindle` | Women programs |
| `explore.skillbuilder.aws/.../elearning/18603/...` | `skillbuilder.aws/category/exam-prep/data-engineer-associate` | DEA-C01 page |
| `explore.skillbuilder.aws/learn/courses/14050/...` | `skillbuilder.aws/learn/E4W52ZKK6P/...` | CLF-C02 page |

## Remaining redirects (retained, documented)

These are not broken. They either change the exam version or land on a sign-in/search page where no verified direct replacement exists.

| URL | Redirect behaviour | Classification | Action |
| --- | --- | --- | --- |
| TutorialsDojo MLA-C01 practice exams (`...mla-c01-2024/`) | 301 chain to the MLA-C02 practice-exam product | Different exam version | Retained on the MLA-C01 archive page; replacing it would misrepresent the archived exam. Documented here and in the audit. |
| 5 old `explore.skillbuilder.aws` DEA-C01 deep links | 302 to `skillbuilder.aws/search?searchText=...` | Deep link retired; search fallback | Retained. No verified direct course URL was available. The page already labels the material as potentially reusable, not verified. |
| 5 old `explore.skillbuilder.aws` CLF-C02 deep links | 302 to `skillbuilder.aws/search?searchText=...` | Deep link retired; search fallback | Retained. No verified direct course URL was available. The free-learning page explains that old Skill Builder links may redirect to search. |
| `shell.cloud.google.com/` | 302 to Google sign-in | Expected authentication redirect | Retained; the resource requires a Google account. |

## Excluded external hosts

The repository policy excludes these hosts because they block automated clients. They were spot-checked separately where possible.

| Host | Links | Observed result | Classification |
| --- | --- | --- | --- |
| `reddit.com` | 42 unique URLs | 44/44 checks returned 200 with a browser user agent | Healthy; excluded only because Lychee's default client is blocked. |
| `udemy.com` | 23 URLs | Browser-UA checks returned 200 for 22–23; one URL returned 403 to curl but loaded 200 in Chrome. Lychee's default client is blocked. | Access-protected/rate-limited, not deleted. |
| `morethancertified.com` | 1 URL | 403 Forbidden in Chrome as well as curl | Site-wide access block; not verified deleted. Retained. |
| `credly.com` | 1 URL | 200 | Healthy. |
| `docs.aws.amazon.com/aws-certification/` exact root | 1 URL | 403 to automated clients; serves the page in a browser | Scoped exemption only; other AWS documentation links remain checked. |

No broad AWS-owned domain is excluded. The only AWS exemption is the exact certification documentation root documented in `.lycheeignore`.

## Commands run

```bash
pnpm install --frozen-lockfile
pnpm validate
pnpm check
pnpm test:paths
pnpm test:bookmarks
pnpm build
lychee --config .lychee.toml --no-progress src/content/docs README.md
node internal-links.js        # built HTML crawl
node md-links.js              # Markdown/llms/RSS crawl
node md-endpoints.js          # 90 Markdown endpoint status checks
```

## Status

All local routes, assets, breadcrumbs, navigation links, Markdown endpoints and the 32 manifest routes resolve. The only external failures are the documented 403 access-protection responses and the retained redirects above; no confirmed deleted link and no unknown response was found, and none is silently removed.
