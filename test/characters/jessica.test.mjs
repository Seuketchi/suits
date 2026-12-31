// jessica's files keep what the research found a plan and a status need (docs/characters/jessica/references.md).
import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";

const read = (p) => readFileSync(p, "utf8");
const skill = read("skills/characters/jessica/SKILL.md");
const TOOLS = ["raid-log", "critical-path", "status-report", "go-live-check"];
const tool = (name) => (existsSync(`skills/tools/${name}/SKILL.md`) ? read(`skills/tools/${name}/SKILL.md`) : "");
const section = (source, title) => source.match(new RegExp(`^## ${title}\\s*\\n([\\s\\S]*?)(?=^## |(?![\\s\\S]))`, "m"))?.[1] ?? "";
const raid = tool("raid-log");
const goLive = tool("go-live-check");
const critical = tool("critical-path");
const status = tool("status-report");

describe("jessica", () => {
  test("the four states are defined, and replan is one of them", () => {
    for (const w of ["On track", "At risk", "Blocked", "Replan"]) assert.match(skill, new RegExp(`\\*\\*${w}:\\*\\*`));
  });
  test("parked work shows as blocked on the owner, never late or aged", () => {
    const states = section(skill, "States, stages and age");
    assert.match(states, /parked/i);
    assert.match(states, /Blocked on the owner/);
    assert.match(states, /never (late|aged)|not (late|aged)/i);
    assert.match(states, /resurface date/i);
    assert.match(states, /age[^.\n]*(does not|doesn't) (run|count)|no age/i);
  });
  test("parked work is not surfaced on a cadence, and its age starts on the resurface date", () => {
    assert.match(section(skill, "What she does"), /surfaces it on a cadence[^|]*except parked work, before its resurface date/);
    assert.match(section(skill, "States, stages and age"), /A parked item's age starts on the resurface date/);
    assert.match(section(skill, "States, stages and age"), /released by the owner/);
    assert.match(read("docs/characters/jessica.md"), /raised before anyone asks, except parked work before its resurface date/);
  });
  test("every date is labelled and every status says as of", () => {
    assert.match(skill, /baseline, forecast or actual/);
    assert.match(skill, /as of <date>/);
  });
  test("live has named stages", () => {
    assert.match(skill, /merged, build submitted, in review, rolling out at N percent, at 100 percent/);
  });
  test("aged is defined from the date work started", () => {
    assert.match(skill, /today minus the date the ticket moved to in progress/);
    assert.match(skill, /85th percentile/);
    assert.match(skill, /5 working days/);
  });
  test("a status has a decision line and no percent complete", () => {
    assert.match(skill, /Decision needed: <what, by whom, by when>/);
    assert.match(skill, /No percent complete/);
  });
  test("two tickets that share a file need a blocker path", () => {
    assert.match(skill, /share a file need a blocker path/);
  });
  test("nice-to-haves are marked and cut before an extension", () => {
    assert.match(skill, /`~`/);
    assert.match(skill, /nice-to-haves to cut before she asks to extend/);
  });
  test("the risk log has owner, raised and review-by columns", () => {
    assert.match(raid, /`owner` \| `status` \| `raised` \| `review-by`/);
  });
  test("the go-live check returns a recommendation, not a verdict, and names who decides", () => {
    assert.match(goLive, /ends in a recommendation, not a verdict/);
    assert.match(section(goLive, "Findings"), /recommendation: go, no go, or go with conditions/);
    assert.match(section(goLive, "Findings"), /names the person who decides/);
    assert.match(section(read("docs/tools/go-live-check.md"), "What it does"), /recommendation of go, no go or go with conditions, and names the person who decides/);
    assert.match(section(read("docs/tools/go-live-check.md"), "Common questions"), /recommendation: go, no go or go with conditions, and the person who decides/);
  });
  test("rule 9 stays a short pointer to the tool and does not copy its lines", () => {
    const rule = section(skill, "Hard rules").match(/^9\. (.*)$/m)?.[1] ?? "";
    assert.match(rule, /recommendation, not a verdict/);
    assert.match(rule, /`\/suits:go-live-check`/);
    assert.ok(rule.split(/(?<=[.!?])\s+/).length <= 2, `rule 9 is more than two sentences: ${rule}`);
    assert.doesNotMatch(rule, /its reason, its check and its evidence/);
    assert.doesNotMatch(rule, /no fix becomes a ticket/);
  });
  test("the go-live check is capped at 30 lines and lists evidence", () => {
    assert.match(goLive, /At most 30 lines/);
    assert.match(goLive, /the evidence, and the result/);
  });
  test("tracks from the board when there is no action log, and keeps the decision log", () => {
    const logs = section(skill, "Working with the others") + skill.match(/^The action log and the decision log[^\n]*$/m)?.[0];
    assert.match(logs, /action log[^|\n]*run's board/);
    assert.match(skill, /run keeps (its own )?board of tickets[^.]*no action log[^.]*board[^.]*decision log/i);
    assert.match(skill, /tracks from them and does not copy them/);
    assert.match(read("docs/characters/jessica.md"), /no action log[^.]*board/i);
  });
});

describe("jessica's four tools", () => {
  test("each is its own skill, named for its folder, with a description", () => {
    for (const name of TOOLS) {
      const source = tool(name);
      assert.match(source, new RegExp(`^---\\nname: ${name}\\ndescription: .+`), `${name}/SKILL.md`);
    }
  });
  test("the artifacts file left jessica's folder", () => {
    assert.equal(existsSync("skills/characters/jessica/ARTIFACTS.md"), false);
    assert.doesNotMatch(skill, /ARTIFACTS\.md/);
    assert.doesNotMatch(skill, /still to build/);
  });
  test("each is shipped, listed under Model-invoked, and has a docs page", () => {
    const plugin = JSON.parse(read(".claude-plugin/plugin.json"));
    const readme = read("skills/tools/README.md");
    const modelInvoked = readme.split(/^## /m).find((s) => s.startsWith("Model-invoked")) ?? "";
    for (const name of TOOLS) {
      assert.ok(plugin.skills.includes(`./skills/tools/${name}`), `${name} in plugin.json`);
      assert.match(modelInvoked, new RegExp(`\\]\\(\\./${name}/SKILL\\.md\\)`), `${name} in README`);
      assert.ok(existsSync(`docs/tools/${name}.md`), `docs/tools/${name}.md`);
    }
  });
  test("jessica's When to call has one row per tool, each with a trigger", () => {
    const when = section(skill, "When to call");
    for (const name of TOOLS) assert.match(when, new RegExp(`^\\| \`/suits:${name}\` \\| .{15,}`, "m"), name);
    assert.match(when, /external dependenc/);
    assert.match(when, /three or more tickets/);
    assert.match(when, /a release is next/);
  });
  test("the hand-off table and the hard rules name the new tools", () => {
    assert.match(section(skill, "Working with the others"), /go-live check/);
    assert.match(section(skill, "Working with the others"), /status report/);
    const rules = section(skill, "Hard rules");
    assert.match(rules, /`\/suits:raid-log`/);
    assert.match(rules, /`\/suits:critical-path`/);
    assert.match(rules, /`\/suits:go-live-check`/);
  });
  test("the risk log: one row shape, a last column by kind, closed rows stay", () => {
    assert.match(raid, /`id` \| `kind` \| `text`/);
    for (const kind of ["mitigation", "how and when", "next step", "needed-by"]) assert.match(raid, new RegExp(kind));
    assert.match(raid, /closed row stays/i);
    assert.match(raid, /past `review-by`/);
    assert.match(raid, /`assumed`/);
  });
  test("the critical path is computed from blocker edges, with float and warnings", () => {
    assert.match(critical, /longest path/);
    assert.match(critical, /latest finish minus the earliest finish/);
    assert.match(critical, /cycle times/);
    for (const w of ["cycle", "no blockers and no dependents", "larger than the longest path"]) assert.match(critical, new RegExp(w));
  });
  test("the status report has the fixed order, no percent complete", () => {
    for (const w of ["Decision needed:", "No decision needed", "baseline", "as of", "top three risks", "No percent complete"]) {
      assert.match(status, new RegExp(w, "i"), w);
    }
  });
  test("the go-live check sizes to the release, blocks on findings, dates its conditions", () => {
    assert.match(goLive, /first store publication/);
    assert.match(goLive, /ticket that blocks the release/);
    assert.match(goLive, /each condition (is )?dated/i);
    assert.match(goLive, /`human`/);
  });
});

describe("jessica and the project's issue tracker", () => {
  const server = section(skill, "If a server is connected");
  test("the section sits between Hard rules and Working with the others", () => {
    const heads = [...skill.matchAll(/^## (.*)$/gm)].map((m) => m[1]);
    const at = heads.indexOf("If a server is connected");
    assert.ok(at > 0, "section missing");
    assert.equal(heads[at - 1], "Hard rules");
    assert.equal(heads[at + 1], "Working with the others");
  });
  test("it names the project's issue tracker as a kind, with examples, and what it is read for", () => {
    assert.match(server, /issue tracker/);
    assert.match(server, /for example GitHub issues, Jira, OpenProject/);
    assert.match(server, /tickets, states and dates/);
  });
  test("without one she works from the board or the files, with claims marked assumed", () => {
    assert.match(server, /[Ww]ithout one/);
    assert.match(server, /board or the files/);
    assert.match(server, /`assumed`/);
  });
  test("she writes only when the request says to and the breakdown is approved, and only reads a read-only tracker", () => {
    assert.match(server, /only when the request says to/);
    assert.match(server, /breakdown is approved/);
    assert.match(server, /read-only[^.]*only reads/);
  });
  test("OpenProject appears only in the example list, in the skill and on the docs page", () => {
    assert.equal((skill.match(/OpenProject/g) ?? []).length, 1);
    assert.match(server, /OpenProject/);
    assert.doesNotMatch(read("docs/characters/jessica.md"), /OpenProject/);
    assert.doesNotMatch(skill, /[Nn]ever writes? to/);
  });
  test("rule 4 is the tracker rule, not a product rule", () => {
    const rule = section(skill, "Hard rules").match(/^4\. (.*)$/m)?.[1] ?? "";
    assert.match(rule, /read-only/);
    assert.match(rule, /only reads/);
    assert.match(rule, /rule 5/);
  });
  test("the docs page answers the tracker question and has a working-if line for it", () => {
    const docs = read("docs/characters/jessica.md");
    assert.match(section(docs, "What it does"), /issue tracker/);
    assert.match(section(docs, "Common questions"), /\*\*[^*\n]*tracker[^*\n]*\*\*/);
    assert.match(section(docs, "Common questions"), /read-only/);
    assert.match(section(docs, "It's working if"), /tracker[^\n]*only when the request says to/);
  });
});

// working-alone-handoff / hand-over-opening: the owner is away, so the opening asks no question
// and names the character the next step is for.
describe("jessica's hand-over opening when she works alone", () => {
  const alone = section(skill, "Working alone");
  const handOver = section(skill, "Hand over");
  test("a decided request with the board not hers is `No decision needed`, not an approval or a question", () => {
    assert.match(alone, /decided[^.\n]*`No decision needed`/);
    assert.match(alone, /approval of the breakdown[^.\n]*not a decision/);
  });
  test("the hand-over asks the owner nothing, and `Decision needed:` is kept for a blocker", () => {
    assert.match(alone, /asks? no question/);
    assert.match(alone, /`Decision needed:`[^.\n]*blocker/);
  });
  test("the opening names the character the next step is for, within the first five lines", () => {
    assert.match(handOver, /first five lines[^.\n]*(by name|named)|(by name|named)[^.\n]*first five lines/);
    assert.match(handOver, /the character the next step is for/);
  });
});

describe("jessica reads the work and orders across repos", () => {
  const skill = readFileSync("skills/characters/jessica/SKILL.md", "utf8");
  test("state is read from the pull request, CI and deploy stage, and the work wins over the board", () => {
    assert.match(skill, /\*\*State is read from the work, not only the board\.\*\*/);
    assert.match(skill, /`gh pr checks`/);
    assert.match(skill, /the work wins/);
  });
  test("cross-repo work goes contract, then server, then clients", () => {
    const rule = (skill.split(/^## /m).find((s) => s.startsWith("Hard rules")) ?? "").match(/^10\. [^\n]*/m)?.[0] ?? "";
    assert.match(rule, /the contract goes first/);
    assert.match(rule, /then the server that serves it, then the clients that call it/);
    assert.match(rule, /not released before the server it needs is on staging/);
  });
});

describe("jessica plans for speed", () => {
  const plan = section(skill, "The speed plan");
  const step = (n) => plan.match(new RegExp(`^${n}\\. [^\\n]*`, "m"))?.[0] ?? "";
  test("small jobs skip it unless one waits on a slow run or an approval", () => {
    assert.match(plan, /^For three or more tickets, or fewer when one waits on a slow run or an approval/m);
    assert.doesNotMatch(skill, /two or more tickets/);
  });
  test("the ETA counts the waiting, is a range until measured, and a later finish needs a yes", () => {
    for (const w of ["build queue", "reviews", "test runs", "approvals", "range", "`assumed`"]) assert.ok(step(1).includes(w), w);
    assert.match(step(1), /a later finish needs the owner's yes/);
    assert.match(step(1), /real times of similar finished tickets/);
    assert.match(step(1), /until ten similar tickets have finished/);
  });
  test("the usage limit is asked once at the start, and every merge needs its own yes", () => {
    assert.match(step(2), /usage limit at the start/);
    assert.match(step(2), /merge to the main branch always needs its own yes/);
  });
  test("a batch ticket is still test-first, and only running moves", () => {
    assert.match(step(6), /Both are test-first: the test is written before its code/);
    assert.match(step(6), /when the tests take seconds, it is `Checks: now`/);
  });
  test("risky work never waits for the batch, and doubt means now", () => {
    for (const w of ["bug fix", "money", "login or permissions", "other people's data", "data migration", "contract", "delete or lose data"]) assert.ok(step(7).includes(w), w);
    assert.match(step(7), /When in doubt it is `Checks: now`/);
  });
  test("a batch has a size limit and blocks the merge", () => {
    assert.match(step(8), /`\/suits:batch-run` picks the size, three tickets until/);
    assert.match(step(8), /blocks the merge to the main branch/);
  });
  test("one place is kept free for review", () => {
    assert.match(step(9), /the parallelism cap minus one, three at most/);
    assert.match(step(9), /when two wait, no builder starts a new one/);
    assert.match(step(9), /waited longer than the ETA allowed/);
  });
  test("she changes the plan alone only when nothing the owner decides changes, and never cuts tests", () => {
    assert.match(plan, /when the scope, the cost, the safety, the ETA and the `Checks: now` list stay the same/);
    assert.match(plan, /never of tests or safety work/);
  });
  test("limits and measured times have a home in the project", () => {
    assert.match(plan, /`CONTEXT\.md`[^\n]*`## How long things take`/);
    assert.match(plan, /`not measured`/);
  });
  test("server and clients may be built together once the contract is agreed", () => {
    assert.match(section(skill, "Hard rules").match(/^10\. [^\n]*/m)?.[0] ?? "", /built at the same time, the clients against a stub/);
  });
});

describe("the bug batch", () => {
  const batch = tool("bug-batch");
  test("only proven, repeatable, separate and safe bugs join", () => {
    const joins = section(batch, "Which bugs may join");
    for (const w of ["`found`", "same way every time", "no design choice", "no other builder owns its files", "money", "lose data"]) assert.ok(joins.includes(w), w);
  });
  test("every test fails for its predicted reason before a fix, and each bug has one commit", () => {
    const steps = section(batch, "Steps");
    assert.match(steps, /must fail with its predicted message/);
    assert.match(steps, /No fix starts before its own valid red/);
    assert.match(steps, /one commit for each/);
  });
  test("a wrong cause and a stuck bug leave the batch, and it starts with one builder", () => {
    const change = section(batch, "When things change");
    assert.match(change, /send the bug to rachel/);
    assert.match(change, /ship the rest/);
    assert.match(change, /Start with one/);
  });
});

describe("the batch run", () => {
  const batchRun = tool("batch-run");
  test("the size follows the failure rate, starts at three, and stops where batching stops paying", () => {
    const size = section(batchRun, "Pick the size");
    for (const row of [/1 in 20[^|]*\| 5 \|/, /1 in 10[^|]*\| 4 \|/, /1 in 5[^|]*\| 3 \|/, /3 in 10[^|]*\| no batch/, /not known yet[^|]*\| 3 \|/]) assert.match(size, row);
    assert.match(size, /time the start-up and the tests apart/);
  });
  test("a failed test is rerun once, alone, and a pass does not clear it", () => {
    assert.match(section(batchRun, "Run it"), /Rerun a failed test once, alone/);
    assert.match(section(batchRun, "Run it"), /it is not cleared/);
  });
  test("an unowned failure splits the batch, here and in a bug batch", () => {
    assert.match(section(batchRun, "Run it"), /split the batch in two/);
    assert.match(section(tool("bug-batch"), "Steps"), /split the batch in two/);
  });
});
