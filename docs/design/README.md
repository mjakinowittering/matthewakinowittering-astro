# Design

The approved design, from Claude design. How these files are used is in the
`design-reference` skill; why the page looks as it does is in `design-brief`.

| Path         | What it is                                                                                  |
| ------------ | ------------------------------------------------------------------------------------------- |
| `reference/` | The boards: a `.html` and a `.png` for each, plus `manifest.json`. **The source of truth.** |

There is no `tokens.json` and no `specs/` folder: the tokens live in
`src/styles/global.css` (`styling`), and the prose in `design-brief`.

Precedence when they disagree: the reference boards, then `design-brief`, then
`CLAUDE.md`'s conventions.

## Status

Approved: the homepage at 390, 1024 and 1280px, the 404 page at 390 and 1280px,
the Open Graph image, and the mobile scroll behaviour board. These came from the
redesign (`feature/redesign`).
