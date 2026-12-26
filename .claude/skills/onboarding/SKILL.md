---
name: onboarding
description: >-
    How an existing repo is brought onto lore after `lore init`, and its
    Claude.ai project with it: fold the old CLAUDE.md into lore's shape around
    the lore blocks, rework its own skills to writing-skills, move open work
    into the README Todo, prove it with `lore status` and the lint, then give
    the Claude.ai project its instructions and a prompt that exports what it
    already knows into the repo on a handoff branch. Load right after `lore
    init` in a repo that had its own CLAUDE.md or skills, when the setup prompt
    from lore's README says to, or when the user asks to set up the Claude.ai
    project or to export what Claude.ai knows into the repo.
---

# Onboarding

An existing repo comes onto lore in three pastes: the setup prompt in lore's
README, run in Claude Code, which ends here; then two texts pasted into the
repo's Claude.ai project: its instructions, from `lore-instructions`, and the
export prompt below. **Every step ends with a check that proves it worked**, and
a failed check means stop and say so, not carry on.

If `project.md` sits beside this file, read it too.

## In Claude Code: finish the setup

The setup prompt has cut `feature/adopt-lore` off `develop`, run `lore init` and
`npm install`. What `init` can't do is fold in what the repo already had: with a
`CLAUDE.md` in place, lore adds its blocks at the end of it rather than seeding
its template.

1. **Fold `CLAUDE.md` into lore's shape.** Arrange the old content into the
   sections of lore's `CLAUDE.md` template
   (`src/layers/core/templates/CLAUDE.md` in lore's checkout, `~/.lore` unless
   `lore` runs from a clone of its own): the opening paragraph, then Stack and
   Data model, with the lore blocks where the template puts them. Load
   `writing-skills` and fold it as its "A project's CLAUDE.md" section says.

    **Check:** `lore status` prints `No differences.` Anything else means a
    block was edited: put lore's text back.

2. **Rework the repo's own skills to lore's standards.** Load `writing-skills`
   and go through every folder in `.claude/skills/`. lore's skills are the ones
   `lore init` reported as added or replaced; the rest are the project's own.
    - **A skill lore replaced** (`replaced (see git diff)`): git still has the
      old one. Keep what was only true of this project and put it in a
      `project.md` beside lore's `SKILL.md`. Drop what lore's skill already
      says.
    - **A skill of its own that covers a lore skill's domain**, such as its own
      commit rules beside `branch-and-commit`: do the same, then delete it.
    - **A skill only this project has**: rewrite it as `writing-skills` says,
      with the frontmatter, the shape, the length, and pointing to lore's skills
      rather than repeating them. Move what a feature does and why into its doc
      in `docs/features/`.

    **Check:** every `SKILL.md` that is the project's own passes
    `writing-skills`' "Before handing over" list. `lore status` still prints
    `No differences.`, so no lore skill was edited.

3. **Move open work into the README Todo.** A TODO file, a list in the old
   `CLAUDE.md` or notes in the README become items in `## Todo`, written as
   `todo` says. **Check:** `## Todo` ends the README with all three `###`
   headings, and the old list is gone.

4. **Format and lint.** `npm run format`, then `npm run lint`. **Check:** the
   lint passes.

5. **Commit and offer the PR** into `develop` under `branch-and-commit`. List
   every file created, moved or deleted in the handover. **Check:** `git status`
   is clean and the PR's base is `develop`.

6. **Hand over the Claude.ai texts.** Load `lore-instructions` and print the
   project's instructions as it says. Then print the export prompt below as one
   fenced block, with `<owner>/<repo>` filled in, to send as a message in that
   project once the PR has merged.

## On Claude.ai: export what it already knows

Send this once, in the project, after the setup PR has merged.

```text
Export what this project knows into its repo, <owner>/<repo>.

Attach the repo, clone it, and read CLAUDE.md and
.claude/skills/handoff/SKILL.md. Then go through this project's chats and files
and collect what they settled:

- each feature's behaviour, states and decisions, as a doc in docs/features/
  following .claude/skills/feature-docs/SKILL.md, updating a doc that exists
  rather than writing a second one
- approved designs, as boards in docs/design/ if
  .claude/skills/design-reference/SKILL.md is there, or as ASCII wireframes in
  the feature doc if not
- open work, as items in the Todo section of README.md, following
  .claude/skills/todo/SKILL.md

Write only what the chats settled: anything still open becomes a "Decide…"
item in the Todo, not a decision. Then follow the handoff skill's Claude.ai
steps on a branch named docs/export-claude-ai-context, with a HANDOFF.md whose
plan is to check each exported doc against the code, fix or flag what doesn't
hold, format, and open the PR into develop.

Finish by listing every file you wrote, then the kickoff prompt.
```

The export is a handoff like any other: Claude Code picks it up from the kickoff
prompt and checks the exported claims against the code before raising the PR, as
`handoff` says.
