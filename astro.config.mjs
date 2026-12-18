import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://awscertifications.github.io',
  base: '/AWSCertificationsWiki',
  integrations: [
    starlight({
      title: 'AWS Certifications Wiki',
      description:
        'Community-maintained AWS certification guides, study resources, vouchers and exam information for r/AWSCertifications.',
      social: [
        {
          icon: 'github',
          label: 'GitHub',
          href: 'https://github.com/AWSCertifications/AWSCertificationsWiki',
        },
      ],
      editLink: {
        baseUrl:
          'https://github.com/AWSCertifications/AWSCertificationsWiki/edit/main/',
      },
      customCss: ['./src/styles/custom.css'],
      pagefind: {
        index: {
          excludeSelectors: ['.cert-section__kicker'],
        },
      },
      components: {
        // Custom product-style masthead; navigation uses the native Starlight sidebar drawer on mobile.
        Header: './src/components/SiteHeader.astro',
        // Site-wide breadcrumbs rendered above the page title.
        PageTitle: './src/components/PageTitle.astro',
        // Right rail: the standard TOC plus a compact exam fact sheet.
        PageSidebar: './src/components/SitePageSidebar.astro',
        // Explicit Light, Dark and System appearance menu.
        ThemeSelect: './src/components/SiteThemeSelect.astro',
        // Global footer with the editorial independence statement.
        Footer: './src/components/SiteFooter.astro',
      },
      head: [
        // Starlight defaults to `summary_large_image`, but the site does not
        // publish a social preview image, so a standard summary card is the
        // accurate metadata.
        {
          tag: 'meta',
          attrs: { name: 'twitter:card', content: 'summary' },
        },
        {
          tag: 'meta',
          attrs: {
            name: 'theme-color',
            media: '(prefers-color-scheme: light)',
            content: '#f3f4f6',
          },
        },
        {
          tag: 'meta',
          attrs: {
            name: 'theme-color',
            media: '(prefers-color-scheme: dark)',
            content: '#262626',
          },
        },
      ],
      // Use our own src/pages/404.astro so the page can link back to the
      // catalogue without Starlight looking for a docs/404.md entry.
      disable404Route: true,
      sidebar: [
        { label: 'Home', link: '/' },
        { label: 'Updates', link: '/updates/' },
        {
          label: 'Certifications',
          collapsed: false,
          items: [
            { label: 'All certifications', link: '/certs/' },
            { label: 'Business', link: '/certs/business/' },
            { label: 'Foundational', link: '/certs/foundational/' },
            { label: 'Associate', link: '/certs/associate/' },
            { label: 'Professional', link: '/certs/professional/' },
            { label: 'Specialty', link: '/certs/specialty/' },
            { label: 'Retired certifications', link: '/certs/archive/' },
          ],
        },
        {
          label: 'Guides',
          collapsed: false,
          items: [
            { label: 'Exam guide', link: '/guide/' },
            { label: 'Getting started', link: '/guide/getting-started/' },
            { label: 'What the exam is like', link: '/guide/exam-experience/' },
            { label: 'Learning pathways', link: '/pathways/' },
          ],
        },
        {
          label: 'Vouchers & Benefits',
          collapsed: true,
          items: [
            { label: 'Vouchers and discounts', link: '/vouchers/' },
            { label: 'Active offers', link: '/vouchers/active/' },
            { label: 'Eligibility', link: '/vouchers/eligibility/' },
            { label: 'Exam Pass Benefit', link: '/vouchers/exam-pass-benefit/' },
            { label: 'Voucher archive', link: '/vouchers/archive/' },
          ],
        },
        {
          label: 'Prepare',
          collapsed: true,
          items: [
            { label: 'Preparation overview', link: '/prepare/' },
            { label: 'Study strategy', link: '/prepare/study-strategy/' },
            { label: 'Free learning', link: '/prepare/free-learning/' },
            { label: 'Microcredentials', link: '/prepare/microcredentials/' },
            { label: 'Practice exams', link: '/prepare/practice-exams/' },
            { label: 'Practice exam scores', link: '/prepare/practice-exam-scores/' },
          ],
        },
        {
          label: 'Hands-on',
          collapsed: true,
          items: [
            { label: 'Hands-on overview', link: '/labs/' },
            { label: 'Projects and labs', link: '/labs/projects/' },
            { label: 'Builder Center Sandbox', link: '/labs/builder-center-sandbox/' },
            { label: 'Free tier', link: '/labs/free-tier/' },
          ],
        },
        {
          label: 'Programs',
          collapsed: true,
          items: [
            { label: 'Program directory', link: '/programs/' },
            { label: 'Students', link: '/programs/students/' },
            { label: 'Women and inclusion', link: '/programs/women/' },
            { label: 'Military and veterans', link: '/programs/military/' },
            { label: 'Community Builders', link: '/programs/community-builder/' },
            { label: 'Rewards and credits', link: '/programs/rewards/' },
          ],
        },
        {
          label: 'Community',
          collapsed: true,
          items: [
            { label: 'Community overview', link: '/community/' },
            { label: 'Rules and integrity', link: '/community/rules/' },
            { label: 'Contributing', link: '/community/contributing/' },
            { label: 'Community resources', link: '/community/resources/' },
          ],
        },
        {
          label: 'Archive',
          collapsed: true,
          items: [
            { label: 'Archive overview', link: '/archive/' },
            { label: 'Retired certifications', link: '/archive/retired-certifications/' },
            { label: 'Expired vouchers', link: '/archive/expired-vouchers/' },
            { label: 'Discontinued programs', link: '/archive/discontinued-programs/' },
            { label: 'ETC rewards archive', link: '/archive/etc-rewards/' },
            { label: 'Cloud Institute (historical)', link: '/archive/cloud-institute/' },
          ],
        },
      ],
    }),
  ],
});
