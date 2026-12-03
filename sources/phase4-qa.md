# Phase 4 QA Report — AWSCertificationsWiki v2

- Date: 2026-12-02
- Branch: `v2-astro-starlight`
- Repository: `repository root`
- Runtime: Node `v24.23.0`, pnpm `10.34.9`
- Base path: `/AWSCertificationsWiki`
- Verdict: **local release gate passes; one content blocker remains** — five broken relative links in `src/content/docs/guide/` return 404. No commit, push, merge, deployment or Reddit publication was performed.

## 1. Complete gate

Commands were run in order with Node 24 first on `PATH`.

| Command | Result |
| --- | --- |
| `pnpm install --frozen-lockfile` | Passed. Lockfile up to date, already up to date, done in 2.4 s. Warning only: pnpm ignored the `esbuild@0.28.2` build script. |
| `pnpm validate` | Passed: `validate: OK — 13 candidate exams, 6 retired/transition records, 5 vouchers (2 active, 1 redemption-open, 2 expired/closed), 8 changelog entries, 59 evidence sources` |
| `pnpm check` | Passed: 33 files, 0 errors, 0 warnings, 0 hints |
| `pnpm test:paths` | Passed: `withBase tests passed (11 assertions)` |
| `pnpm test:bookmarks` | Passed: `bookmark tests passed (71 assertions)` |
| `pnpm build` | Passed: 30 redirect pages generated, 77 pages built, Pagefind indexed 107 HTML files, sitemap index created |

Final build output: `77 page(s) built in 16.73s`, `Complete!`.

## 2. Built output (`dist/`)

Verified with a Node inspection script against the fresh build, plus direct requests to the preview server.

| Check | Result |
| --- | --- |
| Legacy routes | 32 accounted for: 30 redirects plus `/` and `/404.html` |
| Redirect stubs | 30 present in `dist`; each has a base-prefixed `meta refresh`, `noindex`, canonical URL and an existing target page |
| Sitemap | 76 URLs, all absolute `https://awscertifications.github.io/AWSCertificationsWiki/...`; no redirects, `/404`, `.md`, RSS, `llms.txt` or search assets |
| `robots.txt` | Present; `Allow: /`; sitemap points to the base-prefixed `sitemap-index.xml` |
| `404.html` | Present with `<meta name="robots" content="noindex">`; custom page links home |
| Canonical/metadata | Checked every non-redirect HTML page (106 files including redirects): canonical, description, `og:title`, `og:description` and `twitter:card` all correct; 0 issues |
| Base-prefixed assets | `_astro` CSS/JS, Pagefind and `favicon.svg` all use `/AWSCertificationsWiki/...` |
| Breadcrumbs | Breadcrumb nav on every nested content page, base-prefixed links, current-page marker, `BreadcrumbList` JSON-LD |
| `llms.txt` | 14,335 bytes; identity, structure, catalogue, levels, pathways, vouchers, preparation, hands-on, community, updates, Markdown endpoints, archive and evidence sections; absolute base-prefixed links |
| `rss.xml` | 8,697 bytes; valid XML, 8 items, base-prefixed links and dates |
| `dva-c03.md` | 8,212 bytes; heading, no imports/JSX, absolute links |
| `sap-c03.md` | 8,388 bytes; heading, no imports/JSX, absolute links |
| `cloud-engineer.md` | 9,184 bytes; heading, no imports/JSX, absolute links |
| `study-strategy.md` | 8,897 bytes; heading, no imports/JSX, absolute links |

Breadcrumb samples:

- `/certs/associate/developer-associate/`: Home → Certifications → Associate certifications → AWS Certified Developer - Associate
- `/certs/professional/solutions-architect-professional/`: Home → Certifications → Professional certifications → AWS Certified Solutions Architect - Professional
- `/pathways/cloud-engineer/`: Home → Learning pathways → Cloud engineer pathway
- `/prepare/study-strategy/`: Home → Preparation → Study strategy
- `/community/resources/`: Home → Community → Community resources
- `/vouchers/active/`: Home → Vouchers & exam discounts → Active vouchers & discounts

## 3. Browser QA

The built site was served with `pnpm preview --port 4322` at `http://localhost:4322/AWSCertificationsWiki/` and driven with Playwright using installed Chrome at 1440×900 and 390×844.

Summary: **131 checks, 130 passed, 1 failed.** The single failure is the internal-link crawl described below. Console, page-error and network checks were clean.

### Pages and navigation

- Home page: HTTP 200 at the base path; title and hero render; no base-path leaks.
- All 76 sitemap pages: HTTP 200, no missing base paths in attributes or loaded resources.
- All 30 legacy routes: redirected to their expected target in the browser; no failures.
- Unknown path: HTTP 404, custom `Page not found` page, `noindex`.
- Favicon: `/AWSCertificationsWiki/favicon.svg`, HTTP 200.
- Catalogue: 13 records initially; search for `solutions architect` shows 2; no-match search shows the empty state; clear restores 13.
- Tier filters: Business 1, Foundational 2, Associate 5, Professional 3, Specialty 2; each sets `aria-pressed="true"` and resets cleanly.
- Pagefind site search: dialog opens and returns 40 result links for `Solutions Architect`.
- Bookmarks: save button sets `aria-pressed="true"`; drawer opens with one saved item; Escape closes it.
- Mobile navigation at 390 px: menu button visible; popover sidebar opens at 390×788 and closes cleanly; no horizontal overflow on the catalogue.
- Light/dark: `data-theme` is `light`/`dark`; body background differs (`rgb(255,255,255)` vs `rgb(11,18,32)`).

### Console, errors and network

- No unexpected internal console errors.
- No uncaught page errors on the site.
- No failed internal requests after excluding `net::ERR_ABORTED` caused by meta-refresh navigation.
- No unexpected internal HTTP 4xx/5xx responses; the only 404 was the deliberate unknown-path test.
- The `certs` page embeds links to AWS documentation; external AWS telemetry errors are not site errors and were excluded by URL origin.

### Broken internal links found

These are real 404s in the generated site. They are outside the file-edit scope of this QA pass and must be fixed before merge:

| Source | Current link | Resolves to | Target |
| --- | --- | --- | --- |
| `src/content/docs/guide/getting-started.mdx:50` | `exam-rescheduling/` | `/guide/getting-started/exam-rescheduling/` (404) | `/guide/exam-rescheduling/` |
| `src/content/docs/guide/getting-started.mdx:72` | `exam-experience/` | `/guide/getting-started/exam-experience/` (404) | `/guide/exam-experience/` |
| `src/content/docs/guide/exam-experience.mdx:54` | `exam-benefits/` | `/guide/exam-experience/exam-benefits/` (404) | `/guide/exam-benefits/` |
| `src/content/docs/guide/exam-experience.mdx:59` | `exam-retakes/` | `/guide/exam-experience/exam-retakes/` (404) | `/guide/exam-retakes/` |
| `src/content/docs/guide/exam-retakes.mdx:41` | `exam-benefits/` | `/guide/exam-retakes/exam-benefits/` (404) | `/guide/exam-benefits/` |

The crawl checked 81 unique internal links across all 76 sitemap pages. These five were the only failures.

## 4. Link checking

Lychee **0.24.2** was run from a temporary portable Windows binary; nothing was added to the repository.

Command:

```bash
lychee --config .lychee.toml --no-progress --format markdown --output <temp>/lychee-report.md 'src/content/docs/**/*.mdx' README.md
```

### Initial run — 2 errors

| Link | Result | Location |
| --- | --- | --- |
| `https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-on-aws/` | 404 | `src/content/docs/certs/foundational/ai-practitioner.mdx:68` |
| `https://docs.aws.amazon.com/aws-certification/` | 403 | `src/content/docs/community/resources.mdx:15` |

Initial totals: 613 links, 317 unique, 292 successful, 0 timeouts, 28 redirected, 319 excluded, **2 errors**.

### Fixes

1. **Generative AI Lens (real broken link).** Replaced the dead `generative-ai-on-aws/` URL with the verified official page <https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/>. Direct request returns HTTP 200 and the page title is `Generative AI Lens`. Only the URL changed; surrounding explanatory text is preserved.
2. **AWS Certification docs root (bot-protected, not broken).** <https://docs.aws.amazon.com/aws-certification/> is the official AWS Certification documentation root. It returns 403 to Lychee, curl and Playwright in both headless and headed modes, but it is not a 404. The visible link was not changed. `.lycheeignore` now contains one exact-root exemption:

   ```text
   ^https?://docs[.]aws[.]amazon[.]com/aws-certification/?$
   ```

   `.lychee.toml` documents why it exists. No other AWS documentation URL is excluded, and the README's broad AWS-checking policy is otherwise intact.

### Final run

613 total, 317 unique, **293 successful**, 0 timeouts, 29 redirected, 320 excluded, **0 errors**, exit code 0.

Lychee's redirect hint about 29 redirected URLs is informational; no links were reported broken.

## 5. Repository hygiene

| Check | Result |
| --- | --- |
| Secrets | No AWS access keys, private keys, GitHub/Slack tokens or credential files found |
| Raw Reddit JSON | None in `src/`, `public/` or `dist/`; only attributed Reddit links and paraphrased summaries |
| Root-relative `/certs/...` leaks | None in MDX; no literal root-relative `href="/..."` or `src="/..."` in components/pages |
| TODO/FIXME/TBD placeholders | None in public source. `placeholder` matches are legitimate form attributes and issue-template examples |
| `_legacy_docs/` | Present, 63 files |
| Reddit extractions | 26 `.md` files plus `README.md` |
| Manifests | `migration-manifest.json` (19,533 bytes), `sources/reddit-source-manifest.json` (254,243 bytes), `sources/official-verification-ledger.json` (97,997 bytes) all present |
| `sources/reddit-raw/` | Directory preserved but empty; no raw JSON dumps are shipped |

## 6. Screenshots

Fresh browser captures at the Phase 3 dimensions, overwriting the Phase 4 files:

- `sources/phase4-screenshots/desktop-light.png` — 1440×900, 75,383 bytes
- `sources/phase4-screenshots/desktop-dark.png` — 1440×900, 76,132 bytes
- `sources/phase4-screenshots/mobile-light.png` — 390×844, 46,044 bytes
- `sources/phase4-screenshots/mobile-dark.png` — 390×844, 46,577 bytes

All four show the rendered home page in the expected theme. The preview server was stopped after QA (`astro preview stop`, PID 38164).

## 7. Files changed by this QA pass

- `src/content/docs/certs/foundational/ai-practitioner.mdx` — one URL replaced with the verified official Generative AI Lens URL
- `.lycheeignore` — exact-root AWS Certification documentation exemption, documented
- `.lychee.toml` — comment updated to describe the narrow exemption accurately
- `sources/phase4-screenshots/*.png` — four fresh screenshots
- `RELEASE_CHECKLIST.md` — release checklist (new)
- `sources/phase4-qa.md` — this report (new)

No data, components, other page content, workflows, README, `_legacy_docs/`, extraction files or manifests were edited.

## 8. Remaining issues and limitations

1. **Blocker:** five broken relative links in `src/content/docs/guide/` listed in section 3. Fixing them requires changing page content, which this QA pass was not authorized to do.
2. Deployment was not performed, so no production URL, DNS, Pages environment, cache or CDN behaviour was verified live. The release checklist covers post-deploy smoke checks.
3. The AWS Certification documentation root cannot be checked automatically because AWS returns 403 to all automated clients tested. The path-scoped exemption needs periodic review; remove it if AWS stops blocking.
4. The local preview did not exercise the actual GitHub Actions artifact upload or Pages deployment steps. CI must reproduce the gate.
5. `pnpm install` reports an ignored `esbuild@0.28.2` build script. The build succeeds, so this is non-blocking, but it should be reviewed if esbuild behaviour changes.
6. The site has 76 sitemap pages plus the custom 404 (77 built pages). Any future page addition must update the sitemap/route expectations accordingly.
