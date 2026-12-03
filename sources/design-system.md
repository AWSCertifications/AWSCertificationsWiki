# AWS Certifications Wiki — reference-led design system (historical)

> **Superseded by the repository-root `DESIGN.md` (2026-12-03).** Keep this file as the
> record of the first reference-led pass. Where it disagrees with `DESIGN.md` — for
> example the blue brand tile, voucher red warning or card shadows — `DESIGN.md` wins.

Version 2.0 · 3 December 2026 · supersedes the AWS Credential Atlas system

The public UI is a close AWS adaptation of the MSFTHub discovery hierarchy: a compact 64px masthead, a persistent 320px documentation sidebar, a 768px reading column, bordered 16px cards, IBM Plex Serif headings and IBM Plex Sans interface text. The reference was inspected live at 1440, 1280, 1024 and 390px, including computed styles and light/dark surfaces. AWS branding, content, badges and wording replace Microsoft branding, copy and imagery.

## 1. Reference measurements

| Element | Reference | Implementation |
| --- | --- | --- |
| Masthead | 64px high, 14px nav, ~288px search | 64px, `2.25rem` controls, `18rem` search |
| Home container | 1360px max, 32px inner gutter, 72px content start at 1440 | `85rem` max, `2rem` gutter, `calc(100% - 4rem)` shell above 58rem |
| Hero | 768px wide, 14px eyebrow, 48px/1.0 serif H1, 32px rule | same |
| Home grid | 12 cols, 16px gap, left 7 / right 5 (749 / 531 at 1440) | same |
| Banner | 1296×96, 12px radius | 1296×88–96, 12px radius, solid navy |
| Onboarding card | 16px radius, 32px padding, 36px/40px serif H2 | same |
| Step tiles | 184×81, 12px radius, 1px translucent border | same |
| Quick cards | 239×167, 20px padding, 16px radius | 3-up, 20px padding, 168px minimum |
| Community card | 531×338, 24px padding, 48px rows | same structure |
| Status card | 531px wide, 24px padding, 48px rows, 10px chips | same |
| Catalogue content | 320px sidebar + 40px gap + 768px content | same |
| Exam card | 379×~170, 20px padding, 16px radius, 48px badge | 376×~170 |
| Cert page | 320px sidebar, 768px content, no right outline | same |
| Voucher page | 768px content + 200px outline | same |
| Right outline | 200px, 40px gap | 216px container, 768px content preserved |

## 2. Colour

Light pages use neutral-200/100 surfaces, white cards, neutral-900 ink and blue-700 actions. Dark pages use `#1b1b1b` / `#222222` backgrounds, `#262626` cards, `#404040` borders and cream text. Orange is reserved for section eyebrows; blue for navigation, links and active tabs. Status colours are chip tints.

### Light

| Token | Value | Use |
| --- | --- | --- |
| `--atlas-bg` | `#f3f4f6` | page shell |
| `--atlas-surface` | `#ffffff` | cards, header, fields |
| `--atlas-surface-muted` | `#fafafa` | docs content, sidebar |
| `--atlas-ink` | `#171717` | primary text |
| `--atlas-ink-secondary` | `#525252` | body copy |
| `--atlas-ink-muted` | `#666666` | captions, metadata (AA on `#e5e5e5`) |
| `--atlas-border` | `#d4d4d4` | card and field borders |
| `--atlas-border-strong` | `#a3a3a3` | hover borders |
| `--atlas-accent` | `#2563eb` | icons, active marks |
| `--atlas-accent-text` | `#1d4ed8` | links, active tab |
| `--atlas-accent-hover` | `#1e40af` | link hover |
| `--atlas-accent-soft` | `#eff6ff` | selected/soft fill |
| `--atlas-orange` | `#9a3412` | card eyebrows |
| `--atlas-green` | `#15803d` | verified/active |
| `--atlas-red` | `#b91c1c` | retiring/expired |
| `--atlas-purple` | `#7e22ce` | changed/beta labels |

Homepage shell overrides the page floor to `#e5e5e5`.

### Dark

| Token | Value |
| --- | --- |
| `--atlas-bg` | `#222222` |
| home / shell floor | `#1b1b1b` |
| `--atlas-surface` | `#262626` |
| `--atlas-elevated` | `#2a2a2a` |
| `--atlas-ink` | `#f5f5f5` |
| `--atlas-ink-secondary` | `#d4d4d4` |
| `--atlas-ink-muted` | `#a3a3a3` |
| `--atlas-border` | `#404040` |
| `--atlas-accent` | `#60a5fa` |
| `--atlas-accent-text` | `#93c5fd` |
| `--atlas-orange` | `#fdba74` |
| `--atlas-green` | `#86efac` |
| `--atlas-red` | `#fca5a5` |

### Status chips

| State | Light bg/fg | Dark bg/fg |
| --- | --- | --- |
| New / live | `#dcfce7` / `#166534` | `#14532d` / `#bbf7d0` |
| Beta | `#fce7f3` / `#9d174d` | `#831843` / `#fbcfe8` |
| Retiring / warning | `#fee2e2` / `#b91c1c` | `#7f1d1d` / `#fecaca` |
| Changed | `#ede9fe` / `#5b21b6` | `#4c1d95` / `#ddd6fe` |
| Retired / neutral | `#e5e5e5` / `#525252` | `#404040` / `#d4d4d4` |

Chips are 10.4px (0.65rem), 700 weight, 4px radius, 2–6px padding. They are used for lifecycle, offer status and category only—not every metadata value.

## 3. Typography

| Role | Family | Size / line |
| --- | --- | --- |
| Logo | IBM Plex Mono 700 | 1.02rem, tracked −0.045em |
| Hero H1 | IBM Plex Serif 700 | 3rem / 1.0 desktop; 1.875rem / 1.08 mobile |
| Page H1 | IBM Plex Serif 700 | 3rem / 1.05 |
| Section H2 | IBM Plex Serif 700 | 1.875rem / 1.2 |
| Card H2 | IBM Plex Serif 700 | 1.5rem / 1.25 |
| Onboarding H2 | IBM Plex Serif 700 | 2.25rem / 1.11 |
| Card H3 | IBM Plex Serif 600 | 1rem / 1.5 |
| Body | IBM Plex Sans 400 | 1rem / 1.625 |
| Intro / lede | IBM Plex Sans 400 | 1.125rem / 1.75 |
| Card body | IBM Plex Sans 400 | 0.875rem / 1.6 |
| Nav | IBM Plex Sans 400/500 | 0.875rem |
| Eyebrow | IBM Plex Sans 600 | 0.75rem, 0.16em tracking, uppercase |
| Chip | IBM Plex Sans 700 | 0.65rem, 0.02em |
| Codes / dates | IBM Plex Mono 500/600 | 0.7–0.8rem |

No display text above 48px. No italic display except content emphasis already present in prose. Headings use `text-wrap: balance`; body uses `pretty`.

## 4. Spacing and layout

- Base 4px. Common steps: 8, 12, 16, 24, 32, 40, 48, 64, 80.
- Home shell: `max-width 85rem`, side margin `2rem` above 58rem; header stays full width with a 1360px inner row.
- Home hero: `max-width 48rem`, 56px top padding, 32px bottom border.
- Section gap: 16px between cards; 32px after the banner; 48–64px before the footer.
- Cards: 16px radius, 1px border, 20–32px padding, no page-content shadows except a 1px ambient shadow and the onboarding card.
- Docs: sidebar 320px, content padding 40px, reading column 768px, right outline 200px.
- Catalogue: toolbar on one row; search flexible; tabs single row with horizontal scroll at narrow widths; two-column card grid above 672px.
- Mobile gutter: 32px (home ≥30rem; docs 32px); 24px at 320px.

## 5. Components

### Masthead

Full-width 64px bar, 1px bottom border, inner max 1360px. Desktop: brand, 288px search, four text links, GitHub/Reddit/bookmarks/theme. Active link is a neutral-100 pill. Search is a 36px bordered field with magnifier and `Ctrl K`. Below 70rem the nav collapses; search becomes an icon; below 22rem the theme icon moves to the drawer.

### Brand

32px blue tile with white `AWS` mono text, followed by `AWS CERTIFICATIONS` in Plex Mono 700 and a quiet `WIKI` suffix. No AWS logo imitation.

### Homepage

Cover → navy “latest verified update” band → 7/5 grid:
- left: dark onboarding card with three step tiles; three quick-link cards; offer board;
- right: community card; recent status changes with lifecycle chips;
- full-width footer with independence note and compact link row.

No hero support paragraph, no KPI tiles, no directory grid on the homepage.

### Exam card (catalogue)

376×~170px. Real badge 44px; code as the 18px title; exam name 14px; two-line description; tier/fee/duration tags; lifecycle chip; bookmark icon; chevron. The whole card links to the guide.

### Certification page

Breadcrumb + 48px page H1 from Starlight; 48–88px real badge; eyebrow, code/tier/current line; 18px description; dark official-guide button, outline AWS-page link and bookmark; verified note. Facts and status are ruled sections; official links are bordered rows; domains use a 2px blue weight bar; guide prose is 768px wide with 30px serif H2s; sources are attributed lists. No right outline.

### Voucher card

Two-column cards at 768px content. Status chip, 16px title, reward, audience, key-date grid, collapsed “Full eligibility and terms” disclosure, official source and checked date. Conditional offers use a red warning chip and an inline warning. Redemption offers use a blue chip. No data is altered.

### Documentation

320px sidebar with 14px links and a neutral active pill; 768px content; 48px serif H1; 16px/1.625 prose; ruled tables; bordered asides with a 3px semantic left rule; 200px “On this page” outline on long pages. Catalogue, certification and voucher pages suppress the right outline (vouchers keep it).

## 6. Responsive behaviour

| Width | Header | Home | Catalogue/docs |
| --- | --- | --- | --- |
| ≥1280 | full nav + search field | 7/5 grid | 320px sidebar, 768px content |
| 1024–1279 | icon search + menu | 7/5 grid | sidebar visible, cards 2-up |
| 768–1023 | icon search + menu | single column, quick cards 3-up until 768 | sidebar hidden, drawer |
| 390–767 | icon search + menu | single column, steps stacked | cards 2-up until 672, then 1-up |
| ≤320 | search/bookmark/menu, theme in drawer | 1 column, 24px gutter | 1-up cards, full-width toolbar |

## 7. Motion and accessibility

- 140ms colour/border transitions; 180ms drawer; no entrance animations, parallax or scroll effects.
- Focus: 2px `--atlas-focus`, 2px offset. The invisible theme select exposes focus on its label via `:has()`.
- AA contrast: body ≥7:1, secondary ≥6:1, muted ≥4.5:1 on every surface, chips ≥5:1.
- One H1 per page; card overlay links have descriptive labels; filters expose `aria-pressed`; counts use `aria-live`; mobile drawer traps focus and restores it.
- `prefers-reduced-motion` disables all transitions.

## 8. Content rules

Use the native AWS terminology, keep verification dates, keep conditional voucher language explicit, never invent lifecycle states or fees. The reference supplies hierarchy and surfaces, not AWS facts. Community claims remain attributed; official values remain dated.
