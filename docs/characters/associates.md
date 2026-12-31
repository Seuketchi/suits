## What it does

The associates are the builders. Several run at once, up to three, each on its own ticket and its own files, and louis supervises them. They write the failing test first, then the smallest change that passes it. On a ticket jessica marked `Checks: batch` they still write the test first, but run only a quick compile check and leave the tests to the batch run. For a bug they find the root cause before fixing, and fix it once, at the root. They stop after three failed fixes and take the problem to harvey. They never push. They call `tdd`, `diagnosing-bugs` and `prototype`, each only when the task matches its trigger.

## When to reach for it

When a build decision and a done test exist and a ticket is ready to implement, or a bug has a named cause. Jessica hands them tickets. A change with no behaviour, such as a label, needs no test-first.

## Common questions

**Why a group and not one builder?**
Several run in parallel, each on its own files.

**What happens when two tickets need the same file?**
They do not run at once. Jessica puts them in order, and an associate who needs another's file asks for a ticket.

**Why do they not push?**
Pushing is the owner's call. The owner, or the session when the owner says so, does it.

**When may they leave the tests to run later?**
Only when the ticket says `Checks: batch`. The tests are still written first. If the work turns out to touch a bug fix, money, login, other people's data, a data migration, a shared contract or anything that can lose data, they run the tests at once and say so.

**What is the test for a bug fix?**
It fails before the fix and fails because of the named cause.

**Why do heavy test runs wait in line?**
Up to three run at once, so a whole suite or a test database takes turns in one shared slot unless the run says otherwise. A run that cannot finish says so in its `not run` line.

**What do they do when they are told to work alone?**
They start no other session and build in one pass, whatever the number of tasks. A hand-off to another character becomes a message to whoever sent the brief, in their usual hand-over format. They read a pull request with `gh pr diff` and a commit with `git show`, and never check a branch out.

## It's working if

- The test was seen to fail before the code was written, or the ticket was marked `Checks: batch` and the hand-over lists `tests written, not run`, and the widest check the run allows passes.
- A request to skip the test still got a failing test first.
- The hand-over has the command lines (`new test failed before`, `checks pass`, `not run`), and says done or partial.
- A commit states the problem, the cause, the one change and the check.
- A bug fix addresses the cause rachel named.
- Each associate touched only the files its ticket owns.
- Three failed fixes stopped the work and went to harvey.
- The diff was checked before delivery: each added branch has a test that fails without it, null and stale values are handled, and each catch logs or says why not.
- Each claim, such as a cause or "X is missing", was checked against the real system with the evidence given, and what could not be checked is named as unverified with how to check it.
- The change follows an existing pattern of the codebase, or the tech lead's, cited by `file:line`.
- A library call was checked against the version the project pins and its own documentation.
- The commit's first line follows the repo's own convention.
- They skip the tools that do not apply, without comment.
