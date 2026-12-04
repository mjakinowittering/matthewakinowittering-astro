# Handoff: Sync the design reference with Claude design

Branch `docs/design-sync`, cut from `develop` at `3961a0c`.

## Read first

- `docs/design/README.md`, `docs/design/reference/README.md`: what's there now
- `docs/design/tokens.json` and `docs/design/specs/`: new
- Skills: `design-reference`, `branch-and-commit`, `todo-review`

## Done here

- Boards exported again from the "Matthew Akino-Wittering Website" canvas into
  `docs/design/reference/screens/` (home ×3, 404 ×2, og-image) and `components/`
  (favicon, header-storyboard), standalone, with fonts in `reference/fonts/` and
  images in `reference/img/`
- The homepage boards' mark-up is unchanged, so their `.png`s moved as they
  were; the 404 and og-image boards are new drawings, so their old `.png`s were
  deleted
- `mobile-scroll.png` removed: the header storyboard replaces it
- `manifest.json`: board names under `screens/`, and the progress bar frozen
  empty, as the board draws it (it was frozen at 35%)
- `docs/design/tokens.json` from the design system; `specs/foundations.md`,
  `components.md` and `assets.md` distilled from its docs
- `design-brief`: the header storyboard path, back to top as a link, the 404
  footer's `rule` edge, and a pointer to `tokens.json`
- README Todo: the compare bug rewritten, three new Bugs (body line height,
  favicon, `og.png`), and the Sharing item's path

## Plan

1. `npm run format`, then `npm run lint`; commit any formatting it changes
2. Render the missing `.png`s:
   `npm run compare -- --render-references 404 og-image favicon header-storyboard`,
   and look at each against its `.html`; commit them
3. Fix the stale path in the comment above `ogImage` in
   `src/layouts/Layout.astro`: `docs/design/reference/screens/og-image.html`
4. `npx astro check`, `npm run build`, then the full `npm run compare`. The
   homepage boards are expected to fail on copy (README Todo, Bugs); record the
   per-section numbers in that item, and anything new as a Bug. The 404 boards
   are new drawings: if they don't reach 0, file what differs as a Bug rather
   than fixing app code on this branch
5. As the final commit, delete HANDOFF.md, then push and open the PR into
   `develop`

## Out of scope

- Fixing any Bug the sync found: the body line height, the favicon, `og.png`
- Any app code beyond the one comment in step 3

## Open questions

- None
