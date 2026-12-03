# Reddit extraction records

One structured research note per source in the r/AWSCertifications corpus: the parent FAQ (`1nf3cab.md`) and 25 linked discussions.

## Provenance

- Retrieved 2026-12-02 from Reddit's public JSON endpoints through the maintainer's authenticated browser session.
- Raw JSON was used for analysis and is **not** committed to this repository. These files are paraphrased research notes, not mirrors of Reddit posts or comment trees.
- Each record names the original author, canonical Reddit URL, creation date, edit timestamp where Reddit exposes one, and the number of comments actually inspected.
- Body text was reviewed in full. Comments were sampled: top-ranked comments plus update-relevant comments. `commentsReviewed` records the sample size; it is not a claim that every comment was read.
- Community claims, third-party recommendations and personal exam experiences remain attributed to their authors and are not official AWS facts.

## File conventions

Each file follows the same sections:

1. Source information
2. Original discussion purpose
3. Main recommendations
4. Recommended learning resources
5. Community experiences
6. Useful comments and corrections
7. Outdated information
8. Current verification requirements
9. Proposed destination page
10. Attribution and original links

YAML frontmatter carries the source metadata used to build `sources/reddit-source-manifest.json`.

## Trust and freshness

- Every resource link is recorded as community-sourced and `unverified` until checked against the destination and current exam version.
- Prices, discounts, voucher codes, deadlines and program benefits are claims at the time of the discussion, not current offers.
- Old exam codes and version-specific courses are flagged in the source record. They must not be presented as current preparation material without a compatibility check.
- Official AWS facts belong in `sources/official-verification-ledger.json`, not in these community extraction notes.

Do not publish an extraction note as current guidance until its `Current verification requirements` section has been addressed.
