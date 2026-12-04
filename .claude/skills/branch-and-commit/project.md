# Branch and commit: this project

## Deploy target

Every push to `main` builds and deploys the live site to GitHub Pages through
`.github/workflows/build-and-deploy.yml`. There is no staging environment, so a
release is a publish. Before one, build `develop` and look at the page.

## Prefixes

As well as `bug/`, `feature/` and `docs/`:

- **`fix/`** is accepted in place of `bug/`; either is fine, and a `### Bugs`
  item may take either.
- **`content/`** is for content changes: a new role or course, a rewritten
  blurb, a project card, a gist.

```
bug/view-source-button-without-source
fix/learning-provider-sort-order
feature/open-graph-tags
content/add-claude-code-101-course
docs/sync-skills-with-claude-md
```

## Before committing

On top of the checks in `CLAUDE.md` (Workflow), anything added to `src/content/`
has been found on the built page. There is no pre-commit hook.

## PR checks

`.github/workflows/ci.yml` runs on every PR and is a required check on both
`main` and `develop`: `npm run lint` (Prettier, then ESLint), `npx astro check`,
`npm run build`, and a lychee check of every link in `dist/`. It does not run
`npm run compare`.

A PR with a visible change also needs the keyboard-only pass and the screen
reader pass (VoiceOver or NVDA) that `CLAUDE.md` asks for. Say in the PR body
that they were done, or that they are still owed.
