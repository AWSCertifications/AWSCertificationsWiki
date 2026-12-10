# Contributor governance audit — Council of Testers

Date: 2026-12-04
Branch: `docs/aib-c01-resource-follow-up`
Scope: local working tree, repository templates and read-only GitHub metadata.

This record documents the contributor-governance change requested after the
AIB-C01 resource follow-up. It does not record a GitHub setting change, merge,
deployment or Council appointment.

## Method and evidence

Read before editing:

- `AGENTS.md`, `CONTRIBUTING.md`, `README.md`;
- `src/content/docs/community/contributing.mdx`, `index.mdx`, `resources.mdx`
  and `rules.mdx`;
- every file in `.github/ISSUE_TEMPLATE/`;
- `.github/PULL_REQUEST_TEMPLATE.md`;
- `.github/workflows/deploy.yml` and `.github/workflows/link-check.yml`.

Repository and GitHub checks, read-only:

- `git status --short --branch`;
- `git show HEAD:src/content/docs/community/contributing.mdx` and the other
  community files, to separate the earlier AIB/provenance edits from this work;
- searched for `CODEOWNERS`; none exists in the repository;
- `gh api users/AWSCertifications` returned `type: User`, not an organisation;
- `gh api orgs/AWSCertifications/teams` returned 404;
- `gh api repos/AWSCertifications/AWSCertificationsWiki/teams` returned 404;
- `gh api repos/AWSCertifications/AWSCertificationsWiki/rulesets` returned `[]`;
- `gh api repos/AWSCertifications/AWSCertificationsWiki/branches/main/protection`
  returned 404;
- collaborators API returned the repository owner with admin access and one
  write collaborator; no team-backed Council group is visible.

The GitHub results describe the repository at the time of this audit. They are
not a permanent guarantee; maintainers can change repository settings later.

## Prior workflow at HEAD

Before this change, the public contribution guide said anyone could propose a
fix, resource or correction. The resource issue form was named "Add or update an
exam preparation resource" and collected the certification, resource URL,
type, fit, compatibility, attribution, cost/access, source and a checklist. The
pull-request template had an "Exam preparation resource" change type and general
source checks, but no separate resource-review attestation. The maintainer
reviewed and merged all changes.

There was no contributor category for resource maintainers, no two-review rule,
no formal conflict-of-interest section, and no technical control that identified
a Council member. The prior state did not claim that any such control existed.

## New permission model

| Contribution | General contributors | Council of Testers |
| --- | --- | --- |
| Submit a voucher, discount or benefit with official terms, dates and evidence | Yes | Yes |
| Correct an official certification fact with official AWS, Pearson VUE or issuing-provider evidence | Yes | Yes |
| Propose a changelog update | Yes | Yes |
| Fix a bug, broken link, accessibility issue, UI problem or ordinary documentation | Yes | Yes |
| Suggest a course, practice test, book, tutorial, lab or other study resource | Yes, as a suggestion only | Yes |
| Add, edit or remove a course, practice-test, book, tutorial, lab or study-resource listing | No | Yes |
| Approve a resource listing change as the second reviewer | No | Yes, if different and unconflicted |
| Change an official AWS fact to match a course or provider claim | No | No; the official source governs |

A documentation fix does not include changing the substance of a resource
listing. A typo or broken link inside a listing is still a listing edit and goes
through Council review.

## Council categories and review scope

The listings covered are courses, practice tests, books, tutorials, labs and
other study resources. Council review checks:

- exam code and version coverage against the current official exam guide;
- domain relevance to the exam;
- provider, author and publisher attribution;
- free, paid, trial, subscription or account-required access;
- price, regional, expiry and other pricing caveats;
- dump-adjacent material, "real exam questions", pass guarantees or misleading
  score claims;
- compatibility warnings for older or unverified material;
- conflict-of-interest disclosure and recusal.

Official AWS facts remain governed by the existing evidence rules. Council
membership does not authorise an unsourced exam-code, lifecycle, fee, date,
domain or voucher-term change.

## Anti-bias and conflict-of-interest rules

- No self-promotion: a person may not add, edit or approve their own resource, or
  one made by their employer, client, affiliate or sponsor.
- No proxy additions: asking another person to add the resource is prohibited.
- Relationships must be disclosed in the issue and the pull request: ownership,
  employment, teaching, sales, affiliate or referral, sponsorship, free access or
  another material interest.
- A conflicted person must recuse from preparation and approval. Default
  exclusion applies while the conflict exists; the change waits or is declined.
- Disclosure is not permission. It does not make a resource eligible for
  self-add or guarantee review.
- No provider ranking, provider marketing presented as fact, implied AWS
  endorsement, paid placement, or pass/score guarantee.
- Paid, sponsored and affiliate resources must be labelled; referral links are
  not neutral advice.

## Membership process

Council membership is administered exclusively by the r/AWSCertifications
moderators through subreddit modmail, using **Message the moderators**.

- There is no GitHub application form, roster, self-nomination form, fake handle
  or GitHub team in this change.
- The wiki maintainers do not grant, revoke or adjudicate membership.
- The repository does not publish a member list and does not verify a claimed
  handle automatically.
- Council status grants no repository write access or merge rights.
- The maintainer retains final merge and publication authority.

Moderators decide who is active. A public Reddit handle is requested in the PR
attestation so the maintainer has a review contact, not as proof of membership.

## Suggestion and approval workflow

1. Anyone opens the "Suggest an exam-preparation resource for Council review"
   issue. The form requires the exam/version, source, access and pricing details,
   provider attribution and a conflict-of-interest choice. Publication is not
   guaranteed.
2. An active, unconflicted Council member reviews the official exam version,
   domains, access model, pricing, compatibility and dump/misleading claims.
3. A Council member prepares the listing update with evidence and access dates.
4. A second, different, unconflicted Council member reviews and attests. The
   preparer cannot self-approve. If no second eligible reviewer is available, the
   change waits.
5. The maintainer reviews the evidence, the two attestations and policy fit, then
   merges or declines.

Urgent dump, malware or safety removals may be made immediately by the
maintainer with the reason recorded. Normal additions still require two reviews.

## Technical enforcement limits

Enforcement is manual at this revision. The repository has:

- no `CODEOWNERS` file;
- no GitHub organisation team for the Council, because the owner account is a
  user and the repository/team APIs return no team;
- no branch protection and no repository ruleset;
- no pull-request workflow or required status-check configuration. The deploy
  workflow runs only on a push to `main` or manual dispatch; the external link
  check runs weekly. Neither validates Council membership or conflict status;
- a pull-request template whose resource checkboxes are attestations. GitHub
  does not verify the public handle, the second reviewer, the conflict answers or
  the evidence dates;
- issue forms with required fields, but no identity or membership verification.
  A submitter can still make a false statement, and the issue can be edited.

The effective controls are therefore:

- the PR resource-governance attestation;
- maintainer review and merge authority;
- moderator administration of membership outside GitHub;
- community and maintainer correction if an attestation is false.

Do not describe the PR checkbox as automated enforcement. Adding a verified
GitHub team and `CODEOWNERS` later could add a review request, but that would
require a real roster and a settings change that this task did not authorise.

## Files changed

- `.github/ISSUE_TEMPLATE/exam-prep-resource.yml` — renamed/reworked as a
  suggestion form for Council review; added conflict-of-interest and disclosure
  fields; kept compatibility, attribution, access, source and checklist fields.
- `.github/ISSUE_TEMPLATE/voucher-promotion.yml` — states the form is open to
  all, requires public official terms/evidence and adds the no-resale/transfer
  acknowledgement.
- `.github/ISSUE_TEMPLATE/incorrect-certification.yml` — states anyone may
  report a correction and that the form does not bypass the evidence rule.
- `.github/ISSUE_TEMPLATE/documentation-improvement.yml` — states Council
  membership is not required and routes listing-substance changes to Council.
- `.github/ISSUE_TEMPLATE/broken-link.yml` — states anyone may report and that a
  listing link fix goes through Council.
- `.github/PULL_REQUEST_TEMPLATE.md` — added the resource-governance section,
  including preparer/reviewer handles, second-review, conflict, exam-version and
  access/price/compatibility checks; unrelated changes are exempt.
- `src/content/docs/community/contributing.mdx` — added the permission matrix,
  Council membership and workflow, conflict-of-interest rules, and review
  checklist item; preserved the existing evidence, writing and review rules.
- `src/content/docs/community/index.mdx` — added the two-path summary and links.
- `src/content/docs/community/resources.mdx` — added the suggestion-versus-
  publication note and membership/COI pointer.
- `CONTRIBUTING.md` — added the short general/Council, suggestion/publication,
  moderator-membership and maintainer-merge summary.
- `README.md` — added the same summary and updated the contribution-template
  feature description.
- `sources/contributor-governance-audit.md` — this record.

## Verification

Node `v24.23.0`, pnpm `10.34.9`:

- issue-form YAML parse and shape check: all five forms passed; the resource form
  has 12 body items, unique IDs and required labels;
- `pnpm validate`: OK — 13 candidate exams, 6 retired/transition records, 5
  vouchers, 8 changelog entries, 103 evidence sources;
- `pnpm check`: 0 errors, 0 warnings, 0 hints;
- `pnpm test:paths`: 11 assertions passed;
- `pnpm test:bookmarks`: 71 assertions passed;
- `pnpm build`: 78 pages built, including the changed community pages;
- Playwright: 18 changed pages at 1440/768/390/320 in light and dark (144 page
  loads); zero failures for status, one H1, duplicate FAQ headings, duplicate
  visible nav labels, duplicate IDs or horizontal page overflow;
- Playwright link check: 61 unique internal links across those pages returned
  no 4xx/5xx;
- the resource issue-form URL used by the public pages returned HTTP 200 and
  redirected to GitHub's login page when not signed in, which is the normal
  unauthenticated response;
- visual screenshots checked at 1440 light, 390 dark, 390 light, 320 light and
  key table views.

The earlier AIB-C01 follow-up and provenance-cleanup edits were left intact.
No commit, push, pull request, merge, deployment or GitHub settings change was
performed.
