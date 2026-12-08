---
name: writing-tests
description: How to write and run tests in this repo. Use whenever adding, changing or fixing tests.
---
# Writing tests in this repo

- Use **Vitest**. Tests live in `tests/*.test.js`. The environment is jsdom, so `document` and `localStorage` are available.
- Write **one test per "done when" check**, and name the test after the check.
- Test **behaviour** (what the person sees and what gets saved), not implementation details.
- **Unit tests mock `fetch`** with `vi.stubGlobal('fetch', vi.fn(...))` and never call the real API. Return a fake chat-completion response: `{ choices: [{ message: { content: '...' } }] }`.
- **One live test per AI feature**, in `tests/live/<feature>.live.test.js`, proves the real connection. Use the helper in `tests/live/resetdata.js`:
  - `describe.skipIf(!liveReady)(…)` so it skips when `.env` has no key;
  - build the request with the feature's own message builder (e.g. `buildMessages(referral)`), send it with `await callResetData(messages)`, and check the reply with the feature's own parser (e.g. `parseSuggestion(text)`);
  - assert the shape (a valid outcome, a non-empty justification), not the model's exact words: replies vary;
  - also assert the messages contain no patient name, date of birth, Medicare number or GP.
  - **Never call `suggestTriage()`, `callModel()` or `/api/ai` in a test:** they go through the dev server, which isn't running during tests. Don't read the key from `process.env` either; the helper reads `.env`.
- **Sovereignty test:** capture the body sent to `/api/ai` and assert it contains the referral's reason and notes, and does **not** contain the patient's name, date of birth, Medicare number or referring GP.
- Clear `localStorage` in `beforeEach`.
- If a test fails, **fix the code**. Never weaken, skip or delete a test without asking.
- Run `npm test`, then `npm run test:live`, and paste both summaries when done.
