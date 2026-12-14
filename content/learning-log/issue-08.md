---
issue: 8
of: 30
track: Coding with agents
title: Plan before code
repo: learning-log-08-plan-before-code
status: draft
---

`Issue 8 of 30 · Coding with agents`

# Plan before code

## The concept

When a coding agent misunderstands a task, the misunderstanding is there before it writes a line. It has already decided which files to touch, how to store the new thing, which edge cases matter and what's out of scope. Ask it to go straight to code and you meet those decisions in the diff, spread across four files and wrapped in tests that pass. Ask it for a plan first and you meet them on one page, before any of them are code.

That's the whole argument, and it's about cost, not quality. Correcting a wrong plan costs a sentence: "a separate file, not a new column". Correcting the same mistake in code costs a review, a round of changes, another review, and the risk that you miss it because the diff was long and mostly fine. The agent doesn't understand the task any better when it plans. You just find out sooner what it understood.

Claude Code has a mode for this. In plan mode it reads the code and writes a plan, but doesn't edit anything until you approve. The plan is part of the harness, like the rest of what you tune around the model: the same model, made to show its working before it acts.

A plan worth reviewing says three things:

- **The files it will touch**, and what changes in each. A missing file, or a surprising one, is the first question to ask.
- **The approach.** The data shape, where the new logic lives, what it changes about existing behaviour.
- **What it won't do.** Scope creep is cheapest to cut while it's a bullet point.

The review is the point. You're not checking the wording, you're checking whether this agent understands the task the way you do, and you're the only one who can, because the answers that matter are in your head and not in the code. Read for what the plan doesn't say as well as what it does. "We'll add a header-only file" quietly answers a question you never asked: what happens when the file isn't there?

And re-read the whole plan each round, not just the line you corrected. A revision can fix three things and quietly drop a fourth that the first version had right.

### When not to reach for this

For a small, obvious change, planning is ceremony. The test is whether you could confidently predict the diff yourself. If you could, ask for the change and read the diff: a plan for a one-line fix is longer than the fix. Plan when you can name the files but not the approach, which is most features worth handing over.

---

## The exercise

**Repo:** [`learning-log-08-plan-before-code`](https://github.com/andrebarros6/learning-log-08-plan-before-code)

This one happens in Claude Code, which needs a paid Claude plan or an API key. The free plan doesn't include it.

The coffee roaster's books from issues 6 and 7, and one real feature from its backlog: credit notes for damaged bags. The owner's answers to everything the backlog line doesn't say are kept where the agent can't see them, with a script that checks the result against them.

1. **Predict two diffs:** a one-line wording fix, and credit notes.
2. **Build it directly.** Review the diff against the owner's answers, correct it until you'd merge it, and count the rounds.
3. **Build it again from a plan.** Same request, in plan mode. Correct the plan, then the code. Count again.

On three models, the first plans got wrong almost exactly what the first diffs did. What differed was what it cost to fix: how much, and the one thing plans kept losing between revisions, is in SOLUTION.md on the repo's solution branch. Do the exercise first.

**Then plan the next real feature you build**, if you can't predict its diff.


<!--
COURSE FILE: timeless. The weekly send appends that Thursday's news from
content/learning-log/weeks/ and supplies the footer (PRD D1, D13).

Harness: named in issue 6. One sentence here ("part of the harness"); the
thread proper resumes in issue 11.

The finding comes from the runs in SOLUTION.md on the repo's solution branch:
headless Claude Code 2.1.332 sessions, 14 Dec 2026, three models x two arms,
corrections via --resume from one fixed list of wordings. Every first attempt
(plan or code) got 4-5 of Rui's answers wrong, the same ones either way. Lines
thrown away: direct 144 / 91 / 163, planned 0 / 0 / 0. Twice a revised plan
dropped something the earlier version had right (Opus's reminder naming the
credit note; missing-file handling, Opus and Sonnet). The "header-only file"
example in the concept is that second case.

The paid-plan line is carried over from issue 6 (verified 2026-11-29).
Recheck at send time.

WORD COUNT, 2026-12-14.

  concept:   ~445 words  (brief 400-600)
  exercise:  ~200 words  (brief ~150, plus a short finding)
  + news     ~200 words  from the week file
  total:     ~845 words  against a ~750-950 budget

Not yet read by André. Status stays draft until he marks it ready.
-->
