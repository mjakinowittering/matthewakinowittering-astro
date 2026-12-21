# Matthew's Astro Site

Personal site for Matthew Akino-Wittering, a product leader and builder. One
page presents who he is, how he works, what he has built, where he has worked
and what he has studied, so potential employers can learn more than a LinkedIn
page shows.

Built with [Astro](https://astro.build), [Tailwind CSS](https://tailwindcss.com)
v4, Markdown content collections and
[Paraglide](https://inlang.com/m/gerre34r/library-inlang-paraglideJs) for UI
copy. It is a static site deployed to GitHub Pages.

Live at [matthew.akinowittering.com](https://matthew.akinowittering.com).

## Setup

Needs Node 22.18 or later, pinned in `.nvmrc` (`nvm use` picks it up), so
`npm run compare` can run its TypeScript directly. Then:

```sh
npm install
npx playwright install chromium   # once, for npm run compare
```

The shared Claude guidance, Prettier config and compare script come from
[lore](https://github.com/mjakinowittering/lore) (`.lore.json`): `lore pull`
brings in its changes, `lore status` shows what differs.

## 🧞 Commands

All commands are run from the root of the project, from a terminal:

| Command                   | Action                                           |
| ------------------------- | ------------------------------------------------ |
| `npm install`             | Installs dependencies                            |
| `npm run dev`             | Starts local dev server at `localhost:4321`      |
| `npm run build`           | Build your production site to `./dist/`          |
| `npm run preview`         | Preview your build locally, before deploying     |
| `npm run lint`            | Check formatting with Prettier, then run ESLint  |
| `npm run format`          | Format all files with Prettier                   |
| `npx astro check`         | Type check                                       |
| `npm run compare`         | Build, then diff against the design boards       |
| `npm run favicons`        | Regenerate the favicon files from the SVGs       |
| `npm run astro ...`       | Run CLI commands like `astro add`, `astro check` |
| `npm run astro -- --help` | Get help using the Astro CLI                     |

## Content

Site content is data-driven through Astro content collections defined in
`src/content.config.ts`:

- **accomplishments:** the hero's stat cards
- **blurbs:** the longer copy for the hero, How I work, Career and contact
- **organisations:** employers, trainers, and universities
- **events:** individual roles and courses, each referencing an organisation
- **projects:** things built and shipped
- **gists:** GitHub gists, listed under the projects

UI labels (section titles, buttons, page metadata) live in `messages/en.json`.

To add a role or course, create an event Markdown file under
`src/content/events/` with the correct `type` and an `organisationId` matching
an existing organisation. Add the organisation under
`src/content/organisations/` first if it does not exist.

## Deployment

Pushing to `main` builds and deploys to GitHub Pages via
`.github/workflows/build-and-deploy.yml`. There is no separate staging
environment, so work is merged into `develop` first and released to `main` from
there.

## Todo

### Bugs

#### Tooling

- [ ] Make `npm run compare` exit 0. Lore's compare fails on any pixel that
      differs from a board's `.html`. Since 21 December 2026 the homepage boards
      draw the site's copy and screenshots, but the full run that day still had
      28 of 30 rows differing, and not only in the glyphs. Pixels by section, as
      phone / tablet / desktop:
    - **Header** 0 / 22 / 22, **How I work** 1 / 1 / 1, **404** 3 on the phone
      and 25 on desktop (22 header, 3 main): text in the same place on both
      sides, so probably the fonts (the next item)
    - **Hero** 23,740 / 41 / 41: on the phone the build's stat cards sit 16px
      higher (a 40px gap where the board has 56px); the rest is glyph-sized
    - **Projects** 7,527 / 15,931 / 13,283: nearly all inside the two
      screenshots, the same artwork at the same size, but the build serves WebP
      and the board a PNG
    - **Career** 2,351 / 2,594 / 2,595: organisation links are weight 700 in the
      build, 600 on the board
    - **Learning** 65,129 / 85,717 / 94,709: `box-content` makes the degree icon
      and each provider's toggle 3px bigger and the provider rows taller than
      the board's; the spaces around the `·` between the degree's dates and
      university are lost; on the phone, provider names start 6px further left
      and course rows are 2px taller
    - **Contact** 3,515 / 12 / 12: on the phone the build ends 8px lower, below
      the footer text, and the heading's second line and the button labels sit
      1px higher
- [ ] Bundle the fonts with the build: `Layout.astro` loads Figtree and
      Permanent Marker from Google Fonts, while the boards load the same faces
      from the woff2 files in `docs/design/reference/fonts/`, so the two render
      different glyphs and the page depends on a third-party request. Self-host
      those woff2 files (400 to 800 for Figtree, 400 for Permanent Marker) with
      `@font-face` in `src/styles/global.css`, drop the Google Fonts `<link>`s
      and preconnects, keep the fallbacks, and update the Type row in
      `CLAUDE.md`'s Stack and the `styling` skill. Check the nav and 404 glyph
      diffs afterwards. Until then `npm run compare` also needs
      `fonts.googleapis.com`: where it is blocked, the build falls back to
      system fonts and every section differs.
- [ ] Let `npm run compare -- --render-references` render boards outside the
      manifest: it only reaches manifest boards, so `screens/og-image`,
      `components/favicon` and `components/header-storyboard` got their `.png`s
      from a one-off Playwright screenshot of each board's outer `<div>`.
      `scripts/compare.ts` comes from lore, so the fix belongs there (a
      `references` list of extra board names and sizes, say), then `lore pull`.

### Features

#### Projects

- [ ] Finish checking the DyslexicWriter card: the screen reader pass
      `CLAUDE.md` asks for is still owed. Its layout has been checked at phone,
      tablet and desktop widths in the redesign; confirm with VoiceOver or NVDA
      that the card reads in order and that its `alt` text reads well aloud.

#### Sharing

- [ ] Redraw `public/og.png` with "17+ years in product": the sharing card bakes
      the figure into the image, so it cannot derive it from `careerStart` as
      the page does, and the page has read 17+ since December 2026
      (`calcLengthInYears` counts the current month). Its source is
      `docs/design/reference/screens/og-image.html`, which still draws 16+, so
      the board needs the new figure first, from Claude design, then a 1200×630
      render of it at device scale 1.

#### Redesign

- [ ] Rewrite the How I work and contact copy in Matthew's own voice:
      `blurbs/how-i-work.md` and `blurbs/contact.md` hold draft copy for the
      redesign, kept as written until he rewrites it.
- [ ] Add a "Download CV" button to Career once a CV exists: `design-brief`
      places it under the Career intro, and `robots.txt` already reserves
      `/resume`. Nothing renders it until there is a file to point at.
- [ ] Replace the hero photo when Matthew supplies a new one: the hero still
      uses `src/assets/MatthewAkinoWittering-BW-Alpha.png`.
- [ ] Refresh the design system's files from the site: its Brand group
      (`favicon.svg`, `og.png`, `apple-touch-icon.png`) predates the redraw of 4
      December 2026, its Screenshots group still holds the older dark YouDemo
      image, and its README and Sticker card say "16+ years in product". Copy
      the files from `public/` and `src/content/projects/img/` into it.

#### Tooling

- [ ] Drop the `format` narrowing in `entries/Project.astro` once Astro's types
      allow: the `image()` schema infers `format` as optional, though Astro's
      own `ImageFunction` declares it required, so the card copies `img` with
      `format` narrowed rather than passing it straight to `<Image>`. Still
      needed on Astro 7.3.8; retry after the next upgrade with
      `npm run astro check`.
- [ ] Unpin `eslint-plugin-tailwindcss` from exactly `4.0.6` once it understands
      Tailwind v4 line heights: from 4.4.0 its `no-unnecessary-arbitrary-value`
      rule suggests `leading-1.2` for `leading-[1.2]`, but v4 reads a bare
      `leading-*` number as a multiple of `--spacing`, so its `--fix` would
      collapse every line height. Retry with `npm run lint` on each new plugin
      release; warnings on `leading-[…]` mean it is still wrong.
