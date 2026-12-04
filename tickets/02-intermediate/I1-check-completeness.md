# I1. Check completeness before triage

| Level | Builds on | Starts from | Touches |
|---|---|---|---|
| Intermediate: direction given, you make the decisions marked ✎ | The AI triage assist: `allowedFields()`, `callModel()`, `parseSuggestion()` and the draft/Retry pattern in the triage form | `finished` | `src/ai.js`, `src/inbox.js`, `tests/` |

## Problem statement

The AI triage assist drafts "More information needed" for thin referrals, but only after the clinician asks for a full triage draft, and its justification mixes "what's missing" with "why this category". Clinicians want to know up front whether a referral is triageable at all, and exactly what to ask the GP for.

## Suggested solution

A second AI action next to "Suggest with AI" that checks whether the referral has enough information to triage, and lists what's missing. Reuse the triage assist's building blocks: the same allowlist, `callModel()`, a JSON reply parsed like `parseSuggestion()`, and the same error-and-Retry pattern.

**✎ Decisions you'll make before `/build`:**
1. **What does "complete" mean?** Enough to assign a category, or every field a specialist would like? Your answer goes in the prompt.
2. **What shape is the reply?** Design the JSON (e.g. a flag and a list). Keep it parseable.
3. **Where does the result appear,** and does it affect the triage form (e.g. offer to pre-select "More information needed"), or only inform?
4. **What does the AI see?** The triage assist sends reason and clinical notes. Is that enough here? Is anything else needed? Write the rule down.

## User stories

**US1. Know what's missing.** As a triage clinician, I want to check a referral's completeness before triaging, so that I can send a specific request back to the GP.
- [ ] A "Check completeness" action lists what's missing, or says the referral looks complete
- [ ] ✎ *You write:* where the result appears, and what (if anything) it changes in the form

**US2. Trust the answer.** As a triage clinician, I want it to flag thin referrals and pass complete ones, so that it's worth clicking.
- [ ] It lists missing information for R-1009 (shoulder pain) and R-1012 (low TSH), and says R-1001 is complete

**US3. Minimum data.** As the privacy officer, I want this call to send no more than it needs.
- [ ] ✎ *You write:* exactly which fields are sent, and a test that proves nothing else is

**US4. Fail gracefully.** As a triage clinician, I want a clear error and a retry when the AI is unavailable.
- [ ] A failed AI call shows an error message and a Retry button, like the triage assist

## Your work item

Copy the user stories into a Jira work item (goal + "done when"), replacing every ✎ with your decision. Then `/build` it. If a check isn't something you can click or test, rewrite it before you start.

## Expected result

Whatever you decided, these must be true:
1. **R-1009** ("Right shoulder pain. Please see.") gets a list of specific gaps, such as duration, injury, examination findings, imaging, treatment tried.
2. **R-1012** ("Low TSH on recent bloods") gets a list that includes the actual thyroid results and current medications.
3. **R-1001** (full history) is called complete.
4. In the **Network** tab, the request has only the fields you said it would.
5. With the network set to **Offline**, you get an error and Retry.

## Facilitator notes: one good answer

"Complete" = enough to assign a category; reply `{"complete": boolean, "missing": string[]}`; show it as a list under the button, information only; send `allowedFields()` unchanged (reason and clinical notes). If R-1001 gets nit-picked, that's the prompt-design lesson: tighten the definition of complete.
