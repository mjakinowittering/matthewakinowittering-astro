---
name: project-structure
description: >-
    What the folders can't tell you (generated files, what lore brings, each
    fact's one home, the helpers in src/lib/), where each kind of new file
    belongs, how components are imported through barrels and aliases, and the
    page's section order and anchor ids. Load when locating a file, deciding
    where a new component, content file, image or helper should go, writing an
    import, or changing the order or navigation of the page sections, even if
    the task only mentions one file.
---

# Project structure

Where things are and where a new one goes. The rule that matters most: each fact
has one home, so a new file joins the folder that already holds its kind rather
than starting a second.

## What the folders can't tell you

The tree itself is `ls`; these are the facts it doesn't show.

- **Generated, never edited**: `src/paraglide/` (compiled messages,
  git-ignored), and `public/favicon.ico`, `favicon-32.png` and
  `apple-touch-icon.png`, made by `npm run favicons` from two drawings:
  `public/favicon.svg`, drawn for a 16px tab, and `src/assets/favicon-64.svg`
  for icons 48px and up
- **From lore** (`.lore.json` lists them): `scripts/compare.ts`, the `ci`,
  `compare` and `deploy` workflows, and the shared skills; `links.yml` is the
  project's own. A shared skill's `project.md` is this project's
- **One home each**: the domain in `public/CNAME`, the schemas in
  `src/content.config.ts`, every UI string in `messages/en.json`, the tokens in
  `src/styles/global.css`, and the boards in `docs/design/reference/`, the
  visual source of truth
- **`src/lib/`** holds the helpers: `accomplishments.ts` (stats sorted largest
  first), `career.ts` (the career start date), `organisations.ts` (an event's
  organisation, or a build failure), `sections.ts` (the linkable sections),
  `socials.ts` (email, LinkedIn and GitHub) and `utils.ts` (date formatting and
  the years-in-product figure)
- `project.inlang/` is Paraglide's settings, English only, with its plugin
  loaded from `node_modules`
- `.nvmrc` asks for the LTS; CI's workflows pick it themselves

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
