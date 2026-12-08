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
  - If the feature uses another model, pass it: `callResetData(messages, { model: 'deepseek/deepseek-v4.1-flash' })` (IDs as in opencode.json, without `resetdata/`).
  - **Never call `suggestTriage()`, `callModel()` or `/api/ai` in a test:** they go through the dev server, which isn't running during tests. Don't read the key from `process.env` either; the helper reads `.env`.
- **Sovereignty test (only if the feature calls the AI):** capture the body sent to `/api/ai` and assert it contains only the fields the feature is allowed to send (for the triage assist: the reason and clinical notes), and does **not** contain the patient's name, date of birth, Medicare number or referring GP. If the feature makes more than one AI call, check every request body.
- **If the feature must not call the AI** (e.g. it handles identifiers), prove it: assert `fetch` was never called.
- Clear `localStorage` in `beforeEach`.
- **Dates:** pass "today" into the function, or use `vi.useFakeTimers({ toFake: ['Date'] })` with `vi.setSystemTime(...)`. Never fake `setTimeout`; other tests rely on it. Count days in local time, not 24-hour blocks.
- **Clipboard:** jsdom has none; stub it with `vi.stubGlobal('navigator', { clipboard: { writeText: vi.fn(async () => {}) } })`.
- If a test fails, **fix the code**. Never weaken, skip or delete a test without asking. If the work item deliberately changes behaviour an existing test pins (e.g. a new field in the AI reply), say so and ask before updating that test.
- Run `npm test`, then `npm run test:live`, and paste both summaries when done.
