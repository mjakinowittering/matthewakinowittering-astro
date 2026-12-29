---
name: planning
description: >-
    How a plan is made and carried through: naming the session and the branch,
    checking every claim against the code in plan mode, what the plan covers
    with the branch as its first step and the Todo as its last, and closing the
    loop once the work is done. Load whenever plan mode is entered, before
    writing a plan, or when a planned piece of work is finished.
---

# Planning

A plan is one piece of work, agreed before any file changes and checked against
the code rather than memory. It starts on a fresh branch off `develop` and ends
with the work's Todo items gone. Planning ends at an approved plan; building
starts after it.

Plans usually start from Todo items (`todo`), which also says how to choose them
and weigh several together. The steps here hold for any plan.

## Before plan mode

**Name the session**: hand over one pasteable line and carry on without waiting:

```
/rename Torpedo lock + cooldown ring
```

About 40 characters, sentence case, describing the work: no item numbers, no
`Todo` prefix. For several items, name what they share.

**Name the branch** under `branch-and-commit`'s rules and write it into the
plan.

## In plan mode

**`EnterPlanMode`**, then verify every cited path and claim against the code.
Report and drop a stale item rather than planning on it, and re-emit `/rename`
if that changes the name. Explore the surrounding patterns; ask AskUserQuestion
only on forks the code can't settle.

**The plan** is one plan organised by the work, shared groundwork first, with
each step traceable to its item. It covers:

- **first step:** cut the branch off `develop` (`branch-and-commit`)
- where the project draws before building (`ascii-wireframes`,
  `design-reference`), what the user will see afterwards, as ASCII wireframes
  for any visible change, approved before the plan, or the board it must match;
  then, always, the files touched and what changes in each
- the CLAUDE.md and feature-doc rules it brushes against, and the tests it adds,
  and stories where the project has `storybook`
- the feature docs it updates (`feature-docs`)
- what's **out of scope**: each item's own fence still binds when planned with
  others
- a check the plan can't do before it merges (production only, another OS, a
  real device) is not dropped: the last step adds it to Manual testing
- **last step:** close the Todo items it finishes (`todo`)

`ExitPlanMode`. Once approved, load `branch-and-commit` and cut the branch
**before any edit**.

## Closing the loop

Closing the loop is part of the work, not a follow-up. Remove or rewrite each
Todo item the work finished, as `todo` says, and report the removals with the
change. Then load `branch-and-commit` again to stage and commit, ending the
message with `Closes the "<item>" todo.` for each finished item.
