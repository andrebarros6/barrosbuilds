---
issue: 7
of: 30
track: Coding with agents
title: CLAUDE.md
repo: learning-log-07-claude-md
status: ready
---

`Issue 7 of 30 · Coding with agents`

# CLAUDE.md

## The concept

Every session with a coding agent starts from zero. It reads your files, but it doesn't know what you told it yesterday: that amounts are in cents, that the test data is real, that customer emails are signed a certain way. So you say it again, and again. A `CLAUDE.md` is where that stops. It's a file in the repo that Claude Code reads at the start of every session, which makes it issue 4's reusable setup applied to a codebase. It's part of the harness: the same model, told different things before you type.

What earns a line:

- **Conventions the code doesn't show.** The rule that lives in review comments and in your head, not in the files.
- **Things the agent reliably gets wrong.** Not once. Every time, or on every model you've tried.
- **Commands it can't find**, if it keeps getting them wrong. Usually it finds them.

What doesn't:

- **Anything it can read from the files.** It reads them anyway. A rule your docstrings and tests already show costs you a line and buys nothing.
- **A tour of the codebase.** Accurate, readable, and mostly things the agent would have found for itself. It also needs updating every time the code changes, and agents will helpfully update it, so it grows.
- **The style guide you wish you followed.**

The reason to be strict is issue 5's: every line is read on every request, in every session. A CLAUDE.md is a context budget, spent before you've typed anything. The bloated one is the common failure: a few hundred lines in which the three rules that matter are three lines among many.

One distinction does most of the work. **A description of the code is not a rule about the code.** "Constants live in `invoicing.py`" tells the agent a fact, and it weighs that fact against everything else it has read. "Put new constants in `invoicing.py`" tells it what to do. If you want the behaviour, write the rule.

And write it the way you mean it. The agent follows a CLAUDE.md closely, including your shorthand. If you abbreviate an example, expect it back abbreviated.

### When not to reach for this

Don't write it up front from imagination. A file written before you've watched the agent work describes what you think it needs, and it's wrong in both directions: it repeats what the code already says and misses what the agent actually gets wrong. Write it from observed failures. Each line should trace to a correction you actually had to give, and when a new one comes up, it goes in the log first and into the file if it happens again.

---

## The exercise

**Repo:** [`learning-log-07-claude-md`](https://github.com/andrebarros6/learning-log-07-claude-md)

This one happens in Claude Code, which needs a paid Claude plan or an API key. The free plan doesn't include it.

The coffee roaster's books from issue 6, with eight house rules its owner sends back in review, kept where the agent can't see them, and a script that flags the checkable ones.

1. **Work without a CLAUDE.md:** two one-line requests. Review each result against the house rules, and log every correction you give.
2. **Write a CLAUDE.md from the log**, one line per correction. Nothing that didn't go wrong.
3. **Check it on two new requests** under the same rules, in fresh sessions, and log the corrections again.

Most of the rules never broke: the code already taught them. The few that did became a four-line file, and on the new requests it beat the 500-word file Claude Code's `/init` writes. By how much, and the line that `/init`'s file got the agent to copy wrongly, is in SOLUTION.md on the repo's solution branch. Do the exercise first.

**Then ship one in your own primary repo**, written from your own corrections, starting with the log from issue 6.


<!--
COURSE FILE: timeless. The weekly send appends that Thursday's news from
content/learning-log/weeks/ and supplies the footer (PRD D1, D13).

Harness: named in issue 6. This issue refers back to it in one sentence
("part of the harness"); the thread proper resumes in issue 11.

The finding comes from the runs in SOLUTION.md on the repo's solution branch:
headless Claude Code 2.1.332 sessions, 7 Dec 2026, one per cell, three arms
(no CLAUDE.md, /init's file, the file written from the log), with the user
CLAUDE.md excluded and no user settings or MCP servers loaded. Requests 3-4:
9 / 5 / 0 corrections. The "copied wrongly" line is /init's
'signed "Inês / Torrefação Lume"', which Haiku reproduced on one line.

The paid-plan line is carried over from issue 6 (verified 2026-11-29).
Recheck at send time.

WORD COUNT, 2026-12-07.

  concept:   ~455 words  (brief 400-600)
  exercise:  ~210 words  (brief ~150, plus a short finding)
  + news     ~200 words  from the week file
  total:     ~865 words  against a ~750-950 budget

Read by André and marked ready 2026-12-21. Paid-plan line rechecked the
same day: code.claude.com/docs/en/setup says the free claude.ai plan does
not include Claude Code access. Recheck at send time.
-->
