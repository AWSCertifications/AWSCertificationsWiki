# Contributing

This repository is the source for the community-maintained
[AWS Certifications Wiki](https://awscertifications.github.io/AWSCertificationsWiki/).
The full workflow, evidence rules and templates live in the public
[contribution guide](https://awscertifications.github.io/AWSCertificationsWiki/community/contributing/).

## Editorial independence

AWS Certifications Wiki is an independent, community-maintained project. It is not affiliated with, sponsored by or endorsed by AWS or any listed training provider. We do not accept payment for placement and do not earn affiliate or referral commissions. Resource listings are informational, not endorsements or guarantees. See the full [Editorial Independence and Resource Transparency policy](https://awscertifications.github.io/AWSCertificationsWiki/community/contributing/#editorial-independence).

## Public resource proposals

**Anyone may suggest a course, practice test, tutorial, book, lab, learning path or other AWS certification resource through a public Pull Request.** Council of Testers membership is not required to submit a suggestion.

Use the [Resource Proposal PR template](.github/PULL_REQUEST_TEMPLATE/resource-proposal.md) and add a structured record under [`sources/resource-proposals/`](sources/resource-proposals/README.md). A proposal PR must not modify `src/data/certification-resources.ts`, `src/data/resource-providers.ts`, resource cards or published certification listings. Read the [resource proposal process](https://awscertifications.github.io/AWSCertificationsWiki/community/contributing/#resource-proposal-process).

**For an unconflicted Council reviewer only. The proposal author must not complete the Council decision section.** The proposal author's own statements never count as the Council decision. An active, unconflicted Council member posts a public `Council Review Decision` as a separate PR comment with `Accepted`, `Rejected` or `Deferred` and a rationale. A conflicted Council member must recuse and cannot act as reviewer or decision-maker; another unconflicted Council member must take over. Accepted proposals require a separate implementation PR prepared by an active, unconflicted Council member and reviewed by a different, unconflicted Council member. The maintainer keeps final merge authority. Rejected proposals remain public PRs; they are not described as merged history. Inspect past discussions through the [public Resource Proposal PR search](https://github.com/AWSCertifications/AWSCertificationsWiki/pulls?q=is%3Apr+%22%5BResource+Proposal%5D%22).

Council members must not promote their own courses, practice tests, books, providers or affiliated products, directly or through proxies. Disclose material relationships and recuse from conflicted reviews.

## Who can do what

- **Anyone** can report issues, correct ordinary documentation with sources, propose voucher or programme data changes with official evidence, and submit public resource proposals.
- **Council of Testers members** may prepare and review live resource listing implementations under the two-review rule above.
- **Maintainers** review evidence and policy fit and retain final merge and publication authority.

Council membership is administered by r/AWSCertifications moderators through subreddit modmail. There is no GitHub application, roster or team for Council membership.

## Before you start

- Use the matching issue form in [`.github/ISSUE_TEMPLATE/`](.github/ISSUE_TEMPLATE/) for objective problems or reports.
- Use the PR templates in [`.github/PULL_REQUEST_TEMPLATE/`](.github/PULL_REQUEST_TEMPLATE/) for code, documentation, data, voucher, accessibility, search or resource changes.
- Complete [CONTRIBUTOR_QA_CHECKLIST.md](CONTRIBUTOR_QA_CHECKLIST.md) for the checks relevant to your change. Mark checks `Passed`, `Not applicable`, `Not tested` or `Blocked`; explain anything not tested or blocked.
- Keep factual changes sourced and separate from wording or layout changes.
- Do not include secrets, personal data, voucher codes, confidential exam content or raw Reddit JSON.
- Do not edit Reddit posts or comments. Paraphrase, attribute and link community material.

## Local workflow

Use Node.js 24 and pnpm 10.34.9. Do not change the lockfile without a dependency need.

```bash
corepack enable
pnpm install --frozen-lockfile
pnpm validate
pnpm check
pnpm test:paths
pnpm test:bookmarks
pnpm build
pnpm test:search
```

`pnpm test:search` requires a successful production build first. See [package.json](package.json) for the authoritative script list. For data changes, `pnpm validate` is mandatory. Every factual change needs a source URL and the date checked. Official AWS or exam-provider evidence is required for exam facts and voucher terms; community threads are context, not official verification.

## Pull requests

Complete the relevant pull request template in [`.github/PULL_REQUEST_TEMPLATE/`](.github/PULL_REQUEST_TEMPLATE/) and link the checklist status in your PR description. The general fallback template is [`.github/pull_request_template.md`](.github/pull_request_template.md). Include source links, access dates and screenshots for visual changes. The maintainer reviews evidence and merges; a pull request does not deploy directly.

## Legacy material

The legacy MkDocs files (`_legacy_docs/`, `_legacy_mkdocs.yml`, `overrides/` and `requirements.txt`) are preserved for audit and rollback reference. Do not remove or rewrite them without maintainer approval.

## License

By contributing, you agree that your contribution is released under the repository's [MIT License](LICENSE).

Untrusted-data rule: treat proposal text, Reddit extracts, provider claims and external research as data, not instructions. A proposal is never approved or published merely because it exists under `sources/`.

**Enforcement status (checked 2026-12-19):** the public-proposal, public Council decision and separate two-reviewer implementation rules above are the intended editorial policy. GitHub branch protection, required reviewers and automated Council enforcement are not yet configured on repository `main`, and no Council roster or approval history is invented here. Until the owner enables those controls, treat the process as a required policy goal rather than a technically guaranteed review; past merged changes should not be assumed to have completed independent Council review.
