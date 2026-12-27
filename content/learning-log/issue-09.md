---
issue: 9
of: 30
track: Coding with agents
title: Review loops
repo: learning-log-09-review-loops
status: draft
---

`Issue 9 of 30 · Coding with agents`

# Review loops

## The concept

An agent's pull request arrives looking finished. The code is tidy, the names are sensible, the tests pass, and the description says what it does and how it was checked. Every one of those is a reason to stop looking, and none of them is evidence that it does what you asked. Fluency is not accuracy. The failure here isn't technical. It's that plausible work reads as correct, to you as much as to anyone.

So review it like a stranger's first pull request, in this order.

**Does it do what was asked?** Not what the description says it does: what you asked for, point by point. Find out by running it on cases you choose, not by reading it and nodding. Reading tells you what the code says. Running it against something you trust tells you whether that's right.

**Does it handle the cases you care about?** The old date, the empty record, the customer who's always the exception. Tests passing means the tests passed. Look at what they check, and notice what they don't.

**What did it change that nobody asked for?** Read the whole change, including the files that have nothing to do with the feature.

Read the description with the same care. Agents often tell you what they weren't sure about, if you read to the end. And look at what it says it checked: would that check have found anything?

When you find a problem, send back the problem, not a verdict. "Mercado 23's statement goes to Mercado 23, and it should be Mercado 23 Lda; here's the command that shows it" gets fixed in one round. "This is wrong, redo it" gets you a different version with different problems.

And know when to stop correcting. If round one shows the approach is wrong, not the details, patches won't save it. Four rounds in, the rounds you've already spent feel like a reason to spend a fifth. They aren't. Start again with what you now know: a fresh attempt with a better request is usually one round, and the fifth patch rarely is.

### When not to reach for this

Don't accept output you don't understand because the tests pass. If you can't check a change, by reading it or by running it against something you trust, you can't review it, and the agent's confidence doesn't stand in for yours. Get someone who can, or make the change small enough that you can.

---

## The exercise

**Repo:** [`learning-log-09-review-loops`](https://github.com/andrebarros6/learning-log-09-review-loops)

No Claude Code needed this time: Python, git and a spreadsheet.

The coffee roaster from issues 6 to 8 asked an agent for a statement per café, everything each café owes on a given day, with a ten-point ticket. The pull request passes its tests and describes itself well. You decide whether it goes to the cafés.

1. **Read the ticket and the pull request.**
2. **Check it against the books.** Run the statement for a few cafés and dates, and work out from the spreadsheet what each café really owed. You don't need to read the code.
3. **Write what you'd send back**, or merge it.

Nobody planted anything: it's the worst of nine real builds of the same ticket, unedited. Six of the nine were right. What six agent reviewers made of this one, and how I made the same mistake as the code while checking it, is in SOLUTION.md on the repo's solution branch. Do the exercise first.

**Then go through the last agent-written change you merged** the same way.


<!--
COURSE FILE: timeless. The weekly send appends that Thursday's news from
content/learning-log/weeks/ and supplies the footer (PRD D1, D13).

Harness: not named here; the thread resumes in issue 11.

The finding comes from the runs in SOLUTION.md on the repo's solution branch:
headless Claude Code 2.1.332, 19-20 Dec 2026. Nine one-shot builds of the
full ticket (3 per model): all pass their tests, six right on the real books,
three with the same bug ("unpaid" = unpaid now, not on --today); two of the
three disclosed it in their description, the shipped one (sonnet-3) didn't.
Six agent reviews of it: the bug found by 3 of 6 (plain 1/3, checklist 2/3),
the one-character stray edit by 6 of 6. André's spreadsheet check (on
haiku-3, knowing the bug class) found it and then missed it two rows later.
The "description" paragraph in the concept is the 2-of-3 disclosure; the
Mercado 23 example is hypothetical, chosen not to give the bug away.

The exercise is by running, not reading, decided 2026-12-20 after André
couldn't do a code-review version. The brief's exercise said "find the
bugs"; there is one that matters, so the copy doesn't promise several.

WORD COUNT, 2026-12-20.

  concept:   ~410 words  (brief 400-600)
  exercise:  ~180 words  (brief ~150, plus a short finding)
  + news     ~200 words  from the week file
  total:     ~790 words  against a ~750-950 budget

Not yet read by André.
-->
