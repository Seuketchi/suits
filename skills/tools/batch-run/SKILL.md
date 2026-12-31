---
name: batch-run
description: Choose how many tickets share one slow test run, and what to do when the run fails. Use when tickets are marked to have their tests run together later. Skip when the tests take seconds.
---

One shared run saves time only while few tickets fail. Each failure costs more runs, so the size follows the failure rate.

## Pick the size

Count how many tickets failed their first test run in this project, from `## How long things take` in its `CONTEXT.md`.

| Tickets that fail their first run | Tickets in one batch |
| --- | --- |
| about 1 in 20, or fewer | 5 |
| about 1 in 10 | 4 |
| about 1 in 5 | 3 |
| 3 in 10, or more | no batch: run each ticket's tests now |
| not known yet | 3 |

Stop at one hour of tests if that comes first. The hour is a guess, not a finding.

The table assumes that a shared run costs about the same as a single one. When each ticket brings its own slow tests, only the build and the start-up are shared, and a batch saves less. So time the start-up and the tests apart, and do not batch when the start-up is the small part.

## Run it

1. Build once, and run every test that waits in this batch, not the whole suite. The whole suite runs once, before the merge.
2. **Rerun a failed test once, alone,** before sending it back. If it then passes, log it as unreliable: it is not cleared, and it gets its own ticket.
3. Send each real failure to the builder who wrote it. The other tickets go on.
4. When no ticket clearly owns a failure, split the batch in two and run each half.

## Hand over

`batch of <n>: <passed> passed, <failed> failed, <unreliable> unreliable`, then the start-up time and the test time, then each failure with its ticket. Add the counts and the times to `## How long things take`.
