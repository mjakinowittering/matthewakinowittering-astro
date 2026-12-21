# Handoff: Bundle the fonts with the build

Branch `bug/bundle-fonts`, cut from `develop` at `df682ad`.

## Read first

- README `## Todo`, Bugs, Tooling: "Bundle the fonts with the build" (it arrives
  with `docs/design-sync`; see Plan step 1)
- `docs/design/reference/fonts/`: the six woff2 files and two licences the
  boards load
- Skills: `styling`, `components-sections`, `design-reference`,
  `branch-and-commit`

## Done here

- `CLAUDE.md`'s Stack, `styling`, `components-sections` and `design-brief` now
  describe the fonts as self-hosted from `src/assets/fonts/`; the code still
  loads them from Google Fonts until this plan is built

## Plan

1. If `docs/design-sync` has merged into `develop`, `git merge origin/develop`
   first, so the Todo item and the synced boards are here. If not, carry on and
   do step 6 once it has.
2. Copy the board's files into `src/assets/fonts/`, byte for byte:
   `figtree-latin-{400,500,600,700,800}-normal.woff2`,
   `permanent-marker-latin-400-normal.woff2`, `OFL-figtree.txt` and
   `LICENSE-permanent-marker.txt`.
3. In `src/styles/global.css`, before `@theme`, add one `@font-face` per file
   (`font-display: swap`, the weight in the file name, `url()` relative to the
   stylesheet so Vite fingerprints them). Leave `--font-sans` and
   `--font-marker` and their fallbacks as they are.
4. In `src/layouts/Layout.astro`, remove the two Google Fonts preconnects and
   the stylesheet `<link>`. Consider a `<link rel="preload">` for Figtree 400
   and 800 only if the page visibly flashes; otherwise leave it out.
5. `npm run format`, `npm run lint`, `npx astro check`, `npm run build`; check
   `dist/` holds the woff2 files and no request goes to `fonts.googleapis.com`
   or `fonts.gstatic.com` (DevTools Network, or grep `dist/`).
6. Run the full `npm run compare`. The nav and 404 glyph differences should be
   gone; record what remains by section in the "Make `npm run compare` exit 0"
   bug, or remove that bug if the run exits 0. Check the page at phone, tablet
   and desktop widths.
7. Remove the "Bundle the fonts with the build" item. As the final commit,
   delete HANDOFF.md, then push and open the PR into `develop` with
   `gh api repos/mjakinowittering/matthewakinowittering-astro/pulls -f title=… -f head=bug/bundle-fonts -f base=develop -F body=@<file>`.

## Out of scope

- Other subsets or weights: the page only uses these six
- The boards, which already load these files

## Open questions

- None
