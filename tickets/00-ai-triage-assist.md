# 0. AI triage assist *(the guided build)*

> **Already built before "Your turn" starts.** Everyone finishes the guided build on this ticket (or catches up with `git switch finished`). Every "Your turn" ticket builds on it: the AI draft, the "AI-assisted (edited / accepted as drafted)" label, Retry on failure, the saved `aiAssisted` and `aiEdited` flags, `allowedFields()`, `callModel()` and the sovereignty test are all already there.

| Level | When | Starts from | Touches |
|---|---|---|---|
| Everyone, follow along | Parts 1–4 (9:40–10:30, 11:00–11:15) | `main` | `src/ai.js`, `src/inbox.js`, `src/store.js`, `tests/` |

## Problem statement

Riverside Hospital's central referral triage team reads every GP referral by hand, picks a category and writes a justification. It takes minutes per referral, the result depends on who's triaging, and the backlog grows. The data is health information, so any AI help has to stay in Australia and see as little as possible.

## Suggested solution

A "Suggest with AI" button in the existing triage form. It sends **only** the reason and clinical notes to GLM-5.3 on ResetData and **drafts** an outcome and justification into the form. The clinician reviews, edits and saves; the AI never saves anything. The saved record shows the decision was AI-assisted. The API key stays in the dev server (`vite.config.js`), never in the browser.

Design: the AI triage assist UI built into the triage form in Part 1, with sample text; Part 3 replaces it with the real AI call.

## User stories

**US1. Draft a decision.** As a triage clinician, I want the AI to draft an outcome and a justification, so that I start from a considered suggestion instead of a blank form.
- [ ] "Suggest with AI" fills in a triage outcome and a justification

**US2. Stay in charge.** As a triage clinician, I want to edit the draft and decide when to save, so that the decision is mine.
- [ ] Nothing is saved until I click Save, and I can edit the draft first

**US3. Know what the AI touched.** As a clinical reviewer, I want saved decisions to show they were AI-assisted, so that I can audit them.
- [ ] The saved decision shows it was AI-assisted, and survives a refresh

**US4. Keep patient identifiers away from the model.** As the hospital's privacy officer, I want only the clinical content sent to the AI, so that we disclose the minimum.
- [ ] Only the reason and clinical notes are sent to the AI, never the name, date of birth, Medicare number or GP

## Work item (typed live in Part 2)

```text
AI triage assist

Goal: The triage clinician can ask the AI to draft a triage outcome and justification, then review, edit and save it.

Done when:
- [ ] "Suggest with AI" fills in a triage outcome and a justification
- [ ] Nothing is saved until I click Save, and I can edit the draft first
- [ ] The saved decision shows it was AI-assisted, and survives a refresh
- [ ] Only the reason and clinical notes are sent to the AI, never the name, date of birth, Medicare number or GP

Out of scope: automatic saving, real patient data, masking (later)

Design: the AI triage assist UI in the triage form (Part 1)
```

## Expected result

1. Open R-1001 (Alex Nguyen), click **Suggest with AI**: the form fills with something like "Category 1 — Urgent" and a 2–3 sentence justification, marked "AI draft — review before saving".
2. Change a word, click **Save**: the decision shows "AI-assisted (edited)".
3. Refresh: it's still there.
4. `npm test` passes, including the sovereignty test, which fails if a name, date of birth or Medicare number is in the request.
