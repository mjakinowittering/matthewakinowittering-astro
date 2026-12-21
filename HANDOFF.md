# Handoff: Render boards outside the manifest

Branch `feature/compare-extra-references`, cut from `develop` at `1ae09e6`.

## Read first

- README `## Todo`, Bugs, Tooling: "Let `npm run compare -- --render-references`
  render boards outside the manifest"
- `scripts/compare.ts`: the `Board` and `Manifest` types, and the
  `renderReferences` block
- `docs/design/reference/README.md`: the boards table and how the last three
  `.png`s were made
- Skills: `design-reference`, `branch-and-commit`

## Done here

- Nothing yet: this branch is the plan alone

## Plan

1. In `scripts/compare.ts`, add an optional `references` list to `Manifest`:
   boards with a `name`, `width` and `height` that only get a `.png` rendered
   from their `.html` and are never compared. `--render-references` renders the
   manifest's boards and these, both filtered by the same name words; a plain
   `npm run compare` ignores them, so a missing build or page never fails for
   them. Capture each by its `data-compare="root"` if it has one, else the
   board's outer element, at device scale 1.
2. In `docs/design/reference/manifest.json`, add `screens/og-image` (1200×630),
   `components/favicon` (1200×600) and `components/header-storyboard`
   (2254×1480).
3. Run `npm run compare -- --render-references og-image favicon header` and
   check each `.png` is byte-identical to the one in the repo (or differs only
   in antialiasing; look before committing any change), and that `public/og.png`
   still matches `screens/og-image.png`.
4. Document `references` in the `design-reference` skill's manifest section, and
   drop the "one-off Playwright screenshot" wording from
   `docs/design/reference/README.md`, saying the three are rendered with
   `--render-references`.
5. `npm run format`, `npm run lint`, `npx astro check`, `npm run build`, and the
   full `npm run compare` (unchanged by this branch).
6. Run `lore push` to offer the `compare.ts` and `design-reference` changes to
   lore, and note in the PR body whether lore accepted them.
7. Remove the Todo item. As the final commit, delete HANDOFF.md, then push and
   open the PR into `develop` with
   `gh api repos/mjakinowittering/matthewakinowittering-astro/pulls -f title=… -f head=feature/compare-extra-references -f base=develop -F body=@<file>`.

## Out of scope

- Comparing these boards with the build: nothing in the build renders them
- Rendering `public/og.png` or the favicon files from their boards

## Open questions

- None
