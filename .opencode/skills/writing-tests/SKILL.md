---
name: writing-tests
description: How to write and run tests in this repo. Use whenever adding, changing or fixing tests.
---
# Writing tests in this repo

- Use **Vitest**. Tests live in `tests/*.test.js`. The environment is jsdom, so `document` and `localStorage` are available.
- Write **one test per "done when" check**, and name the test after the check.
- Test **behaviour** (what the person sees and what gets saved), not implementation details.
- **Mock `fetch`** with `vi.stubGlobal('fetch', vi.fn(...))`. Tests must never call the real API. Return a fake chat-completion response: `{ choices: [{ message: { content: '...' } }] }`.
- **Sovereignty test:** capture the body sent to `/api/ai` and assert it contains the referral's reason and notes, and does **not** contain the patient's name, date of birth, Medicare number or referring GP.
- Clear `localStorage` in `beforeEach`.
- If a test fails, **fix the code**. Never weaken, skip or delete a test without asking.
- Run `npm test` and paste the summary when done.
