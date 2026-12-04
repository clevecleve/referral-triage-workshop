# A1. Ground the AI in published referral criteria

| Level | Builds on | Starts from |
|---|---|---|
| Advanced: you design it. Problem and constraints given; you write the solution, the stories and the checks | The AI triage assist's prompt (`SYSTEM_PROMPT`, `buildMessages()` in `src/ai.js`) | `finished` |

## Problem statement

The AI triage assist drafts categories from the model's general knowledge. But Australian states publish referral criteria that say what makes a referral Category 1, 2 or 3 for each condition, and clinicians are expected to triage against them. A draft that doesn't follow the published criteria, or can't point to the one it used, is hard to trust and harder to defend at a clinical review.

**Context you'll need:**
- NSW adult orthopaedic referral criteria: `https://health.nsw.gov.au/outpatients/referrals/Documents/full-criteria-orthopaedic-adult.pdf` (covers knee and shoulder, matching R-1003 and R-1009). Other states publish similar criteria; pick one specialty.
- Criteria change. Someone will need to know which version the AI was given.

## Suggested solution

**Fixed constraints:**
- The AI still receives no patient identifiers. `allowedFields()` is pinned by an existing test; don't weaken it.
- Specialties without criteria must keep working exactly as now.
- The triage assist's reply format (outcome + justification) must still parse.

**Questions to answer before you write a work item:**
1. Which specialty and conditions, and how will you turn a PDF into something the prompt can use? How much of it?
2. How does the AI show its working, so a clinician can check it against the source?
3. What happens when no criterion fits, or the referral is too thin to match one?
4. How will you know it's *better* than before, not just different? What would you test?

**One direction (if you're stuck):** a criteria file per specialty with source and date, chosen by specialty inside `buildMessages()`, and a justification that names the criterion.

## User stories

**Seed story:** As a triage clinician, I want the AI's draft to cite the published criterion it relied on, so that I can check it against the source.

✎ **Write 2–4 more stories**, each with acceptance checks you can click or test. Cover at least: keeping the criteria up to date, the data rule, and specialties without criteria.

## Done when

You define it, in your Jira work item. At show and tell, be ready to show one referral where the criteria changed the draft, and explain how you'd know if the criteria file went stale.

## Facilitator notes: one sketch

`src/criteria/orthopaedics.json` with knee and shoulder criteria per outcome, `source` and `checkedOn`; `buildMessages()` adds them as an extra message for Orthopaedics only; prompt asks the justification to quote the criterion; R-1009 should come back "More information needed" naming what the criteria require. Test: criteria included for Orthopaedics, absent for Cardiology; sovereignty test unchanged. If someone's agent edits the `allowedFields()` test to send the specialty, that's the "never weaken a test" moment.
