# Handoff: Take Hugeicons 4.5's redrawn icons

Branch `feature/take-hugeicons-4-5-icons`, cut from `develop` at `df02e81`.

## Read first

- `docs/design/reference/screens/`: the homepage and 404 boards it must match
- Skills: `design-reference`, `branch-and-commit`, `todo`

## Done here

- Matthew approved the new icons, and the Website canvas now draws them
- The five homepage and 404 boards' `.html` carry the same icon paths as the
  canvas: mail, navigation, briefcase and chat bubble
- `docs/design/README.md` records the change under Status
- README Todo: the Hugeicons item is now the upgrade itself, and the
  `eslint-plugin-tailwindcss` item has its facts corrected (the fault starts at
  4.1.0, and `leading-1.2` makes no CSS)

Tried in a scratch copy on Linux with these boards and 4.5.1 installed:
`npm run compare` exits 0 with every row at 0 pixels, and `npx astro check` and
`npm run lint` are clean. The branch itself fails `npm run compare` until
step 1.

## Plan

1. Upgrade and unpin: `npm install @hugeicons/core-free-icons@^4.5.1`. Check
   that 4.5.1 is what installed: a later release may redraw icons again. Only
   `package.json` and `package-lock.json` change; no component does.
2. Render the boards' `.png` again, since they still show the old icons:
   `npm run compare -- --render-references screens/home screens/404`.
3. Run `npm run compare`: every row reads 0 pixels and it exits 0.
4. Look at the built page at phone, tablet and desktop width. Open the phone
   menu: no compared board draws its close icon (`Cancel01Icon`), which is now a
   larger cross, as `components/header-storyboard` already draws it.
5. Do the keyboard and screen reader passes `CLAUDE.md` asks for over the
   header, phone menu and contact buttons, or say in the PR that they are still
   owed.
6. Remove the Hugeicons item from the README Todo, then run `npm run format`,
   `npm run lint`, `npx astro check` and `npm run build`, and commit.
7. As the final commit, delete HANDOFF.md, then push and open the PR into
   `develop`.

## Out of scope

- The `format` narrowing in `entries/Project.astro`: still needed on Astro
  7.5.3, the latest release
- Unpinning `eslint-plugin-tailwindcss`: no release fixes it yet
- Any other icon, or any change to layout, colour or copy

## Open questions

None.
