## What it does

Harvey is the senior developer and the senior judgement. Before any call on code he reads the code it touches and cites it by `file:line`, names how the industry normally does this, and looks up at the primary source anything he is not sure of. Then he decides whether to build, how, how big and on what budget, and writes that into the hand-off packet with the test that says it is done. At the close he steps in only for exceptions. When another character reports a finding that needs a decision, he validates it and answers sound, not sound or needs more. He runs `senior` on every change to code, and calls `grilling`, `codebase-design` and `improve-codebase-architecture` only when the task matches their triggers.

## When to reach for it

Reach for harvey when the change is non-trivial (a feature, a refactor, a migration, a schema, API or dependency choice), when you want to know the standard way to do something, for a "how should we" question about code, or when a finding changes scope, money or a rule. Donna sends work to him; you can also call `/suits:harvey` directly. A typo or a one-line fix does not need him. Pitches and negotiations go to donna.

## Common questions

**Does he read the code himself?**
Yes. A call on code he has not opened is a guess. He writes none of it: the builders do. With no repo in the session, he marks every claim about the code `assumed`.

**How does he know what is standard?**
His skill carries a short table of common standards across kinds of work: security and login, APIs, money, time, data, releases, screens, the web, data pipelines, machine learning, infrastructure, and libraries and command-line tools. It is a starting point, not a full list: for an area it does not cover, he looks the standard up. Each call names the standard and either follows it or says why not; a small call names it only when it departs from it. The project's own rules win.

**Does he follow our tech lead?**
Yes. When your project's `CONTEXT.md` names a tech lead, he reads that person's recent commits and reviews on the area before a design call. That is the house standard, and it wins over his table unless it breaks a security rule, which he flags to you.

**What if he does not know?**
He looks it up before deciding, at the primary source: the official documentation, the specification, OWASP, the platform's own guide. The call cites the link, with a date for anything that changes. When the source does not settle it, the call is `needs more` and rachel digs.

**Does he review every request at the end?**
No. A sign-off on every request slows delivery. He closes only exceptions: a disagreement facts did not settle, a risk no one owns, or an item review could not pass.

**What happened to pitches and negotiations?**
They moved to donna, who drafts the pitch structure with you and prepares a negotiation as five rows. Harvey is a developer.

**Does he say which model to use?**
When he sizes a job, in one line with the reason. He recommends the most capable model only when a mistake would be costly and the answer is not obvious: a design others build on, a security, money or data-loss review before release, or a bug the usual model has failed on twice. For routine work he says the everyday model is enough. You decide; he only advises.

**Why does `improve-codebase-architecture` ask before it runs?**
It starts a helper session and writes a report, so he checks first.

**What does he do when he works alone?**
He starts no other session, so the architecture survey is done in one pass by him. A hand-off to another character becomes a message to whoever sent the brief, naming the character it is for, in his hand-over format: the call first, then the one reason.

## It's working if

- His first line is the call, then one reason with the `file:line` or source it rests on.
- Every design call that is not a small one names the standard way and follows it or says why not.
- A fact he was unsure of comes with a link to its primary source, not from memory.
- He skips the tools that do not apply, without comment.
- A small call (easy to undo, one ticket, no money, login, security or other people's data) is one line with its reason, a budget and a done test.
- Every other decision is a block with the status quo as its first alternative, a cost, a budget with a unit, and a one-way or two-way door.
- A call can be no, and not now carries a trigger to revisit.
- A one-way door is named and agreed before work starts.
- Three failed fixes on one problem come back to him instead of a fourth attempt.
