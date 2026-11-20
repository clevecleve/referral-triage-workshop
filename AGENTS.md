# Referral Triage: agent rules

You're helping build a small workshop app: a referral inbox for a fictional specialist clinic. All patient data is **synthetic**.

## The app
- Plain JavaScript + Vite. **No frameworks, and no new dependencies without asking.**
- `src/main.js`: renders the referral list and the selected referral's details.
- `src/store.js`: saves triage decisions in `localStorage` (key `referral-triage`).
- `src/resetdata.js`: `callModel(messages)` sends chat messages to the model via the dev server's `/api/ai` endpoint and returns the reply text. Use it for any AI call; don't call ResetData directly.
- `src/ai.js`: the AI referral summary feature (to be built).
- `src/referrals.json`: synthetic referral data. **Never edit it.**
- `design/`: the design to build to, when present.

## Data rules (most important)
- Send the AI **only** the fields it needs: the referral's `reason` and `clinicalNotes`. Build a new object with just those fields (an allowlist). **Never** send the patient's name, date of birth, Medicare number or the referring GP.
- The API key lives in `.env` and is used only by the dev server (`vite.config.js`). **Never** put the key, or any `RESETDATA_*` value, in browser code.
- Never log clinical notes or AI responses to the console.
- The AI only **suggests** an urgency. Urgency changes only when a person clicks Accept or Override.

## How to work
- Make **small diffs**: one "done when" item at a time. Explain each change in one line.
- After a change, tell the person exactly what to click in the browser to check it.
- Keep the "Synthetic data · not medical advice" banner.

## Tests
- Vitest with jsdom, in `tests/`. Run with `npm test`.
- **Mock `fetch`** in tests; tests must never call the real API.
- If a test fails, fix the code. Never weaken or delete a test without asking.
