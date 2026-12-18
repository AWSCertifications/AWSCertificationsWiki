# Resource Proposal

Title: `[Resource Proposal] <short description>`

## Public proposal statement

Anyone may submit a resource proposal. This PR is an evaluation request only; it does not publish or modify a live resource listing. An unconflicted Council of Testers member must review the proposal and publicly explain whether it is accepted, rejected or deferred.

Only an active, unconflicted Council member may prepare the separate implementation PR after acceptance. Submitting this proposal does not grant permission to edit `src/data/certification-resources.ts`, `src/data/resource-providers.ts`, or any published certification listing.

## Proposal record

- [ ] I added or updated a structured proposal under `sources/resource-proposals/`.
- [ ] I did not modify the live resource registry, resource cards or published certification listings.
- [ ] I did not include confidential examination questions, voucher codes, personal data or private correspondence.

Proposal file: `sources/resource-proposals/...`

## Proposed action

- [ ] Add resource
- [ ] Update existing resource
- [ ] Replace existing resource
- [ ] Request removal
- [ ] Correct existing resource information

## Resource information

- Certification page and examination code:
- Resource type:
- Provider or publisher:
- Resource title:
- Canonical URL:
- Author or instructor:
- Current examination-version compatibility:
- Relevant examination domains:
- Actual syllabus or content reviewed:
- Access model: Free / Freemium / Paid / Subscription / Unknown / Not verified
- Price and date verified, if stated:
- Regional or subscription restrictions:
- Evidence URLs and dates checked:
- Known limitations:
- Distinct value compared with existing listings:
- Reason for proposing this change:

For a removal request, also include: existing listing and page, current resource URL, specific problem, supporting evidence, and why removal is preferable to a correction or update.

## Contributor disclosure

- [ ] I have no known relationship with the provider.
- [ ] I have a relationship and have disclosed it below.

Relationship details: ownership, employment, teaching, creation, sales, affiliate or referral arrangements, sponsorship, free access, or other material interest.

## Council Review Decision

**For an unconflicted Council reviewer only. The proposal author must not complete this section.**

This section records a separate public review comment by an active, unconflicted Council of Testers member. The proposal author's own statements never count as the Council decision, and a maintainer's approval is not a substitute. A Council member who has a conflict must recuse and must not act as reviewer or decision-maker; another unconflicted Council member must take over.

```text
Council Review Decision: Accepted / Rejected / Deferred

Reviewing Council Member:
Conflict of Interest: No conflict / Recused

Criteria assessed:
- Exam-version compatibility:
- Content and domain relevance:
- Quality and accuracy:
- Access and pricing transparency:
- Evidence and source verification:
- Distinct value compared with existing resources:

Evidence considered:

Decision rationale:

Missing evidence or limitations:

Next step:
- Accepted: link the Council implementation PR.
- Rejected: explain the rejection and close the proposal.
- Deferred: list the evidence required to continue.
```

An acceptance without a rationale is not a valid decision. Accepted proposals still require a separate Council-prepared implementation PR with a different, unconflicted second Council reviewer and maintainer merge approval. Rejected proposals stay publicly viewable as PRs and are not part of Git commit history.
