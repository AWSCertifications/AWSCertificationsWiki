# v2 Release Verification

Status: local release gate passed on 2026-12-04. Deployment is performed only
after the release pull request is merged to `main`; a local pass is not proof of
deployment.

- Repository: `AWSCertifications/AWSCertificationsWiki`
- Branch: `v2-astro-starlight`
- Production URL: <https://awscertifications.github.io/AWSCertificationsWiki/>
- Stack: Astro 7.4.14, Starlight 0.43.2, Node 24, pnpm 10.34.9

## Local gate

Run under Node.js 24.23.0 and pnpm 10.34.9:

```bash
pnpm install --frozen-lockfile
pnpm validate
pnpm check
pnpm test:paths
pnpm test:bookmarks
pnpm build
```

| Command | Result |
| --- | --- |
| `pnpm install --frozen-lockfile` | Passed; lockfile current |
| `pnpm validate` | Passed; 13 current exams, 6 retired/transition records, 5 vouchers, 8 changelog entries, 59 evidence sources |
| `pnpm check` | Passed; 39 files, 0 errors, 0 warnings, 0 hints |
| `pnpm test:paths` | Passed; 11 assertions |
| `pnpm test:bookmarks` | Passed; 71 assertions |
| `pnpm build` | Passed; 30 redirects generated, 78 pages built, Pagefind indexed 108 HTML files, sitemap created |
| `pnpm exec tsx scripts/validate-catalog.ts --self-test` | Passed; 14 assertions |

## Build and content checks

- 77 public pages in the sitemap, all using the `/AWSCertificationsWiki` base path.
- 32 legacy routes accounted for: 30 redirect stubs plus `/` and `/404.html`.
- All 30 redirect stubs have a base-prefixed target, `noindex`, and an existing
  target page; all 30 were followed successfully in a browser.
- `/404.html` and unknown paths return the custom not-found page with `noindex`.
- `/rss.xml` parses as XML and contains 8 verified changelog items.
- `/llms.txt`, `/robots.txt`, `/sitemap-index.xml` and `/sitemap-0.xml` return
  HTTP 200 from the production build preview.
- Markdown endpoints return `text/markdown`, including:
  - `/index.md`
  - `/certs/associate/developer-associate.md`
  - `/certs/associate/dva-c03.md`
  - `/certs/professional/sap-c03.md`
  - `/pathways/cloud-engineer.md`
  - `/prepare/study-strategy.md`
- Search (Pagefind), catalogue search/filter/sort, home directory expand/filter,
  bookmarks (save, drawer, remove), breadcrumbs, Discord link, voucher tables,
  light/dark theme and the mobile menu were exercised in a real browser.
- No unexpected console errors were observed on the home, catalogue, DVA-C03,
  vouchers, community, updates, guide and study-strategy pages.
- No horizontal overflow at 390 px width.
- Curated release screenshots are in `sources/release-evidence/`.

## Deployment prerequisites

- [ ] Release pull request merged to `main`.
- [ ] GitHub Pages source is set to **GitHub Actions**.
- [ ] The `github-pages` environment permits deployment from `main`.
- [ ] The deploy workflow's build and deploy jobs both succeed.
- [ ] Production smoke checks pass after deployment.

The workflow builds and deploys only from `refs/heads/main`. Pull requests do not
deploy. Do not change repository settings, secrets or branch protection to make
a deployment pass.
