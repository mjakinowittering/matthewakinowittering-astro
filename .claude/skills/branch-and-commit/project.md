# Branch and commit: Matthew's site

## Prefixes

As well as `bug/`, `feature/` and `docs/`, **`content/`** is for content
changes: a new role or course, a rewritten blurb, a project card, a gist.

```
bug/view-source-button-without-source
feature/open-graph-tags
content/add-claude-code-101-course
docs/sync-skills-with-claude-md
```

## Before committing

On top of the checks in `CLAUDE.md` (Workflow), anything added to `src/content/`
has been found on the built page. There is no pre-commit hook.

## PR checks

| Workflow      | Runs                                       | From          |
| ------------- | ------------------------------------------ | ------------- |
| `ci.yml`      | lint, `astro check` and build, on every PR | lore, `astro` |
| `compare.yml` | `npm run compare`, on every PR             | lore, `web`   |
| `links.yml`   | build, then lychee over `dist/`, every PR  | this project  |
| `deploy.yml`  | build and deploy, on every push to `main`  | lore, `pages` |

Each PR check (`Lint · Check · Build`, `Compare boards`, `Check links`) is
required by a ruleset on both `main` and `develop`, so a red check blocks the
merge. A renamed job must be renamed in both rulesets too.

## PR body

A PR with a visible change also needs the keyboard-only pass and the screen
reader pass (VoiceOver or NVDA) that `CLAUDE.md` asks for. Say in the PR body
that they were done, or that they are still owed.
