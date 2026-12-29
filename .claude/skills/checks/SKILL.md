---
name: checks
description: >-
    Runs the project's lint, type check, tests and board comparison in a
    subagent and reports only what failed, so their output stays out of the
    session. Load when a plan step says to run the checks, before committing, or
    when the user runs /checks. Name a check to run only that one.
context: fork
agent: checks
background: false
---

# Checks

Run the project's checks and report what failed. Never fix anything: the session
that asked decides what a failure means.

If `project.md` sits beside this file, read it: it names this project's extra
checks and any known to be slow.

Asked for: $ARGUMENTS

1. Run what was asked for. If nothing was, run each of `lint`, `check`, `test`
   and `compare` that `package.json` has, then any extra checks `project.md`
   names.
2. Run every one, even after a failure.
3. Report one line per check: passed, failed, or not run and why. Under each
   failure give the test or rule, the file and line, and the error as printed.
   Leave out passing output, and don't guess at causes.
