---
name: writing-tests
description: How to write and run tests in this repo. Use whenever adding, changing or fixing tests.
---
# Writing tests in this repo

- Use **Vitest**. Tests live in `tests/*.test.js`. The environment is jsdom, so `document` and `localStorage` are available.
- Write **one test per "done when" check**, and name the test after the check.
- Test **behaviour** (what the person sees and what gets saved), not implementation details.
- **Unit tests mock `fetch`** with `vi.stubGlobal('fetch', vi.fn(...))` and never call the real API. Return a fake chat-completion response: `{ choices: [{ message: { content: '...' } }] }`.
- **One live test per AI feature**, in `tests/live/<feature>.live.test.js`, proves the real connection: build the request with the feature's own message builder, send it to ResetData (base URL, key, model and reasoning effort from `.env`, read with `readDotEnv()` from `scripts/env.mjs`), and assert the response is 200 and parses into a valid result with the feature's own parser. Also assert the request has no patient name, date of birth, Medicare number or GP. Use `describe.skipIf(!key)` so it skips without a key. Assert the shape, not the model's exact words: replies vary.
- **Sovereignty test:** capture the body sent to `/api/ai` and assert it contains the referral's reason and notes, and does **not** contain the patient's name, date of birth, Medicare number or referring GP.
- Clear `localStorage` in `beforeEach`.
- If a test fails, **fix the code**. Never weaken, skip or delete a test without asking.
- Run `npm test`, then `npm run test:live`, and paste both summaries when done.
