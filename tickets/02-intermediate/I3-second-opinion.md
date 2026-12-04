# I3. A second opinion from another model

| Level | Builds on | Starts from | Touches |
|---|---|---|---|
| Intermediate: direction given, you make the decisions marked ✎ | The AI triage assist: `buildMessages()`, `parseSuggestion()`, `callModel()`, the `/api/ai` proxy in `vite.config.js` | `finished` | `vite.config.js`, `.env.example`, `src/resetdata.js`, `src/ai.js`, `src/inbox.js`, `tests/` |

## Problem statement

The AI triage assist gives one fluent draft from one model, and nothing tells the clinician when a case is borderline. In testing, Qwen3-Coder missed the "Redirect" on the sudden-severe-headache referral (R-1006) that GLM-5.3 caught. When two independent models disagree, that's exactly the referral that deserves a slower look.

## Suggested solution

Ask a second model on ResetData (`qwen/qwen3-coder-30b-a3b-instruct`) the same question with the same allowlisted input, compare outcomes, and warn when they differ. Both models are on ResetData, so both calls stay in Australia.

One constraint is fixed: today the dev server forces one model (`RESETDATA_MODEL`) and keeps the key server-side. **The browser must never choose a model by name.** Add `RESETDATA_SECOND_MODEL` to `.env` and let the server decide.

**✎ Decisions you'll make before `/build`:**
1. **When does the second model run?** Automatically with every draft (slower, costs more), or only when the clinician asks?
2. **How does the browser ask for it** without naming a model? (A role like `"second"`? A separate endpoint?) What does the server do with anything else?
3. **What counts as disagreement?** Any different outcome? Category 2 vs 3 the same as Category 1 vs Redirect?
4. **How is it shown?** A badge, both drafts side by side, a warning before Save?

## User stories

**US1. Ask a second model.** As a triage clinician, I want a second model's opinion on a draft, so that I'm not relying on one model.
- [ ] ✎ *You write:* how and when the second opinion is requested

**US2. Flag disagreement.** As a triage clinician, I want a clear warning when the models disagree, so that I know which referrals need a slower look.
- [ ] ✎ *You write:* your disagreement rule, and what the clinician sees for "agree" and "disagree"

**US3. The server decides the model.** As the platform owner, I want only configured models callable, so that the browser can't call arbitrary models or see the key.
- [ ] The browser never sends a model name; the dev server maps the request to RESETDATA_SECOND_MODEL and rejects anything else with a 400; a test covers both

**US4. Same data rule, both calls.** As the privacy officer, I want the second call to send exactly what the first does.
- [ ] Both calls send only the reason and clinical notes, and the sovereignty test covers the second call too

## Your work item

Copy the user stories into a Jira work item, replacing every ✎ with your decision. Then `/build` it. Before testing, add `RESETDATA_SECOND_MODEL=qwen/qwen3-coder-30b-a3b-instruct` to your own `.env` and restart `npm run dev`.

## Expected result

Whatever you decided, these must be true:
1. **R-1001** (exertional chest tightness): most likely both models say Category 1, and you see "agree".
2. **R-1006** (sudden severe headache): if the two outcomes differ, the disagreement is impossible to miss.
3. In the **Network** tab, no request from the browser contains a model name, a key or an identifier.
4. Asking the server for a model that isn't configured gets a 400.
5. `npm test`: green, including the sovereignty test for both calls.

*Models aren't deterministic, so they may agree on R-1006 one time and disagree the next. The point is the flag when they don't.*

## Facilitator notes: one good answer

On request only (cost); the browser sends `{ model: "second" }` and the server maps it; any different outcome counts as disagreement, but Redirect vs anything gets a stronger warning; both drafts side by side. The security lesson is the same as the key: the browser picks a *role*, the server picks the *model*.
