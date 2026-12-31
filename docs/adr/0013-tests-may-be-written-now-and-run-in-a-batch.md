# Tests may be written now and run in a batch

Date: 2026-12-31

## Context

Jessica ordered tickets but did not plan how to finish sooner. On 2026-12-30 a build of 21 tickets had three builders queueing for one build slot. The first 8 tickets took about 3 hours 15 minutes. The owner then asked for the code to be written first and run later. The builders kept writing tests with the code but ran only a quick compile check, except where files could be lost. The next 12 tickets took about 1 hour 20 minutes.

The comparison is not clean: the first tickets were the foundation, and some of the largest. The one batch run at the end took more than four hours and was not finished when this was written. It found three real bugs. Other work went on beside it.

Counted with that run, the later tickets took about 27 minutes each, against about 24 for the first. That is harsh, because the run also covered the first tickets, but it shows that one big run can eat the whole saving. A review also waited 18 minutes for a free place.

## Decision

- Jessica gives an ETA that counts the waiting, and marks each build ticket `Checks: now` or `Checks: batch`.
- Tests are written before the code either way. Only running them moves.
- Bug fixes, money, login or permissions, other people's data, data migrations, shared contracts and anything that can lose data always run their tests at once.
- A batch is five tickets or one hour of tests at most, a starting guess. It blocks the merge to the main branch.
- One place is always kept free for review.
- Several proven bugs may share two runs, through `bug-batch`, starting with one builder.
- This is for code projects first.

## Consequences

- A test in a batch is not seen to fail before its code. The hand-over says so, and louis reads whether it could fail. In a bug batch every test is still seen to fail first.
- Nothing here is shown to be faster yet. On the next real code job, write the ETA and the waits first, then compare the minutes for each ticket, from start to merged with tests green, batch run included. Under 24 is a rough pass, because ticket sizes differ.
- Change or drop the batch on that result.
