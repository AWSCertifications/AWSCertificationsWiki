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
```

See `package.json` for all available scripts.

## Contributing

Contributions involving documentation corrections, official source references, broken links, accessibility, and technical improvements are welcome.

1. Check existing issues or open a new one.
2. Fork the repository and create a branch.
3. Make your changes and include supporting evidence.
4. Run the relevant validation commands.
5. Submit a pull request.

Study-resource listings follow an additional review process managed by the Council of Testers. See the [Contribution Guide](https://awscertifications.github.io/AWSCertificationsWiki/community/contributing/) for details.

## Verification Policy

The wiki distinguishes official AWS information from community experiences and third-party resources. Important factual claims should have supporting sources. Unverified or conflicting information is not presented as established fact.

## Disclaimer

AWS Certifications Wiki is an independent community project and is not affiliated with, endorsed by, or sponsored by Amazon Web Services. Always confirm exam requirements, pricing, eligibility, and voucher conditions through official sources.

## License

Released under the [MIT License](LICENSE).
