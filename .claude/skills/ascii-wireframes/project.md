# ASCII wireframes: Matthew's site

**Load `design-brief` and `design-layout` before drawing**, and check each
drawing against it before showing it. Where a board in `docs/design/reference/`
already draws the element, the wireframe follows the board. After building,
measure with `npm run compare` (`design-reference`).

## States to draw

The content files decide what renders, so the gaps are where the surprise hides:

- a role that is ongoing (no `dateTo`, "Present") and one that has ended
- a course row with a Certificate link and one without, and a provider closed
  and opened
- a project with a screenshot and one on the striped placeholder; with and
  without `sourceUri`
- an organisation with one event and one with several
- copy longer than the sample: a long course title, a three-line subtitle

## Widths

Phone first, then wider (`CLAUDE.md`, Styling and assets). Below 900px the nav
links move into a menu, below `sm` the header's social buttons go and the
doodles hide, and two-column rows wrap. Draw the width where the change is
hardest to fit, and each width where the layout differs. A phone drawing is
about 40 columns wide.

## Neighbours, copy and icons

- Show whether the change lands on a plain or an `alt` band.
- Use the real strings from `messages/en.json` and the blurbs ("Where I've
  worked", "Certificate").
- Icons are **Hugeicons**: name the Hugeicons icon in the notes, and say whether
  each is decorative or carries meaning; how each is labelled is in `CLAUDE.md`,
  Accessibility.

## Extra vocabulary

| Element         | Draw it as                                           |
| --------------- | ---------------------------------------------------- |
| ghost button    | `( Label )`, beside `[ Label ]` for the primary      |
| text link       | `_Certificate_ [external]`                           |
| tag pill        | `{ No backend }`                                     |
| `alt` band      | a full-width row of `.` above and below the section  |
| meta line's `·` | `-`, since the `·` itself is outside printable ASCII |
