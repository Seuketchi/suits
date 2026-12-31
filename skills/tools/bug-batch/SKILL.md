---
name: bug-batch
description: Fix three or more separate bugs, each with a proven cause, with two shared test runs instead of two for each bug. Use when the causes are found and a test run is slow. Skip for one bug, an unproven cause, risky work, or tests that take seconds.
---

A proven cause says what to fix, not that the fix will be right. So each bug keeps its own test, its own fix and its own commit, and only the slow runs are shared. When the tests take seconds, fix each bug on its own instead.

## Which bugs may join

All of these hold, or the bug stays out:

- its cause is `found`, with evidence, not `inferred`;
- it fails the same way every time;
- the fix needs no design choice, and no red flag on it waits for the owner;
- no other builder owns its files. Bugs in the same file go to one builder, in order;
- it does not touch money, login or permissions, other people's data, a data migration, a contract that others build on, or anything that can delete or lose data. Those are fixed on their own, with a deep review.

## Steps

1. **Write one test for each bug,** and beside it the failure message it should give. Each test compiles before the first run; one that does not is left out, so it cannot block the rest.
2. **Run 1, on one unchanged commit.** Every new test must fail with its predicted message. Red for another reason does not count. No fix starts before its own valid red.
3. **Fix each bug at its root,** one commit for each. Louis checks each fix as it arrives. Rachel checks it too only when he doubts the cause.
4. **Run 2.** Every new test passes, and so do the existing tests around the changed files. Where two fixes touch related code, take each out once: its test must go red.
5. **When run 2 fails,** test that fix alone on the commit of run 1, then add the others back. A new failure may be an older bug that another one hid. If no fix clearly owns it, split the batch in two and run each half.
6. The batch then goes the usual way: the whole suite once, and the owner's yes before the main branch.

## When things change

- **The cause was wrong:** take the fix out and send the bug to rachel. The try counts towards the three failed fixes.
- **One bug is stuck:** take it out and ship the rest.
- **Writing is the slow part, by measured times:** add builders, three at most. Start with one, because most of the saving is the shared runs.

## Hand over

One line for each bug: `<bug>: red in run 1 (<message>), green in run 2, <commit>`, or `out: <why>`. Then the time and usage of the batch, to compare with one builder fixing similar bugs in order, with and without shared runs.
