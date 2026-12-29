---
name: todo
description: >-
    Work through the `## Todo` section in README.md and its three lists, `###
    Bugs` (something already built that doesn't behave as intended), `###
    Features` (work not yet built, plus the decisions and chores that go with
    it) and `### Manual testing` (a change already made that can only be checked
    by hand once released). Pick one or more items and plan them together, write
    a new item into the right list, or prune items that are already done or
    redundant. Load when the user runs `/todo`, or asks to review the todo list,
    pick up a todo or a bug, add to the features or bugs, or clear out stale
    ones, and when closing the items a plan finished.
---

# Todo

`README.md`'s final `## Todo` section holds three lists. If it doesn't exist
yet, add it with all three headings, empty.

- **`### Bugs`**: something **already built** that doesn't behave as intended.
  Whether a user would notice it or only a developer makes no difference: a
  broken control and a stale README instruction are both bugs.
- **`### Features`**: work **not yet built**, plus the decisions ("a decision to
  make, not a commitment") and project chores that go with it.
- **`### Manual testing`**: a change **already made** whose check can't be done
  before release: it needs production, another OS, a real device or the writer's
  own setup. Each item says where to check, the steps, what should happen, and
  what it waits for (usually the release to `main`). It is not work to plan: it
  is done when someone has checked it, and becomes a Bug if the check fails.

The split is built-but-broken versus not-yet-built versus built-but-unchecked,
not who it is for. This skill shows the list, then **plans**, **adds** or
**prunes**, and never implements. Every mode spans all three lists and leaves
every `###` heading in place, even empty.

Inside each list, related items sit under a `####` **theme heading**, usually a
feature's name, matching its doc in `docs/features/`. An item goes under the
theme it belongs to, a new theme is added only when nothing existing fits, and a
theme emptied by a removal goes with it.

If `project.md` sits beside this file, read it: it names this project's `####`
themes, and any rule it overrides.

## 1. Read and show the list

Each top-level `- [ ]` bullet is one item, its continuations and sub-bullets
included; ignore `- [x]` unless asked. Number items `1..N` **straight through
all three lists**, Bugs first, then Features, then Manual testing, so a number
needs no list name. Never hand-wrap: `npx prettier --write README.md` does.

Print a **digest** under `## Bugs` / `## Features` / `## Manual testing`
headings (`(none)` if a list is empty), each `####` theme as a bold line above
its items: per item, a **bold one-line headline**, then two to four plain
sentences on what exists and what falls short, then, only where the item has
one, `_Fix:_`, `_Out of scope:_`, `**Open decision:**`,
`_Depends on:_ <number>`. Prefer plain words to identifiers.

- **Flag work in flight**: uncommitted files or a branch named after an item
  mean it's partly underway; say so on that item.
- **Close with natural groupings**: one line on which items would plan well
  together and why (shared files, a dependency), across lists if they fit.
  Adjacent numbers are a hint only, and only within a list: two items either
  side of a list boundary are neighbours by accident.

Then ask with AskUserQuestion (header `Mode`): **Plan item(s)**, **Add an
item**, or **Prune the list**.

## 2a. Plan item(s)

**Choosing.** Ask for a number, or several (`3, 7`): the list outgrows
AskUserQuestion's four options. An argument skips both questions: a number, a
list or range (`3,7` / `3 7` / `2-4`, deduped, planned in list order), or a
description (match it and confirm; list every match if several). Numbers outside
`1..N` are a typo: say which and ask again.

**Unrelated selection?** Say once that it will read as separate workstreams and
offer to plan separately; accept the answer.

**Before plan mode:** re-read each item's full text. With several items, find
**overlap** (one shared edit), **ordering** (one unblocks or moots another) and
**conflict** (ask which wins). Read the feature docs the items touch, and load
the matching skills from the list Claude Code gives.

**Then plan them** as `planning` says: the session's name, the branch, plan
mode, and what the plan covers. A stale item found in plan mode is reported and
dropped, not planned on.

**Closing the items** a plan finished: delete each one (with its sub-bullets),
and the `####` theme with it if that emptied one. A partly done item is
rewritten down to its remainder, and moved if the remainder now belongs in the
other list. Then run `npx prettier --write README.md`.

## 2b. Add an item

Take the description (argument, or ask). **Investigate first**: the premise is
often half-built or different from how it looked. Write what the code says, and
say so plainly if the request's premise was wrong.

**Pick the list** by whether the thing exists yet, and say which and why.
Something built that misbehaves is a Bug however small its audience. Something
that has never existed is a Feature, chores and open decisions included. Split
an item whose broken half and unbuilt half could ship apart; if they can't, file
it where the bulk lands and note the rest. Ask if it's a genuine coin-flip.

Match the existing entries: open with an imperative ("Fix…", "Add…", "Decide…",
"Consider…"), state **what exists** and **what's missing**, cite files and
symbols in backticks, name the fix when known, and fence the scope if it could
read bigger than it is. Sub-bullets only for genuinely separate parts; a plain
note to a future reader, not a ticket.

Write it under the right `####` theme in the right list, then run
`npx prettier --write README.md`. Show it and name the list and theme; if the
user disagrees, just move it.

**No branch, no commit**: edit README in place and leave it for the user.

## 2c. Prune the list

Default scope is all three lists; the user may name items (`/todo prune 3,7`) or
a list (`prune the bugs`). A named item is still only a candidate.

Check every candidate **against the code**, never memory. Remove only on
evidence:

- **Done**: the files it names show the described state is now current.
- **Obsolete**: its target is gone, or a later decision (CLAUDE.md, a feature
  doc, another item) ruled it out; cite where.
- **Checked**: a Manual testing item the user says has been checked and passed.
  Only the user can say so; nothing in the code shows it. One that failed is
  moved to Bugs, not pruned.
- **Redundant**: another item covers it; say which. Compare **across** lists.
  Partial overlap usually means merging into the fuller entry.

Age and size are not reasons, and a "Decide whether…" item is doing its job
until the user rules on it. A **misfiled** item is live: offer to move it, don't
prune it.

**Report before removing**: each candidate's number, reason and evidence (file
and line). The user decides item by item: AskUserQuestion with `multiSelect` for
up to four, otherwise a reply with numbers ("all", "none", `2, 5`). Confirm back
any selection that differs from your proposal. Nothing qualifies? Say so and
change nothing.

Delete the confirmed items in full, drop any `####` theme that emptied, run
`npx prettier --write README.md` once, and show the lists renumbered without
re-sorting the survivors. **No branch, no commit.**
