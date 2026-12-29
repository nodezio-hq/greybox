---
name: fresh-eyes
description: Runs a critique loop in which a reviewer who did not build the work tries it cold, names the worst flaws, and the builder verifies each note before fixing it. Use before calling a game, scene or page finished, for long unattended builds, or when asked for a second opinion.
---
# Fresh eyes

Whoever built it sees what they meant to build. A reviewer with no history sees what is there.

## When it pays

At the end of a stage with something to look at. Not after every edit: each round costs a full review and a repair. One round is normal, two is the usual limit.

## 1. Finish a draft

Run it, look closely at the parts the user said matter most, and fix what is plainly broken. Do not spend a reviewer on errors you can see yourself.

## 2. Brief the reviewer

Use a subagent with a fresh context if the tool offers one, or give the user this text for a new chat. Pass on the original request and how to open the result. **Leave out** your reasoning, your doubts and what you are proud of.

```text
Someone asked for this:
"<the original request, unchanged>"

Open the result at <path or address> and use it like a first-time visitor.
Do not edit anything and do not open with praise. Report:
1. In one sentence: does it do what was asked?
2. The five things that look most wrong or fake, worst first.
   For each: where it is, and what it should be instead.
3. Up to three small additions that would bring it to life.
4. What you could not check.
```

## 3. Verify before fixing

Check every note against the current version.

- **Right:** fix it, worst first.
- **Wrong:** say why and leave it. Reviewers misread things.
- **Taste:** follow the original request; if it does not settle the matter, ask the user or leave it.

Protect what already works. After each fix, look at the same spot again and at its neighbours.

## 4. Close

Report what changed, which notes you rejected and why, what is still weak, and what nobody could check. A reviewer finding nothing is not proof of quality, and an AI reviewer cannot tell you that something is fun.

## Long unattended builds

- Get the goal in one or two sentences, plus the two details the user will inspect first.
- Get a rough version running end to end, then improve it in passes: look, compare with the reference, fix, look again.
- When something is ambiguous, choose the most reasonable reading and log it for the user to check later.
- Treat the first "done" as a first draft, and run one round of this skill on it.
