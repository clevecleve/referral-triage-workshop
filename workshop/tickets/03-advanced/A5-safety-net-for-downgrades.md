# A5. A safety net for under-triage

| Level | Builds on | Starts from |
|---|---|---|
| Advanced: you design it. Problem and constraints given; you write the solution, the stories and the checks | The AI triage assist: the draft, the edit-then-save flow, and the `aiEdited` flag | `finished` |

## Problem statement

The most dangerous triage mistake is **under-triage**: a referral that needs acute care or a 30-day appointment gets Category 3 and waits a year. The AI triage assist adds two new ways for that to happen. The AI can under-call a case (Qwen3-Coder missed the sudden-severe-headache "Redirect" on R-1006 in testing), and a busy clinician can accept the draft without reading it. It can also happen the other way: the AI flags something urgent and the clinician downgrades it with a one-word justification. Right now the app treats all of these like any other save.

## Suggested solution

**Fixed constraints:**
- The clinician always makes the final call. The safety net can slow a decision down, but never block or overrule it.
- It mustn't fire so often that clinicians learn to click through it.
- No more patient data goes to the AI than today.

**Questions to answer before you write a work item:**
1. Which situations are risky enough to interrupt? (Clinician downgrades an urgent AI draft? AI drafts low urgency but the notes mention red flags? Accepted in under N seconds?)
2. What does the interruption ask for: a confirmation, a stronger justification, a second clinician?
3. Does it need the AI at all, or are rules (urgency order, red-flag words) enough? If you use the AI, what does it see?
4. What gets recorded, so a reviewer can find these cases later?

**One direction (if you're stuck):** when the saved outcome is less urgent than the AI's draft (or the reverse for Redirect), require a justification of at least one sentence and a confirmation, and save a `downgradedFromAi` flag; list those decisions for review.

## User stories

**Seed story:** As a triage clinician, I want to be stopped and asked to confirm when I save a decision less urgent than the AI's draft, so that I don't under-triage by accident.

✎ **Write 2–4 more stories**, each with acceptance checks you can click or test. Cover at least: the rule for when it fires, what's recorded, and how often it would have fired in the trial history (it shouldn't fire on most).

**Data you can test your rule on:** `src/ai-trial-log.json` has 264 past AI-assisted decisions, each with the AI's outcome, the saved outcome and the seconds from draft to save. Run your rule over it: how many would it have stopped?

## Done when

You define it. At show and tell, demonstrate on **R-1006**: get the AI's draft, try to save something less urgent, and show what happens and what's recorded.

## Facilitator notes: one sketch

Urgency order Redirect > Cat 1 > Cat 2 > Cat 3 > More info. On save, if `draft` exists and the saved outcome is less urgent, show a confirm step requiring a justification that mentions why; store `downgradedFromAi: { from, to }`; B5-style filter or a list for review. No AI call needed. On the trial log, "saved less urgent than the AI's draft" fires on 11 of 264 (4%); restricted to urgent drafts (Redirect or Cat 1) it's 5, including the planted row `T-0256` (Neurology, Redirect saved as Cat 1 in 6 seconds). Good discussion: alert fatigue, and whether "accepted in under 10 seconds" is a fair signal or surveillance.
