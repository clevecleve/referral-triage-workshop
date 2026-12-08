---
description: Turn the work item's "done when" checks into tests, then run them
---
Here is the work item:

$ARGUMENTS

If that's a Jira work item key (like RT-5), read the work item from Jira first.

Using the writing-tests skill:

If the work item changes no app code (for example it only adds an OpenCode agent or command), don't write tests. Instead, list how to verify each "done when" check (what to run or type in OpenCode, and what I should see), and stop.

Otherwise:
1. Write one unit test for each "done when" check in tests/ (fetch mocked).
2. If the feature calls the AI, include a test proving each AI request contains only the allowed fields (no patient name, date of birth, Medicare number or referring GP). If the feature must not call the AI, include a test proving it makes no fetch call. If it simply has nothing to do with the AI, skip this.
3. If the feature calls the AI, write one live test in tests/live/ using the helper in tests/live/resetdata.js (liveReady, callResetData): build the request with the feature's message builder, send it with callResetData() (pass { model } for another model), and check the reply with the feature's parser. Don't call suggestTriage(), callModel() or /api/ai: they need the dev server. No AI call, no live test.
4. Don't copy or rewrite the existing tests in tests/ unless the work item changes what they check; ask first.

Then run `npm test` and, if there's a live test, `npm run test:live`. If a test fails, fix the code, not the test. Show me the summaries.
