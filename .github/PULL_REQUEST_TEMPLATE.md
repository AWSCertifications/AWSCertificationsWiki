<!--
Thanks for contributing. Keep factual changes sourced and separate from wording changes.
-->

## Summary

<!-- What does this change, and why? Link the issue it closes. -->

Fixes #

## Type of change

- [ ] Certification or exam fact
- [ ] Exam preparation resource
- [ ] Voucher, promotion or benefit
- [ ] Documentation or navigation
- [ ] Bug fix, accessibility or build
- [ ] Changelog entry

## Sources and verification

- [ ] Every factual change has a source URL and the date it was checked.
- [ ] Exam codes, lifecycle states, fees, dates and domains were checked against an official AWS certification page or exam guide.
- [ ] Voucher terms, eligibility and expiry were checked against the official terms page.
- [ ] Conflicts are recorded with both claims and both sources, not resolved by guessing.
- [ ] Unverified values remain `null`/`pending` and are not presented as current.
- [ ] Community material is paraphrased, attributed to its author, and linked to the original Reddit thread.
- [ ] Reddit threads were not presented as official verification.
- [ ] No voucher codes, personal data, secrets or confidential exam content are included.

## Exam, voucher and legacy checks

- [ ] Exam code and title match the current exam version; retired versions are clearly labelled.
- [ ] New or renamed pages do not break existing routes; required legacy redirects are preserved.
- [ ] Voucher start/expiry dates, status and region are exact, and expired offers are not shown as active.
- [ ] Internal links use `withBase()` or the existing path helpers, not hardcoded root-relative URLs.
- [ ] Sidebar, search, breadcrumbs and mobile navigation still resolve to the new page.

## Validation

Run on Node 24 with pnpm:

```bash
pnpm install --frozen-lockfile
pnpm validate
pnpm check
pnpm test:paths
pnpm test:bookmarks
pnpm build
```

- [ ] All commands above pass.
- [ ] I checked the built page in `dist/` or `pnpm preview`, including the `/AWSCertificationsWiki` base path.
- [ ] Screenshots are attached for visual or accessibility changes.
- [ ] `_legacy_docs/`, `_legacy_mkdocs.yml`, `sources/` and migration records are unchanged, unless the PR is specifically about them.
