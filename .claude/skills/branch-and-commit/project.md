# Branch and commit: Matthew's site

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

## PR body

A PR with a visible change also needs the keyboard-only pass and the screen
reader pass (VoiceOver or NVDA) that `CLAUDE.md` asks for. Say in the PR body
that they were done, or that they are still owed.
