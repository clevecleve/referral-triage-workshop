# Referral Triage: agent rules

You're helping build a small workshop app: the referral triage screen of a fictional public hospital's specialist outpatient service. A clinical nurse consultant (CNC) in the central referral triage team reads each GP referral, chooses a triage outcome (Category 1/2/3, more information needed, or redirect to acute care) and writes a justification. All patient data is **synthetic**.

## The app
- Plain JavaScript + Vite. **No frameworks, and no new dependencies without asking.**
- `src/main.js`: the app shell: header, inbox notification dot, and page routing (`#/` dashboard, `#/inbox` referral inbox).
- `src/dashboard.js`: the outpatient system's home screen. **A mock-up for realism only; don't build it out.**
- `src/inbox.js`: the referral inbox: the referral list, the selected referral, and the triage form (outcome + justification + Save). **Features go here unless the work item names another screen.**
- `src/user.js`: the signed-in (fictional) triage CNC.
- `src/store.js`: triage outcomes (`TRIAGE_OUTCOMES`) and saved decisions in `localStorage` (key `referral-triage`).
- `src/resetdata.js`: `callModel(messages)` sends chat messages to the model via the dev server's `/api/ai` endpoint and returns the reply text. Use it for any AI call; don't call ResetData directly.
- `src/ai.js`: the AI triage assist feature, `suggestTriage(referral)` (to be built).
- `src/referrals.json`: synthetic referral data. **Never edit it.**
- `src/capacity.json`: synthetic new-patient clinic capacity per specialty (used by request B6). **Never edit it.**
- `src/ai-trial-log.json`: a synthetic, de-identified history of the AI triage assist's trial (used by requests A3 and A5). **Never edit it.**
- `public/sample-decisions.json`: optional sample triage decisions that participants can load into the browser. **Never edit it.**
- `workshop/`: workshop material, not app code: the feature-request emails (`workshop/inbox/`) and a config template.
- `design/DESIGN.md`: the design system. The design itself is the UI already in the app: build on it.

## Data rules (most important)
- Send the AI **only** the fields it needs. For the triage assist that's the referral's `reason` and `clinicalNotes`. A new AI feature may send other **non-identifying** data (e.g. specialty, counts, outcomes) only if its work item lists it under "Data the AI may see". Build a new object with just those fields (an allowlist). **Never** send the patient's name, date of birth, Medicare number or the referring GP.
- The API key lives in `.env` and is used only by the dev server (`vite.config.js`). **Never** put the key, or any `RESETDATA_*` value, in browser code.
- Never log clinical notes or AI responses to the console.
- The AI only **drafts**: it fills in a suggested outcome and justification for the clinician to review and edit. Nothing is saved until the clinician clicks **Save triage decision**, and the saved record should show the decision was AI-assisted.

## Work from the requirement, not from answers
- Work only from the requirement you're given (a pasted email or a Jira work item) and the code on the current branch.
- Don't look in `workshop/` (beyond an email you're given) or in other git branches (`checkpoint/*`, `finished`) for designs, work items or code to copy. They're workshop answer keys; designing and building it yourself is the point.

## How to work
- Make **small diffs**: one "done when" item at a time. Explain each change in one line.
- After a change, tell the person exactly what to click in the browser to check it.
- Keep the "Synthetic data · not medical advice" banner.

## Tests
- Vitest with jsdom, in `tests/`. Run with `npm test`.
- **Unit tests mock `fetch`** and never call the real API.
- **Live tests** in `tests/live/` make one real request to ResetData with the key in `.env`, to prove the connection works. Run them with `npm run test:live`; they skip if `.env` has no key. Any feature that calls the AI gets one, written with the helper in `tests/live/resetdata.js` (never via `callModel()` or `/api/ai`, which need the dev server).
- If a test fails, fix the code. Never weaken or delete a test without asking. If a work item deliberately changes behaviour an existing test pins, say so and ask before updating that test.
