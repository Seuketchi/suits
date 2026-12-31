## What it does

`batch-run` picks how many tickets share one slow test run, from how often tickets fail their first run in this project, and says what to do when the run fails: rerun a failed test once, alone, send a real failure to its builder, and split the batch when nobody owns the failure.

## When to reach for it

When tickets are marked `Checks: batch`. Jessica calls it for that case. When the tests take seconds, run them with each ticket.

## Common questions

**Why three tickets at first?**
The failure rate is not known yet, and three still pays when one ticket in five fails.

**Where does the table come from?**
From a published formula for batching builds, runs for each item = 1/k + 1 - (1 - p)^k, where k is the batch size and p the failure rate (https://ar5iv.labs.arxiv.org/html/1608.06330). It was tested on large systems, not on small teams, so the project's own counts win.

**Why not clear a test that passes the second time?**
It may hide a real fault that shows only sometimes. It is logged and gets its own ticket.

## It's working if

- The batch size follows the project's own failure rate, or is three.
- Start-up time and test time are recorded apart.
- A failed test was rerun once, alone, before anyone was asked to fix it.
- Nothing merged with a failure open.
