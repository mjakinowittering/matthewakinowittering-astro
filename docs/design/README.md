# Design

The approved design, from Claude design: the "Matthew Akino-Wittering Website"
canvas and the "Matthew Akino-Wittering Design System". How these files are used
is in the `design-reference` skill; why the page looks as it does is in
`design-brief`.

| Path          | What it is                                                                                                                     |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| `reference/`  | The boards, in `screens/` and `components/`, with the fonts and images they load and `manifest.json`. **The source of truth.** |
| `tokens.json` | Every design token, with a usage note each. `src/styles/global.css` must agree with it                                         |
| `specs/`      | The design system's rules in prose: `foundations.md`, `components.md`, `assets.md`                                             |

Precedence when they disagree: the reference boards, then `tokens.json` and
`specs/`, then `design-brief`, then `CLAUDE.md`'s conventions.

## Status

Synced with the Website canvas and the design system on 21 December 2026.
Neither had changed since the 4 December sync: the boards, `tokens.json` and
`specs/` all still match, and `src/styles/global.css` agrees with every token.
The YouDemo screenshot was the one gap: the site's artwork is current, so it
replaced the older one on the canvas and in `reference/img/`. The canvas still
holds older homepage copy and course lists, and the design system's Brand and
Screenshots files predate the site's; both are README `## Todo` items.

Approved: the homepage at 390, 1024 and 1280px, the 404 page at 390 and 1280px,
the Open Graph image, the favicon and home-screen icon, and the header's scroll
storyboard below 900px. All of them are built. The older "Matthew
Akino-Wittering Redesign" canvas is superseded: its colour swatches and
comparisons were decided in the redesign, and its mobile scroll board is
replaced by the header storyboard.
