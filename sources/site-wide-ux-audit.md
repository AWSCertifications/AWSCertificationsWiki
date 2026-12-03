# Site-wide UX audit — 2026-12-03

Scope: all 77 public content routes, the 30 legacy redirect pages, the 404 page and the 90 Markdown endpoints. Tested at 320, 390, 768, 1024, 1280 and 1440 CSS px in light and dark. Internal links were crawled from the built HTML; external links were checked with Lychee 0.24.2; WCAG 2.1 A/AA was checked with axe-core on every content route at 390 light and 1440 dark, plus key pages at every width.

## Result summary

- Internal links: 0 broken; 0 root-relative base leaks; all 30 legacy redirect targets exist.
- Markdown endpoints: 90/90 return 200 `text/markdown`; 794 absolute links inside Markdown, llms and RSS files resolve.
- Accessibility: 0 axe violations after fixes; one H1 per page; focus, labels and contrast checked.
- Responsive: 0 overflow/clipping records. Key pages were checked at 320, 390, 768, 1024, 1280 and 1440 in both themes; every content route was checked at 320 light and 1440 dark.
- External: 294 successful, 0 errors, 0 timeouts, 12 redirects, 321 excluded by the existing bot-protection policy. Two TutorialsDojo portal-root 404s were repaired with verified 200 destinations. Reddit links were rechecked separately with a browser user agent (44/44 returned 200). Udemy returned 403 to automated clients but loaded in Chrome; MoreThanCertified returned 403 in Chrome too. Both are classified as access-protected, not deleted.
- Remaining redirects: 1 different-exam TutorialsDojo link on the MLA-C01 archive; 10 old `explore.skillbuilder.aws` deep links that resolve to Skill Builder search; 1 Google Cloud Shell sign-in redirect. No verified direct replacement exists for the Skill Builder search redirects, so they are retained and documented.

## Route audit

| Route | Category | Layout / density issue | Link issue | Responsive issue | Action | Status |
| --- | --- | --- | --- | --- | --- | --- |
| `/` | Home | Hero divider below BY LEVEL removed; announcement moved above H1; 13-exam directory added; Discord and compact footer added; Q2 voucher label corrected. | All internal links resolve; Discord/GitHub/Reddit checked. | Pass at 320–1440 light/dark; no overflow. | Fixed | Pass |
| `/archive/` | Archive | Prose measure capped; table scroll. | 0 broken. | Pass. | Global fix | Pass |
| `/archive/discontinued-programs/` | Archive | Prose measure capped; tables scroll with hint. | 0 broken. | Pass. | Global fix | Pass |
| `/archive/expired-vouchers/` | Archive | Prose measure capped; tables scroll with hint. | 0 broken. | Pass. | Global fix | Pass |
| `/archive/retired-certifications/` | Archive | Prose measure capped; tables scroll with hint. | 0 broken. | Pass. | Global fix | Pass |
| `/certs/` | Catalogue | 2-up cards; one-card Business/Specialty groups leave normal grid whitespace; no nested cards. | 0 broken internal links. | Pass at 320–1440; tabs wrap. | None | Pass |
| `/certs/archive/` | Certification archive | Retired/transition cards; fallback badge no longer prints “No art”. | 0 broken. | Pass. | Global fix | Pass |
| `/certs/archive/cloudops-engineer-associate-soa-c02/` | Archived certification | Historical banner; fallback badge artifact removed; prose measure capped. | 0 broken; historical links retained. | Pass. | Global fix | Pass |
| `/certs/archive/developer-associate-dva-c02/` | Archived certification | Historical banner; fallback badge artifact removed; prose measure capped. | 0 broken; historical links retained. | Pass. | Global fix | Pass |
| `/certs/archive/machine-learning-engineer-associate-mla-c01/` | Archived certification | Historical banner; fallback badge artifact removed; prose measure capped. | 0 broken; TutorialsDojo MLA-C01 link redirects to MLA-C02 and is documented. | Pass. | Global fix | Pass |
| `/certs/archive/machine-learning-specialty/` | Archived certification | Historical banner; fallback badge artifact removed; prose measure capped. | 0 broken; historical links retained. | Pass. | Global fix | Pass |
| `/certs/archive/security-specialty-scs-c02/` | Archived certification | Historical banner; fallback badge artifact removed; prose measure capped. | 0 broken; historical links retained. | Pass. | Global fix | Pass |
| `/certs/archive/solutions-architect-professional-sap-c02/` | Archived certification | Historical banner; fallback badge artifact removed; prose measure capped. | 0 broken; historical links retained. | Pass. | Global fix | Pass |
| `/certs/associate/` | Tier index | 2-up exam cards; no defect. | 0 broken. | Pass. | None | Pass |
| `/certs/associate/cloudops-engineer-associate/` | Certification detail | Prose measure capped; status colours corrected; no nested cards. | 0 broken internal links. | Pass. | Global fix | Pass |
| `/certs/associate/data-engineer-associate/` | Certification detail | Prose measure capped; status colours corrected; no nested cards. | 0 broken internal links. | Pass. | Global fix | Pass |
| `/certs/associate/developer-associate/` | Certification detail | Prose measure capped; status colours corrected; no nested cards. | 0 broken internal links. | Pass. | Global fix | Pass |
| `/certs/associate/machine-learning-engineer-associate/` | Certification detail | Prose measure capped; status colours corrected; no nested cards. | 0 broken internal links. | Pass. | Global fix | Pass |
| `/certs/associate/solutions-architect-associate/` | Certification detail | Prose measure capped; status colours corrected; no nested cards. | 0 broken internal links. | Pass. | Global fix | Pass |
| `/certs/business/` | Tier index | 2-up exam cards; no defect. | 0 broken. | Pass. | None | Pass |
| `/certs/business/ai-business-strategist/` | Certification detail | Prose measure capped; status colours corrected; no nested cards. | 0 broken internal links. | Pass. | Global fix | Pass |
| `/certs/foundational/` | Tier index | 2-up exam cards; no defect. | 0 broken. | Pass. | None | Pass |
| `/certs/foundational/ai-practitioner/` | Certification detail | Prose measure capped; status colours corrected; no nested cards. | 0 broken internal links. | Pass. | Global fix | Pass |
| `/certs/foundational/cloud-practitioner/` | Certification detail | Prose measure capped; status colours corrected; no nested cards. | 0 broken internal links. | Pass. | Global fix | Pass |
| `/certs/professional/` | Tier index | 2-up exam cards; no defect. | 0 broken. | Pass. | None | Pass |
| `/certs/professional/devops-engineer-professional/` | Certification detail | Prose measure capped; status colours corrected; no nested cards. | 0 broken internal links. | Pass. | Global fix | Pass |
| `/certs/professional/generative-ai-developer-professional/` | Certification detail | Prose measure capped; status colours corrected; no nested cards. | 0 broken internal links. | Pass. | Global fix | Pass |
| `/certs/professional/solutions-architect-professional/` | Certification detail | Prose measure capped; status colours corrected; no nested cards. | 0 broken internal links. | Pass. | Global fix | Pass |
| `/certs/specialty/` | Tier index | 2-up exam cards; no defect. | 0 broken. | Pass. | None | Pass |
| `/certs/specialty/advanced-networking-specialty/` | Certification detail | Prose measure capped; status colours corrected; no nested cards. | 0 broken internal links. | Pass. | Global fix | Pass |
| `/certs/specialty/security-specialty/` | Certification detail | Prose measure capped; status colours corrected; no nested cards. | 0 broken internal links. | Pass. | Global fix | Pass |
| `/community/` | Community | Discord section added; task-list labels; table scroll. | Discord/GitHub/Reddit 200. | Pass. | Fixed | Pass |
| `/community/contributing/` | Community | Prose measure capped; tables scroll with hint. | 0 broken. | Pass. | Global fix | Pass |
| `/community/resources/` | Community | Prose measure capped; tables scroll with hint. | 0 broken. | Pass. | Global fix | Pass |
| `/community/rules/` | Community | Prose measure capped; tables scroll with hint. | 0 broken. | Pass. | Global fix | Pass |
| `/guide/` | Guide | Prose measure capped; tables scroll with hint. | 0 broken. | Pass. | Global fix | Pass |
| `/guide/exam-accommodations/` | Guide | Prose measure capped; tables scroll with hint. | 0 broken. | Pass. | Global fix | Pass |
| `/guide/exam-benefits/` | Guide | Prose measure capped; tables scroll with hint. | 0 broken. | Pass. | Global fix | Pass |
| `/guide/exam-experience/` | Guide | Prose measure capped; tables scroll with hint. | 0 broken. | Pass. | Global fix | Pass |
| `/guide/exam-rescheduling/` | Guide | Prose measure capped; tables scroll with hint. | 0 broken. | Pass. | Global fix | Pass |
| `/guide/exam-retakes/` | Guide | Prose measure capped; tables scroll with hint. | 0 broken. | Pass. | Global fix | Pass |
| `/guide/getting-started/` | Guide | Discord resource added; prose measure capped at 72ch; task-list checkboxes labelled. | 0 broken; Discord 200. | Pass. | Fixed | Pass |
| `/labs/` | Hands-on | Prose measure capped; tables scroll with hint. | 0 broken. | Pass. | Global fix | Pass |
| `/labs/aws-skill-builder/` | Hands-on | Prose measure capped; tables scroll with hint. | 0 broken. | Pass. | Global fix | Pass |
| `/labs/builder-center-sandbox/` | Hands-on | Prose measure capped; tables scroll with hint. | 0 broken. | Pass. | Global fix | Pass |
| `/labs/free-tier/` | Hands-on | Prose measure capped; tables scroll with hint. | 0 broken. | Pass. | Global fix | Pass |
| `/labs/projects/` | Hands-on | Table scroll hint; prose measure capped. | KodeKloud/Workshops/ExamPro redirects repaired. | Pass. | Fixed | Pass |
| `/pathways/` | Pathway | Prose measure capped; tables scroll with hint. | 0 broken. | Pass. | Global fix | Pass |
| `/pathways/cloud-engineer/` | Pathway | Prose measure capped; tables scroll with hint. | 0 broken. | Pass. | Global fix | Pass |
| `/pathways/data-engineer/` | Pathway | Prose measure capped; tables scroll with hint. | 0 broken. | Pass. | Global fix | Pass |
| `/pathways/developer/` | Pathway | Prose measure capped; tables scroll with hint. | 0 broken. | Pass. | Global fix | Pass |
| `/pathways/devops/` | Pathway | Prose measure capped; tables scroll with hint. | 0 broken. | Pass. | Global fix | Pass |
| `/pathways/machine-learning/` | Pathway | Prose measure capped; tables scroll with hint. | 0 broken. | Pass. | Global fix | Pass |
| `/pathways/networking/` | Pathway | Prose measure capped; tables scroll with hint. | 0 broken. | Pass. | Global fix | Pass |
| `/pathways/security/` | Pathway | Prose measure capped; tables scroll with hint. | 0 broken. | Pass. | Global fix | Pass |
| `/pathways/solutions-architect/` | Pathway | Prose measure capped; tables scroll with hint. | 0 broken. | Pass. | Global fix | Pass |
| `/prepare/` | Preparation | Prose measure capped; tables scroll with hint. | 0 broken. | Pass. | Global fix | Pass |
| `/prepare/digital-badges/` | Preparation | Prose measure capped; tables scroll with hint. | 0 broken. | Pass. | Global fix | Pass |
| `/prepare/free-learning/` | Preparation | Table scroll hint; prose measure capped; redirects repaired. | ExamPro/Workshops repaired; 0 broken. | Pass; tables scroll. | Fixed | Pass |
| `/prepare/microcredentials/` | Preparation | Prose measure capped; tables scroll with hint. | 0 broken. | Pass. | Global fix | Pass |
| `/prepare/practice-exams/` | Preparation | Table scroll; prose measure capped. | ExamPro redirect repaired. | Pass. | Fixed | Pass |
| `/prepare/practice-exam-scores/` | Preparation | Prose measure capped; tables scroll with hint. | 0 broken. | Pass. | Global fix | Pass |
| `/prepare/study-strategy/` | Preparation | Prose measure capped; tables scroll with hint. | 0 broken. | Pass. | Global fix | Pass |
| `/prepare/tutorials-dojo/` | Preparation | Prose measure capped; tables scroll with hint. | 0 broken. | Pass. | Global fix | Pass |
| `/programs/` | Programs | Prose measure capped; tables scroll with hint. | 0 broken. | Pass. | Global fix | Pass |
| `/programs/cloud-institute/` | Programs | Prose measure capped; tables scroll with hint. | 0 broken. | Pass. | Global fix | Pass |
| `/programs/community-builder/` | Programs | Prose measure capped; tables scroll with hint. | 0 broken. | Pass. | Global fix | Pass |
| `/programs/military/` | Programs | Prose measure capped; tables scroll with hint. | Amazon jobs redirects repaired; 0 broken. | Pass. | Fixed | Pass |
| `/programs/rewards/` | Programs | Prose measure capped; tables scroll with hint. | 0 broken. | Pass. | Global fix | Pass |
| `/programs/students/` | Programs | Prose measure capped; tables scroll with hint. | 0 broken. | Pass. | Global fix | Pass |
| `/programs/women/` | Programs | Prose measure capped; tables scroll with hint. | Amazon Rekindle redirect repaired; 0 broken. | Pass. | Fixed | Pass |
| `/updates/` | Updates | Full verified changelog; retired entries stay on this page, not the home cap. | 0 broken. | Pass. | None | Pass |
| `/vouchers/` | Vouchers | Q2 redemption status and exact copy; flat offer records; table scrolls. | 0 broken; Q2 source 200. | Pass. | Fixed | Pass |
| `/vouchers/active/` | Vouchers | Prose measure capped; tables scroll with hint. | 0 broken. | Pass. | Global fix | Pass |
| `/vouchers/archive/` | Vouchers | Q2 status `REDEMPTION — EXISTING HOLDERS ONLY`; no “Dated 30 Jun 2026” deadline. | 0 broken. | Pass. | Fixed | Pass |
| `/vouchers/eligibility/` | Vouchers | Prose measure capped; tables scroll with hint. | 0 broken. | Pass. | Global fix | Pass |
| `/vouchers/exam-pass-benefit/` | Vouchers | Prose measure capped; tables scroll with hint. | 0 broken. | Pass. | Global fix | Pass |
| `/404.html` | Error page | Standalone page restored an H1 and the `_top` skip target. | 0 broken. | Pass. | Fixed | Pass |

## Cross-cutting fixes

- Removed the divider below the home BY LEVEL row and aligned the five tier links/counts on one baseline.
- Rebuilt the home hero: sans heading, latest-verified pill above the headline, solid amber primary CTA, no bottom-only border, full desktop width.
- Added the 13-exam directory with code, name, tier, verified lifecycle, internal link and All/Business/Foundational/Associate/Professional/Specialty counts.
- Added Discord to header, home Community, Community page, footer and Getting Started, with the verified URL, exact label, community-run disclaimer, and `target=_blank rel=noopener noreferrer`.
- Corrected Q2 2026 voucher to `REDEMPTION — EXISTING HOLDERS ONLY`, added the exact purchase/exam/retake copy and removed the misleading `Dated 30 Jun 2026` redemption framing.
- Capped documentation prose at 72ch; made tables keyboard-focusable, labelled and scrollable with a visible hint; fixed the 1024px “On this page” dropdown overflow.
- Raised meaningful metadata/chip text to at least 0.7rem; removed the “No art” badge fallback caption; fixed footer edit-link and beta-banner contrast; labelled Markdown task-list checkboxes.
- Repaired verified redirects: TutorialsDojo AIF/AIP course URLs, AWS awstv/video, AWS Security blog, AWS Migration Hub/transform, Digital Cloud Training CloudOps, ExamPro HTTPS, KodeKloud, AWS Workshops/Builder Center, Amazon jobs/atoz, Skill Builder DEA exam-prep and CLF question-set URLs.

## Status

All content routes pass the final link, responsive and accessibility gates. The only unresolved external cases are documented above; none is a broken local route.

## Screenshots

Captured under `sources/design-screenshots/`:

- Home: `final-home-320/390/768/1024/1280/1440-light.png` and `final-home-320/390/768/1024/1280/1440-dark.png`.
- Catalogue: `final-catalogue-1440-light.png`, `final-catalogue-390-light.png`, `final-catalogue-1440-dark.png`.
- Vouchers: `final-vouchers-1440-light.png`, `final-vouchers-390-light.png`, `final-vouchers-1440-dark.png`.
- DVA-C03 and AIF-C01: `final-dva-c03-1440/390-light.png`, `final-aif-c01-1440/390-light.png`.
- Pathway, preparation, hands-on and community: `final-pathway-cloud-engineer-*`, `final-preparation-free-learning-*`, `final-hands-on-projects-*`, `final-community-*` at 1440 and 390 light.
- Chrome DevTools spot checks: `chrome-devtools-home-1440-light.png`, `chrome-devtools-vouchers-390-dark.png`.
