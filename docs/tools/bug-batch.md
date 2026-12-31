## What it does

`bug-batch` fixes several separate bugs with two shared test runs. In the first run every new test must fail for the reason its author predicted. In the second every test must pass. Each bug keeps its own test, its own fix at the root and its own commit, so a bad fix is easy to find and take out.

## When to reach for it

When three or more bugs have a proven cause and a test run is slow. Jessica calls it for that case. With tests that take seconds, fix each bug on its own. A bug that touches money, login, permissions, other people's data, a data migration, a shared contract or anything that can lose data never joins.

## Common questions

**Why start with one builder?**
Most of the saving is sharing the runs, not more hands. Builders are added, three at most, when the measured times show that writing is the slow part.

**What if a cause turns out to be wrong?**
The fix is taken out and the bug goes to rachel. The rest of the batch goes on.

**Is it proven to be faster?**
Not yet. The hand-over records time and usage, so it can be compared with fixing similar bugs one by one.

## It's working if

- Every new test was seen to fail, with the predicted message, before its fix.
- Each bug has one commit.
- No risky bug is in the batch.
- A stuck bug left the batch and the rest shipped.
- The hand-over has the time and usage.
