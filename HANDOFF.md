# Handoff: Match the body line height, 404 pills, favicon and og.png to the boards

Branch `bug/line-height-pills-favicon-og-image`, cut from `develop` at
`4cfd07e`.

## Read first

- README `## Todo`, Bugs: "Set the body line height to 1.5", "Make the 404
  page's link pills 36px tall", "Redraw the favicon to match…", "Check
  `public/og.png` against…", and "Make `npm run compare` exit 0"
- `docs/design/reference/screens/404-*.html`, `screens/home-*.html`,
  `screens/og-image.html`, `components/favicon.html`: the boards to match
- `docs/design/reference/README.md`, Intended differences: the favicon entry
- Skills: `styling`, `components-block`, `design-reference`, `todo-review`,
  `branch-and-commit`

## Done here

- The favicon item records the decisions: the board's shapes centred in the
  64-unit square, and the 16-unit drawing redrawn to the board's proportions
  with whole-pixel edges
- `docs/design/reference/README.md`: the favicon is an intended difference, as
  above

## Plan

1. **Body line height**: `leading-[1.6]` to `leading-[1.5]` on `<body>` in
   `src/layouts/Layout.astro`. Check Notes and snippets
   (`sections/Projects.astro`, `leading-normal`) still matches its board, and
   drop the override if it is now redundant. Update the body row in `styling`
2. **404 pills**: the link kind in `ui/Pill.astro` from `box-content min-h-9` to
   `border-box`, so it is 36px including its border, as the board's
   `.mw-pill--link`. It still meets the 24px target
3. **Favicon**: redraw `src/assets/favicon-64.svg` as the board's 64-unit
   drawing moved +3.5 units on both axes (shadow at 6.5, a 54-unit card at 5
   with a 3-unit stroke, the "M" and swish moved with them). Redraw
   `public/favicon.svg` to the same proportions on a 16-unit grid, edges on
   whole pixels. Run `npm run favicons` and commit what it writes. Look at the
   tab icon at 16 and 32px and the home-screen icon at 180px
4. **og.png**: replace `public/og.png` with a 1200×630 render of
   `screens/og-image.html` at device scale 1 (the board's `.png` once
   re-rendered on this machine). Check `og_image_alt` still describes it
5. `npm run format`, `npm run lint`, `npx astro check`, `npm run build`, then
   the full `npm run compare`. The 404 boards should read 0 pixels for every
   section. Rewrite the compare item with the homepage's new numbers; what is
   left there should be copy and course lists only
6. A keyboard-only pass and a screen reader pass over the 404 page's pills.
   Check the page at phone, tablet and desktop widths
7. Remove the four finished items from Bugs and run
   `npx prettier --write README.md`; then, as the final commit, delete
   HANDOFF.md, push and open the PR into `develop`

## Out of scope

- The homepage's copy differences and the YouDemo screenshot question, which
  stay in the compare item
- Rendering boards outside the manifest, which is a lore change

## Open questions

- None
