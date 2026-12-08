---
description: Turn the work item's "done when" checks into tests, then run them
---
Here is the work item:

$ARGUMENTS

If that's a Jira work item key (like RT-5), read the work item from Jira first.

Using the writing-tests skill:
1. Write one unit test for each "done when" check in tests/ (fetch mocked).
2. Include a test proving the AI request contains only the allowed fields (no patient name, date of birth, Medicare number or referring GP).
3. If the feature calls the AI, write one live test in tests/live/ that sends a real request to ResetData and checks the connection works and the reply parses into a valid result.

Then run `npm test` and `npm run test:live`. If a test fails, fix the code, not the test. Show me both summaries.
