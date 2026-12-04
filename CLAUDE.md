# CLAUDE.md

The always-on core for this project: invariants, the stack, the data model, and
cross-cutting conventions. Follow it precisely; do not deviate without explicit
instruction.

This is the **personal site of Matthew Akino-Wittering**, a Product Manager. It
is a single static page that tells potential employers more than a LinkedIn
profile can: who he is, how he works, where he has worked, what he has built,
and what he has studied.

**It is a hiring tool, used quietly.** Matthew is open to the right role but not
announcing it: nothing on the page says "open to work", and nothing would be
awkward if a current colleague landed on it. Getting in touch is easy but
understated. The page positions him as a **product leader and builder**; how
that shows up in layout, copy and look is in `design-brief`.

The bar for this project is **the content being right**. A wrong date, a broken
link, or a role silently missing from the timeline costs more than any visual
flaw. Every fact on the page comes from a validated content file, and the build
verifies that it still does. Favour accuracy and plainness over cleverness.

**Scope: one page, by design.** The site builds to static files and has no
server, CMS, database, analytics, or forms. Any proposal that adds a blog, a
second page type, a backend, tracking, or a contact form is out of scope and
should be raised before it is built, not after.

<!-- lore:core/principles -->

## Principles

They apply to code and to guidance (this file, the skills, the docs, the README)
alike.

- **Keep it simple**: the plainest thing that works; no cleverness to save a
  line.
- **You aren't gonna need it**: build for today's requirement, not a guessed
  one; no speculative options, abstractions or documentation of what the code
  already shows.
- **Don't repeat yourself**: one home per rule, fact or helper; elsewhere, point
  to it. Where each kind of fact lives is below.
- **Kaizen**: leave it a little better. Fix what's stale or wrong in whatever
  you touch, in small steps, rather than saving it for a rewrite.

<!-- /lore:core/principles -->

---

<!-- lore:core/docs -->

## Where things are written down

Each kind of knowledge has one home. This file stays short because the depth
lives elsewhere:

| What                                                          | Lives in                     | Read it                      |
| ------------------------------------------------------------- | ---------------------------- | ---------------------------- |
| Always-on rules, the stack, the data model                    | this file                    | always                       |
| What a feature does and why: behaviour, states, its own rules | `docs/features/<feature>.md` | before changing that feature |
| How to build in a domain: patterns, worked examples           | `.claude/skills/<name>/`     | before work in that domain   |
| How it looks: the boards are the source of truth              | `docs/design/`               | before any visible change    |
| Setup, commands and the Todo list                             | `README.md`                  | when setting up or planning  |

- **A rule that only matters inside one feature goes in that feature's doc**,
  not here. The index of feature docs is `docs/features/README.md`
  (`feature-docs`).
- **A feature doc is the what and why; a skill is the how.** A change to how a
  feature behaves updates its doc in the same PR.
- **Shared guidance comes from lore.** `.lore.json` lists the files and blocks
  lore manages, including the marked blocks in this file. Improving one is
  welcome: `lore push` offers the change to every project. A fact true only of
  this project goes in a project file instead: outside the lore blocks here, or
  in a skill's `project.md`.

<!-- /lore:core/docs -->

---

<!-- lore:core/skills -->

## Shared skills

These come from lore. **Load the matching skill before substantive work in its
domain.** Where a skill folder holds a `project.md`, read that too: it carries
this project's specifics.

| Skill               | Load when…                                                                                      |
| ------------------- | ----------------------------------------------------------------------------------------------- |
| `handoff`           | handing a feature from Claude.ai to Claude Code on a branch; a kickoff prompt or a `HANDOFF.md` |
| `todo-review`       | entering plan mode, for any plan; the README `## Todo` section: show, plan, add or prune        |
| `branch-and-commit` | starting an approved plan, naming a branch, staging, writing a commit, pushing, a PR, a release |
| `ascii-wireframes`  | any change a user will see, before it's built; a data flow worth a sequence diagram             |
| `design-reference`  | a design export from Claude design arrives, a board changes, or `npm run compare` runs          |
| `feature-docs`      | a feature is added or changes how it behaves; finding where a feature's rules live              |
| `i18n-messages`     | adding or editing a UI string or message key in `messages/en.json`                              |

<!-- /lore:core/skills -->

## Project skills

Each domain's full patterns, worked examples and workflows. **Load the matching
skill before substantive work in its domain**: the rules in this file are the
invariants; the skill is the _how_.

| Skill                     | Load when working on…                                                                                                                                               |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `design-brief`            | why the page looks and reads as it does: any visible change, the section order, or hero, how-I-work, projects, learning or contact copy                             |
| `project-structure`       | locating a file, deciding where a new file belongs, the page's section order and anchors                                                                            |
| `content-blurbs`          | the section copy in `src/content/blurbs/`: hero, How I work, Career intro, contact                                                                                  |
| `content-organisations`   | adding or editing an employer, trainer or university in `src/content/organisations/`                                                                                |
| `content-accomplishments` | the hero's stat figures in `src/content/accomplishments/`, their values, captions and order                                                                         |
| `content-events`          | adding or editing a role, course or degree in `src/content/events/`, its dates, link and body copy                                                                  |
| `rewrite-course`          | turning pasted course material into the house style for one training event (`/rewrite-course <path>`)                                                               |
| `content-projects`        | the project cards in `src/content/projects/`, their screenshots, tags and links                                                                                     |
| `content-gists`           | the "Notes and snippets" rows in `src/content/gists/`                                                                                                               |
| `components-block`        | the shared primitives in `src/components/ui/` (Section, SectionHead, Pill, Card, Tag, Button, ExternalTextLink, Icon, Doodle), `site/` (Nav, SiteFooter, BackToTop) |
| `components-sections`     | the page sections in `src/components/sections/` and their `entries/`, joining events to organisations, `Layout.astro`, `pages/`, adding a section                   |
| `styling`                 | colour tokens, typography, content body styling, Tailwind v4 in `src/styles/global.css` and class strings                                                           |

> When a skill contradicts a stale line here, the skill is the more detailed
> source, but the rules in this file always hold regardless of which skill is
> loaded.

> **Why versus how.** `design-brief` is the record of the design and why it is
> so; `design-reference` covers the boards that draw it exactly; the domain
> skills describe how the code does it today. A visible change follows all
> three, and updates the domain skill in the same PR.

---

## Stack

| Concern         | Choice                                                           |
| --------------- | ---------------------------------------------------------------- |
| Framework       | Astro 7, static output                                           |
| Language        | TypeScript                                                       |
| Runtime         | Node 22.18 or later, pinned in `.nvmrc`                          |
| Content         | Markdown in Astro content collections, validated with Zod        |
| UI copy         | Paraglide JS, English only, in `messages/en.json`                |
| Styling         | Tailwind CSS v4 via `@tailwindcss/vite`                          |
| Type            | Figtree, and Permanent Marker for the marker rule (Google Fonts) |
| Icons           | HugeIcons Free (`@hugeicons/core-free-icons`), as static SVG     |
| Dates           | date-fns                                                         |
| Formatting      | Prettier (Astro, import-sort and Tailwind plugins), from lore    |
| Linting         | ESLint 10 (TypeScript, Astro, Tailwind)                          |
| Visual checks   | Playwright and pixelmatch `npm run compare`, from lore           |
| Package manager | npm                                                              |
| Hosting         | GitHub Pages, `matthew.akinowittering.com`                       |

There is no test suite. The build and a link check are the tests: every content
file is parsed against its schema, so a bad date, a missing field or a malformed
URL fails the build, and lychee checks every link on the built page. Both run on
every PR in `.github/workflows/ci.yml`, with lint and the type check.

### Commands

| Command            | Action                                     |
| ------------------ | ------------------------------------------ |
| `npm run dev`      | Local dev server at `localhost:4321`       |
| `npm run build`    | Production build to `./dist/`              |
| `npm run preview`  | Preview the build locally                  |
| `npm run lint`     | `prettier --check .` then `eslint .`       |
| `npm run format`   | Format everything with Prettier            |
| `npx astro check`  | Type check                                 |
| `npm run compare`  | Build, then diff against the boards        |
| `npm run favicons` | Regenerate the favicon files from the SVGs |

### Deployment

`.github/workflows/build-and-deploy.yml` builds and deploys to GitHub Pages on
every push to `main`. There is no staging environment: **pushing to** `main`
**publishes**. Work lands on `develop` through PRs, and `main` only moves when
`develop` is released into it (see `branch-and-commit`). `ci.yml` checks every
PR and is a required check on both `main` and `develop`. The domain's one home
is `public/CNAME`; `site` in `astro.config.mjs` and `Host` in
`public/robots.txt` must agree with it.

## Data model

Everything on the page is driven by six content collections, defined with their
Zod schemas in `src/content.config.ts`, the schema's one home. Field-by-field
detail lives in each collection's skill.

| Collection        | Holds                                                        | Rendered by                                                 |
| ----------------- | ------------------------------------------------------------ | ----------------------------------------------------------- |
| `accomplishments` | the hero's stat cards, one figure each                       | `sections/Hero`                                             |
| `blurbs`          | intro and long copy for each section, keyed by file name     | hero, how-i-work, career, contact                           |
| `organisations`   | employers, trainers and universities                         | named on Career rows and on Learning's degree and providers |
| `events`          | roles, courses and degrees, each pointing at an organisation | `entries/Role`, `entries/Degree`, `entries/Provider`        |
| `projects`        | things built and shipped                                     | `entries/Project`                                           |
| `gists`           | GitHub gists, one row each                                   | `entries/Gist`                                              |

### How events meet organisations

```
organisations/employer/acorn-i.md         events/employment/2019-08/acorn-i/product-lead.md
---                                       ---
id: acorn-i            <───────────────   organisationId: acorn-i
type: employer                            type: employment
---                                       ---
```

| Event `type` | Organisation `type` | Section  | Event file lives in                  |
| ------------ | ------------------- | -------- | ------------------------------------ |
| `employment` | `employer`          | Career   | `events/employment/<yyyy-mm>/<org>/` |
| `training`   | `trainer`           | Learning | `events/courses/<yyyy-mm>/<org>/`    |
| `education`  | `university`        | Learning | `events/courses/<yyyy-mm>/<org>/`    |

The join is on the organisation's **frontmatter** `id`, not its file path: the
`organisations` loader keys each entry by that `id`. A mistyped `organisationId`
fails the build: the sections resolve each event through `getOrganisation()` in
`src/lib/organisations.ts`, which throws on a missing one. See
`components-sections`.

### Derived, never stored

These are computed at render time and must never be written into a content file:
a provider's course count and latest course date, and the "N+ years" figure. How
the years figure is derived, and its rules, are in
`docs/features/years-in-product.md`.

---

## Rules

These hold everywhere, alongside lore's Code and Workflow below. The worked
examples behind each live in the matching skill: load it before doing the work,
but never break a rule here because a skill wasn't loaded.

### Content

- **Facts about Matthew live in** `src/content/`, never in a component
- **UI copy lives in** `messages/en.json`, never as English in a component, a
  page or `src/lib/`: section titles, button text, `alt` text, page metadata.
  Read it as `m.<key>()`; details in `i18n-messages`
- **Site-wide facts have one home**, imported, never retyped: his name is the
  `site_name` message, and the social links are `src/lib/socials.ts`. A fact
  still retyped in two places is a Todo item in `README.md`
- Content files are `.md`. Use `.mdx` only when the body must import or compute
  something (`hero.mdx` derives the years in product)
- A new frontmatter field is added to its schema in `content.config.ts` **in the
  same commit** as the first file that uses it, and rendered by the component in
  that commit too. A field nothing renders is dead weight, not "for later"
- Dates are **quoted ISO 8601 strings with an offset**:
  `'2019-08-05T00:00:00+00:00'`. An ongoing role or course has **no** `dateTo`,
  never a far-future date
- After adding or renaming an event or organisation, **build and look for it on
  the page**
- Order comes from data: `index` for projects, dates for the timelines. Never
  reorder by moving markup around

### Writing

- British English throughout, as lore's Code block says
- **No em dashes** in site copy (anything under `src/content/`), use a comma or
  restructure the sentence. The en dash `–` in a date range
  (`Aug 2019 – Present`) is correct and stays
- Bodies are flowing prose: no headings, no bullet lists, no "About this course"
  scaffolding. Each content skill sets the voice, tense and length for its type
- Never invent a metric, outcome or detail. Every number on the page is
  Matthew's

### Code, for this site

- **Static only.** No SSR adapter, no API endpoints, no client-side `fetch`.
  What the page shows is decided at build time
- Components are `.astro`, and the page ships no UI framework. A value that must
  stay live after the build would need an island and a framework: raise it
  before adding one
- **Destructure once, spread once.** Pull shared values out of `entry.data` once
  in the frontmatter and reuse them; pass a shared props object with
  `{...props}` rather than retyping the same props
- Each component file is named for what it is, never `index.astro`. Each folder
  under `src/components/` has an `index.ts` barrel re-exporting its `.astro`
  components by name; a new component is added to its folder's barrel
- Import components by name from their folder's barrel
  (`import { Button, Section } from '@components/ui'`), but relatively
  (`./Icon.astro`) from inside the same folder, so a barrel never imports itself
- Import `src/lib/`, `src/layouts/` and `src/assets/` through `@lib/*`,
  `@layouts/*` and `@assets/*`, and messages through `@paraglide/messages.js`;
  never a `../` chain. `src/paraglide/` is compiled by the Vite plugin and
  ignored by git; never edit it
- Every collection entry is read through `getCollection` / `getEntry` and
  rendered with `render()`, never read from disk directly
- An explicit `interface Props` on every component that takes props

### Styling and assets

- **Colours are tokens in** `src/styles/global.css`, never a hex value or a
  stock Tailwind palette colour (`gray-300`) in a component; stock colours are
  switched off, so they don't compile. A new colour gets a token there with a
  comment saying what it is for. Details in `styling`
- **Type is Figtree.** Permanent Marker is for the marker rule in `design-brief`
  only: short accents, always real text, never body copy
- Images go through `astro:assets` `<Image>` with meaningful `alt` text. A
  collection's images sit in an `img/` folder beside its content files and are
  referenced relatively (`./img/youdemo.png`)
- Every external link opens in a new tab with `rel="noopener"`: use
  `ExternalTextLink` or `Button external` rather than writing the attributes by
  hand
- Icons come from Hugeicons Free, rendered as static inline SVG through
  `ui/Icon.astro`; never mix in another set. How icons are labelled is under
  Accessibility below
- **One theme, light.** The site has no dark mode: no theme toggle, no `dark:`
  variants, no `prefers-color-scheme` styles
- **Mobile first.** Base styles are for a phone (320px to 390px wide), and `sm:`
  / `md:` / `lg:` add to them. Check every visible change at phone, tablet and
  desktop widths

### Accessibility

Accessibility is built in, not bolted on. Target **WCAG 2.2 AA**, and treat a
screen reader user and a dyslexic reader as primary audiences. A gap between
these rules and the code is a Bugs item in `README.md`'s Todo list.

- **Semantic HTML first.** One `<h1>`; headings descend in order without
  skipping; `header`, `nav`, `main` and `footer` landmarks; a "Skip to content"
  link as the first focusable element
- **Real controls.** `<a href>` to go somewhere, `<button>` to do something,
  native `<details>`/`<summary>` for expanders. Never a click handler on a `div`
  or `span`. An `<a>` always has an `href`
- **Keyboard.** Everything interactive is reachable and usable by keyboard in a
  sensible order, with a clearly visible focus style. Never remove `outline`
  without a replacement. Navigation works at every width, including on a phone
- **Text alternatives.** Meaningful images get descriptive `alt`; purely
  decorative images get `alt=""`; decorative icons and doodles get
  `aria-hidden="true"`; an icon that carries meaning gets `role="img"` and an
  `aria-label`; icon-only links and buttons get an `aria-label`. All of it comes
  from `messages/en.json`
- **New tabs are announced.** A link that opens a new tab says so to assistive
  tech (visually hidden "opens in a new tab"), built into `ExternalTextLink` and
  `Button external` rather than repeated by hand
- **Contrast.** Body text at least 4.5:1, large text and UI edges at least 3:1.
  Never use colour alone to carry meaning
- **Readable text.** `lang="en-GB"`; body copy left-aligned (headings, labels
  and short statements may be centred), never justified; comfortable line length
  (about 70 characters) and line height; no text baked into images. Display or
  handwritten fonts are for short accents only and are always real text
- **Motion.** No autoplaying animation; honour `prefers-reduced-motion`
- **Zoom.** The viewport tag is `width=device-width, initial-scale=1` and never
  blocks zoom; layouts hold at 200% zoom and 320px wide

### Workflow, for this site

- A visible change follows `design-brief` as well as the wireframe and the
  boards
- The project's checks before committing, after format and lint, are
  `npx astro check` and `npm run build`, with `npm run compare` for anything a
  board draws
- Before opening a PR with a visible change: a keyboard-only pass and a screen
  reader pass (VoiceOver or NVDA) over what changed. Automated checks such as
  axe are welcome, but raise them first: they are new tooling

---

<!-- lore:core/code -->

## Code

- TypeScript, strict. No `any`: use `unknown` and narrow. Explicit return types
  on exported functions.
- A constant, type or function that already has a home **is imported from it**,
  never retyped. A second copy is a divergence waiting for the next edit.
- No `console.log` in committed code; `console.error` only for genuine,
  otherwise-invisible failures.
- A fire-and-forget promise (`void doThing()`) always carries a `.catch`.
- All UI copy goes through Paraglide (`m.*`), errors included (`i18n-messages`).
- **British English** in copy, docs and comments: organisation, prioritise,
  behaviour.
- Formatting, import order and class order are Prettier's job. A PostToolUse
  hook runs `npm run format` after every edit; never hand-sort.

<!-- /lore:core/code -->

---

<!-- lore:core/workflow -->

## Workflow

- **Plan against the current `develop`**: check `git status`, then
  `git switch develop && git pull --ff-only` before exploring for a plan
  (`todo-review` holds the plan's shape).
- **Designed on Claude.ai, built in Claude Code**: a feature talked through and
  drawn on Claude.ai reaches Claude Code as a pushed branch with a `HANDOFF.md`
  plan, picked up from a kickoff prompt (`handoff`).
- **Draw before building**: any change a user will see gets an ASCII wireframe
  the user approves first (`ascii-wireframes`), unless an approved board in
  `docs/design/reference/` already draws it.
- **Match the boards**: anything with a board is checked with `npm run compare`
  until every row reads 0 pixels, and the whole run exits 0 before handing over
  (`design-reference`).
- **One branch per plan**: `feature/…`, `bug/…` or `docs/…`, cut off `develop`
  as the plan's first step. PRs target `develop`; `main` is production and only
  moves in a release (`branch-and-commit`).
- **Before committing**: `npm run format`, `npm run lint`, then the project's
  check and test scripts and `npm run compare`, all clean.
- **Hand over** by listing every file created or modified, and any assumption
  the request didn't make explicit. Kaizen fixes in files you touched are
  welcome: name them in the handover rather than slipping them in.
- **Scripted edits must assert their target matched.** The format hook reformats
  files, so a `sed` or `python` replace written against a remembered shape can
  silently match nothing. Re-read the file, assert the old text is present, and
  re-read the result.

<!-- /lore:core/workflow -->
