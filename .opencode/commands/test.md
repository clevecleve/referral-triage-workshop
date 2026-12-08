---
description: Turn the work item's "done when" checks into tests, then run them
---
Here is the work item:

$ARGUMENTS

If that's a Jira work item key (like RT-5), read the work item from Jira first.

Using the writing-tests skill, write one test for each "done when" check in tests/.
Include a test proving the AI request contains only the allowed fields (no patient
name, date of birth, Medicare number or referring GP).

Then run `npm test`. If a test fails, fix the code, not the test. Show me the summary.
