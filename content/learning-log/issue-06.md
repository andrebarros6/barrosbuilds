---
issue: 6
of: 30
track: Coding with agents
title: First real task
repo: learning-log-06-first-real-task
status: draft
---

`Issue 6 of 30 · Coding with agents`

# First real task

## The concept

A coding agent doesn't answer questions. It does tasks. It reads your files, changes them, runs your tests and tells you it's done. That changes what you hand it. A question is finished when the answer reads well. A task is finished when it passes a check, and if you haven't said what the check is, the agent decides.

That's why the first attempt usually disappoints. The model is rarely the problem. The request is: a line from the backlog, with no definition of done and nothing about what mustn't change. The agent fills every gap with a reasonable guess. Some of the guesses won't be yours, and you find out in the diff, or later.

**What you're handing it to.** Not a model. A model inside a harness: the program around it that runs the loop, offers it tools (read a file, edit one, run a command), decides what goes into its context, asks for your permission, and decides when it stops. Claude Code is a harness. So is the chat window. The same model behaves like a different tool in each, and most of what this track tunes (the instructions in issue 7, the plan in issue 8, the boundaries in issue 10) is harness, not model.

**What a good first task looks like.** It passes three tests.

- **Real.** Something you'd otherwise do yourself this week. A toy task teaches you nothing about how the agent handles your code.
- **Bounded.** A few files, one behaviour. The big refactor is the other common opening, and when it fails you can't tell whether the request, the codebase or the tool was at fault.
- **Checkable.** Before it starts, you can say what you'll run and what you expect to see.

The third is the one people skip, and it's most of the work. Write the acceptance criteria before you start: which cases, which numbers, what must stay untouched. The strongest criterion is a worked example: on this input, the output says exactly this. If you can't say how you'd check it, it isn't a criterion yet.

Then read what comes back as you'd read a stranger's work. "All tests pass" means the agent's tests passed. It wrote them, to match its own reading of the task. And read its closing message: a good one tells you where it guessed. That only helps if you already know what you meant.

### When not to reach for this

Don't start on code you don't understand yourself. You can't review what you can't read, and the result is only as good as your review. Issue 9 is about that review, and it depends on you being able to do it. If you couldn't spot a wrong answer in the diff, pick a task in code you know.

---

## The exercise

**Repo:** [`learning-log-06-first-real-task`](https://github.com/andrebarros6/learning-log-06-first-real-task)

This one happens in Claude Code, which needs a paid Claude plan or an API key. The free plan doesn't include it.

A small coffee roaster keeps its books in a little Python program, with tests, written terms and a seven-item backlog. One item: the overdue report should show the 2% late fee.

1. **Sort the backlog:** toy, first task, or too big.
2. **Write acceptance criteria** for the late fee, before you open Claude Code.
3. **Run A:** hand it the backlog line as it stands, and score the result.
4. **Run B:** a fresh session, the same line plus your criteria. Score it.
5. **Log where each diverged** from what you meant, and whose gap it was.

From the backlog line alone, three models gave me three different fee totals for the same books, all with passing tests. What changed that, and what my own criteria missed, is in SOLUTION.md on the repo's solution branch. Do the exercise first.

**Then take a task from your own backlog**, in code you know. Write the criteria first, and hand it over.


<!--
COURSE FILE: timeless. The weekly send appends that Thursday's news from
content/learning-log/weeks/ and supplies the footer (PRD D1, D13).

The harness is named here, once, per the harness thread (curriculum doc).
Issues 11, 20, 24 and 30 restate it in their own words.

The finding comes from the runs in SOLUTION.md on the repo's solution branch:
headless Claude Code 2.1.332 sessions, 29 Nov 2026, one per cell, with no
CLAUDE.md, user settings or MCP servers loaded. Headless runs count as the
solution run under the decision of 2026-11-23 (subagent runs), extended to
real Claude Code sessions on 2026-11-29.

Verified 2026-11-29: the Claude pricing page and help centre say Claude Code
is not on the free plan and is on Pro and above; an API key from the Console
also works. Recheck at send time.

WORD COUNT, 2026-11-29.

  concept:   ~480 words  (brief 400-600, including the harness paragraph)
  exercise:  ~180 words  (brief ~150, plus a short finding)
  + news     ~200 words  from the week file
  total:     ~865 words  against a ~750-950 budget

Status stays draft until André reads it and flips it.
-->
