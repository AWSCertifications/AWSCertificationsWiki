# AWS Certifications Wiki

**An independent, community-maintained resource for AWS certification candidates.**

[![Deploy](https://github.com/AWSCertifications/AWSCertificationsWiki/actions/workflows/deploy.yml/badge.svg)](https://github.com/AWSCertifications/AWSCertificationsWiki/actions/workflows/deploy.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/Node.js-24-339933?logo=node.js&logoColor=white)](https://nodejs.org/)

**[Visit the Wiki](https://awscertifications.github.io/AWSCertificationsWiki/)** | **[Report an Issue](https://github.com/AWSCertifications/AWSCertificationsWiki/issues)** | **[Contribute](https://github.com/AWSCertifications/AWSCertificationsWiki/blob/main/src/content/docs/community/contributing.mdx)**

## About

AWS Certifications Wiki brings certification information, preparation resources, learning pathways, vouchers, and community knowledge together in one searchable platform.

Built for the [r/AWSCertifications](https://www.reddit.com/r/AWSCertifications/) community, the project aims to make AWS certification information accessible, accurate, and easier to navigate.

## Explore the Wiki

| Section | Description |
| --- | --- |
| [Certifications](https://awscertifications.github.io/AWSCertificationsWiki/certs/) | Exam codes, certification levels, requirements, and official guides. |
| [Exam Guide](https://awscertifications.github.io/AWSCertificationsWiki/guide/) | Registration, scheduling, retakes, and exam policies. |
| [Learning Pathways](https://awscertifications.github.io/AWSCertificationsWiki/pathways/) | Certification recommendations by technical role. |
| [Vouchers](https://awscertifications.github.io/AWSCertificationsWiki/vouchers/) | Discounts, eligibility, and certification benefits. |
| [Preparation](https://awscertifications.github.io/AWSCertificationsWiki/prepare/) | Study strategies, practice exams, and learning resources. |
| [Hands-on Labs](https://awscertifications.github.io/AWSCertificationsWiki/labs/) | AWS labs, projects, and sandboxes. |
| [AWS Programmes](https://awscertifications.github.io/AWSCertificationsWiki/programs/) | Student, community, and other AWS programmes. |
| [Community](https://awscertifications.github.io/AWSCertificationsWiki/community/) | Guidelines, resources, and contribution process. |
| [Archive](https://awscertifications.github.io/AWSCertificationsWiki/archive/) | Retired exams, expired vouchers, and discontinued programmes. |
| [Updates](https://awscertifications.github.io/AWSCertificationsWiki/updates/) | Verified documentation changes. |

## Technology

- Astro 7 and Starlight
- TypeScript
- pnpm
- Pagefind
- GitHub Actions
- GitHub Pages

## Local Development

**Requirements:** Node.js 24, pnpm 10.34.9, and Git.

```bash
git clone https://github.com/AWSCertifications/AWSCertificationsWiki.git
cd AWSCertificationsWiki

corepack enable
pnpm install --frozen-lockfile
pnpm dev
```

Open `http://localhost:4321/AWSCertificationsWiki/`.

### Validation

Run the following commands before submitting changes:

```bash
pnpm validate
pnpm check
pnpm test:paths
pnpm test:bookmarks
pnpm build
pnpm test:search
```

See `package.json` for all available scripts.

### Search

Production search uses Starlight's built-in Pagefind integration. `pnpm build` generates the `dist/pagefind` index; `pnpm dev` does not generate the production search index.

- Curated exam codes, names and page aliases live in `src/data/search-aliases.ts`. Alias terms use the normal Pagefind body weight (`1.0`) so official page titles remain authoritative.
- `src/components/SearchAliases.astro` renders the visible "Also known as" terms and a very small set of visually hidden, `aria-hidden` common misspelling corrections for specific routes.
- Repeated card badges, tab counts, review labels and source-disclosure labels use `data-pagefind-ignore` so listing metadata remains indexed without interface noise.
- Run `pnpm test:search` after `pnpm build` to check the generated production index against exact exam codes, historical pages, guide topics, vouchers and provider aliases. Test the UI against `pnpm preview` under the `/AWSCertificationsWiki/` base path.

## Editorial independence

AWS Certifications Wiki is an independent, community-maintained project. It is not affiliated with, sponsored by or endorsed by Amazon Web Services or any listed training provider. We do not accept payment for placement and do not earn affiliate or referral commissions. Resource listings are informational, not endorsements or guarantees. See the [full Editorial Independence policy](https://awscertifications.github.io/AWSCertificationsWiki/community/contributing/#editorial-independence).

## Contributing

Contributions involving documentation corrections, official source references, broken links, accessibility, technical improvements and study-resource suggestions are welcome.

- **Anyone may propose a study resource or listing change through a public Pull Request.** Use the [Resource Proposal template](https://github.com/AWSCertifications/AWSCertificationsWiki/compare?quick_pull=1&template=resource-proposal.md) and add a structured record under [`sources/resource-proposals/`](sources/resource-proposals/README.md). Proposals do not edit live resource data directly.
- A Council of Testers member posts a public **Accepted**, **Rejected** or **Deferred** decision with a rationale. Accepted proposals need a separate implementation PR prepared by an active, unconflicted Council member and reviewed by a different, unconflicted Council member. Council members must not promote their own resources or affiliated providers and must recuse from conflicts.
- **The Council decision section is for an unconflicted Council reviewer only.** The proposal author must not complete it, and the author's own statements never count as the Council decision. A conflicted Council member recuses; another unconflicted Council member takes over. Inspect past discussions through the [public Resource Proposal PR search](https://github.com/AWSCertifications/AWSCertificationsWiki/pulls?q=is%3Apr+%22%5BResource+Proposal%5D%22).
- General issues and focused PRs use the templates in [`.github/ISSUE_TEMPLATE/`](.github/ISSUE_TEMPLATE/) and [`.github/PULL_REQUEST_TEMPLATE/`](.github/PULL_REQUEST_TEMPLATE/). Complete the relevant checks in [CONTRIBUTOR_QA_CHECKLIST.md](CONTRIBUTOR_QA_CHECKLIST.md).
- Run `pnpm validate`, `pnpm check`, `pnpm test:paths`, `pnpm test:bookmarks`, `pnpm build` and `pnpm test:search` as applicable under Node 24.

See the [Contribution Guide](https://awscertifications.github.io/AWSCertificationsWiki/community/contributing/) and [CONTRIBUTING.md](CONTRIBUTING.md) for the full workflow, evidence rules, Council governance and templates. Complete the relevant sections of [CONTRIBUTOR_QA_CHECKLIST.md](CONTRIBUTOR_QA_CHECKLIST.md) before opening a pull request.

## Verification Policy

The wiki distinguishes official AWS information from community experiences and third-party resources. Important factual claims should have supporting sources. Unverified or conflicting information is not presented as established fact.

## Disclaimer

AWS Certifications Wiki is an independent community project. It is not affiliated with, endorsed by or sponsored by Amazon Web Services or any listed training provider. We do not accept paid placements or earn affiliate commissions. Resource listings are informational, not endorsements or guarantees. Always confirm exam requirements, pricing, eligibility, and voucher conditions through official sources.

## License

Released under the [MIT License](LICENSE).

**Enforcement status (checked 2026-12-19):** the public-proposal, public Council decision and separate two-reviewer implementation rules above are the intended editorial policy. GitHub branch protection, required reviewers and automated Council enforcement are not yet configured on repository `main`, and no Council roster or approval history is invented here. Until the owner enables those controls, treat the process as a required policy goal rather than a technically guaranteed review; past merged changes should not be assumed to have completed independent Council review.
