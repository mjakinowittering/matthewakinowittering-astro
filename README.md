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

Needs Node 22.23.4 or later, as Astro does. `.nvmrc` asks for the current LTS,
which is what CI runs, so `nvm install` then `nvm use` picks it up. Then:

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
`.github/workflows/deploy.yml`. There is no separate staging environment, so
work is merged into `develop` first and released to `main` from there.

## Todo

### Bugs

### Features

#### Projects

- [ ] Finish checking the DyslexicWriter card: the screen reader pass
      `CLAUDE.md` asks for is still owed. Its layout has been checked at phone,
      tablet and desktop widths in the redesign; confirm with VoiceOver or NVDA
      that the card reads in order and that its `alt` text reads well aloud.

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
      needed on Astro 7.5.3; retry after the next upgrade with
      `npm run astro check`.
- [ ] Unpin `eslint-plugin-tailwindcss` from exactly `4.0.6` once it understands
      Tailwind v4 line heights: from 4.1.0 its `no-unnecessary-arbitrary-value`
      rule suggests `leading-1.2` for `leading-[1.2]`, but v4 makes no CSS for
      `leading-1.2`, and reads `leading-1.25` as a multiple of `--spacing`, so
      its `--fix` would break every line height. Still wrong in 4.4.0 and
      4.4.1-beta.1, and the rule has no options. Retry with `npm run lint` on
      each new plugin release; warnings on `leading-[…]` mean it is still wrong.
- [ ] Split the project skills that run past `writing-skills`' guide of about
      150 lines: `design-brief` (447) and `components-block` (239). Split where
      the triggers differ, such as `design-brief`'s look and rules apart from
      its section-by-section layout and copy, so each loads only for its own
      work. Lore's own `handoff` and `todo` run long too, but those are a
      `lore push`, not a change here.
- [ ] Slim the project's own text in `CLAUDE.md`: about 270 lines sit outside
      the lore blocks, against `writing-skills`' guide of about 100. The
      Commands table repeats the README's, whose home it is; Stack's workflow
      table, Data model's join walkthrough and the Content, Code and Styling
      rules each have a skill (`components-sections`, the `content-*` skills,
      `styling`) that could hold their depth. Decide with Matthew which rules
      must stay always-on before moving any.
- [ ] Replace the copied folder tree in `project-structure` with what the tree
      can't tell: `writing-skills` says never copy the file tree, as it goes
      stale faster than the skill. The tree is accurate today; keep "Where a new
      file goes", the page order and the anchor couplings, and the few notes the
      tree carries that `ls` can't show (generated favicons, the git-ignored
      `src/paraglide/`).

### Manual testing

#### Sharing

- [ ] Check the sharing card shows 17+ on LinkedIn, after the release to `main`:
      paste `https://matthew.akinowittering.com` into LinkedIn's
      [Post Inspector](https://www.linkedin.com/post-inspector/), which also
      refreshes LinkedIn's cached copy. The card's sticker should read "17+
      years in product", not 16+.
