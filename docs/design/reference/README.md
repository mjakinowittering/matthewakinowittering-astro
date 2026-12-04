# Design reference

The approved boards, exported from Claude design. **These are the source of
truth for how the site looks.** Where these files and the code disagree, the
code is wrong, unless the difference is listed under Intended differences.
Where `design-brief` and these files disagree, these files win.

| Board                        | Size     | Renders from | What it is                        |
| ---------------------------- | -------- | ------------ | --------------------------------- |
| `home-phone.png` / `.html`   | 390px    | `/`          | Homepage, phone                   |
| `home-tablet.png` / `.html`  | 1024px   | `/`          | Homepage, tablet and small laptop |
| `home-desktop.png` / `.html` | 1280px   | `/`          | Homepage, desktop                 |
| `404-phone.png` / `.html`    | 390px    | `/404`       | 404 page, phone                   |
| `404-desktop.png` / `.html`  | 1280px   | `/404`       | 404 page, desktop                 |
| `og-image.png` / `.html`     | 1200×630 | not compared | Open Graph image                  |
| `mobile-scroll.png`          | 390px    | not compared | Header and back to top on scroll  |

The first five are boards in `manifest.json`, compared by `npm run compare`
section by section. Their sections are crop bands (`sectionsAsBands`): each
runs from its top to the next one's, so the gaps between sections and the
footer are compared too.

`og-image` is not in the manifest: the build has no page that renders it. The
sharing card is the static `public/og.png`, redrawn from this board by hand.

`mobile-scroll.png` is a behaviour board: four phone frames of the header as
you scroll, with the rules beneath them. It has no `.html` and no manifest
entry.

The `.html` files are the rendered mark-up of the boards. The homepage boards
keep the design system's classes (`mw-card`, `mw-tag`, `mw-link--arrow`) and
tokens in a `<style>` block; the 404 boards have every style inline. Read them
for exact sizes, spacing, colours, borders, radii and shadows rather than
measuring the images.

## Intended differences

The build differs from the boards only here.

- **Scroll progress bar**: the board freezes it at 35%; the build tracks scroll.
  The manifest's `freeze` holds the build's bar at 35% too.
- **Download CV**: hidden until a CV exists.
- **Photo**: the board shows a dashed placeholder. The build shows Matthew's
  real photo in the same circular frame, with the same outline and offset
  shadow.
- **Years**: the board types "Sixteen years". The build derives the figure
  ("16+ years") as plain text, styled like the rest of the paragraph.
- **Copy and course lists** come from `src/content/` and `messages/`, so their
  text and length may differ from the board. Match the layout, not the words.

Only the progress bar is frozen. The photo, the years and the copy are not
masked, so they still show as differences and `npm run compare` does not exit 0
on the homepage boards (README `## Todo`, Bugs).
