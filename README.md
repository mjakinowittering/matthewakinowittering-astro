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
      differs from a board's `.html`. With the body line height and the 404
      pills fixed (4 December 2026), what is left is copy, course lists and
      glyph rendering. By section (`vsHtml`, %): phone hero 4.5, projects 12.5,
      how I work 0.7, career 1.8, learning 20.4, contact 1.2; tablet and desktop
      hero, how I work, career and contact under 0.2; tablet projects 12.8,
      learning 11.7; desktop projects 12.6, learning 10.9. Projects and Learning
      are the copy and course lists from `src/content/`, which the boards froze,
      and the hero is the years figure (the page derives 17+, the board froze
      16+). The rest is single glyph pixels in text that sits at the same place
      to the thousandth of a pixel on both sides: 22 in the tablet and desktop
      nav links, 3 in each 404 board's main. The likely cause is the fonts: the
      build loads Figtree from Google Fonts, the boards from their own static
      woff2 files in `docs/design/reference/fonts/`. The YouDemo screenshot in
      `src/content/projects/img/` is not the same file as the board's
      `docs/design/reference/img/youdemo.png`; decide which is current. Then
      either re-export the homepage boards from Claude design with the live copy
      or mask the copy on both sides, and decide whether to self-host the
      board's font files.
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

- [ ] Render `public/og.png` from the og-image board: the sharing card bakes the
      years figure into the image, so it cannot derive it from `careerStart` as
      the page does, and the page has read 17+ since December 2026
      (`calcLengthInYears` counts the current month). The board,
      `docs/design/reference/screens/og-image.html`, draws 17+ since 21 December
      2026; what is left is a 1200×630 render of it at device scale 1, for both
      `public/og.png` and the board's own `.png`.

#### Redesign

- [ ] Rewrite the How I work and contact copy in Matthew's own voice:
      `blurbs/how-i-work.md` and `blurbs/contact.md` hold draft copy for the
      redesign, kept as written until he rewrites it.
- [ ] Add a "Download CV" button to Career once a CV exists: `design-brief`
      places it under the Career intro, and `robots.txt` already reserves
      `/resume`. Nothing renders it until there is a file to point at.
- [ ] Replace the hero photo when Matthew supplies a new one: the hero still
      uses `src/assets/MatthewAkinoWittering-BW-Alpha.png`.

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
