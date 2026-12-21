# Design reference

The approved boards, exported from the "Matthew Akino-Wittering Website" canvas
in Claude design. **These are the source of truth for how the site looks.**
Where these files and the code disagree, the code is wrong, unless the
difference is listed under Intended differences. Where `design-brief` and these
files disagree, these files win.

| Board                               | Size     | Renders from | What it is                            |
| ----------------------------------- | -------- | ------------ | ------------------------------------- |
| `screens/home-phone`                | 390px    | `/`          | Homepage, phone                       |
| `screens/home-tablet`               | 1024px   | `/`          | Homepage, tablet and small laptop     |
| `screens/home-desktop`              | 1280px   | `/`          | Homepage, desktop                     |
| `screens/404-phone`                 | 390px    | `/404`       | 404 page, phone                       |
| `screens/404-desktop`               | 1280px   | `/404`       | 404 page, desktop                     |
| `screens/og-image`                  | 1200×630 | not compared | Open Graph image, `public/og.png`     |
| `components/favicon`                | 1200×600 | not compared | Favicon and home-screen icon          |
| `components/header-storyboard`      | 2254px   | not compared | The header and back to top on scroll  |

Each board is a `.html`, with a `.png` of it rendered on this machine. The
three homepage boards are the same mark-up, drawn at three widths.
`npm run compare -- --render-references <name>` renders only boards in the
manifest, so the last three were rendered by screenshotting each board's outer
`<div>` at its size (README `## Todo`, Bugs).

The first five are boards in `manifest.json`, compared by `npm run compare`
section by section. Their sections are crop bands (`sectionsAsBands`): each
runs from its top to the next one's, so the gaps between sections and the
footer are compared too.

The other three aren't in the manifest, because no page of the build renders
them. `og-image` is the static `public/og.png`, redrawn from this board by hand.
`favicon` draws `public/favicon.svg` and the icons `npm run favicons` makes from
it. `header-storyboard` is a behaviour board: five phone frames of the header
and back to top as you scroll, with the rules beneath them.

Every board is standalone: the design system's tokens and component styles are
inlined in a `<style>` block, keeping its classes (`mw-card`, `mw-pill`,
`mw-btn`), and the fonts and images it loads sit beside it in `fonts/` and
`img/`. Nothing loads from the network. Read them for exact sizes, spacing,
colours, borders, radii and shadows rather than measuring the images.

## Intended differences

The build differs from the boards only here.

- **Scroll progress bar**: the board draws it empty; the build tracks scroll.
  The manifest's `freeze` holds the build's bar empty too, so it never shows
  as a difference.
- **Favicon**: `src/assets/favicon-64.svg` is the board's drawing moved 3.5
  units, so it sits centred in its 64-unit square rather than top left.
  `public/favicon.svg`, for a 16px tab, keeps whole-pixel edges, so it rounds
  the board's proportions to the nearest pixel.
- **Copy and course lists** come from `src/content/` and `messages/`. The
  homepage boards drew the site's copy on 21 December 2026; when the content
  changes, the site's copy is correct and is synced back into the canvas and
  the boards exported again, rather than masked.
- **The hero photo and project screenshots** are the same artwork at the same
  size, but the build serves them as WebP and the boards as PNG, so their pixels
  differ. Both sides mark them `data-compare-mask`: their frame, size and place
  still count, their pixels don't. A board exported again from Claude design
  needs the attribute added back on those three `<img>`s.
