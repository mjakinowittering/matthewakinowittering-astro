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
that shows up is in `design-brief`, `design-look` and `design-layout`.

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
  welcome: `lore push` offers the change to every project (`lore-sync`). A fact
  true only of this project goes in a project file instead: outside the lore
  blocks here, or in a skill's `project.md` (`writing-skills`).

<!-- /lore:core/docs -->

---

<!-- lore:core/skills -->

## Skills

Claude Code lists every skill, lore's and this project's own, with when to load
it. **Load the matching skill before substantive work in its domain.** Where a
skill folder holds a `project.md`, read that too: it carries this project's
specifics, and any rule it overrides under `## Overrides`.

<!-- /lore:core/skills -->

---

## Stack

| Concern         | Choice                                                         |
| --------------- | -------------------------------------------------------------- |
| Framework       | Astro 7, static output                                         |
| Language        | TypeScript                                                     |
| Runtime         | Node 22.23.4 or later, as Astro needs; `.nvmrc` picks the LTS  |
| Content         | Markdown in Astro content collections, validated with Zod      |
| UI copy         | Paraglide JS, English only, in `messages/en.json`              |
| Styling         | Tailwind CSS v4 via `@tailwindcss/vite`                        |
| Type            | Figtree, and Permanent Marker for the marker rule, self-hosted |
| Icons           | HugeIcons Free (`@hugeicons/core-free-icons`), as static SVG   |
| Dates           | date-fns                                                       |
| Formatting      | Prettier (Astro, import-sort and Tailwind plugins), from lore  |
| Linting         | ESLint 10 (TypeScript, Astro, Tailwind)                        |
| Visual checks   | Playwright and pixelmatch `npm run compare`, from lore         |
| Package manager | npm                                                            |
| Hosting         | GitHub Pages, `matthew.akinowittering.com`                     |

There is no test suite. The build and a link check are the tests: every content
file is parsed against its schema, so a bad date, a missing field or a malformed
URL fails the build, and lychee checks every link on the built page. Every PR
check must pass before a merge (`branch-and-commit`).

**Pushing to `main` publishes**: `deploy.yml` deploys it to GitHub Pages, with
no staging. The domain's one home is `public/CNAME`; `site` in
`astro.config.mjs` and `Host` in `public/robots.txt` must agree with it.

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

Each event points at its organisation by the organisation's **frontmatter**
`id`, not its file path, and a mistyped `organisationId` fails the build
(`content-events`, `components-sections`).

**Derived, never stored**: a provider's course count and latest course date, and
the "N+ years" figure, are computed at render time and never written into a
content file (`docs/features/years-in-product.md`).

---

## Rules

These hold everywhere, alongside lore's Code and Workflow below. The worked
examples behind each live in the matching skill: load it before doing the work,
but never break a rule here because a skill wasn't loaded.

### Content

- **Facts about Matthew live in** `src/content/`, never in a component
- **UI copy lives in** `messages/en.json`, never as English in a component, a
  page or `src/lib/`: section titles, button text, `alt` text, page metadata
  (`i18n-messages`)
- **Site-wide facts have one home**, imported, never retyped: his name is the
  `site_name` message, and the social links are `src/lib/socials.ts`
- Content files are `.md`; `.mdx` only when the body must import or compute
  something
- A new frontmatter field joins its schema, and the component that renders it,
  **in the same commit** as the first file that uses it
- Dates are quoted ISO 8601 strings with an offset, and an ongoing role or
  course has **no** `dateTo` (`content-events`)
- After adding or renaming an event or organisation, **build and look for it on
  the page**
- Order comes from data: `index` for projects, dates for the timelines, never
  the order of the markup
- Bodies are flowing prose: no headings, no bullet lists. Each content skill
  sets the voice, tense and length for its type

### Code, for this site

- **Static only.** No SSR adapter, no API endpoints, no client-side `fetch`.
  What the page shows is decided at build time
- Components are `.astro`, and the page ships no UI framework. A value that must
  stay live after the build would need an island and a framework: raise it
  before adding one
- Components are imported from their folder's barrel, and `src/` through the `@`
  aliases, never a `../` chain (`project-structure`). Never edit
  `src/paraglide/`: it is compiled
- Every collection entry is read through `getCollection` / `getEntry` and
  rendered with `render()`, never read from disk directly
- An explicit `interface Props` on every component that takes props

### Styling and assets

- **Colours are tokens in** `src/styles/global.css`, never a hex value or a
  stock Tailwind colour in a component (`styling`)
- **Type is Figtree.** Permanent Marker is for the marker rule in `design-look`
  only: short accents, always real text, never body copy
- Images go through `astro:assets` `<Image>` with meaningful `alt` text
- External links go through `ExternalTextLink` or `Button external`, never
  `target="_blank"` by hand (`components-block`)
- Icons are Hugeicons Free through `ui/Icon.astro`; never mix in another set
- **One theme, light.** No dark mode: no theme toggle, no `dark:` variants, no
  `prefers-color-scheme` styles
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

- A visible change follows the design skills for what it is and why
  (`design-brief`, `design-look`, `design-layout`), the boards and wireframe for
  exactly how it looks (`design-reference`, `ascii-wireframes`), and the domain
  skill for how the code does it today, which is updated in the same PR
- The project's checks before committing, after format and lint, are
  `npx astro check` and `npm run build`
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
- **Prose follows `house-style`**: British English, no em dashes, never an
  invented figure. Load it before writing copy, docs, comments or guidance.
- Formatting, import order and class order are Prettier's job. A PostToolUse
  hook formats each file after it is edited; never hand-sort.

<!-- /lore:core/code -->

<!-- lore:web/ui -->

## UI

- All UI copy goes through Paraglide (`m.*`), errors included (`i18n-messages`).
- **Draw before building**: any change a user will see gets an ASCII wireframe
  the user approves first (`ascii-wireframes`), unless an approved board in
  `docs/design/reference/` already draws it.
- **Match the boards**: anything with a board is checked with `npm run compare`
  until every row reads 0 pixels, and the whole run exits 0 before committing
  and handing over (`design-compare`).

<!-- /lore:web/ui -->

---

<!-- lore:core/workflow -->

## Workflow

- **Plan against the current `develop`**: check `git status`, then
  `git switch develop && git pull --ff-only` before exploring for a plan
  (`planning` holds the plan's shape).
- **Designed on Claude.ai, built in Claude Code**: a feature talked through and
  drawn on Claude.ai reaches Claude Code as a pushed branch with a `HANDOFF.md`
  plan, picked up from a kickoff prompt (`handoff`).
- **One branch per plan**: `feature/…`, `bug/…` or `docs/…`, cut off `develop`
  as the plan's first step. PRs target `develop`; `main` is production and only
  moves in a release (`branch-and-commit`).
- **Before committing**: `npm run format`, then the `checks` skill, all clean.
  It runs the lint, check and test scripts in a subagent and reports what
  failed; finding the cause and fixing it stays in this session.
- **CI checks every PR**: the stack's `ci.yml` and web's `compare.yml` run the
  same checks again, and a PR merges only once they pass.
- **Hand over** by listing every file created or modified, and any assumption
  the request didn't make explicit. Kaizen fixes in files you touched are
  welcome: name them in the handover rather than slipping them in.
- **Scripted edits must assert their target matched.** The format hook reformats
  files, so a `sed` or `python` replace written against a remembered shape can
  silently match nothing. Re-read the file, assert the old text is present, and
  re-read the result.

<!-- /lore:core/workflow -->
