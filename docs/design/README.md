# Design

The approved design, from Claude design: the "Matthew Akino-Wittering Website"
canvas and the "Matthew Akino-Wittering Design System". How these files are used
is in the `design-reference` skill; why the page looks as it does is in
`design-brief`, `design-look` and `design-layout`.

| Path          | What it is                                                                                                                     |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| `reference/`  | The boards, in `screens/` and `components/`, with the fonts and images they load and `manifest.json`. **The source of truth.** |
| `tokens.json` | Every design token, with a usage note each. `src/styles/global.css` must agree with it                                         |
| `specs/`      | The design system's rules in prose: `foundations.md`, `components.md`, `assets.md`                                             |

Precedence when they disagree: the reference boards, then `tokens.json` and
`specs/`, then `design-brief`, `design-look` and `design-layout`, then
`CLAUDE.md`'s conventions.

## Status

On 23 December 2026 the mail, navigation, briefcase and chat bubble icons were
redrawn from Hugeicons 4.5.1, in the Website canvas and in the homepage and 404
boards alike. Nothing else on them changed.

Synced with the Website canvas and the design system on 21 December 2026.
Neither had changed since 4 December: `tokens.json` and `specs/` still match,
and `src/styles/global.css` agrees with every token. The homepage boards had
frozen older copy and the older YouDemo screenshot; the site's are correct, so
both were synced back into the canvas and the boards exported again. The design
system's Brand and Screenshots files still predate the site's (README
`## Todo`).

Approved: the homepage at 390, 1024 and 1280px, the 404 page at 390 and 1280px,
the Open Graph image, the favicon and home-screen icon, and the header's scroll
storyboard below 900px. All of them are built. The older "Matthew
Akino-Wittering Redesign" canvas is superseded: its colour swatches and
comparisons were decided in the redesign, and its mobile scroll board is
replaced by the header storyboard.
