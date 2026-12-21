# Handoff: Match the homepage build to its boards

Branch `bug/match-homepage-boards`, cut from `develop` at `1ae09e6`.

## Read first

- README `## Todo`, Bugs, Tooling: "Make `npm run compare` exit 0", which lists
  every difference by section and width
- `docs/design/reference/screens/home-{phone,tablet,desktop}.html`: the boards,
  which win wherever they and the build disagree
- `docs/design/reference/README.md`, Intended differences: the new image mask
- Skills: `design-reference`, `styling`, `components-block`,
  `components-sections`, `branch-and-commit`

## Done here

- The three homepage boards mark the hero photo and both project screenshots
  `data-compare-mask`, recorded under Intended differences
- The finished "Refresh the design system's files" Features item is removed: the
  design system now holds the site's brand files, YouDemo screenshot and 17+
  sticker

## Plan

1. Mask the same images in the build: `data-compare-mask` on the hero photo's
   `<Image>` in `sections/Hero.astro` and the screenshot's `<Image>` in
   `entries/Project.astro`. Run `npm run compare -- home` to confirm the Hero
   tablet and desktop rows and the Projects screenshots stop counting.
2. Measure each remaining difference against the board's `.html` before changing
   anything, then fix the build:
    - **Hero, phone**: the stat cards sit 16px high (a 40px gap where the board
      has 56px)
    - **Career**: organisation links render at weight 700 where the board has
      600 (`entries/Role.astro` and the link it uses)
    - **Learning**: `box-content` on the degree icon (`entries/Degree.astro`)
      and on each provider's `<summary>` and toggle (`entries/Provider.astro`)
      makes them 3px bigger and the rows taller than the board's; the spaces
      round the `·` between the degree's dates and university are lost; on the
      phone, provider names start 6px further left and course rows are 2px
      taller
    - **Contact, phone**: the section ends 8px lower, and the heading's second
      line and the button labels sit 1px higher
3. Repeat `npm run compare -- home` until every homepage row reads 0, then run
   the full `npm run compare` and check it exits 0. Check each change at phone,
   tablet and desktop widths, and do a keyboard pass over Learning's providers.
4. `npm run format`, `npm run lint`, `npx astro check`, `npm run build`.
5. Update any skill whose class strings changed (`styling` sizes,
   `components-block` or `components-sections`).
6. Remove the "Make `npm run compare` exit 0" bug (or rewrite it down to
   anything genuinely left). As the final commit, delete HANDOFF.md, then push
   and open the PR into `develop` with
   `gh api repos/mjakinowittering/matthewakinowittering-astro/pulls -f title=… -f head=bug/match-homepage-boards -f base=develop -F body=@<file>`,
   saying that `npm run compare` passed.

## Out of scope

- Changing the boards to suit the build: where they disagree, the build moves
- Rendering boards outside the manifest (its own handoff,
  `feature/compare-extra-references`)

## Open questions

- None
