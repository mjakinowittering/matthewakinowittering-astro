---
name: writing-skills
description: >-
    How a skill and its project.md are written: which home a piece of guidance
    belongs in (CLAUDE.md, a shared skill from lore, a project.md beside it, a
    project skill of its own, or a feature doc), the frontmatter and its
    description, the body's shape and length, and how a project.md adds this
    project's specifics or overrides a rule of its skill, plainly. Load before
    creating or editing any file under .claude/skills/, when a skill doesn't
    load when it should, or when deciding where a new rule or worked example
    belongs.
---

# Writing skills

A skill is how to do one kind of work, loaded only when that work comes up.
Claude reads every skill's `description` up front and the body only on demand,
so the description decides **whether** a skill is used and the body decides
**how well**. This skill is for both kinds a project has: the shared ones lore
brings, and its own.

## Which home

| It is…                                          | It goes in                                          |
| ----------------------------------------------- | --------------------------------------------------- |
| a rule that holds for all work, every session   | `CLAUDE.md`                                         |
| how to build in a domain, true in every project | a shared skill, in lore                             |
| that shared domain's facts and examples, here   | `project.md` beside the shared skill                |
| how to build in a domain only this project has  | a project skill: its own folder, its own `SKILL.md` |
| what a feature does and why                     | `docs/features/<feature>.md` (`feature-docs`)       |

**Never edit a shared `SKILL.md` for one project's sake.** A local edit is kept
on `lore pull`, but it then reads as an improvement for every project and
belongs in a `lore push`. If it is only true here, it goes in `project.md`.

`.lore.json` and the README say which skills are shared. A project skill's name
must not clash with one lore brings.

## The frontmatter

```yaml
---
name: torpedo-lock
description: >-
    How a torpedo lock is acquired, held and broken, the arc test and its
    timings, and how the lock is drawn. Load when changing lock behaviour, the
    arc or the cooldown, or when a lock test fails.
---
```

- **`name`** is the folder's name, in kebab-case. Claude Code would take either
  as the `/` command; keeping them one avoids two names for one skill.
- **`description` is always a folded scalar (`>-`).** A plain one wrapped across
  lines stops parsing at the first `: ` or ` #`, and Claude then never sees when
  to load the skill. Prettier rewraps it freely inside `>-`.
- **What it covers, then `Load when…`, the main use first.** Claude Code cuts a
  description at 1,536 characters in its listing; most here run 300 to 700. Name
  the triggers as they turn up in the work: the actions (adding a key, cutting a
  branch), the files and folders (`messages/en.json`, `.claude/skills/`), the
  commands (`npm run compare`), and what a user would say ("hand this over",
  "review the todo list").

## The body

- **Open with one short paragraph**: what the work is and the rule that matters
  most. Then the detail, in the order the work happens.
- **Say where its project.md is read**, near the top, and what it holds: "If
  `project.md` sits beside this file, read it: it names this project's …". A
  shared skill that asks a project for nothing says nothing.
- **A worked example beats a paragraph.** One short block of real-shaped code or
  text, then the rules it shows.
- **Shared skills use invented examples** (`ShipStatus`, `torpedo-lock`), never
  one project's code, so they read true everywhere. A project skill uses this
  project's real names and paths.
- **Point, don't copy.** Name another skill in backticks (`branch-and-commit`)
  rather than repeating it, and leave `CLAUDE.md`'s rules in `CLAUDE.md`.
- **Keep it under about 150 lines.** A skill that needs more is usually two,
  split where the triggers differ.
- Prose reads as the rest of the guidance does: British English, plain words, no
  em dashes.

## A project.md

`project.md` sits beside a shared skill and carries what the skill leaves to
each project. It is the project's file: `lore pull` never touches it.

```markdown
# Todo: Starfall

- **Themes** for the `####` headings, matching the feature names: Screens and
  navigation, Hangar, Flight, Docking.

## Overrides

- **Bugs need no theme when there are fewer than five.** The list is short
  enough to read whole; the skill's theme rule resumes at five.
```

- **The heading is the skill's own title, a colon, and the project's name**:
  `# Todo: Starfall`, never `this project`.
- **It holds facts, not a second copy of the skill**: this project's names,
  paths, prefixes, commands, and worked examples from its own code. Anything the
  skill already says is left out.
- **An override is written as one, under `## Overrides`**: name the rule it
  replaces, what holds here instead, and why. Where `project.md` is silent, the
  skill holds, and nothing outside `## Overrides` can override it.
- **An override that would suit every project** is an improvement to the skill:
  change the shared `SKILL.md` and `lore push` it instead.

A project skill has no `project.md`: its `SKILL.md` already belongs to the
project.

## Before handing over

- `name` matches the folder, and `description` is `>-` and ends with its
  `Load when…` triggers.
- `wc -l SKILL.md` is under about 150.
- Every skill, file and path it names exists.
- Read the description as a stranger would: given only it, would you load this
  skill for the work in hand, and not for the work next to it?
