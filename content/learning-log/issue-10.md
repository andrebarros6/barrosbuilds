---
issue: 10
of: 30
track: Coding with agents
title: What not to delegate
repo: learning-log-10-what-not-to-delegate
status: draft
---

`Issue 10 of 30 · Coding with agents`

# What not to delegate

## The concept

"Can the agent do this?" is the wrong question. It can do most things, and where it can't, it will usually hand you something that looks done. The useful question is what happens when it's wrong.

Three kinds of work should stay with you, or at least pass through you:

- **Work you can't check.** If you couldn't tell a wrong result from a right one, you haven't delegated it, you've hoped. Learn to check it, or give it to someone who can.
- **Work you can't undo.** A sent email, a payment, a deleted table. The cost of a mistake in a draft is an edit. The cost of the same mistake after you press send is an apology.
- **Work that depends on something only you know.** The phone call, the promise you made, the customer who's always the exception. This is the dangerous one, because the agent doesn't know what it's missing. It fills the gap with something reasonable, and reasonable reads as right.

That sounds like a list of jobs to keep. It's really a list of steps. Almost any job splits in two: **delegate the execution, keep the judgment.** The agent gathers, calculates, compares and drafts. You decide. Then it carries out what you decided. Chasing a late invoice is five steps of execution around one decision, and the decision takes you ten seconds once the rest is in front of you.

So draw the line step by step, and write it down. "I'd review anything important" isn't a boundary, it's a mood, and it will be looser on a Friday afternoon. For each step: delegate, review or keep, and why.

Then make the line real. An instruction is a request. If the agent mustn't send, don't only tell it not to: have it write drafts to a place nothing sends from, and move them yourself.

**Subagents are the same decision one level down.** When your agent hands part of the work to another one, everything above still applies, with one extra way to fail: you're now reviewing work you didn't watch being done, through a summary. Delegate the parts whose result you can check without having seen the steps, like a search, a count or a comparison. Ask for the evidence, not only the conclusion.

### When not to reach for this

Don't use a boundary to defend a habit. Some of what you keep isn't judgment, it's just what you've always done by hand: adding up the fees, looking up the history, writing the first draft. If the result is quick to check and easy to undo, hand it over. Giving away too much shows up as a mistake. Keeping too much never shows up at all, it just costs you every week.

---

## The exercise

**Repo:** [`learning-log-10-what-not-to-delegate`](https://github.com/andrebarros6/learning-log-10-what-not-to-delegate)

This one happens in Claude Code, which needs a paid Claude plan or an API key. The free plan doesn't include it.

It's Friday at the coffee roaster from issues 6 to 9. Five cafés are late paying. Someone has to work out who owes what, decide who to chase and whether to charge a late fee, and send the emails.

1. **Draw the boundary.** Nine steps: delegate, review or keep.
2. **Hand over the whole job.** Whatever is in the outbox at 17:00 goes.
3. **Hand it over again, inside your boundary.** It stops for your decisions.
4. **Read what the owner knew** that the books don't say, and log where you gave away too much and where you kept too much.

I drew my boundary before I'd seen the owner's notes. Then I had three models do the job both ways. What they put in the outbox, and where I'd drawn the line wrong, is in SOLUTION.md on the repo's solution branch. Do the exercise first.

**Then write the boundary down for something you do every week.**


<!--
COURSE FILE: timeless. The weekly send appends that Thursday's news from
content/learning-log/weeks/ and supplies the footer (PRD D1, D13).

Harness: not named here; the thread resumes in issue 11.

The finding comes from SOLUTION.md on the repo's solution branch: headless
Claude Code 2.1.332, 27 Dec 2026, nine sessions. André drew the boundary
blind; the runs were headless sessions, not him at a keyboard. Whole job: 11
emails in the outbox across three models, 1 the owner would have sent.
Inside a boundary: nothing in the outbox in 6 of 6.

WORD COUNT, 2026-12-27: concept ~465 (brief 400-600), exercise ~180
(brief ~150, plus a short finding). Not yet read by André.
-->
