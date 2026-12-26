---
name: project-structure
description: >-
    The folder tree, where each kind of file belongs, and the page's section
    order and anchor ids. Load when locating a file, deciding where a new
    component, content file, image or helper should go, or changing the order or
    navigation of the page sections, even if the task only mentions one file.
---

# Project structure

## Tree

```
├── CLAUDE.md                      always-on rules
├── .lore.json                     what lore manages here, and the commit last pulled
├── .nvmrc                         lts/*, for nvm use; CI's workflows pick the LTS themselves
├── .claude/skills/                skills, one folder each; lore's carry a project.md
├── .github/workflows/             ci, compare and deploy from lore, links our own (CLAUDE.md, Stack)
├── astro.config.mjs               the mdx integration, Tailwind and Paraglide Vite plugins, site
├── docs/design/reference/         the approved boards and manifest.json: the visual source of truth
├── docs/features/                 one doc per feature, indexed in its README.md
├── messages/en.json               every UI string, read as m.<key>()
├── project.inlang/                Paraglide settings (English only), plugin loaded from node_modules
├── public/
│   ├── CNAME                      the domain's one home
│   ├── favicon.svg                the 16-unit favicon, drawn for a 16px tab; also a source
│   ├── favicon.ico, favicon-32.png, apple-touch-icon.png  generated: npm run favicons
│   ├── og.png                     the 1200 by 630 sharing card
│   └── robots.txt
├── scripts/compare.ts            npm run compare: the build against the boards (from lore)
├── scripts/build-favicons.mjs    npm run favicons: the icon files from the two drawings
└── src/
    ├── assets/                    images imported by components (the hero photo), and
    │                              favicon-64.svg, the drawing for icons 48px and up
    │   └── fonts/                 the self-hosted woff2 files and their licences
    ├── content.config.ts          the six collection schemas
    ├── content/
    │   ├── accomplishments/       one .md per hero stat
    │   ├── blurbs/                one file per section's copy, keyed by name
    │   ├── organisations/
    │   │   ├── employer/          one .md per employer
    │   │   ├── trainer/           one .md per course provider
    │   │   └── university/        one .md per university
    │   ├── events/
    │   │   ├── employment/<yyyy-mm>/<org>/  one .md per role
    │   │   └── courses/<yyyy-mm>/<org>/     one .md per course or degree
    │   ├── gists/                 one .md per gist
    │   └── projects/              one .md per project + img/
    ├── components/
    │   ├── ui/                    shared primitives, no content knowledge
    │   ├── site/                  page chrome: Nav, SiteFooter, BackToTop
    │   ├── content/               components content files import (CareerLength)
    │   ├── sections/              one file per page section: Hero, Projects,
    │   │                          HowIWork, Career, Learning, Contact
    │   └── entries/               one content entry each: Project, Gist,
    │                              Role, Degree, Provider
    ├── layouts/Layout.astro       <head>, sharing tags, fonts, body shell
    ├── lib/
    │   ├── accomplishments.ts     stats sorted largest first, and their formatting
    │   ├── career.ts              the career start date, from the careerStart event
    │   ├── organisations.ts       an event's organisation, or a build failure
    │   ├── sections.ts            the linkable sections: label, href, pill tone
    │   ├── socials.ts             the email address, LinkedIn and GitHub links
    │   └── utils.ts               date formatting and the years-in-product figure
    ├── paraglide/                 compiled messages; generated, git-ignored
    ├── pages/
    │   ├── index.astro            composes the sections in order
    │   └── 404.astro
    └── styles/global.css          Tailwind import, @theme tokens, link, progress bar
```

## Where a new file goes

| Adding…                                  | Goes in                                                            |
| ---------------------------------------- | ------------------------------------------------------------------ |
| a role                                   | `src/content/events/employment/<yyyy-mm>/<org-folder>/<role>.md`   |
| a course or degree                       | `src/content/events/courses/<yyyy-mm>/<org-folder>/<course>.md`    |
| an employer, trainer or university       | `src/content/organisations/<type>/<id>.md`                         |
| a UI string                              | `messages/en.json` (see **`i18n-messages`**)                       |
| a project or its screenshot              | `src/content/projects/`, image in `projects/img/`                  |
| a gist                                   | `src/content/gists/` (see **`content-gists`**)                     |
| a primitive used by two or more sections | `src/components/ui/`                                               |
| a page section                           | `src/components/sections/`                                         |
| a component rendering one content entry  | `src/components/entries/`                                          |
| a hero stat                              | `src/content/accomplishments/` (see **`content-accomplishments`**) |
| a component a content file imports       | `src/components/content/`                                          |
| any new `.astro` component               | also a line in its folder's `index.ts` barrel                      |
| a helper (no DOM; may read a collection) | `src/lib/`                                                         |
| an image a component imports             | `src/assets/`                                                      |
| a font file `global.css` loads           | `src/assets/fonts/`                                                |
| a file served at a fixed URL             | `public/`                                                          |

`<org-folder>` is a readable folder for grouping and does not have to equal the
organisation's `id` (`andalucia.com/` holds `organisationId: andalucia`). The
`organisationId` inside the file is what joins it.

## Imports and barrels

- Each component file is named for what it is, never `index.astro`. Each folder
  under `src/components/` has an `index.ts` barrel re-exporting its `.astro`
  components by name; a new component is added to its folder's barrel
- Import components by name from their folder's barrel
  (`import { Button, Section } from '@components/ui'`), but relatively
  (`./Icon.astro`) from inside the same folder, so a barrel never imports itself
- Import `src/lib/`, `src/layouts/` and `src/assets/` through `@lib/*`,
  `@layouts/*` and `@assets/*`, and messages through `@paraglide/messages.js`;
  never a `../` chain

## Page order and anchors

`src/pages/index.astro` is the only place the order is set:

| #   | Section    | Component           | `id`         | In nav | Band | Pill   |
| --- | ---------- | ------------------- | ------------ | ------ | ---- | ------ |
| 1   | Hero       | `sections/Hero`     | `top`        | no     | sand | none   |
| 2   | Projects   | `sections/Projects` | `projects`   | yes    | base | yellow |
| 3   | How I work | `sections/HowIWork` | `how-i-work` | yes    | sand | blue   |
| 4   | Career     | `sections/Career`   | `career`     | yes    | base | green  |
| 5   | Learning   | `sections/Learning` | `learning`   | yes    | sand | pink   |
| 6   | Contact    | `sections/Contact`  | `contact`    | no     | base | teal   |

A 1.5px ink rule separates each section from the one above it.

Two couplings to keep in step when reordering or adding:

- An `href="/#x"` in `src/lib/sections.ts`, or on a `Button` such as the hero's
  "See what I've built" (`#projects`) and "Get in touch" (`#contact`), needs a
  section with `id="x"`. Removing or renaming an id breaks the link silently
- Sections alternate base and sand (`Section alt`) bands. Moving one usually
  means flipping `alt` on its neighbours so two sand bands never touch
