# Contributor QA Checklist

Use the relevant sections for your change. Record each status as **Passed**, **Not applicable**, **Not tested** or **Blocked**. Explain every **Not tested** and **Blocked** item. Do not tick checks you did not perform.

## QA status declaration

| Area | Status | Notes |
| --- | --- | --- |
| Repository checks | Not tested | |
| Documentation | Not tested | |
| Certification data | Not tested | |
| Resource listing or proposal | Not tested | |
| Council and conflict of interest | Not tested | |
| Vouchers and programmes | Not tested | |
| Search | Not tested | |
| UI, responsive and accessibility | Not tested | |
| Privacy, security and integrity | Not tested | |
| Build and validation | Not tested | |

- Status values: `Passed`, `Not applicable`, `Not tested`, `Blocked`.
- Explanation required for `Not tested` and `Blocked`:

## 1. General repository checks

- [ ] Confirmed the current branch and intended base branch.
- [ ] Checked the working tree before editing and preserved pre-existing or unrelated work.
- [ ] `git diff --check` passes.
- [ ] Used the repository-supported Node.js 24 and pnpm versions.
- [ ] Respected `pnpm-lock.yaml` and avoided unnecessary dependencies.
- [ ] No credentials, tokens, secrets, private information or personal data added.
- [ ] No generated build output or cache files included.
- [ ] Change is scoped and contains no unrelated refactoring.

## 2. Documentation

- [ ] One clear page title and logical heading hierarchy.
- [ ] MDX or Markdown syntax builds.
- [ ] Internal links resolve; external links point to relevant sources.
- [ ] Material factual claims have supporting sources.
- [ ] Publication or effective dates and access dates recorded where the project convention requires them.
- [ ] Official facts are distinct from community experience; community claims are attributed.
- [ ] No placeholder text, generic filler or unsupported generated claims.
- [ ] Tables and callouts remain readable on mobile.
- [ ] Content remains usable without JavaScript where applicable.
- [ ] Pagefind indexes meaningful content; GitHub Pages base path is respected.
- [ ] No broken navigation or unintended duplicate page.

## 3. Certification data

- [ ] Examination code verified.
- [ ] Current lifecycle verified: beta, active, retiring or retired.
- [ ] Duration, question count, scored/unscored split where published, fee and passing score or scoring model verified.
- [ ] Domain names and weights match the current official guide; weights total 100%.
- [ ] Current and retired exam versions are clearly distinguished.
- [ ] Official links are direct and working; redirects remain functional.
- [ ] Historical exam pages remain linked appropriately.
- [ ] Search aliases are accurate.
- [ ] Evidence IDs or source records exist and link correctly.
- [ ] No examination facts guessed.

## 4. Resource listings and proposals

- [ ] Resource title, provider and author attribution are accurate.
- [ ] Canonical URL works and contains no unnecessary affiliate or tracking parameters.
- [ ] Current product or course edition was inspected.
- [ ] Current exam-version compatibility and domain relevance were checked.
- [ ] Actual syllabus or content was reviewed where accessible.
- [ ] Access type, subscription/trial terms, regional limits and account requirements are accurate.
- [ ] Pricing is not presented as permanent when it changes; known limitations are stated.
- [ ] Resource offers identifiable value relative to existing listings.
- [ ] No brain dumps, leaked exam material, NDA violations or misleading pass/live-question guarantees.
- [ ] Inclusion is presented as informational, not sponsorship or endorsement.
- [ ] Material contributor relationships are disclosed.

For links, distinguish genuinely required product/region/resource parameters from affiliate or tracking parameters. Do not remove a parameter needed for the link to work.

## 5. Council and conflict of interest

- [ ] Proposal author and relevant relationships disclosed.
- [ ] Council reviewer is active and has no material conflict.
- [ ] Conflicted Council members recused from discussion, review and implementation.
- [ ] No Council member promotes their own course, practice test, provider or affiliated product.
- [ ] No proxy or undisclosed account used to promote a Council member's resource.
- [ ] Implementation preparer and second reviewer are different, active, unconflicted people.
- [ ] Public Council decision includes evidence and rationale.
- [ ] Maintainer retains final merge authority; acceptance is not automatic publication.

## 6. Vouchers and programmes

- [ ] Official offer terms located; issuing provider and exact benefit confirmed.
- [ ] Eligibility, geography, application start/end dates and redemption deadline verified.
- [ ] Examination deadline distinguished from voucher expiry and existing-holder restrictions.
- [ ] No private voucher codes or personal data included.
- [ ] Expired offers are not presented as active; archive and cross-links updated.

## 7. Search

- [ ] Exact examination code returns the correct page.
- [ ] Full examination title and important technical keywords are searchable.
- [ ] Legacy examination code returns the appropriate historical page or redirect; useful archive pages are not blindly excluded.
- [ ] Provider names, aliases and accurate technical terminology are indexed.
- [ ] Repeated boilerplate does not dominate relevance; no keyword stuffing.
- [ ] Search works on desktop and mobile; result links respect `/AWSCertificationsWiki/`.
- [ ] Indexing changes were checked in built output, not only development mode.

Run `pnpm test:search` only when that script exists and after `pnpm build`. Report generated-index checks separately from interactive preview checks.

## 8. UI, responsive and accessibility

Test relevant changes at 1440px, 1280px, 1024px, 768px, 390px and 320px in light and dark themes.

- [ ] No unintended horizontal overflow or clipped tabs, badges, cards, tables or navigation.
- [ ] Keyboard navigation works; focus indicators are visible; Escape closes dialogs where expected.
- [ ] Controls have accessible names and labels; screen-reader behaviour is reasonable.
- [ ] Colour contrast is sufficient; touch targets are usable; images have alt text.
- [ ] Reduced-motion preferences are respected where relevant; no console errors caused by the change.
- [ ] Screenshots attached for visual or accessibility changes.

Mark checks not relevant to a data-only change as `Not applicable`; do not claim an untested check passed.

## 9. Privacy, security and integrity

- [ ] No API keys, access tokens, credentials, secrets or private account information.
- [ ] No private voucher codes, copied live exam questions, NDA-protected content or private provider correspondence.
- [ ] No personal information in screenshots or logs; no suspicious scripts, redirects or embedded tracking.
- [ ] No third-party material copied without permission.
- [ ] AI assistance was not automatically rejected solely for being AI-assisted; accuracy, originality, attribution and editorial responsibility were assessed.

## 10. Build and validation

Use the repository-supported Node.js 24 and existing package manager. Run the applicable commands without weakening validation:

```bash
pnpm install --frozen-lockfile
pnpm validate
pnpm check
pnpm test:paths
pnpm test:bookmarks
pnpm build
pnpm test:search
```

`pnpm test:search` applies only when that script exists. Preview with `pnpm preview` and check the production routes under `/AWSCertificationsWiki/`, redirects, search index, resource links, no unintended missing pages and no unexpected generated changes.

Do not invent commands or claim a test passed when it was not run. Explain environment limitations separately from actual failures.

## 11. Governance documentation checks

- [ ] `CONTRIBUTING.md`, the public Contributing guide, community resources/rules, README, PR templates and QA checklist agree.
- [ ] New resource suggestions route to the public Resource Proposal Pull Request, not the old issue form or direct live-data edits.
- [ ] Existing-resource factual problems route to the repurposed exam-prep resource issue form.
- [ ] Specialised PR template links use real repository URLs and filenames.
- [ ] No claim that a closed, unmerged proposal is part of Git commit history.
- [ ] No repository settings, labels, teams, permissions or remote configuration were changed by a contributor PR.

## 12. MDX and frontmatter safety

- [ ] `pnpm validate` passes the MDX/frontmatter safety validator.
- [ ] Frontmatter uses allowlisted fields; `head:` and `banner:` content is validated and contains no script-capable tags, event-handler attributes or unsafe URL schemes.
- [ ] No raw `<script>`, `<iframe>`, `<object>`, `<embed>`, `<form>`, `<svg>`, event-handler or `set:html`/`dangerouslySetInnerHTML` content is added to docs.
- [ ] Markdown and HTML links use safe schemes and no affiliate, referral or tracking query parameters.
- [ ] Code fences and legitimate Starlight components remain valid and are not removed to satisfy the check.
