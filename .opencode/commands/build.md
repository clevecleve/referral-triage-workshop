---
description: Build the next unchecked "done when" item from a work item
---
Here is the work item for the feature we're building:

$ARGUMENTS

If that's a Jira work item key (like RT-5), read the work item from Jira first.

Read AGENTS.md and design/DESIGN.md; follow the existing UI in the app.
Implement ONLY the next unchecked "done when" item. Keep the diff small.
Follow the data rules in AGENTS.md. Don't add dependencies.

When you're done:
1. Say in one line what you changed.
2. Tell me exactly how to check it: what to click in the browser, or, for an OpenCode agent or command, to restart OpenCode (npm run agent) and what to type.
3. Don't tick anything off. I'll do that after I've checked it.

If the next check is only a verification, with nothing to build, say so and tell me how to run it. Never write code that breaks the data rules on purpose, even to test something.
