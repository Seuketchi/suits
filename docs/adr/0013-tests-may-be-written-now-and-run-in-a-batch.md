# Tests may be written now and run in a batch

Date: 2026-12-31

## Context

Jessica ordered tickets but did not plan how to finish sooner. On 2026-12-30 a build of 21 tickets had three builders queueing for one build slot. The first 8 tickets took about 3 hours 15 minutes. The owner then asked for the code to be written first and run later. The builders kept writing tests with the code but ran only a quick compile check, except where files could be lost. The next 12 tickets took about 1 hour 20 minutes.

The comparison is not clean: the first tickets were the foundation, and some of the largest. The one batch run at the end took more than four hours and was not finished when this was written. It found three real bugs. Other work went on beside it.

Counted with that run, the later tickets took about 27 minutes each, against about 24 for the first. That is harsh, because the run also covered the first tickets, but it shows that one big run can eat the whole saving. A review also waited 18 minutes for a free place.

Outside evidence, read on 2026-12-31:

- Runs for each item are 1/k + 1 - (1 - p)^k for batch size k and failure rate p, so batching stops paying near p = 31% (https://ar5iv.labs.arxiv.org/html/1608.06330). Ericsson saved 37% of runs with batches of four (https://ar5iv.labs.arxiv.org/html/2308.13129).
- At GitHub 1 commit in 11 had a red build from an unreliable test (https://blog.github.com/engineering/reducing-flaky-builds-by-18x/).
- In a randomised trial at Microsoft, reminders cut the time of overdue pull requests by about 60% (https://ar5iv.labs.arxiv.org/html/2011.12468).
- Students expected 33.9 days for a thesis and took 55.5 (https://en.wikipedia.org/wiki/Planning_fallacy, second-hand). After ten similar items the next one falls between the fastest and the slowest about 82% of the time.
- No study was found of batched tests with a team this small.

## Decision

- Jessica gives an ETA that counts the waiting, and marks each build ticket `Checks: now` or `Checks: batch`.
- Tests are written before the code either way. Only running them moves.
- Bug fixes, money, login or permissions, other people's data, data migrations, shared contracts and anything that can lose data always run their tests at once.
- A batch is three tickets at first, then up to five by the project's own failure rate, through `batch-run`. From about 3 failures in 10, nothing is batched. One hour of tests is the limit, a guess with no source. A batch blocks the merge to the main branch.
- One place is always kept free for review, and when two tickets wait for it, no builder starts a new one. The number two is a judgement.
- Several proven bugs may share two runs, through `bug-batch`, starting with one builder.
- This is for code projects first.

## Consequences

- A test in a batch is not seen to fail before its code. The hand-over says so, and louis reads whether it could fail. In a bug batch every test is still seen to fail first.
- Nothing here is shown to be faster yet. On the next real code job, write the ETA and the waits first, then compare the minutes for each ticket, from start to merged with tests green, batch run included. Under 24 is a rough pass, because ticket sizes differ.
- Change or drop the batch on that result.
