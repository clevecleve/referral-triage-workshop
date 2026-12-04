# A3. Is the AI helping?

| Level | Builds on | Starts from |
|---|---|---|
| Advanced: you design it. Problem and constraints given; you write the solution, the stories and the checks | `src/ai-trial-log.json` (the trial's history) and every saved decision's `aiAssisted` and `aiEdited` flags | `finished` |

## Problem statement

Riverside's clinical governance committee approved the AI triage assist for a trial. In three months they'll decide whether to keep it, and they've asked: **is it helping, and is it safe?** Right now the app can't answer. It knows a decision was AI-assisted and whether it was edited, but not *how* it was edited, whether edits make things more or less urgent, how clinicians feel about the drafts, or whether some specialties do worse than others.

**The data you have:** `src/ai-trial-log.json` holds the trial so far: 264 de-identified AI-assisted decisions from 1 Sep to 30 Nov 2026. Each row has the date, specialty, the AI's outcome, the outcome the clinician saved, whether the justification was edited, and the seconds from draft to save. No patient data. Don't edit it. Going forward, the app itself saves less than this (it doesn't keep the AI's draft outcome), which is part of the problem.

## Suggested solution

**Fixed constraints:**
- Whatever you capture must not slow the clinician down: at most one extra click, and optional.
- Measuring the AI must not send any more patient data to the AI.
- The committee isn't technical. The answer has to be readable in a minute.

**Questions to answer before you write a work item:**
1. What would "helping" and "safe" look like in numbers? Pick 2–4 measures. (Acceptance rate? How often the clinician *upgraded* urgency? By specialty?)
2. What do you need to record at save time that you don't record today?
3. Is any of it worth asking the clinician for (a thumbs-up, a reason for the change), or can it all be inferred?
4. Where does the committee see it, and what's the one number on top?

**One direction (if you're stuck):** compute accepted / reworded / outcome changed from the trial log, and how often the clinician moved urgency up or down, by specialty and by month, in a small "AI trial" panel. Then start saving the AI's drafted outcome on every new AI-assisted save, so live decisions can join the history.

## User stories

**Seed story:** As a member of the clinical governance committee, I want to see how often clinicians accept, edit or overrule the AI's draft, and in which direction, so that we can decide whether to keep it.

✎ **Write 2–4 more stories**, each with acceptance checks you can click or test. Cover at least: what's captured at save time, the "less urgent than the AI said" case, and data rules.

## Done when

You define it. At show and tell, show the committee view built from the trial log and say in one sentence what it tells them.

## Facilitator notes: one sketch

Pure function over the trial log: classify each row as accepted / reworded / made more urgent / made less urgent (urgency order: Redirect > Cat 1 > Cat 2 > Cat 3 > More info); group by specialty and month. The log is built so that a good answer finds: acceptance rose from 57% (Sep) to 71% (Nov); **Neurology: clinicians made the AI's draft more urgent in 22% of cases** (the AI under-triages there, the safety finding); Dermatology: made less urgent in 21% (over-cautious, costs capacity); fast accepts (< 10 s) rose to 23% of accepts in November (complacency). Going forward: save `aiDraftOutcome` on new AI-assisted saves. No AI call needed at all, which is a good point to make.
