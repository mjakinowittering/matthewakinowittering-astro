---
name: design-reference
description: >-
    How approved designs from Claude design live in docs/design/ as boards, how
    they are the source of truth for how the project looks, and how a board is
    captured from a screen built before it had one. Load when a design export
    arrives or changes, before building anything a board draws, or when
    capturing a board from a built screen with npm run capture.
---

# Design reference

Design happens in Claude design. What it approves lands here, and from then on
**the boards are the source of truth for how it looks**. A screen built before
it had a board, such as one in a repo brought onto lore, has its board captured
from the build instead. Where the code and a board disagree, the code is wrong,
unless the difference is listed under Intended differences in
`docs/design/reference/README.md`.

## The folder

`docs/design/` comes from the `web` template. The boards live in `reference/`,
each a `.html` (standalone mark-up) and a `.png`, listed in `manifest.json` and
in `reference/README.md`'s table. Beside `reference/`, a project may add
`specs/` (prose on foundations, screens and components), `brand/` (favicon, app
icons, Open Graph image) and `tokens.json`; none is required. Boards may sit in
subfolders (`screens/`, `components/`) when there are many.

**Precedence when they disagree**: the boards, then the specs, then `CLAUDE.md`
conventions. Record it in `docs/design/README.md` if a project differs.

Read a board's `.html` for exact sizes, spacing, colours, borders, radii and
shadows, rather than measuring the `.png`. Open it in a browser and inspect it.
Building to a board, and checking the build matches it, is the loop in
`design-compare`.

## When an export arrives

1. Put each board's `.html` (and `.png`, if exported) in `reference/`, named in
   kebab-case for what it shows: `play-red-alert`, `scores-empty`. A change to
   an existing board replaces its files under the same name.
2. If there's no `.png`, make one from the `.html`:
   `npm run compare -- --render-references <name>`.
3. Add or update its entry in `manifest.json` (`design-compare`) and its row in
   `reference/README.md`.
4. Fonts and images a board loads sit beside it in `reference/` so it renders
   offline. Nothing a board loads comes from the network.
5. Any difference that is on purpose (real data where the board has
   placeholders, a live value the board froze) goes under **Intended
   differences** in `reference/README.md`, with how the compare masks or freezes
   it.

## Capturing a board from the build

A screen built before it had a board, often all of them in a repo brought onto
lore, has its board captured from the story that renders it rather than drawn
again. The build is reverse engineered into the design it shipped.

1. Point the board at the story in `manifest.json` with `story`
   (`design-compare`), opened in each theme through `globals` where the project
   has themes. Write a `Visual/...` story where no story already draws the
   state: capture only reads stories, so a screen that is a page gets a story
   too.
2. `npm run capture -- <name>` builds Storybook and, for each board with a
   `story` whose name contains a word given, opens the story at the board's
   size, frozen and waited for as compare's build side is. It saves what renders
   as the board's `.html`, then makes its `.png` from it. `--no-build` uses the
   Storybook already built.
3. Add the board's row in `reference/README.md`, saying under What it is that it
   was captured from the build.
4. Take the boards into the project's Claude design file, so the next change to
   the screen is designed from what really shipped. Its export then replaces the
   board as any export does.

Styles, fonts and images go in an `assets/` folder beside the board, each named
by its contents, and a copy any `assets/` folder already holds is used instead.
The image each `<img>` chose at the board's size is its only one. Inputs keep
their values, and the focused element and scrolled regions are put back when the
board loads. A board without a `story` is never touched, so a board drawn in
Claude design can't be overwritten. Recapture a board only when its look is
meant to change, and say so in the PR.
