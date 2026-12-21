# Handoff: Render the sharing card with 17+ years

Branch `feature/og-image-17-years`, cut from `develop` at `df682ad`.

## Read first

- `docs/design/reference/screens/og-image.html`: the board to render
- `docs/design/specs/assets.md`: the Brand table and the years figure
- Skills: `design-reference`, `design-brief`, `branch-and-commit`

## Done here

- The Website canvas's Open Graph board and `screens/og-image.html` now draw
  "17+" in the sticker; nothing else on the board changed
- `specs/assets.md`, `design-brief` and `content-blurbs` give the figure as 17+
  and say the card is redrawn each December
- The README Sharing item is narrowed to the render

## Plan

1. Render `docs/design/reference/screens/og-image.html` at 1200×630, device
   scale 1, by screenshotting the board's outer `<div>` as on 4 December
   (`npm run compare -- --render-references` can't reach it: README Bugs,
   Tooling). Save it as `screens/og-image.png` and as `public/og.png`; the two
   files must be identical.
2. Look at it: only the sticker's number changes from the current `og.png`.
3. `npm run format`, `npm run lint`, `npx astro check`, `npm run build`; check
   `dist/index.html` still points `og:image` at `/og.png` with the
   `og_image_alt` text.
4. Remove the Sharing item "Render `public/og.png` from the og-image board", and
   add a `### Manual testing` list after Features (the first item it holds):
   after the release to `main`, paste the site into LinkedIn's Post Inspector
   and check the card shows 17+.
5. As the final commit, delete HANDOFF.md, then push and open the PR into
   `develop` with
   `gh api repos/mjakinowittering/matthewakinowittering-astro/pulls -f title=… -f head=feature/og-image-17-years -f base=develop -F body=@<file>`.

## Out of scope

- Any other change to the card's layout or copy
- The design system's copy of `og.png` (a README Features item, Redesign)

## Open questions

- None
