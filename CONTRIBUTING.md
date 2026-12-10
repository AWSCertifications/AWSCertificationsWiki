# Contributing

This repository is the source for the community-maintained
[AWS Certifications Wiki](https://awscertifications.github.io/AWSCertificationsWiki/).
The full contribution workflow, evidence policy and command reference live in
[README.md](README.md) and the public
[contribution guide](https://awscertifications.github.io/AWSCertificationsWiki/community/contributing/).

## Who can contribute what

- **General contributors** may submit vouchers and benefits with official
  evidence, correct official certification facts with AWS evidence, propose
  changelog entries, fix bugs, broken links, accessibility, UI or ordinary
  documentation, and suggest study resources. They may not add, edit, remove or
  approve course, practice-test, book, tutorial, lab or study-resource listings.
- **Council of Testers members** maintain those listings directly and verify
  exam and version coverage, domain relevance, provider attribution,
  free/paid/account access, pricing caveats, dump or misleading claims, and
  compatibility warnings. Official AWS facts still require AWS, Pearson VUE or
  issuing-provider sources.
- **A suggestion is not publication.** Resource changes follow: suggestion
  issue -> active Council review -> Council-prepared update -> second, different,
  unconflicted Council review -> maintainer merge. No self-approval.
- **Membership is moderator-administered.** Council membership is handled
  exclusively by r/AWSCertifications moderators through subreddit modmail.
  There is no GitHub application, roster or team, and Council status grants no
  repository write or merge rights. The maintainer retains final merge and
  publication authority.
- **Conflicts are disclosed and excluded.** No self-promotion in listings: do
  not add or approve your own, employer, affiliate or sponsored resource. No
  proxy additions, rankings, AWS-endorsement claims or pass guarantees. Disclose
  relationships and recuse from a conflicted review.

The full permission matrix, Council workflow and conflict-of-interest rules are
in the [public contribution guide](https://awscertifications.github.io/AWSCertificationsWiki/community/contributing/).

## Before you start

- Open an issue with the matching form in
  [`.github/ISSUE_TEMPLATE/`](.github/ISSUE_TEMPLATE/):
  incorrect certification, broken link, exam-prep resource, voucher or
  promotion, or documentation improvement.
- Keep factual changes separate from wording, layout and navigation changes.
- Do not add secrets, personal data, voucher codes, confidential exam content
  or raw Reddit JSON.
- Do not edit Reddit posts or comments. Community material is paraphrased,
  attributed and linked to the original thread.

## Local workflow

```bash
corepack enable
pnpm install --frozen-lockfile
pnpm validate
pnpm check
pnpm test:paths
pnpm test:bookmarks
pnpm build
```

Use Node.js 24. `pnpm build` writes the static site to `dist/` and regenerates
the legacy redirect stubs under `public/` from `migration-manifest.json`.

For data changes, `pnpm validate` is mandatory. A factual change needs a source
URL and the date it was checked. Official AWS or exam-provider sources are
required for exam facts and voucher terms; community threads are context, not
official verification.

## Pull requests

Complete the checklist in
[`.github/PULL_REQUEST_TEMPLATE.md`](.github/PULL_REQUEST_TEMPLATE.md). Include
source links, access dates and screenshots for visual changes. A resource
listing PR also needs an active Council preparer and a second, different,
unconflicted Council reviewer. A maintainer reviews the evidence and merges to
`main`; pull requests do not deploy directly.

The legacy MkDocs files (`_legacy_docs/`, `_legacy_mkdocs.yml`, `overrides/` and
`requirements.txt`) are preserved for audit and rollback reference. Do not
remove or rewrite them without maintainer approval.

## License

By contributing, you agree that your contribution is released under the
repository's [MIT License](LICENSE).
